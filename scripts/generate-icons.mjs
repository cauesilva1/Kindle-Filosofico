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

function createPng(size, bg, accent, ink) {
  const raw = Buffer.alloc((size * 4 + 1) * size)
  const [br, bg_, bb] = bg
  const [ar, ag, ab] = accent
  const [ir, ig, ib] = ink
  const r = Math.round(size * 0.22)

  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1)
    raw[row] = 0
    for (let x = 0; x < size; x++) {
      const i = row + 1 + x * 4
      let pr = br
      let pg = bg_
      let pb = bb

      const inBar = (yy, h) => y >= yy && y < yy + h
      const barH = Math.max(2, Math.round(size * 0.06))
      const left = Math.round(size * 0.28)
      const right = Math.round(size * 0.72)
      const shortRight = Math.round(size * 0.58)

      if (
        (inBar(Math.round(size * 0.27), barH) && x >= left && x < right) ||
        (inBar(Math.round(size * 0.47), barH) && x >= left && x < right) ||
        (inBar(Math.round(size * 0.67), barH) && x >= left && x < shortRight)
      ) {
        pr = ir
        pg = ig
        pb = ib
      }

      const cx = Math.round(size * 0.75)
      const cy = Math.round(size * 0.7)
      const dx = x - cx
      const dy = y - cy
      if (dx * dx + dy * dy <= r * r) {
        pr = ar
        pg = ag
        pb = ab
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
const accent = [196, 165, 116]
const ink = [232, 223, 208]

for (const [name, size] of [
  ['apple-touch-icon.png', 180],
  ['pwa-192.png', 192],
  ['pwa-512.png', 512],
]) {
  writeFileSync(join(publicDir, name), createPng(size, bg, accent, ink))
  console.log('wrote', name)
}
