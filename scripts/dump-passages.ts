import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  ALL_PASSAGES,
  getAuthor,
  getWork,
  passagePlainText,
} from '../src/content/trail'

const __dirname = dirname(fileURLToPath(import.meta.url))
const tmp = join(__dirname, '..', '.audio-tmp')
mkdirSync(tmp, { recursive: true })
const out = join(tmp, 'passages.json')

const rows = ALL_PASSAGES.map((p) => {
  const work = getWork(p.workId)
  const author = work ? getAuthor(work.authorId) : null
  return {
    id: p.id,
    title: p.title,
    author: author?.name ?? '',
    workTitle: work?.title ?? '',
    text: passagePlainText(p),
  }
})

writeFileSync(out, JSON.stringify(rows, null, 2))
console.log(rows.length)
