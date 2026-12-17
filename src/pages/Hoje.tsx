import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassage,
  getPassageIndex,
  getWork,
  WORKS,
} from '../content/trail'
import { Btn, ProgressBar } from '../components/ui'
import {
  getDueReviewCards,
  getReadingPosition,
  getTrailProgress,
  loadJson,
  saveJson,
  setCurrentPassage,
  storageKeys,
} from '../lib/storage'
import { dueReviewDebt, exportStudyRemindersIcs } from '../lib/streak'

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

type NodeKind = 'done' | 'current' | 'next' | 'locked' | 'review'

type PathNode = {
  id: string
  kind: NodeKind
  title: string
  workTitle: string
  authorName: string
  schoolHint: string
  passageId?: string
}

export function Hoje() {
  const navigate = useNavigate()
  const progress = getTrailProgress()
  const currentId = progress.currentPassageId || ALL_PASSAGES[0]?.id
  const currentIndex = getPassageIndex(currentId)
  const debt = dueReviewDebt()
  const dueCards = getDueReviewCards()
  const [selected, setSelected] = useState<PathNode | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [hours, setHours] = useState(getReminderHours)

  const currentPassage = getPassage(currentId) ?? ALL_PASSAGES[0]
  const currentWork = currentPassage
    ? getWork(currentPassage.workId)
    : undefined
  const currentAuthor = currentWork
    ? getAuthor(currentWork.authorId)
    : undefined

  const trailWorks = WORKS.filter((w) => w.trail === (currentWork?.trail ?? 1))
  const trailPassages = trailWorks.flatMap((w) => w.passages)
  const doneInTrail = trailPassages.filter((p) =>
    progress.completedPassageIds.includes(p.id),
  ).length
  const trailRatio =
    trailPassages.length === 0 ? 0 : doneInTrail / trailPassages.length

  const nodes: PathNode[] = useMemo(() => {
    const list: PathNode[] = ALL_PASSAGES.map((p, i) => {
      const work = getWork(p.workId)!
      const author = getAuthor(work.authorId)!
      const done = progress.completedPassageIds.includes(p.id)
      let kind: NodeKind = 'locked'
      if (done) kind = 'done'
      else if (p.id === currentId) kind = 'current'
      else if (i === currentIndex + 1) kind = 'next'
      else if (i < currentIndex) kind = 'done'
      else kind = 'locked'

      return {
        id: p.id,
        kind,
        title: p.title,
        workTitle: work.title,
        authorName: author.name,
        schoolHint: work.trail === 1 ? 'Estoicos' : 'Gregos',
        passageId: p.id,
      }
    })

    if (debt > 0 && dueCards[0]) {
      list.splice(Math.max(0, currentIndex), 0, {
        id: `review-${dueCards[0].id}`,
        kind: 'review',
        title: 'Revisão vencida',
        workTitle: dueCards[0].title,
        authorName: `${debt} na fila`,
        schoolHint: 'Revisão',
      })
    }
    return list
  }, [progress.completedPassageIds, currentId, currentIndex, debt, dueCards])

  function openNode(node: PathNode) {
    if (node.kind === 'locked') {
      setSelected(node)
      return
    }
    if (node.kind === 'review') {
      navigate('/revisao')
      return
    }
    setSelected(node)
  }

  function startNode(node: PathNode) {
    if (!node.passageId) return
    setCurrentPassage(node.passageId)
    navigate(`/leitura/${node.passageId}`)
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

  const pos = currentPassage ? getReadingPosition(currentPassage.id) : null
  const hasProgress = pos != null && pos.scrollRatio > 0.02

  return (
    <div className="space-y-4 pb-4">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Trilha {currentWork?.trail ?? 1} · {currentWork?.trail === 2 ? 'Gregos' : 'Estoicos'}
        </p>
        <h1 className="screen-title">
          {currentAuthor?.name} — {currentWork?.title}
        </h1>
        <ProgressBar value={trailRatio} />
        <p className="text-sm text-[var(--ink-muted)]">
          {doneInTrail}/{trailPassages.length} trechos nesta trilha
        </p>
      </header>

      <div className="path">
        <div className="path-line" aria-hidden />
        {nodes.map((node) => {
          const cls =
            node.kind === 'done'
              ? 'path-node path-node-done'
              : node.kind === 'current'
                ? 'path-node path-node-current'
                : node.kind === 'next'
                  ? 'path-node path-node-next'
                  : node.kind === 'review'
                    ? 'path-node path-node-review'
                    : 'path-node path-node-locked'

          const icon =
            node.kind === 'done'
              ? '✓'
              : node.kind === 'review'
                ? '↻'
                : node.kind === 'locked'
                  ? '🔒'
                  : node.kind === 'current'
                    ? '▶'
                    : '○'

          return (
            <div key={node.id} className="path-node-row">
              <button
                type="button"
                className={cls}
                onClick={() => openNode(node)}
                aria-label={node.title}
              >
                {node.kind === 'current' && (
                  <span className="path-balloon">COMEÇAR</span>
                )}
                {node.kind === 'review' && debt > 0 && (
                  <span className="path-balloon">{debt}</span>
                )}
                <span aria-hidden>{icon}</span>
              </button>
            </div>
          )
        })}
      </div>

      {selected && (
        <div className="card space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {selected.schoolHint}
          </p>
          <h2
            className="text-xl leading-snug"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {selected.workTitle}
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">{selected.authorName}</p>
          <p className="text-[0.95rem]">{selected.title}</p>
          {selected.kind === 'locked' ? (
            <p className="text-sm text-[var(--ink-muted)]">
              Ainda bloqueado — siga a ordem do caminho.
            </p>
          ) : selected.kind === 'review' ? (
            <Btn variant="primary" onClick={() => navigate('/revisao')}>
              Abrir revisões
            </Btn>
          ) : (
            <Btn variant="primary" onClick={() => startNode(selected)}>
              {selected.kind === 'done' || hasProgress ? 'Rever' : 'Começar'}
            </Btn>
          )}
          <Btn variant="ghost" className="w-full" onClick={() => setSelected(null)}>
            Fechar
          </Btn>
        </div>
      )}

      <div className="card space-y-3">
        <Btn
          variant="secondary"
          className="w-full"
          onClick={() => setShowSettings((v) => !v)}
        >
          {showSettings ? 'Esconder lembretes' : 'Lembretes e calendário'}
        </Btn>
        {showSettings && (
          <div className="space-y-3">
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
          </div>
        )}
        <Link to="/ponto-zero?rever=1" className="btn btn-ghost w-full">
          Rever ponto zero
        </Link>
      </div>
    </div>
  )
}
