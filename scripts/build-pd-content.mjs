/**
 * Substitui paráfrases por traduções PD literais (cortes OK; reescrita não).
 * Gera src/content/works/*.ts e FONTES.txt.
 */
import fs from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const S = (...p) => join(root, '.sources', ...p)
const W = (...p) => join(root, 'src', 'content', 'works', ...p)

function read(path) {
  return fs.readFileSync(path, 'utf8')
}

function norm(s) {
  return s
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function parasFrom(text) {
  return norm(text)
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 40)
}

function sliceBetween(src, startPat, endPat) {
  const s = typeof startPat === 'string' ? src.indexOf(startPat) : src.search(startPat)
  if (s < 0) throw new Error(`start not found: ${startPat}`)
  const from = s
  const rest = src.slice(from + (typeof startPat === 'string' ? startPat.length : 0))
  let to = rest.length
  if (endPat) {
    const e = typeof endPat === 'string' ? rest.indexOf(endPat) : rest.search(endPat)
    if (e >= 0) to = e
  }
  return norm(src.slice(from, from + (typeof startPat === 'string' ? startPat.length : 0) + to))
}

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')
}

function loadMeta(file) {
  const t = read(W(file))
  const workId = t.match(/id: '([^']+)'/)[1]
  const authorId = t.match(/authorId: '([^']+)'/)[1]
  const title = t.match(/title: '([^']+)'/)[1]
  const trail = Number(t.match(/trail: ([12])/)[1])
  const order = Number(t.match(/order: (\d+)/)[1])
  const passages = []
  const blocks = t.split(/\n    \{\n      id: '/).slice(1)
  for (const b of blocks) {
    const id = b.match(/^([^']+)'/)[1]
    const ptitle = b.match(/title: '([^']+)'/)[1]
    const estimatedMinutes = Number(b.match(/estimatedMinutes: (\d+)/)[1])
    const questionBefore = b.match(/questionBefore:\n        '([^']*(?:\\'[^']*)*)'/)?.[1]?.replace(/\\'/g, "'")
      || b.match(/questionBefore:\n        '([^']*)'/)?.[1]
    const qa = b.match(/questionAfter:\n        '([^']*(?:\\'[^']*)*)'/)?.[1]?.replace(/\\'/g, "'")
      || b.match(/questionAfter:\n        '([^']*)'/)?.[1]
    // more reliable: match multiline single-quoted
    const qb = extractQuoted(b, 'questionBefore')
    const qaf = extractQuoted(b, 'questionAfter')
    passages.push({
      id,
      title: ptitle,
      estimatedMinutes,
      questionBefore: qb,
      questionAfter: qaf,
    })
  }
  return { workId, authorId, title, trail, order, exportName: null, file, passages }
}

