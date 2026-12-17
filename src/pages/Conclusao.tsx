import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassage,
  getWork,
  nextPassage,
  WORKS,
} from '../content/trail'
import { BackHeader, BtnLink, ProgressBar } from '../components/ui'
import { getTrailProgress, getStudyDayCount } from '../lib/storage'
import { computeStreak } from '../lib/streak'

export function Conclusao() {
  const { passageId = '' } = useParams()
  const location = useLocation()
  const from =
    (location.state as { from?: string } | null)?.from === '/trilha'
      ? '/trilha'
      : '/'
  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const next = passage ? nextPassage(passage.id) : undefined
  const progress = getTrailProgress()
  const streak = computeStreak()
  const pages = progress.completedPassageIds.length
  const days = getStudyDayCount()
  const trailWorks = WORKS.filter((w) => w.trail === (work?.trail ?? 1))
  const trailPassages = trailWorks.flatMap((w) => w.passages)
  const doneInTrail = trailPassages.filter((p) =>
    progress.completedPassageIds.includes(p.id),
  ).length

  if (!passage || !work || !author) {
    return (
      <div>
        <BackHeader title="Conclusão" to="/" />
        <p className="text-[var(--ink-muted)]">Trecho não encontrado.</p>
      </div>
    )
  }

  return (
    <div className="space-y-5 lesson-pad">
      <BackHeader title="Conclusão" to={from} />
      <header className="space-y-2 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Trecho concluído
        </p>
        <h1 className="screen-title">{passage.title}</h1>
        <p className="text-[var(--ink-muted)]">
          {passage.isContext || work.title.includes(author.name)
            ? work.title
            : `${author.name} — ${work.title}`}
        </p>
      </header>

      <div className="card space-y-3 text-center">
        <p className="text-sm text-[var(--ink-muted)]">Trechos feitos</p>
        <p
          className="text-3xl font-bold"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {pages}
        </p>
        <ProgressBar value={pages / ALL_PASSAGES.length} />
        <p className="text-sm text-[var(--ink-muted)]">
          Trilha {work.trail}: {doneInTrail}/{trailPassages.length} · Total:{' '}
          {pages}/{ALL_PASSAGES.length}
        </p>
        <div className="flex justify-center gap-6 pt-2">
          <div>
            <p className="text-2xl font-bold">{streak.current || days}</p>
            <p className="text-xs text-[var(--ink-muted)]">sequência</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{days}</p>
            <p className="text-xs text-[var(--ink-muted)]">dias de estudo</p>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-[var(--ink-muted)]">
        Sem confete — só o próximo nó do caminho.
      </p>

      {next ? (
        <div className="btn-fixed-wrap btn-fixed-alone">
          <BtnLink
            to={`/leitura/${next.id}`}
            variant="primary"
          >
            Próximo nó
          </BtnLink>
        </div>
      ) : (
        <div className="btn-fixed-wrap btn-fixed-alone">
          <Link to="/" className="btn btn-primary">
            Voltar ao caminho
          </Link>
        </div>
      )}
    </div>
  )
}
