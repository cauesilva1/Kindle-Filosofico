import type { Passage, Work } from './types'
import { getAuthor } from './authors'
import { aristotelesEtica } from './works/aristoteles-etica'
import { ciceroAmizadeVelhice } from './works/cicero-amizade-velhice'
import { epicuroMeneceu } from './works/epicuro-meneceu'
import { epictetoManual } from './works/epicteto-manual'
import { lucrecioNatureza } from './works/lucrecio-natureza'
import { marcoAurelioMeditacoes } from './works/marco-aurelio-meditacoes'
import { plataoApologia } from './works/platao-apologia'
import { plataoBanquete } from './works/platao-banquete'
import { plataoCriton } from './works/platao-criton'
import { plataoFedon } from './works/platao-fedon'
import { preSocraticosContexto } from './works/pre-socraticos-contexto'
import { senecaBrevidade } from './works/seneca-brevidade'
import { senecaCartas } from './works/seneca-cartas'
import { sofistasContexto } from './works/sofistas-contexto'

const worksUnsorted: Work[] = [
  preSocraticosContexto,
  sofistasContexto,
  epictetoManual,
  marcoAurelioMeditacoes,
  senecaCartas,
  senecaBrevidade,
  ciceroAmizadeVelhice,
  plataoApologia,
  plataoCriton,
  plataoFedon,
  plataoBanquete,
  aristotelesEtica,
  epicuroMeneceu,
  lucrecioNatureza,
]

export const WORKS: Work[] = [...worksUnsorted].sort((a, b) => a.order - b.order)

export const ALL_PASSAGES: Passage[] = WORKS.flatMap((w) => w.passages)

const workById = Object.fromEntries(WORKS.map((w) => [w.id, w])) as Record<
  string,
  Work
>

const passageById = Object.fromEntries(
  ALL_PASSAGES.map((p) => [p.id, p]),
) as Record<string, Passage>

const passageIndexById = Object.fromEntries(
  ALL_PASSAGES.map((p, i) => [p.id, i]),
) as Record<string, number>

export function getWork(id: string): Work | undefined {
  return workById[id]
}

export function getPassage(id: string): Passage | undefined {
  return passageById[id]
}

export function getPassageIndex(id: string): number {
  const index = passageIndexById[id]
  return index === undefined ? -1 : index
}

export function nextPassage(id: string): Passage | undefined {
  const index = getPassageIndex(id)
  if (index < 0 || index >= ALL_PASSAGES.length - 1) return undefined
  return ALL_PASSAGES[index + 1]
}

export function prevPassage(id: string): Passage | undefined {
  const index = getPassageIndex(id)
  if (index <= 0) return undefined
  return ALL_PASSAGES[index - 1]
}

export function getWorkForPassage(passageId: string): Work | undefined {
  const p = getPassage(passageId)
  return p ? getWork(p.workId) : undefined
}

export function passageMeta(passageId: string) {
  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const index = getPassageIndex(passageId)
  return { passage, work, author, index }
}

export function passagePlainText(passage: Passage): string {
  return passage.paragraphs.join('\n\n')
}

export function audioUrlFor(passageId: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}audio/${passageId}.m4a`
}

export { getAuthor }
