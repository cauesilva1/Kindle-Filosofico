import { getWorkContext } from '../content/workContext'
import type { Passage } from '../content/types'
import { Btn } from './ui'

export type NodeSheetInfo = {
  passageId: string
  title: string
  workTitle: string
  authorName: string
  workId: string
  isContext?: boolean
  estimatedMinutes: number
  questionBefore: string
  kind: 'done' | 'current' | 'locked' | 'review'
  schoolHint?: string
}

export function nodeSheetFromPassage(
  passage: Passage,
  meta: {
    workTitle: string
    authorName: string
    workId: string
    kind: NodeSheetInfo['kind']
    schoolHint?: string
  },
): NodeSheetInfo {
  return {
    passageId: passage.id,
    title: passage.title,
    workTitle: meta.workTitle,
    authorName: meta.authorName,
    workId: meta.workId,
    isContext: !!passage.isContext,
    estimatedMinutes: passage.estimatedMinutes,
    questionBefore: passage.questionBefore,
    kind: meta.kind,
    schoolHint: meta.schoolHint,
  }
}

export function NodeSheetBody({
  info,
  onStart,
}: {
  info: NodeSheetInfo
  onStart: () => void
}) {
  const ctx = getWorkContext(info.workId)
  const guide = ctx?.guideQuestion ?? info.questionBefore

  return (
    <div className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
        {info.isContext ? 'Contexto' : info.schoolHint ?? 'Texto'}
      </p>
      <h2
        className="text-xl leading-snug"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {info.title}
      </h2>
      <p className="text-sm text-[var(--ink-muted)]">
        {info.authorName}
        {info.workTitle !== info.title ? ` · ${info.workTitle}` : ''}
      </p>
      {info.isContext && (
        <p className="text-xs text-[var(--ink-muted)]">
          Não é obra original completa — contexto da cadeia.
        </p>
      )}
      <div className="card space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
          Pergunta guia
        </p>
        <p className="text-[0.95rem] leading-snug">{guide}</p>
      </div>
      <div className="node-sheet-stages">
        <span>Antes</span>
        <span aria-hidden>·</span>
        <span>Ler</span>
        <span aria-hidden>·</span>
        <span>Depois</span>
      </div>
      <p className="text-sm text-[var(--ink-muted)]">
        Cerca de {info.estimatedMinutes} min
      </p>
      {info.kind === 'locked' ? (
        <p className="text-sm text-[var(--ink-muted)]">
          Bloqueado — termine o passo atual antes.
        </p>
      ) : (
        <Btn variant="primary" onClick={onStart}>
          {info.kind === 'done' ? 'Rever' : 'Começar'}
        </Btn>
      )}
    </div>
  )
}
