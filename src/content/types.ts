export type AuthorId =
  | "pre-socraticos"
  | "sofistas"
  | "epicteto"
  | "marco-aurelio"
  | "seneca"
  | "cicero"
  | "platao"
  | "aristoteles"
  | "epicuro"
  | "lucrecio";

export type Author = {
  id: AuthorId;
  name: string;
  lived: string;
  question: string;
  before: string;
  after: string;
  influencedBy: AuthorId[];
  disagreedWith: AuthorId[];
  yearApprox: number;
};

export type Passage = {
  id: string;
  workId: string;
  title: string;
  estimatedMinutes: number;
  paragraphs: string[];
  questionBefore: string;
  questionAfter: string;
  /** Aviso de excerto / contexto (não vai para o áudio). */
  contextBefore?: string;
  /** Notas do tradutor/editor fora do texto de leitura e do áudio. */
  translatorNotes?: string;
  /** Nó de contexto (não obra original completa). */
  isContext?: boolean;
  /** Rótulo curto no caminho (evita cortar palavra). */
  shortLabel?: string;
};

export type Work = {
  id: string;
  authorId: AuthorId;
  title: string;
  trail: 1 | 2;
  order: number;
  sourceNote: string;
  passages: Passage[];
};

export type TrailProgress = {
  /** Índice global do trecho atual na trilha ordenada. */
  currentPassageIndex: number;
  completedPassageIds: string[];
};
