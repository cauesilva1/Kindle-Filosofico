/**
 * Persistência local (localStorage).
 * Chaves versionadas para que atualizações do app não apaguem dados.
 * Nunca limpar sem confirmação explícita do usuário.
 *
 * Chaves da Fase 1 preservadas:
 * estudo.v1.theme | fontSize | readingPosition | studyDays | lastOpenedPassage
 */

import { ALL_PASSAGES } from '../content/trail'
import { normalizeLessonStep } from './lessonFlow'

const PREFIX = 'estudo.v1'

export const storageKeys = {
  theme: `${PREFIX}.theme`,
  fontSize: `${PREFIX}.fontSize`,
  readingPosition: `${PREFIX}.readingPosition`,
  studyDays: `${PREFIX}.studyDays`,
  lastOpenedPassage: `${PREFIX}.lastOpenedPassage`,
  // Novas (Fases 2+)
  audioPosition: `${PREFIX}.audioPosition`,
  speechSentence: `${PREFIX}.speechSentence`,
  answers: `${PREFIX}.answers`,
  highlights: `${PREFIX}.highlights`,
  reviewCards: `${PREFIX}.reviewCards`,
  trailProgress: `${PREFIX}.trailProgress`,
  audioSpeed: `${PREFIX}.audioSpeed`,
  streak: `${PREFIX}.streak`,
  reminderHours: `${PREFIX}.reminderHours`,
  /** Onboarding ponto zero — não apaga progresso ao mudar. */
  onboardingDone: `${PREFIX}.onboardingDone`,
  lessonStep: `${PREFIX}.lessonStep`,
} as const

export function isOnboardingDone(): boolean {
  return loadJson<boolean>(storageKeys.onboardingDone, false)
}

export function setOnboardingDone(done = true): void {
  saveJson(storageKeys.onboardingDone, done)
}

export type LessonStepId =
  | 'antes'
  | 'ouvir'
  | 'ler'
  | 'depois'
  | 'conclusao'

export function getLessonStep(passageId: string): LessonStepId {
  const all = loadJson<Record<string, LessonStepId>>(storageKeys.lessonStep, {})
  const raw = all[passageId] ?? 'antes'
  const normalized = normalizeLessonStep(raw)
  if (normalized !== raw) {
    all[passageId] = normalized
    saveJson(storageKeys.lessonStep, all)
  }
  return normalized
}

export function setLessonStep(passageId: string, step: LessonStepId): void {
  const all = loadJson<Record<string, LessonStepId>>(storageKeys.lessonStep, {})
  all[passageId] = normalizeLessonStep(step)
  saveJson(storageKeys.lessonStep, all)
}

/** Migra todas as etapas Ouvir → Ler (áudio off). Não toca caderno/progresso. */
export function migrateLessonStepsOffAudio(): void {
  const all = loadJson<Record<string, LessonStepId>>(storageKeys.lessonStep, {})
  let changed = false
  for (const [id, step] of Object.entries(all)) {
    const next = normalizeLessonStep(step)
    if (next !== step) {
      all[id] = next
      changed = true
    }
  }
  if (changed) saveJson(storageKeys.lessonStep, all)
}

/** Etapas realmente concluídas (não só visitadas). */
export type LessonDoneFlags = {
  antes?: boolean
  /** antes pulada sem resposta */
  antesSkipped?: boolean
  ouvir?: boolean
  ler?: boolean
  depois?: boolean
  /** depois pulada sem resposta */
  depoisSkipped?: boolean
  conclusao?: boolean
}

const LESSON_DONE_KEY = `${PREFIX}.lessonDone`

export function getLessonDone(passageId: string): LessonDoneFlags {
  const all = loadJson<Record<string, LessonDoneFlags>>(LESSON_DONE_KEY, {})
  return all[passageId] ?? {}
}

