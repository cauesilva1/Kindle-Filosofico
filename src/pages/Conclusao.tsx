import { Link, useParams } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassage,
  getWork,
  nextPassage,
} from '../content/trail'
import { BackHeader, BtnLink, ProgressBar } from '../components/ui'
import { getTrailProgress, getStudyDayCount } from '../lib/storage'
import { computeStreak } from '../lib/streak'

export function Conclusao() {
  const { passageId = '' } = useParams()
  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const next = passage ? nextPassage(passage.id) : undefined
  const progress = getTrailProgress()
  const streak = computeStreak()
  const pages = progress.completedPassageIds.length
  const days = getStudyDayCount()

  if (!passage || !work || !author) {
    return (
      <div>
        <BackHeader title="Conclusão" to="/" />
        <p className="text-[var(--ink-muted)]">Trecho não encontrado.</p>
      </div>
    )
  }

  return (
    <div className="space-y-5 pb-28">
      <BackHeader title="Conclusão" to="/" />
      <header className="space-y-2 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Trecho concluído
        </p>
        <h1 className="screen-title">{passage.title}</h1>
        <p className="text-[var(--ink-muted)]">
          {author.name} — {work.title}
        </p>
      </header>

      <div className="card space-y-3 text-center">
        <p className="text-sm text-[var(--ink-muted)]">Páginas / trechos feitos</p>
        <p className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
          {pages}
        </p>
        <ProgressBar value={pages / ALL_PASSAGES.length} />
        <div className="flex justify-center gap-6 pt-2">
          <div>
            <p className="text-2xl font-bold">{streak.current || days}</p>
            <p className="text-xs text-[var(--ink-muted)]">dias seguidos</p>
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
          <BtnLink to={`/leitura/${next.id}`} variant="primary">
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
