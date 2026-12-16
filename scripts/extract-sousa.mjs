import fs from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const raw = fs.readFileSync(join(root, '.sources/epicteto-sousa-full.txt'), 'utf8')
const start = raw.indexOf('MANUAL DE EPICTÉTO   FILOSOFO . CAPITULO   I')
const body = start >= 0 ? raw.slice(start) : raw

function modernize(s) {
  return s
    .replace(/ſ/g, 's')
    .replace(/\bcoifas\b/gi, 'coisas')
    .replace(/\bcoifa\b/gi, 'coisa')
    .replace(/\beft[aã]o\b/gi, 'estão')
    .replace(/\beſt[aã]o\b/gi, 'estão')
    .replace(/\befta\b/gi, 'esta')
    .replace(/\beſta\b/gi, 'esta')
    .replace(/\befte\b/gi, 'este')
    .replace(/\beſte\b/gi, 'este')
    .replace(/\bnoffa\b/gi, 'nossa')
    .replace(/\bnoſſa\b/gi, 'nossa')
    .replace(/\bnoffo\b/gi, 'nosso')
    .replace(/\bnoſſo\b/gi, 'nosso')
    .replace(/\bdefejo\b/gi, 'desejo')
    .replace(/\bdefejar\b/gi, 'desejar')
    .replace(/\bdefejava\b/gi, 'desejava')
    .replace(/\bfufpeita\b/gi, 'suspeita')
    .replace(/\bfenhorio\b/gi, 'senhorio')
    .replace(/\bfenhoras\b/gi, 'senhoras')
    .replace(/\bfão\b/gi, 'são')
    .replace(/\bpóde\b/gi, 'pode')
    .replace(/===== PAGE[\s\S]*?=====/g, ' ')
    .replace(/\d+\s*MANUAL/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const re = /CAPITULO\s+([IVXLCDM]+|[0-9]+)\s*\.?/gi
const indices = []
let m
while ((m = re.exec(body))) {
  indices.push({ roman: m[1], index: m.index, end: m.index + m[0].length })
}

const parts = []
for (let i = 0; i < indices.length; i++) {
  const cur = indices[i]
  const next = indices[i + 1]
  let chunk = body.slice(cur.end, next ? next.index : cur.end + 900)
  const cutAt = chunk.search(/\bCAP\.\s*[IVXLC0-9]/|\bTexto diz\b|\bSimplicio\b/)
  if (cutAt > 40) chunk = chunk.slice(0, cutAt)
  chunk = modernize(chunk)
  // Filtrar restos de notas
  if (chunk.length < 70 || chunk.length > 2500) continue
  if (/Wolfio|Arriano|Annota/i.test(chunk)) continue
  parts.push({ id: cur.roman.toUpperCase(), text: chunk })
}

const seen = new Set()
const unique = []
for (const p of parts) {
  if (seen.has(p.id)) continue
  seen.add(p.id)
  unique.push(p)
}

console.log('chapters', unique.length)
unique.forEach((p) => console.log(p.id, p.text.length, p.text.slice(0, 80)))
fs.writeFileSync(
  join(root, '.sources/epicteto-sousa-chapters.json'),
  JSON.stringify(unique, null, 2),
)
