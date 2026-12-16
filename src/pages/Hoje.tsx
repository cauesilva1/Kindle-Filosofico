import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getPassage,
  getWork,
  getAuthor,
  getPassageIndex,
} from '../content/trail'
import {
  getReadingPosition,
  getTrailProgress,
  loadJson,
  saveJson,
  storageKeys,
} from '../lib/storage'
import {
  computeStreak,
  dueReviewDebt,
  exportStudyRemindersIcs,
  pickNagMessage,
} from '../lib/streak'

function formatProgress(ratio: number | null): string {
  if (ratio == null || ratio < 0.02) return 'Ainda não iniciado'
  if (ratio > 0.95) return 'Quase no fim / concluído'
  return `${Math.round(ratio * 100)}% lido`
}

type ReminderHours = {
  morningHour: number
  morningMinute: number
  eveningHour: number
  eveningMinute: number
}

function getReminderHours(): ReminderHours {
  return loadJson<ReminderHours>(storageKeys.reminderHours, {
    morningHour: 7,
    morningMinute: 30,
    eveningHour: 21,
    eveningMinute: 0,
  })
}

export function Hoje() {
  const progress = getTrailProgress()
  const passage =
    getPassage(progress.currentPassageId) ?? ALL_PASSAGES[0]
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const position = passage ? getReadingPosition(passage.id) : null
  const hasProgress = position != null && position.scrollRatio > 0.02
  const debt = dueReviewDebt()
  const index = passage ? getPassageIndex(passage.id) : 0
  const remaining = Math.max(0, ALL_PASSAGES.length - index - 1)

  const streak = computeStreak()
  const nag = useMemo(
    () =>
      pickNagMessage({
        daysIdle: streak.daysIdle,
        dueReviews: debt,
        studiedToday: streak.studiedToday,
        authorsHint: author?.name,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uma cobrança por abertura da tela
    [],
  )

  const [hours, setHours] = useState(getReminderHours)

  function updateHours(patch: Partial<ReminderHours>) {
    const next = { ...hours, ...patch }
    setHours(next)
    saveJson(storageKeys.reminderHours, next)
  }

  function downloadIcs() {
    const ics = exportStudyRemindersIcs(hours)
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'estudo-lembretes.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <p className="text-sm tracking-wide text-[var(--ink-muted)]">KindleFilosofico</p>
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

      <section className="space-y-2 border-t border-[var(--border)] pt-6">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Sequência
        </p>
        <p
          className="text-2xl"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label={`${streak.current} dias de sequência`}
        >
          <span className="mr-2 text-[var(--accent)]" aria-hidden>
            chama
          </span>
          {streak.current} {streak.current === 1 ? 'dia' : 'dias'}
        </p>
        <p className="text-sm text-[var(--ink-muted)]">
          {streak.studiedToday
            ? 'Sessão de hoje já contou.'
            : 'Conta quando leres ou ouvires o trecho até o fim, ou zerares as revisões do dia.'}
        </p>
        <p className="text-sm text-[var(--ink-muted)]">
          Congelamento:{' '}
          {streak.freezeAvailable
            ? '1 disponível nesta semana (ganho ao estudar)'
            : streak.freezeUsedThisWeek
              ? 'já usado nesta semana'
              : 'indisponível — estuda para ganhar 1 por semana'}
        </p>
      </section>

      {nag && (
        <section className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Cobrança do dia
          </p>
          <p className="leading-relaxed">{nag}</p>
        </section>
      )}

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
          Dívida de revisões
        </p>
        {debt === 0 ? (
          <p className="text-[var(--ink-muted)]">Nenhuma revisão vencida.</p>
        ) : (
          <>
            <p
              className="text-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {debt}
            </p>
            <p className="text-sm text-[var(--ink-muted)]">
              cartão(ões) vencido(s) — a dívida só some quando zerares a fila.
            </p>
            <Link
              to="/revisao"
              className="inline-flex rounded-lg border border-[var(--border)] px-4 py-3 text-sm"
            >
              Abrir revisão do dia
            </Link>
          </>
        )}
      </section>

      <section className="space-y-3 border-t border-[var(--border)] pt-6">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Lembretes no calendário
        </p>
        <p className="text-sm text-[var(--ink-muted)]">
          Baixa um ficheiro .ics com dois eventos diários (manhã: ouvir;
          noite: ler e revisar). Horários ajustáveis abaixo.
        </p>
        <p className="text-xs text-[var(--ink-muted)]">
          Limite honesto: PWA sem servidor não envia push sozinho no iPhone —
          o calendário é o lembrete local.
        </p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <label className="space-y-1">
            <span className="text-[var(--ink-muted)]">Manhã</span>
            <input
              type="time"
              value={`${String(hours.morningHour).padStart(2, '0')}:${String(hours.morningMinute).padStart(2, '0')}`}
              onChange={(e) => {
                const [h, m] = e.target.value.split(':').map(Number)
                updateHours({ morningHour: h, morningMinute: m })
              }}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2"
            />
          </label>
          <label className="space-y-1">
            <span className="text-[var(--ink-muted)]">Noite</span>
            <input
              type="time"
              value={`${String(hours.eveningHour).padStart(2, '0')}:${String(hours.eveningMinute).padStart(2, '0')}`}
              onChange={(e) => {
                const [h, m] = e.target.value.split(':').map(Number)
                updateHours({ eveningHour: h, eveningMinute: m })
              }}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={downloadIcs}
          className="inline-flex rounded-lg bg-[var(--accent)] px-5 py-3 text-[var(--bg)]"
        >
          Baixar lembretes (.ics)
        </button>
      </section>
    </div>
  )
}
