import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassage,
  getPassageIndex,
  getWork,
} from '../content/trail'
import { Sheet } from '../components/Sheet'
import {
  NodeSheetBody,
  nodeSheetFromPassage,
  type NodeSheetInfo,
} from '../components/NodeSheet'
import {
  IconCheck,
  IconLock,
  IconPlay,
} from '../components/PathIcons'
import { Btn } from '../components/ui'
import {
  getLessonStep,
  getTrailProgress,
  loadJson,
  saveJson,
  setCurrentPassage,
  storageKeys,
} from '../lib/storage'
import { computeStreak, dueReviewDebt, exportStudyRemindersIcs } from '../lib/streak'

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

const STEP_LABEL: Record<string, string> = {
  antes: 'Antes',
  ouvir: 'Ouvir',
  ler: 'Ler',
  depois: 'Depois',
  conclusao: 'Fim',
}

export function Hoje() {
  const navigate = useNavigate()
  const progress = getTrailProgress()
  const currentId = progress.currentPassageId || ALL_PASSAGES[0]?.id
  const currentIndex = Math.max(0, getPassageIndex(currentId))
  const debt = dueReviewDebt()
  const streak = computeStreak()
  const [selected, setSelected] = useState<NodeSheetInfo | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [hours, setHours] = useState(getReminderHours)

  const currentPassage = getPassage(currentId) ?? ALL_PASSAGES[0]
  const currentWork = currentPassage
    ? getWork(currentPassage.workId)
    : undefined
  const currentAuthor = currentWork
    ? getAuthor(currentWork.authorId)
    : undefined
  const lessonStep = currentPassage
    ? getLessonStep(currentPassage.id)
    : 'antes'
  const isDone = currentPassage
    ? progress.completedPassageIds.includes(currentPassage.id)
    : false

  const upcoming = useMemo(() => {
    const start = Math.max(0, currentIndex)
    return ALL_PASSAGES.slice(start, start + 5).map((p, offset) => {
      const work = getWork(p.workId)!
      const author = getAuthor(work.authorId)!
      const done = progress.completedPassageIds.includes(p.id)
      const current = p.id === currentId && !done
      return {
        passage: p,
        work,
        author,
        done,
        current,
        locked: !done && !current,
        offset,
      }
    })
  }, [currentIndex, currentId, progress.completedPassageIds])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentId])

  function startCurrent() {
    if (!currentPassage) return
    setCurrentPassage(currentPassage.id)
    navigate(`/leitura/${currentPassage.id}`, { state: { from: '/' } })
  }

  function openRow(row: (typeof upcoming)[number]) {
    if (row.locked) return
    setSelected(
      nodeSheetFromPassage(row.passage, {
        workTitle: row.work.title,
        authorName: row.author.name,
        workId: row.work.id,
        kind: row.done ? 'done' : row.current ? 'current' : 'locked',
        schoolHint: row.work.trail === 2 ? 'Roma e estoicos' : 'Gregos',
      }),
    )
  }

  function startSelected() {
    if (!selected || selected.kind === 'locked') return
    setCurrentPassage(selected.passageId)
    setSelected(null)
    navigate(`/leitura/${selected.passageId}`, { state: { from: '/' } })
  }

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
    a.download = 'kindlefilosofico-lembretes.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  const doneTotal = progress.completedPassageIds.length
  const streakDays = streak.current || 0
  const ctaLabel =
    lessonStep !== 'antes' && !isDone ? 'Continuar' : 'Começar'

  return (
    <div className="space-y-4 pb-4">
      <header className="space-y-1">
        <h1 className="screen-title" style={{ fontSize: '1.55rem' }}>
          Hoje
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          {doneTotal} de {ALL_PASSAGES.length} textos
          {streakDays > 0
            ? ` · ${streakDays} ${streakDays === 1 ? 'dia' : 'dias'} seguidos`
            : ''}
        </p>
      </header>

      {debt > 0 && (
        <Link to="/revisao" className="hoje-review">
          <span>
            {debt} {debt === 1 ? 'revisão pendente' : 'revisões pendentes'}
          </span>
          <span aria-hidden>→</span>
        </Link>
      )}

      {currentPassage && currentWork && currentAuthor && (
        <section className="hoje-hero space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Passo de hoje
          </p>
          <h2
            className="hoje-hero-title"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {currentPassage.title}
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            {currentPassage.isContext
              ? currentWork.title
              : `${currentAuthor.name} — ${currentWork.title}`}
          </p>
          {!isDone && lessonStep !== 'antes' && (
            <p className="text-sm font-semibold">
              Você parou no {STEP_LABEL[lessonStep] ?? lessonStep}
            </p>
          )}
          <p className="text-xs text-[var(--ink-muted)]">
            Antes · Ler · Depois · cerca de {currentPassage.estimatedMinutes}{' '}
            min
          </p>
          <Btn variant="primary" onClick={startCurrent}>
            {ctaLabel}
          </Btn>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Próximos passos
        </h2>
        <ul className="hoje-list">
          {upcoming.map((row) => (
            <li key={row.passage.id}>
              {row.locked ? (
                <div className="hoje-row hoje-row-locked">
                  <IconLock className="h-4 w-4 shrink-0" />
                  <span className="hoje-row-title">{row.passage.title}</span>
                </div>
              ) : (
                <button
                  type="button"
                  className={`hoje-row ${row.current ? 'hoje-row-current' : ''} ${row.done ? 'hoje-row-done' : ''}`}
                  onClick={() => openRow(row)}
                >
                  {row.done ? (
                    <IconCheck className="h-4 w-4 shrink-0" />
                  ) : (
                    <IconPlay className="h-4 w-4 shrink-0" />
                  )}
                  <span className="hoje-row-title">{row.passage.title}</span>
                  {row.current && (
                    <span className="hoje-row-badge">Agora</span>
                  )}
                </button>
              )}
            </li>
          ))}
        </ul>
        <Link to="/trilha" className="btn btn-ghost w-full">
          Ver caminho completo na Trilha
        </Link>
      </section>

      <Sheet open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <NodeSheetBody info={selected} onStart={startSelected} />
        )}
      </Sheet>

      <div className="space-y-2">
        <Btn
          variant="ghost"
          className="w-full"
          onClick={() => setShowSettings((v) => !v)}
        >
          {showSettings ? 'Esconder lembretes' : 'Lembretes e calendário'}
        </Btn>
        {showSettings && (
          <div className="card space-y-3">
            <p className="text-sm text-[var(--ink-muted)]">
              Manhã e noite — arquivo .ics para o calendário do iPhone.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-sm">
                Manhã (h)
                <input
                  type="number"
                  min={0}
                  max={23}
                  className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                  value={hours.morningHour}
                  onChange={(e) =>
                    updateHours({ morningHour: Number(e.target.value) })
                  }
                />
              </label>
              <label className="text-sm">
                Noite (h)
                <input
                  type="number"
                  min={0}
                  max={23}
                  className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                  value={hours.eveningHour}
                  onChange={(e) =>
                    updateHours({ eveningHour: Number(e.target.value) })
                  }
                />
              </label>
            </div>
            <Btn variant="secondary" className="w-full" onClick={downloadIcs}>
              Baixar .ics
            </Btn>
            <Link to="/ponto-zero?rever=1" className="btn btn-ghost w-full">
              Rever ponto zero
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