export function patchLessonDone(
  passageId: string,
  patch: Partial<LessonDoneFlags>,
): LessonDoneFlags {
  const all = loadJson<Record<string, LessonDoneFlags>>(LESSON_DONE_KEY, {})
  const next = { ...(all[passageId] ?? {}), ...patch }
  all[passageId] = next
  saveJson(LESSON_DONE_KEY, all)
  return next
}

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveJson(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export type ReadingPosition = {
  passageId: string
  scrollRatio: number
  updatedAt: string
}

export function getReadingPosition(passageId: string): ReadingPosition | null {
  const all = loadJson<Record<string, ReadingPosition>>(
    storageKeys.readingPosition,
    {},
  )
  return all[passageId] ?? null
}

export function setReadingPosition(
  passageId: string,
  scrollRatio: number,
): void {
  const all = loadJson<Record<string, ReadingPosition>>(
    storageKeys.readingPosition,
    {},
  )
  all[passageId] = {
    passageId,
    scrollRatio: Math.min(1, Math.max(0, scrollRatio)),
    updatedAt: new Date().toISOString(),
  }
  saveJson(storageKeys.readingPosition, all)
  saveJson(storageKeys.lastOpenedPassage, passageId)
}

export type AudioPosition = {
  passageId: string
  /** Segundos no arquivo de áudio. */
  seconds: number
  updatedAt: string
}

export function getAudioPosition(passageId: string): AudioPosition | null {
  const all = loadJson<Record<string, AudioPosition>>(
    storageKeys.audioPosition,
    {},
  )
  return all[passageId] ?? null
}

export function setAudioPosition(passageId: string, seconds: number): void {
  const all = loadJson<Record<string, AudioPosition>>(
    storageKeys.audioPosition,
    {},
  )
  all[passageId] = {
    passageId,
    seconds: Math.max(0, seconds),
    updatedAt: new Date().toISOString(),
  }
  saveJson(storageKeys.audioPosition, all)
}

export type SpeechSentencePos = {
  passageId: string
  sentenceIndex: number
  updatedAt: string
}

export function getSpeechSentence(passageId: string): number {
  const all = loadJson<Record<string, SpeechSentencePos>>(
    storageKeys.speechSentence,
    {},
  )
  return all[passageId]?.sentenceIndex ?? 0
}

export function setSpeechSentence(
  passageId: string,
  sentenceIndex: number,
): void {
  const all = loadJson<Record<string, SpeechSentencePos>>(
    storageKeys.speechSentence,
    {},
  )
  all[passageId] = {
    passageId,
    sentenceIndex,
    updatedAt: new Date().toISOString(),
  }
  saveJson(storageKeys.speechSentence, all)
}

export function getAudioSpeed(): number {
  return loadJson<number>(storageKeys.audioSpeed, 1)
}

export function setAudioSpeed(rate: number): void {
  saveJson(storageKeys.audioSpeed, rate)
}

export type Answer = {
  id: string
  passageId: string
  workTitle: string
  author: string
  kind: 'before' | 'after'
  question: string
  text: string
  createdAt: string
  updatedAt: string
}

export type Highlight = {
  id: string
  passageId: string
  workTitle: string
  author: string
  excerpt: string
  note: string
  createdAt: string
}

export function getAnswers(): Answer[] {
  return loadJson<Answer[]>(storageKeys.answers, [])
}

export function upsertAnswer(
  input: Omit<Answer, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
): Answer {
  const list = getAnswers()
  const now = new Date().toISOString()
  const existing = list.find(
    (a) => a.passageId === input.passageId && a.kind === input.kind,
  )
  if (existing) {
    existing.text = input.text
    existing.question = input.question
    existing.updatedAt = now
    saveJson(storageKeys.answers, list)
    return existing
  }
  const created: Answer = {
    id: input.id ?? `ans-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    passageId: input.passageId,
    workTitle: input.workTitle,
    author: input.author,
    kind: input.kind,
    question: input.question,
    text: input.text,
    createdAt: now,
    updatedAt: now,
  }
  list.push(created)
  saveJson(storageKeys.answers, list)
  return created
}

export function getAnswer(
  passageId: string,
  kind: 'before' | 'after',
): Answer | undefined {
  return getAnswers().find((a) => a.passageId === passageId && a.kind === kind)
}

export function getHighlights(): Highlight[] {
  return loadJson<Highlight[]>(storageKeys.highlights, [])
}

export function addHighlight(
  input: Omit<Highlight, 'id' | 'createdAt'>,
): Highlight {
  const list = getHighlights()
  const created: Highlight = {
    ...input,
    id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  }
  list.unshift(created)
  saveJson(storageKeys.highlights, list)
  return created
}

export type ReviewCard = {
  id: string
  sourceType: 'answer' | 'highlight'
  sourceId: string
  passageId: string
  title: string
  body: string
  prompt: string
  /** Intervalo atual em dias na sequência 1, 3, 7, 30 */
  intervalIndex: number
  dueAt: string
  createdAt: string
}

const INTERVALS_DAYS = [1, 3, 7, 30]

export function getReviewCards(): ReviewCard[] {
  return loadJson<ReviewCard[]>(storageKeys.reviewCards, [])
}

export function ensureReviewCardForSource(input: {
  sourceType: 'answer' | 'highlight'
  sourceId: string
  passageId: string
  title: string
  body: string
  prompt: string
}): void {
  const cards = getReviewCards()
  if (cards.some((c) => c.sourceId === input.sourceId)) return
  const now = new Date()
  const due = new Date(now)
  due.setDate(due.getDate() + INTERVALS_DAYS[0])
  cards.push({
    id: `rv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...input,
    intervalIndex: 0,
    dueAt: due.toISOString(),
    createdAt: now.toISOString(),
  })
  saveJson(storageKeys.reviewCards, cards)
}

export function getDueReviewCards(now = new Date()): ReviewCard[] {
  const t = now.toISOString()
  return getReviewCards()
    .filter((c) => c.dueAt <= t)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt))
}

