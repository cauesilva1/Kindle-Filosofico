import { Link } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getPassage,
  getWork,
  getAuthor,
  getPassageIndex,
} from '../content/trail'
import {
  getDueReviewCards,
  getReadingPosition,
  getStudyDayCount,
  getTrailProgress,
} from '../lib/storage'

function formatProgress(ratio: number | null): string {
  if (ratio == null || ratio < 0.02) return 'Ainda não iniciado'
  if (ratio > 0.95) return 'Quase no fim / concluído'
  return `${Math.round(ratio * 100)}% lido`
}

export function Hoje() {
  const progress = getTrailProgress()
  const passage =
    getPassage(progress.currentPassageId) ?? ALL_PASSAGES[0]
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const position = passage ? getReadingPosition(passage.id) : null
  const hasProgress = position != null && position.scrollRatio > 0.02
  const days = getStudyDayCount()
  const due = getDueReviewCards()
  const index = passage ? getPassageIndex(passage.id) : 0
  const remaining = Math.max(0, ALL_PASSAGES.length - index - 1)

  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <p className="text-sm tracking-wide text-[var(--ink-muted)]">Estudo</p>
        <h1
          className="text-3xl leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Hoje
        </h1>
        <p className="text-[var(--ink-muted)]">
          Sessão de cerca de {passage?.estimatedMinutes ?? 30} minutos.
        </p>
      </header>

      <section className="space-y-3 border-t border-[var(--border)] pt-6">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Sessão do dia
        </p>
        <h2
          className="text-xl leading-snug"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {author?.name} — {work?.title}
        </h2>
        <p className="text-[var(--ink-muted)]">{passage?.title}</p>
        <p className="text-sm text-[var(--ink-muted)]">
          Progresso: {formatProgress(position?.scrollRatio ?? null)}
        </p>
        <p className="text-sm text-[var(--ink-muted)]">
          Trecho {index + 1} de {ALL_PASSAGES.length} · faltam {remaining}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            to={`/perguntas/${passage?.id}?momento=antes`}
            className="inline-flex rounded-lg border border-[var(--border)] px-4 py-3 text-sm"
          >
            Pergunta antes
          </Link>
          <Link
            to={`/leitura/${passage?.id}`}
            className="inline-flex rounded-lg bg-[var(--accent)] px-5 py-3 text-[var(--bg)]"
          >
            {hasProgress ? 'Continuar de onde parou' : 'Começar a leitura'}
          </Link>
        </div>
      </section>

      {author && (
        <section className="space-y-3 border-t border-[var(--border)] pt-6">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Contexto rápido
          </p>
          <p>
            <span className="text-[var(--ink-muted)]">Quem:</span> {author.name}{' '}
            ({author.lived})
          </p>
          <p>
            <span className="text-[var(--ink-muted)]">Pergunta:</span>{' '}
            {author.question}
          </p>
          <Link
            to={`/trilha?autor=${author.id}`}
            className="text-sm text-[var(--accent)]"
          >
            Ver no mapa →
          </Link>
        </section>
      )}

      <section className="space-y-3 border-t border-[var(--border)] pt-6">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Revisões
        </p>
        {due.length === 0 ? (
          <p className="text-[var(--ink-muted)]">Nenhum cartão vencido hoje.</p>
        ) : (
          <>
            <p>{due.length} cartão(ões) para revisar.</p>
            <Link
              to="/revisao"
              className="inline-flex rounded-lg border border-[var(--border)] px-4 py-3 text-sm"
            >
              Abrir revisão do dia
            </Link>
          </>
        )}
      </section>

      {days > 0 && (
        <p className="text-sm text-[var(--ink-muted)]">Dias estudados: {days}</p>
      )}
    </div>
  )
}
