/**
 * Ícone: livro aberto + chama pequena (fundo escuro, dourado).
 * Gera apple-touch, PWA 192/512 (maskable com margem ~12%) e atualiza favicon.svg.
 */
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')

function crc32(buf) {
  let c = ~0
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? (0xedb88320 ^ (c >>> 1)) : c >>> 1
    }
  }
  return ~c >>> 0
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type)
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])))
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

function inPoly(x, y, pts) {
  let inside = false
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0]
    const yi = pts[i][1]
    const xj = pts[j][0]
    const yj = pts[j][1]
    const intersect =
      yi > y !== yj > y &&
      x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function createPng(size, bg, gold, cream) {
  const raw = Buffer.alloc((size * 4 + 1) * size)
  const [br, bg_, bb] = bg
  const [gr, gg, gb] = gold
  const [cr, cg, cb] = cream
  // Margem segura maskable (~12%)
  const m = size * 0.12
  const W = size - 2 * m
  const H = size - 2 * m
  const ox = m
  const oy = m

  const leftPage = [
    [ox + W * 0.08, oy + H * 0.38],
    [ox + W * 0.48, oy + H * 0.32],
    [ox + W * 0.48, oy + H * 0.88],
    [ox + W * 0.1, oy + H * 0.82],
  ]
  const rightPage = [
    [ox + W * 0.52, oy + H * 0.32],
    [ox + W * 0.92, oy + H * 0.38],
    [ox + W * 0.9, oy + H * 0.82],
    [ox + W * 0.52, oy + H * 0.88],
  ]
  // Chama pequena acima do miolo
  const flame = [
    [ox + W * 0.5, oy + H * 0.1],
    [ox + W * 0.58, oy + H * 0.26],
    [ox + W * 0.5, oy + H * 0.34],
    [ox + W * 0.42, oy + H * 0.26],
  ]
  const flameCore = [
    [ox + W * 0.5, oy + H * 0.18],
    [ox + W * 0.54, oy + H * 0.27],
    [ox + W * 0.5, oy + H * 0.31],
    [ox + W * 0.46, oy + H * 0.27],
  ]

  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1)
    raw[row] = 0
    for (let x = 0; x < size; x++) {
      const i = row + 1 + x * 4
      let pr = br
      let pg = bg_
      let pb = bb

      if (inPoly(x, y, leftPage) || inPoly(x, y, rightPage)) {
        pr = cr
        pg = cg
        pb = cb
        // linhas de texto sutis
        const localY = (y - oy) / H
        if (localY > 0.42 && localY < 0.78 && Math.round(y) % Math.max(2, Math.round(size * 0.035)) === 0) {
          if (Math.abs(x - (ox + W * 0.5)) > size * 0.04) {
            pr = Math.round(cr * 0.82)
            pg = Math.round(cg * 0.82)
            pb = Math.round(cb * 0.82)
          }
        }
      }

      // lombada / vinco
      const spineX = ox + W * 0.5
      if (Math.abs(x - spineX) <= Math.max(1, size * 0.012) && y >= oy + H * 0.32 && y <= oy + H * 0.88) {
        pr = gr
        pg = gg
        pb = gb
      }

      if (inPoly(x, y, flame)) {
        pr = gr
        pg = gg
        pb = gb
      }
      if (inPoly(x, y, flameCore)) {
        pr = Math.min(255, gr + 40)
        pg = Math.min(255, gg + 30)
        pb = Math.min(255, gb + 10)
      }

      raw[i] = pr
      raw[i + 1] = pg
      raw[i + 2] = pb
      raw[i + 3] = 255
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const bg = [26, 22, 18]
const gold = [196, 165, 116]
const cream = [232, 223, 208]

for (const [name, size] of [
  ['apple-touch-icon.png', 180],
  ['pwa-192.png', 192],
  ['pwa-512.png', 512],
]) {
  writeFileSync(join(publicDir, name), createPng(size, bg, gold, cream))
  console.log('wrote', name)
}

const favicon = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="KindleFilosofico">
  <rect width="64" height="64" rx="12" fill="#1a1612"/>
  <path d="M10 26 L30 22 L30 50 L11 46 Z" fill="#e8dfd0"/>
  <path d="M34 22 L54 26 L53 46 L34 50 Z" fill="#e8dfd0"/>
  <path d="M31.5 22 V50" stroke="#c4a574" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M32 8 L38 18 L32 22 L26 18 Z" fill="#c4a574"/>
  <path d="M32 12 L35 18 L32 20 L29 18 Z" fill="#e8dfd0" opacity="0.85"/>
</svg>
`
writeFileSync(join(publicDir, 'favicon.svg'), favicon)
console.log('wrote favicon.svg')
