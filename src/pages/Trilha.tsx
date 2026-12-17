import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassageIndex,
  getWork,
  WORKS,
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
import { ProgressBar } from '../components/ui'
import { getTrailProgress, setCurrentPassage } from '../lib/storage'

type Row =
  | {
      type: 'section'
      key: string
      title: string
      author: string
      done: number
      total: number
      trail: 1 | 2
    }
  | {
      type: 'node'
      key: string
      passageId: string
      title: string
      kind: 'done' | 'current' | 'locked'
      workId: string
      workTitle: string
      authorName: string
      isContext?: boolean
      estimatedMinutes: number
      questionBefore: string
      schoolHint: string
    }

export function Trilha() {
  const navigate = useNavigate()
  const progress = getTrailProgress()
  const currentId = progress.currentPassageId || ALL_PASSAGES[0]?.id
  const currentIndex = Math.max(0, getPassageIndex(currentId))
  const [selected, setSelected] = useState<NodeSheetInfo | null>(null)
  const currentRef = useRef<HTMLLIElement>(null)

  const rows: Row[] = useMemo(() => {
    const out: Row[] = []
    let lastWork = ''
    let seenCurrent = false

    for (const p of ALL_PASSAGES) {
      const work = getWork(p.workId)!
      const author = getAuthor(work.authorId)!
      if (work.id !== lastWork) {
        lastWork = work.id
        const done = work.passages.filter((x) =>
          progress.completedPassageIds.includes(x.id),
        ).length
        out.push({
          type: 'section',
          key: `sec-${work.id}`,
          title: work.title,
          author: author.name,
          done,
          total: work.passages.length,
          trail: work.trail,
        })
      }

      const done = progress.completedPassageIds.includes(p.id)
      let kind: 'done' | 'current' | 'locked' = 'locked'
      if (done) kind = 'done'
      else if (p.id === currentId) {
        kind = 'current'
        seenCurrent = true
      }

      out.push({
        type: 'node',
        key: p.id,
        passageId: p.id,
        title: p.title,
        kind,
        workId: work.id,
        workTitle: work.title,
        authorName: author.name,
        isContext: !!p.isContext,
        estimatedMinutes: p.estimatedMinutes,
        questionBefore: p.questionBefore,
        schoolHint: work.trail === 2 ? 'Roma e estoicos' : 'Gregos',
      })
    }

    if (!seenCurrent) {
      const first = out.find(
        (r): r is Extract<Row, { type: 'node' }> =>
          r.type === 'node' && r.kind !== 'done',
      )
      if (first) first.kind = 'current'
    }

    return out
  }, [progress.completedPassageIds, currentId])

  useEffect(() => {
    const t = window.setTimeout(() => {
      currentRef.current?.scrollIntoView({ block: 'center' })
    }, 40)
    return () => window.clearTimeout(t)
  }, [currentId])

  function openNode(row: Extract<Row, { type: 'node' }>) {
    const passage = ALL_PASSAGES.find((p) => p.id === row.passageId)
    if (!passage) return
    setSelected(
      nodeSheetFromPassage(passage, {
        workTitle: row.workTitle,
        authorName: row.authorName,
        workId: row.workId,
        kind: row.kind,
        schoolHint: row.schoolHint,
      }),
    )
  }

  function startSelected() {
    if (!selected || selected.kind === 'locked') return
    setCurrentPassage(selected.passageId)
    setSelected(null)
    navigate(`/leitura/${selected.passageId}`, { state: { from: '/trilha' } })
  }

  const doneTotal = progress.completedPassageIds.length

  return (
    <div className="space-y-3 pb-4">
      <header className="space-y-1">
        <h1 className="screen-title">Trilha</h1>
        <p className="text-sm text-[var(--ink-muted)]">
          {doneTotal} de {ALL_PASSAGES.length} textos · passo{' '}
          {Math.min(ALL_PASSAGES.length, currentIndex + 1)} de{' '}
          {ALL_PASSAGES.length}
        </p>
        <ProgressBar
          value={
            ALL_PASSAGES.length === 0
              ? 0
              : doneTotal / ALL_PASSAGES.length
          }
        />
      </header>

      <div className="flex gap-2">
        <span className="btn btn-primary flex-1 pointer-events-none" aria-current="page">
          Caminho
        </span>
        <Link to="/mapa" className="btn btn-secondary flex-1">
          Mapa
        </Link>
      </div>

      <ol className="trail-list">
        {rows.map((row) => {
          if (row.type === 'section') {
            return (
              <li key={row.key} className="trail-section">
                <p className="trail-section-title">{row.title}</p>
                <p className="trail-section-meta">
                  {row.author} · {row.done}/{row.total}
                  {row.trail === 2 ? ' · Roma e estoicos' : ' · Gregos'}
                </p>
              </li>
            )
          }

          const locked = row.kind === 'locked'
          return (
            <li
              key={row.key}
              className="trail-node-wrap"
              ref={row.kind === 'current' ? currentRef : undefined}
            >
              <span className="trail-rail" aria-hidden />
              {locked ? (
                <div className="trail-node trail-node-locked">
                  <IconLock className="h-4 w-4 shrink-0" />
                  <span className="trail-node-title">{row.title}</span>
                  <span className="trail-node-status">Bloqueado</span>
                </div>
              ) : (
                <button
                  type="button"
                  className={`trail-node ${
                    row.kind === 'current'
                      ? 'trail-node-current'
                      : 'trail-node-done'
                  }`}
                  onClick={() => openNode(row)}
                >
                  {row.kind === 'done' ? (
                    <IconCheck className="h-4 w-4 shrink-0" />
                  ) : (
                    <IconPlay className="h-4 w-4 shrink-0" />
                  )}
                  <span className="trail-node-title">{row.title}</span>
                  {row.kind === 'current' ? (
                    <span className="trail-node-badge">Começar</span>
                  ) : (
                    <span className="trail-node-status">Feito</span>
                  )}
                </button>
              )}
            </li>
          )
        })}
      </ol>

      <Sheet open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <NodeSheetBody info={selected} onStart={startSelected} />
        )}
      </Sheet>

      <p className="text-xs text-[var(--ink-muted)] text-center">
        {WORKS.filter((w) => w.trail === 1).length} obras gregas ·{' '}
        {WORKS.filter((w) => w.trail === 2).length} obras de Roma e estoicos
      </p>

      <Link to="/ponto-zero?rever=1" className="btn btn-ghost w-full">
        Rever ponto zero
      </Link>
    </div>
  )
}
