import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassage,
  getWork,
  nextPassage,
} from '../content/trail'
import { BtnLink } from '../components/ui'
import {
  getAnswer,
  getStudyDayCount,
  getTrailProgress,
} from '../lib/storage'
import { computeStreak } from '../lib/streak'

function dayLabel(n: number): string {
  if (n === 1) return '1 dia'
  return `${n} dias`
}

function streakPhrase(n: number): string {
  return n === 1 ? '1 dia seguido' : `${n} dias seguidos`
}

export function Conclusao() {
  const { passageId = '' } = useParams()
  const location = useLocation()
  const fromState = (location.state as { from?: string } | null)?.from
  const backTo =
    fromState === '/mapa' ? '/mapa' : '/trilha'
  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const next = passage ? nextPassage(passage.id) : undefined
  const progress = getTrailProgress()
  const streak = computeStreak()
  const pages = progress.completedPassageIds.length
  const days = getStudyDayCount()
  const streakDays = streak.current || days
  const antes = passage ? getAnswer(passage.id, 'before') : undefined
  const depois = passage ? getAnswer(passage.id, 'after') : undefined

  if (!passage || !work || !author) {
    return (
      <div className="space-y-4 lesson-pad">
        <Link to="/trilha" className="btn btn-ghost sticky-back">
          ← Voltar
        </Link>
        <p className="text-[var(--ink-muted)]">Texto não encontrado.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 lesson-pad">
      <Link to={backTo} className="btn btn-ghost sticky-back">
        ← Voltar
      </Link>

      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Concluído
        </p>
        <h1 className="screen-title" style={{ fontSize: '1.55rem' }}>
          {passage.title}
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          {passage.isContext || work.title.includes(author.name)
            ? work.title
            : `${author.name} — ${work.title}`}
        </p>
      </header>

      <div className="card space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
          Suas respostas
        </p>
        <div className="space-y-1">
          <p className="text-sm font-semibold">Antes</p>
          <p className="text-sm text-[var(--ink-muted)]">
            {passage.questionBefore}
          </p>
          <p className="text-[0.95rem] leading-snug">
            {antes?.text?.trim()
              ? antes.text
              : 'Você pulou esta pergunta.'}
          </p>
        </div>
        <hr className="border-[var(--border)]" />
        <div className="space-y-1">
          <p className="text-sm font-semibold">Depois</p>
          <p className="text-sm text-[var(--ink-muted)]">
            {passage.questionAfter}
          </p>
          <p className="text-[0.95rem] leading-snug">
            {depois?.text?.trim()
              ? depois.text
              : 'Você pulou esta pergunta.'}
          </p>
        </div>
      </div>

      <div className="card flex justify-between gap-4 text-center">
        <div>
          <p className="text-2xl font-bold">{pages}</p>
          <p className="text-xs text-[var(--ink-muted)]">
            de {ALL_PASSAGES.length} textos
          </p>
        </div>
        <div>
          <p className="text-2xl font-bold">{streakDays}</p>
          <p className="text-xs text-[var(--ink-muted)]">
            {streakPhrase(streakDays)}
          </p>
        </div>
        <div>
          <p className="text-2xl font-bold">{days}</p>
          <p className="text-xs text-[var(--ink-muted)]">
            {dayLabel(days)} de estudo
          </p>
        </div>
      </div>

      <div className="btn-fixed-wrap btn-fixed-alone space-y-2">
        {next ? (
          <BtnLink
            to={`/leitura/${next.id}`}
            variant="primary"
            className="w-full"
          >
            Próximo texto
          </BtnLink>
        ) : null}
        <BtnLink to="/trilha" variant={next ? 'secondary' : 'primary'}>
          Voltar para a trilha
        </BtnLink>
      </div>
    </div>
  )
}
