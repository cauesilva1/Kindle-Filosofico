/**
 * Gera áudio de cada trecho no Mac com voz gratuita do sistema.
 *
 * Voz padrão: Luciana (pt_BR) via `say`.
 * Alternativas gratuitas: `ESTUDO_VOICE=Joana` (pt_PT) ou outras de `say -v '?'`.
 *
 * Pipeline: texto → AIFF (say) → M4A AAC mono ~40 kbps (afconvert).
 *
 * Uso:
 *   npm run audio
 *   npm run audio -- --only=epicteto-enchiridion-i-v
 */

import { spawnSync } from 'node:child_process'
import {
  mkdirSync,
  writeFileSync,
  readFileSync,
  unlinkSync,
  readdirSync,
  statSync,
} from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const outDir = join(root, 'public', 'audio')
const tmpDir = join(root, '.audio-tmp')
const VOICE = process.env.ESTUDO_VOICE || 'Luciana'
const BITRATE = 40000

mkdirSync(outDir, { recursive: true })
mkdirSync(tmpDir, { recursive: true })

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', ...opts })
  if (r.status !== 0) {
    throw new Error(
      `${cmd} ${args.join(' ')} failed:\n${r.stderr || r.stdout}`,
    )
  }
  return r
}

function loadPassages() {
  run('npx', ['tsx', 'scripts/dump-passages.ts'], { cwd: root })
  return JSON.parse(readFileSync(join(tmpDir, 'passages.json'), 'utf8'))
}

function generateOne(row) {
  const aiff = join(tmpDir, `${row.id}.aiff`)
  const m4a = join(outDir, `${row.id}.m4a`)
  const txt = join(tmpDir, `${row.id}.txt`)
  writeFileSync(txt, row.text, 'utf8')

  console.log(`→ ${row.id} (${row.author})`)
  run('say', ['-v', VOICE, '-f', txt, '-o', aiff])
  run('afconvert', [
    aiff,
    '-o',
    m4a,
    '-f',
    'm4af',
    '-d',
    'aac ',
    '-b',
    String(BITRATE),
    '-c',
    '1',
  ])
  try {
    unlinkSync(aiff)
    unlinkSync(txt)
  } catch {
    /* ignore */
  }
  const bytes = statSync(m4a).size
  console.log(`  ${(bytes / 1024).toFixed(1)} KB`)
  return bytes
}

function summarize() {
  const files = readdirSync(outDir).filter((f) => f.endsWith('.m4a'))
  let total = 0
  for (const f of files) total += statSync(join(outDir, f)).size
  const manifest = {
    voice: VOICE,
    bitrateTarget: BITRATE,
    count: files.length,
    totalBytes: total,
    totalMB: Number((total / (1024 * 1024)).toFixed(2)),
    generatedAt: new Date().toISOString(),
    files: files.sort(),
  }
  writeFileSync(
    join(outDir, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
  )
  console.log('\n=== Resumo ===')
  console.log(`Arquivos: ${manifest.count}`)
  console.log(`Total: ${manifest.totalMB} MB (${total} bytes)`)
  console.log(`Voz: ${VOICE} · alvo ~${BITRATE / 1000} kbps mono AAC`)
  return manifest
}

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7)
const passages = loadPassages()
const list = only ? passages.filter((p) => p.id === only) : passages

if (list.length === 0) {
  console.error('Nenhuma passagem encontrada.')
  process.exit(1)
}

let ok = 0
for (const row of list) {
  try {
    generateOne(row)
    ok++
  } catch (err) {
    console.error(`Falha em ${row.id}:`, err.message || err)
  }
}

summarize()
console.log(`Gerados com sucesso: ${ok}/${list.length}`)