export function reviewRemembered(cardId: string, remembered: boolean): void {
  const cards = getReviewCards()
  const card = cards.find((c) => c.id === cardId)
  if (!card) return
  const now = new Date()
  if (remembered) {
    card.intervalIndex = Math.min(
      card.intervalIndex + 1,
      INTERVALS_DAYS.length - 1,
    )
  } else {
    card.intervalIndex = 0
  }
  const due = new Date(now)
  due.setDate(due.getDate() + INTERVALS_DAYS[card.intervalIndex])
  card.dueAt = due.toISOString()
  saveJson(storageKeys.reviewCards, cards)
}

export type TrailProgress = {
  currentPassageId: string
  completedPassageIds: string[]
}

const DEFAULT_FIRST_PASSAGE = 'pre-socraticos-contexto-p01'

/**
 * Regra dura: atual = primeiro trecho incompleto na ordem da trilha.
 * Corrige estados travados (ex.: VI–XV atual com I–V incompleto).
 * Não apaga caderno, respostas nem revisões.
 */
export function reconcileTrailProgress(
  raw?: TrailProgress,
): TrailProgress {
  const ids = new Set(ALL_PASSAGES.map((p) => p.id))
  const base =
    raw ??
    loadJson<TrailProgress>(storageKeys.trailProgress, {
      currentPassageId: DEFAULT_FIRST_PASSAGE,
      completedPassageIds: [],
    })
  const completed = base.completedPassageIds.filter((id) => ids.has(id))
  const firstIncomplete =
    ALL_PASSAGES.find((p) => !completed.includes(p.id))?.id ??
    ALL_PASSAGES[ALL_PASSAGES.length - 1]?.id ??
    DEFAULT_FIRST_PASSAGE
  const next: TrailProgress = {
    currentPassageId: firstIncomplete,
    completedPassageIds: completed,
  }
  const prev = loadJson<TrailProgress | null>(storageKeys.trailProgress, null)
  if (
    !prev ||
    prev.currentPassageId !== next.currentPassageId ||
    prev.completedPassageIds.length !== next.completedPassageIds.length ||
    prev.completedPassageIds.some((id, i) => id !== next.completedPassageIds[i])
  ) {
    saveJson(storageKeys.trailProgress, next)
  }
  return next
}

export function getTrailProgress(): TrailProgress {
  return reconcileTrailProgress()
}

export function setCurrentPassage(passageId: string): void {
  const p = getTrailProgress()
  // Só permite apontar para o primeiro incompleto ou um já concluído (rever)
  const completed = new Set(p.completedPassageIds)
  if (!completed.has(passageId) && passageId !== p.currentPassageId) {
    // ignora salto para incompleto futuro
    saveJson(storageKeys.lastOpenedPassage, p.currentPassageId)
    return
  }
  p.currentPassageId = completed.has(passageId)
    ? p.currentPassageId // ao rever, não muda o atual da trilha
    : passageId
  // Se pediu rever um feito, só atualiza lastOpened; atual permanece o incompleto
  if (completed.has(passageId)) {
    saveJson(storageKeys.lastOpenedPassage, passageId)
    return
  }
  saveJson(storageKeys.trailProgress, reconcileTrailProgress(p))
  saveJson(storageKeys.lastOpenedPassage, passageId)
}

export function markPassageCompleted(passageId: string): void {
  const p = getTrailProgress()
  if (!p.completedPassageIds.includes(passageId)) {
    p.completedPassageIds.push(passageId)
  }
  saveJson(storageKeys.trailProgress, reconcileTrailProgress(p))
}

/** Recomeça progresso/sequência. Caderno só se clearNotebook. */
export function resetProgress(opts: { clearNotebook: boolean }): void {
  saveJson(storageKeys.trailProgress, {
    currentPassageId: DEFAULT_FIRST_PASSAGE,
    completedPassageIds: [],
  })
  saveJson(storageKeys.lastOpenedPassage, DEFAULT_FIRST_PASSAGE)
  saveJson(storageKeys.studyDays, [])
  saveJson(storageKeys.streak, {
    studyDates: [],
    freezesUsedByWeek: {},
    freezeAvailable: false,
    freezeEarnedWeek: null,
    lastNagKey: null,
  })
  saveJson(storageKeys.readingPosition, {})
  saveJson(storageKeys.audioPosition, {})
  saveJson(storageKeys.speechSentence, {})
  saveJson(storageKeys.lessonStep, {})
  localStorage.removeItem(`${PREFIX}.lessonDone`)
  if (opts.clearNotebook) {
    saveJson(storageKeys.answers, [])
    saveJson(storageKeys.highlights, [])
    saveJson(storageKeys.reviewCards, [])
  }
}

export function getLastOpenedPassageId(): string | null {
  return loadJson<string | null>(storageKeys.lastOpenedPassage, null)
}

export function markStudiedToday(): number {
  const today = new Date().toISOString().slice(0, 10)
  const days = loadJson<string[]>(storageKeys.studyDays, [])
  if (!days.includes(today)) {
    days.push(today)
    saveJson(storageKeys.studyDays, days)
  }
  return days.length
}

export function getStudyDayCount(): number {
  return loadJson<string[]>(storageKeys.studyDays, []).length
}
