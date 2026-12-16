export type AuthorId =
  | 'epicteto'
  | 'marco-aurelio'
  | 'seneca'
  | 'cicero'
  | 'platao'
  | 'aristoteles'
  | 'epicuro'
  | 'lucrecio'

export type Author = {
  id: AuthorId
  name: string
  lived: string
  question: string
  before: string
  after: string
  influencedBy: AuthorId[]
  disagreedWith: AuthorId[]
  yearApprox: number
}

export type Passage = {
  id: string
  workId: string
  title: string
  estimatedMinutes: number
  paragraphs: string[]
  questionBefore: string
  questionAfter: string
  /** Contexto extra (ex.: Nietzsche); opcional. */
  contextBefore?: string
}

export type Work = {
  id: string
  authorId: AuthorId
  title: string
  trail: 1 | 2
  order: number
  sourceNote: string
  passages: Passage[]
}

export type TrailProgress = {
  /** Índice global do trecho atual na trilha ordenada. */
  currentPassageIndex: number
  completedPassageIds: string[]
}