function extractQuoted(block, key) {
  const re = new RegExp(`${key}:\\n\\s*'([\\s\\S]*?)',\\n`)
  const m = block.match(re)
  if (!m) throw new Error(`missing ${key}`)
  return m[1].replace(/\\'/g, "'")
}

function writeWork(meta, sourceNote, passageParagraphs, exportName) {
  const lines = []
  lines.push(`import type { Work } from '../types'`)
  lines.push('')
  lines.push(`const SOURCE =`)
  lines.push(`  '${esc(sourceNote)}'`)
  lines.push('')
  lines.push(`export const ${exportName}: Work = {`)
  lines.push(`  id: '${meta.workId}',`)
  lines.push(`  authorId: '${meta.authorId}',`)
  lines.push(`  title: '${esc(meta.title)}',`)
  lines.push(`  trail: ${meta.trail},`)
  lines.push(`  order: ${meta.order},`)
  lines.push(`  sourceNote: SOURCE,`)
  lines.push(`  passages: [`)
  meta.passages.forEach((p, i) => {
    const paras = passageParagraphs[i]
    if (!paras?.length) throw new Error(`no paragraphs for ${p.id}`)
    lines.push(`    {`)
    lines.push(`      id: '${p.id}',`)
    lines.push(`      workId: '${meta.workId}',`)
    lines.push(`      title: '${esc(p.title)}',`)
    lines.push(`      estimatedMinutes: ${p.estimatedMinutes},`)
    lines.push(`      questionBefore:`)
    lines.push(`        '${esc(p.questionBefore)}',`)
    lines.push(`      questionAfter:`)
    lines.push(`        '${esc(p.questionAfter)}',`)
    lines.push(`      paragraphs: [`)
    paras.forEach((para, j) => {
      const comma = j < paras.length - 1 ? ',' : ','
      lines.push(`        '${esc(para)}'${comma}`)
      lines.push('')
    })
    // remove trailing blank after last
    if (lines.at(-1) === '') lines.pop()
    lines.push(`      ],`)
    lines.push(`    },`)
  })
  lines.push(`  ],`)
  lines.push(`}`)
  lines.push('')
  fs.writeFileSync(W(meta.file), lines.join('\n'))
  console.log('wrote', meta.file, passageParagraphs.map((p) => p.join(' ').length).join('/'))
}

function chunkParas(paras, maxChars) {
  const out = []
  let buf = []
  let n = 0
  for (const p of paras) {
    if (n + p.length > maxChars && buf.length) {
      out.push(buf)
      buf = []
      n = 0
    }
    buf.push(p)
    n += p.length
  }
  if (buf.length) out.push(buf)
  return out
}

function stripPg(text) {
  const start = text.search(/\*\*\*\s*START OF/)
  const end = text.search(/\*\*\*\s*END OF/)
  let t = text
  if (start >= 0) t = t.slice(start)
  if (end >= 0) t = t.slice(0, t.search(/\*\*\*\s*END OF/))
  return norm(t)
}

function extractWsLetter(n) {
  const html = read(S(`ws-letter-${n}.html`))
  const markers = [
    'Greetings from Seneca',
    'CONTINUE to act',
    'Continue to act',
    'Judging by what you write',
    'Wherever I turn',
    'I am glad to learn',
    'After a long space',
  ]
  let start = -1
  for (const m of markers) {
    const i = html.indexOf(m)
    if (i >= 0) {
      start = i
      break
    }
  }
  if (start < 0) throw new Error(`letter ${n} start`)
  let body = html.slice(start)
  for (const e of ['<div class="printfooter"', 'NewPP limit', 'class="references"']) {
    const i = body.indexOf(e)
    if (i >= 0) body = body.slice(0, i)
  }
  body = body
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<table[\s\S]*?<\/table>/gi, '')
    .replace(/<ol class="references"[\s\S]*?<\/ol>/gi, '')
    .replace(/<sup[\s\S]*?<\/sup>/gi, '')
    .replace(/<span class="pagenum[\s\S]*?<\/span>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
  const paras = []
  for (const part of body.split(/<\/p>/i)) {
    let t = part
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&#160;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&mdash;/g, '—')
      .replace(/&ndash;/g, '–')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    if (t.length < 50) continue
    if (/sister projects|Wikidata|Creative Commons|translated by|MediaWiki|Proofreadpage/i.test(t))
      continue
    if (/^↑/.test(t)) continue
    paras.push(t)
  }
  return paras
}

function higginsonChapters() {
  const raw = stripPg(read(S('enchiridion-higginson.txt'))).replace(/\r\n/g, '\n')
  const start = raw.indexOf('There are things which are within our power')
  const body = raw.slice(start)
  // Capítulos: numeral romano sozinho numa linha (centrado), ex. "II"
  const re = /\n[ \t]*([IVXLCDM]{1,8})[ \t]*\n/g
  const idxs = [{ id: 'I', index: 0 }]
  let m
  while ((m = re.exec(body))) {
    idxs.push({ id: m[1], index: m.index + m[0].length })
  }
  const parts = []
  for (let i = 0; i < idxs.length; i++) {
    const cur = idxs[i]
    const next = idxs[i + 1]
    let chunk = body.slice(cur.index, next ? next.index - (next.id.length + 2) : body.length)
    const note = chunk.search(/\n\s*NOTES\b|\nBibliographic|\nTHE ENCHEIRIDION/)
    if (note > 100) chunk = chunk.slice(0, note)
    const text = `${cur.id}. ` + norm(chunk).replace(/\n/g, ' ').replace(/\s+/g, ' ').trim()
    if (text.length < 50) continue
    if (parts.some((p) => p.id === cur.id)) continue
    parts.push({ id: cur.id, text })
  }
  return parts
}

function groupChapters(chapters, ranges) {
  // ranges: array of { from, to } roman or list of ids
  const byId = Object.fromEntries(chapters.map((c) => [c.id, c.text]))
  return ranges.map((ids) => {
    const texts = ids.map((id) => {
      const t = byId[id]
      if (!t) throw new Error(`missing chapter ${id}`)
      return t
    })
    return texts
  })
}

function longBooks() {
  const raw = read(S('meditacoes-long.txt')).replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  // Book II starts at "II.\n\nBegin the morning"
  const markers = [
    ['I', 'From my grandfather Verus'],
    ['II', 'Begin the morning by saying to thyself'],
    ['III', null],
    ['IV', null],
    ['V', null],
    ['VI', null],
    ['VII', null],
    ['VIII', null],
  ]
  // Find roman book headers that precede known starts
  const bookStarts = {}
  bookStarts.II = raw.indexOf('Begin the morning by saying to thyself')
  // back up to II.
  bookStarts.II = raw.lastIndexOf('\nII.', bookStarts.II)
  bookStarts.I = raw.indexOf('From my grandfather Verus')
  bookStarts.I = raw.lastIndexOf('\nI.', bookStarts.I)

  // Find subsequent books: lines that are only "III." etc after substantial content
  const re = /\n(III|IV|V|VI|VII|VIII|IX|X|XI|XII)\.\n\n/g
  let m
  while ((m = re.exec(raw))) {
    if (m.index > bookStarts.II) {
      const id = m[1]
      if (!bookStarts[id] || bookStarts[id] > m.index) bookStarts[id] = m.index + 1
    }
  }
  const order = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
  const books = {}
  for (let i = 0; i < order.length; i++) {
    const id = order[i]
    const start = bookStarts[id]
    if (start == null) continue
    let end = raw.length
    for (let j = i + 1; j < order.length; j++) {
      if (bookStarts[order[j]] != null && bookStarts[order[j]] > start) {
        end = bookStarts[order[j]]
        break
      }
    }
    // also stop at NOTES / APPENDIX
    const stop = raw.slice(start, end).search(/\nNOTES\b|\nAPPENDIX\b|\nGLOSSARY\b/)
    if (stop > 200) end = start + stop
    books[id] = parasFrom(raw.slice(start, end))
  }
  return books
}

function jowettWork(filename, startMarker, endMarker) {
  const raw = stripPg(read(S(filename)))
  let body = raw
  const s = body.indexOf(startMarker)
  if (s >= 0) body = body.slice(s)
  if (endMarker) {
    const e = body.indexOf(endMarker, 100)
    if (e > 0) body = body.slice(0, e)
  }
  // drop gutenberg trailing
  const end = body.search(/\*\*\*\s*END OF/)
  if (end > 0) body = body.slice(0, end)
  return parasFrom(body)
}

function ciceroShuckburgh() {
  const html = read(S('cicero-shuckburgh.html'))
  function extract(anchorStart, anchorEnd) {
    const s = html.indexOf(anchorStart)
    if (s < 0) throw new Error(anchorStart)
    let chunk = html.slice(s)
    if (anchorEnd) {
      const e = chunk.indexOf(anchorEnd, 200)
      if (e > 0) chunk = chunk.slice(0, e)
    }
    chunk = chunk
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<sup[\s\S]*?<\/sup>/gi, '')
    const paras = []
    for (const part of chunk.split(/<\/p>/i)) {
      let t = part
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&mdash;/g, '—')
        .replace(/&#8212;/g, '—')
        .replace(/&#8217;/g, "'")
        .replace(/&#8220;/g, '"')
        .replace(/&#8221;/g, '"')
        .replace(/\s+/g, ' ')
        .trim()
      if (t.length < 60) continue
      if (/Project Gutenberg|START OF|END OF|Translated by|Contents|INTRODUCTORY/i.test(t) && t.length < 220)
        continue
      paras.push(t)
    }
    return paras
  }
  const friendship = extract('id="link2H_4_0002"', 'id="link2H_4_0003"')
  const oldAge = extract('id="link2H_4_0003"', '*** END OF')
  return { friendship, oldAge }
}

function stewartShortness() {
  const raw = read(S('seneca-stewart.txt'))
  const start = raw.indexOf('OF THE SHORTNESS OF LIFE.')
  if (start < 0) throw new Error('shortness')
  let body = raw.slice(start)
  // Próximo tratado no volume (depois da Brevidade)
  const end = body.search(/\nOF CONSOLATION\.|\nTO POLYBIUS\.|\nON CLEMENCY\.|\*\*\*\s*END OF/)
  if (end > 500) body = body.slice(0, end)
  body = body.replace(/\{[0-9]+\}/g, '')
  const sections = []
  const re = /\n([IVXLC]+)\.\s+/g
  const idxs = []
  let m
  while ((m = re.exec(body))) idxs.push({ id: m[1], index: m.index + 1 })
  for (let i = 0; i < idxs.length; i++) {
    const cur = idxs[i]
    const next = idxs[i + 1]
    const chunk = body.slice(cur.index, next ? next.index : body.length)
    const text = norm(chunk).replace(/\n/g, ' ').replace(/\s+/g, ' ').trim()
    if (text.length > 40) sections.push(text)
  }
  return sections
}

function ethicsChase() {
  const raw = stripPg(read(S('ethics-browne.txt'))).replace(/\r\n/g, '\n')
  const start = raw.indexOf('Every art, and every science reduced to a teachable form')
  if (start < 0) throw new Error('ethics start')
  const body = raw.slice(start)
  const b2 = body.indexOf('\nBOOK II\n')
  const b3 = body.indexOf('\nBOOK III\n')
  const b10 = body.indexOf('\nBOOK X\n')
  // notes later also say BOOK X — take first occurrence in body after a minimum offset
  let b10b = b10
  const b10notes = body.indexOf('\nBOOK X\n', b10 + 10)
  // Prefer the real book (before notes): Book X should be after Book IX and before notes
  const b9 = body.indexOf('\nBOOK IX\n')
  if (b9 > 0) {
    const cand = body.indexOf('\nBOOK X\n', b9)
    if (cand > 0) b10b = cand
  }
  const after10 = body.indexOf('\nBOOK X\n', b10b + 5)
  // end book X at notes/appendix-ish: next BOOK that is notes, or "APPENDIX", or second BOOK I in notes
  let b10end = body.length
  for (const marker of ['\nAPPENDIX', '\nNOTES', '\nBOOK I\n']) {
    const i = body.indexOf(marker, b10b + 100)
    // BOOK I in notes is near end — only if far after book X start
    if (i > b10b + 5000 && i < b10end) b10end = i
  }
  if (after10 > b10b + 5000 && after10 < b10end) b10end = after10
  const book1 = parasFrom(body.slice(0, b2 > 0 ? b2 : 25000))
  const book2 = parasFrom(body.slice(b2, b3 > b2 ? b3 : b2 + 30000))
  const book10 = parasFrom(body.slice(b10b, b10end))
  return { book1, book2, book10 }
}

function epicurusYonge() {
  const raw = read(S('epicurus-hicks.txt')).replace(/\r\n/g, '\n')
  const start = raw.search(/EPICURUS TO MENŒCEUS, GREETING|EPICURUS TO MENOECEUS/i)
  if (start < 0) throw new Error('meneceu')
  let body = raw.slice(start)
  // Fim da carta: volta a narrativa de Diógenes Laércio
  const end = body.search(
    /These are his sentiments about the things which concern the life of man|\nXXVIII\. Now, he differs|\nXXVII\./,
  )
  if (end > 500) body = body.slice(0, end)
  else body = body.slice(0, 12000)
  return parasFrom(body)
}

function lucretiusLeonard() {
  const raw = stripPg(read(S('lucretius-leonard.txt')))
  const b1 = raw.indexOf('BOOK I')
  const b2 = raw.indexOf('BOOK II')
  const b3 = raw.indexOf('BOOK III')
  const b4 = raw.indexOf('BOOK IV')
  // atoms: from Book I after proem - take from "I order thee" or first physics section
  // Use a stretch of Book I physics + Book III death
  let book1 = raw.slice(b1, b2)
  // skip long Venus proem somewhat: start near atoms discussion
  const atoms = book1.search(/Meantime, when once we know from void/i)
  const alt = book1.search(/But now, to resume the thread/i)
  const cut = atoms > 0 ? atoms : alt > 0 ? alt : Math.floor(book1.length * 0.25)
  book1 = book1.slice(cut)
  const book3 = raw.slice(b3, b4)
  const death = book3.search(/Death, then, is naught to us/i)
  const deathAlt = book3.search(/Nil igitur|is nothing to us|nothing to us, you must know/i)
  let deathPart = book3
  if (death > 0) deathPart = book3.slice(death)
  else if (deathAlt > 0) deathPart = book3.slice(deathAlt)
  else {
    // take later half of book III
    deathPart = book3.slice(Math.floor(book3.length * 0.45))
  }
  return { atoms: parasFrom(book1).slice(0, 12), death: parasFrom(deathPart).slice(0, 12) }
}

// --- build ---
const exports = {
  'epicteto-manual.ts': 'epictetoManual',
  'marco-aurelio-meditacoes.ts': 'marcoAurelioMeditacoes',
  'seneca-cartas.ts': 'senecaCartas',
  'seneca-brevidade.ts': 'senecaBrevidade',
  'cicero-amizade-velhice.ts': 'ciceroAmizadeVelhice',
  'platao-apologia.ts': 'plataoApologia',
  'platao-criton.ts': 'plataoCriton',
  'platao-fedon.ts': 'plataoFedon',
  'platao-banquete.ts': 'plataoBanquete',
  'aristoteles-etica.ts': 'aristotelesEtica',
  'epicuro-meneceu.ts': 'epicuroMeneceu',
  'lucrecio-natureza.ts': 'lucrecioNatureza',
}

const noteEn = (detail) =>
  `Texto em inglês, tradução em domínio público (EUA). Sem paráfrase. ${detail} Detalhes em FONTES.txt.`

const notePtAttempt = (detail) =>
  `Texto em inglês (domínio público). Tradução portuguesa histórica de Antônio de Sousa (1785) existe, mas o OCR da edição anotada mistura escolios ao texto; não foi usada para não inventar. ${detail} Ver FONTES.txt.`

// 1) Epicteto — Higginson
{
  const meta = loadMeta('epicteto-manual.ts')
  const ch = higginsonChapters()
  // Map common chapter ids I..LIII style used by Higginson (1-53)
  const ids = ch.map((c) => c.id)
  console.log('higginson chapters', ids.slice(0, 20).join(','), '... total', ids.length)
  const take = (list) =>
    list.map((id) => {
      const hit = ch.find((c) => c.id === id)
      if (!hit) throw new Error(`ench ${id}`)
      return hit.text
    })
  // Higginson uses I, II, III... — pick ranges matching passage titles
  const roman = [
    'I',
    'II',
    'III',
    'IV',
    'V',
    'VI',
    'VII',
    'VIII',
    'IX',
    'X',
    'XI',
    'XII',
    'XIII',
    'XIV',
    'XV',
    'XVI',
    'XVII',
    'XVIII',
    'XIX',
    'XX',
    'XXI',
    'XXII',
    'XXIII',
    'XXIV',
    'XXV',
    'XXVI',
    'XXVII',
    'XXVIII',
    'XXIX',
    'XXX',
    'XXXI',
    'XXXII',
    'XXXIII',
    'XXXIV',
    'XXXV',
    'XXXVI',
    'XXXVII',
    'XXXVIII',
    'XXXIX',
    'XL',
    'XLI',
    'XLII',
    'XLIII',
    'XLIV',
    'XLV',
    'XLVI',
    'XLVII',
    'XLVIII',
    'XLIX',
    'L',
    'LI',
    'LII',
    'LIII',
  ]
  const available = roman.filter((r) => ch.some((c) => c.id === r))
  const p1 = take(available.filter((r) => ['I', 'II', 'III', 'IV', 'V'].includes(r)))
  const p2 = take(available.filter((r) => ['VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'].includes(r)))
  const p3 = take(
    available.filter((r) =>
      ['XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX'].includes(
        r,
      ),
    ),
  )
  const p4ids = available.filter((r) => {
    const n = roman.indexOf(r)
    return n >= roman.indexOf('XXX')
  })
  const p4 = take(p4ids.slice(0, 20))
  writeWork(
    meta,
    notePtAttempt('Tradutor: Thomas Wentworth Higginson (1865; ed. Library of Liberal Arts). Project Gutenberg eBook 45109.'),
    [p1, p2, p3, p4],
    exports['epicteto-manual.ts'],
  )
}

// 2) Marco Aurelio — Long
{
  const meta = loadMeta('marco-aurelio-meditacoes.ts')
  const books = longBooks()
  console.log('long books', Object.keys(books), Object.fromEntries(Object.entries(books).map(([k, v]) => [k, v.length])))
  writeWork(
    meta,
    noteEn('Tradutor: George Long (1862). Project Gutenberg eBook 15877.'),
    [
      books.II.slice(0, 8),
      books.IV.slice(0, 10),
      books.V.slice(0, 10),
      books.VII.slice(0, 10),
    ],
    exports['marco-aurelio-meditacoes.ts'],
  )
}

// 3) Seneca Cartas — Gummere (Wikisource text = Loeb/Gummere wording)
{
  const meta = loadMeta('seneca-cartas.ts')
  const letters = [1, 2, 12, 47, 70].map(extractWsLetter)
  writeWork(
    meta,
    noteEn(
      'Tradutor: Richard Mott Gummere (Loeb, 1917–25). Texto da tradução conforme Wikisource/Loeb (mesmo teor do PDF Archive.org Ad Lucilium). Original latino PD. AVISO BR: Gummere faleceu em 1969 — direitos do tradutor no Brasil podem vigorar até ~2040; nos EUA a tradução consta como PD. Alternativa: adiar esta obra ou usar só o latim.',
    ),
    letters,
    exports['seneca-cartas.ts'],
  )
}

// 4) Seneca Brevidade — Stewart
{
  const meta = loadMeta('seneca-brevidade.ts')
  const sections = stewartShortness()
  // 20 sections typically — group into 3 passages
  const a = sections.slice(0, 7)
  const b = sections.slice(7, 14)
  const c = sections.slice(14)
  writeWork(
    meta,
    noteEn('Tradutor: Aubrey Stewart (1889). Project Gutenberg: Minor Dialogues (Of the Shortness of Life).'),
    [a, b, c],
    exports['seneca-brevidade.ts'],
  )
}

// 5) Cicero
{
  const meta = loadMeta('cicero-amizade-velhice.ts')
  const { friendship, oldAge } = ciceroShuckburgh()
  const f1 = friendship.slice(0, Math.ceil(friendship.length / 2))
  const f2 = friendship.slice(Math.ceil(friendship.length / 2))
  const o1 = oldAge.slice(0, Math.ceil(oldAge.length / 2))
  const o2 = oldAge.slice(Math.ceil(oldAge.length / 2))
  writeWork(
    meta,
    noteEn('Tradutor: E. S. Shuckburgh. Project Gutenberg: Treatises on Friendship and Old Age.'),
    [f1.slice(0, 8), f2.slice(0, 8), o1.slice(0, 8), o2.slice(0, 8)],
    exports['cicero-amizade-velhice.ts'],
  )
}

// 6-9) Plato Jowett
{
  const apo = loadMeta('platao-apologia.ts')
  const crit = loadMeta('platao-criton.ts')
  const fed = loadMeta('platao-fedon.ts')
  const ban = loadMeta('platao-banquete.ts')

  const apology = jowettWork('apology-jowett.txt', 'How you, O Athenians', null)
  // if start missing try alternate
  const apologyParas =
    apology.length > 3
      ? apology
      : parasFrom(stripPg(read(S('apology-jowett.txt'))).split('*** START')[0] || stripPg(read(S('apology-jowett.txt'))))

  let apoParas = jowettWork('apology-jowett.txt', 'How you, O Athenians', '*** END')
  if (apoParas.length < 5) {
    const raw = stripPg(read(S('apology-jowett.txt')))
    const s = raw.search(/How you, O Athenians|I will begin|What do the parties/)
    apoParas = parasFrom(raw.slice(s >= 0 ? s : 0))
  }
  // Cortar a Apologia inteira em 3 trechos consecutivos (sem reescrever)
  const apoChunks = chunkParas(apoParas, 9000)
  while (apoChunks.length < 3) apoChunks.push(apoChunks.at(-1) || apoParas.slice(0, 1))
  writeWork(
    apo,
    noteEn('Tradutor: Benjamin Jowett. Project Gutenberg eBook 1656 (Apology).'),
    [apoChunks[0], apoChunks[1], apoChunks.slice(2).flat().slice(0, 12)],
    exports['platao-apologia.ts'],
  )

  let critParas = parasFrom(stripPg(read(S('crito-jowett.txt'))))
  const critStart = critParas.findIndex((p) => /Why have you come|SOCRATES:|PERSONS OF THE DIALOGUE/i.test(p))
  if (critStart >= 0) critParas = critParas.slice(critStart)
  const critChunks = chunkParas(critParas, 10000)
  writeWork(
    crit,
    noteEn('Tradutor: Benjamin Jowett. Project Gutenberg eBook 1657 (Crito).'),
    [critChunks[0] || critParas.slice(0, 8), critChunks[1] || critParas.slice(8)],
    exports['platao-criton.ts'],
  )

  let fedParas = parasFrom(stripPg(read(S('phaedo-jowett.txt'))))
  const fedStart = fedParas.findIndex((p) => /Were you yourself|PHAEDO|Echecrates/i.test(p))
  if (fedStart >= 0) fedParas = fedParas.slice(fedStart)
  const fn = fedParas.length
  const fedA = fedParas.slice(Math.floor(fn * 0.2), Math.floor(fn * 0.55))
  const fedB = fedParas.slice(Math.floor(fn * 0.75))
  writeWork(
    fed,
    noteEn('Tradutor: Benjamin Jowett. Project Gutenberg eBook 1658 (Phaedo).'),
    [
      (fedA.length ? fedA : fedParas.slice(0, 12)).slice(0, 16),
      (fedB.length ? fedB : fedParas.slice(-12)).slice(0, 16),
    ],
    exports['platao-fedon.ts'],
  )

  let banParas = parasFrom(stripPg(read(S('symposium-jowett.txt'))))
  const diotima = banParas.findIndex((p) => /Diotima|And now, taking/i.test(p))
  if (diotima >= 0) banParas = banParas.slice(diotima)
  const bn = banParas.length
  writeWork(
    ban,
    noteEn('Tradutor: Benjamin Jowett. Project Gutenberg (Symposium).'),
    [banParas.slice(0, Math.ceil(bn / 2)).slice(0, 12), banParas.slice(Math.ceil(bn / 2)).slice(0, 12)],
    exports['platao-banquete.ts'],
  )
}

// 10) Aristotle Chase
{
  const meta = loadMeta('aristoteles-etica.ts')
  const { book1, book2, book10 } = ethicsChase()
  writeWork(
    meta,
    noteEn('Tradutor: D. P. Chase. Project Gutenberg eBook 8438 (Nicomachean Ethics).'),
    [book1.slice(0, 12), book2.slice(0, 12), book10.slice(0, 12)],
    exports['aristoteles-etica.ts'],
  )
}

// 11) Epicurus Yonge
{
  const meta = loadMeta('epicuro-meneceu.ts')
  const paras = epicurusYonge()
  writeWork(
    meta,
    noteEn(
      'Tradutor: Charles Duke Yonge (Diogenes Laertius, Lives). Project Gutenberg eBook 57342. Trecho: carta a Meneceu.',
    ),
    [paras],
    exports['epicuro-meneceu.ts'],
  )
}

// 12) Lucretius Leonard
{
  const meta = loadMeta('lucrecio-natureza.ts')
  const { atoms, death } = lucretiusLeonard()
  writeWork(
    meta,
    noteEn('Tradutor: William Ellery Leonard (1916). Project Gutenberg eBook 785 (Of the Nature of Things).'),
    [atoms, death],
    exports['lucrecio-natureza.ts'],
  )
}

console.log('OK all works')
