import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ALL_PASSAGES,
  getAuthor,
  getPassage,
  getPassageIndex,
  getWork,
  WORKS,
} from '../content/trail'
import { Sheet } from '../components/Sheet'
import {
  IconBook,
  IconCheck,
  IconFlame,
  IconLock,
  IconPlay,
  IconQuestion,
  IconReview,
} from '../components/PathIcons'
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

type NodeKind = 'done' | 'current' | 'locked' | 'review'

type PathNode = {
  id: string
  kind: NodeKind
  title: string
  shortLabel: string
  workTitle: string
  authorName: string
  schoolHint: string
  workId: string
  trail: 1 | 2
  passageId?: string
  icon: 'book' | 'flame' | 'question' | 'review'
  isContext?: boolean
}

function truncateWords(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const sp = cut.lastIndexOf(' ')
  const base = sp > max * 0.45 ? cut.slice(0, sp) : cut
  return `${base.trimEnd()}…`
}

function shortPassageLabel(
  authorName: string,
  title: string,
  preset?: string,
): string {
  if (preset) return preset
  const first = authorName.split(' ')[0] ?? authorName
  // Manter parte após o travessão para diferenciar "Amizade — o que une" vs "limites"
  let compact = title
    .replace(/^Capítulos?\s+/i, '')
    .replace(/^Livro\s+/i, 'L.')
    .replace(/^Carta\s+/i, 'C.')
    .replace(/^Sobre a\s+/i, '')
    .replace(/^Excertos:\s*/i, '')
    .replace(/^Contexto\s*[—–-]\s*/i, '')
    .trim()
  if (compact.includes('—')) {
    const [left, right] = compact.split('—').map((s) => s.trim())
    const rightShort = (right ?? '').split(/\s+/).slice(0, 3).join(' ')
    compact = `${left} · ${rightShort}`
  }
  return truncateWords(`${first} ${compact}`, 34)
}

function NodeGlyph({
  kind,
  icon,
}: {
  kind: NodeKind
  icon: PathNode['icon']
}) {
  if (kind === 'done') return <IconCheck />
  if (kind === 'locked') return <IconLock />
  if (kind === 'review') return <IconReview />
  if (icon === 'flame') return <IconFlame />
  if (icon === 'question') return <IconQuestion />
  if (kind === 'current') return <IconPlay />
  return <IconBook />
}

type PathItem =
  | { type: 'section'; key: string; workId: string; trail: 1 | 2; title: string; author: string; school: string; done: number; total: number }
  | { type: 'node'; key: string; node: PathNode; side: 'left' | 'right'; nodeIndex: number }

export function Hoje() {
  const navigate = useNavigate()
  const progress = getTrailProgress()
  const currentId = progress.currentPassageId || ALL_PASSAGES[0]?.id
  const currentIndex = Math.max(0, getPassageIndex(currentId))
  const debt = dueReviewDebt()
  const dueCards = getDueReviewCards()
  const [selected, setSelected] = useState<PathNode | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [hours, setHours] = useState(getReminderHours)
  const [pathHeight, setPathHeight] = useState(400)
  const pathRef = useRef<HTMLDivElement>(null)
  const currentRef = useRef<HTMLDivElement>(null)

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
  const doneTotal = progress.completedPassageIds.length
  const trailRatio =
    trailPassages.length === 0 ? 0 : doneInTrail / trailPassages.length
  const t1Passages = WORKS.filter((w) => w.trail === 1).flatMap((w) => w.passages)
  const t2Passages = WORKS.filter((w) => w.trail === 2).flatMap((w) => w.passages)
  const doneT1 = t1Passages.filter((p) =>
    progress.completedPassageIds.includes(p.id),
  ).length
  const doneT2 = t2Passages.filter((p) =>
    progress.completedPassageIds.includes(p.id),
  ).length

  const nodes: PathNode[] = useMemo(() => {
    const list: PathNode[] = ALL_PASSAGES.map((p, i) => {
      const work = getWork(p.workId)!
      const author = getAuthor(work.authorId)!
      const done = progress.completedPassageIds.includes(p.id)
      let kind: NodeKind = 'locked'
      if (done) kind = 'done'
      else if (p.id === currentId || (i === currentIndex && !done))
        kind = 'current'
      // só atual + feitos liberados — próximo fica bloqueado
      else kind = 'locked'

      const icon: PathNode['icon'] =
        i === 0
          ? 'flame'
          : p.questionBefore
            ? 'book'
            : 'book'

      return {
        id: p.id,
        kind,
        title: p.title,
        shortLabel: shortPassageLabel(author.name, p.title, p.shortLabel),
        workTitle: work.title,
        authorName: author.name,
        schoolHint: p.isContext
          ? 'Contexto'
          : work.trail === 1
            ? 'Gregos'
            : 'Roma e estoicos',
        workId: work.id,
        trail: work.trail,
        passageId: p.id,
        icon: kind === 'current' ? 'flame' : icon,
        isContext: !!p.isContext,
      }
    })

    // garantir um único current: primeiro não-feito
    let seenCurrent = false
    for (const n of list) {
      if (n.kind === 'current') {
        if (seenCurrent) n.kind = 'locked'
        else seenCurrent = true
      }
    }
    if (!seenCurrent) {
      const firstOpen = list.find((n) => n.kind !== 'done')
      if (firstOpen) firstOpen.kind = 'current'
    }

    if (debt > 0 && dueCards[0]) {
      const insertAt = list.findIndex((n) => n.kind === 'current')
      list.splice(insertAt < 0 ? 0 : insertAt, 0, {
        id: `review-${dueCards[0].id}`,
        kind: 'review',
        title: 'Revisão vencida',
        shortLabel: `Revisão · ${debt}`,
        workTitle: dueCards[0].title,
        authorName: `${debt} na fila`,
        schoolHint: 'Revisão',
        workId: 'review',
        trail: currentWork?.trail ?? 1,
        icon: 'review',
      })
    }
    return list
  }, [
    progress.completedPassageIds,
    currentId,
    currentIndex,
    debt,
    dueCards,
    currentWork?.trail,
  ])

  const items: PathItem[] = useMemo(() => {
    const out: PathItem[] = []
    let lastWork = ''
    let nodeIndex = 0
    for (const node of nodes) {
      if (node.workId !== lastWork && node.kind !== 'review') {
        lastWork = node.workId
        const work = getWork(node.workId)
        const author = work ? getAuthor(work.authorId) : undefined
        const total = work?.passages.length ?? 0
        const done =
          work?.passages.filter((p) =>
            progress.completedPassageIds.includes(p.id),
          ).length ?? 0
        out.push({
          type: 'section',
          key: `sec-${node.workId}`,
          workId: node.workId,
          trail: node.trail,
          title: node.workTitle,
          author: author?.name ?? node.authorName,
          school: node.schoolHint,
          done,
          total,
        })
      }
      out.push({
        type: 'node',
        key: node.id,
        node,
        side: nodeIndex % 2 === 0 ? 'left' : 'right',
        nodeIndex,
      })
      nodeIndex += 1
    }
    return out
  }, [nodes, progress.completedPassageIds])

  const svgPath = useMemo(() => {
    const nodeItems = items.filter((i) => i.type === 'node') as Extract<
      PathItem,
      { type: 'node' }
    >[]
    if (nodeItems.length === 0 || pathHeight < 40) return ''
    // aproximar centros: rows ~72px + sections ~48px — usamos refs reais depois
    return ''
  }, [items, pathHeight])

  useLayoutEffect(() => {
    const el = pathRef.current
    if (!el) return
    setPathHeight(el.scrollHeight)
  }, [items])

  // Curva SVG a partir das posições reais dos nós
  const [curve, setCurve] = useState('')
  useLayoutEffect(() => {
    const root = pathRef.current
    if (!root) return
    const buttons = root.querySelectorAll<HTMLElement>('[data-path-node]')
    if (buttons.length < 2) {
      setCurve('')
      return
    }
    const rootBox = root.getBoundingClientRect()
    const pts: { x: number; y: number }[] = []
    buttons.forEach((btn) => {
      const b = btn.getBoundingClientRect()
      pts.push({
        x: b.left + b.width / 2 - rootBox.left,
        y: b.top + b.height / 2 - rootBox.top,
      })
    })
    let d = `M ${pts[0].x} ${pts[0].y}`
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1]
      const cur = pts[i]
      const midY = (prev.y + cur.y) / 2
      d += ` C ${prev.x} ${midY}, ${cur.x} ${midY}, ${cur.x} ${cur.y}`
    }
    setCurve(d)
    setPathHeight(root.scrollHeight)
  }, [items])

  useEffect(() => {
    // título + nó atual visíveis sem rolar (ou leve scroll até o atual)
    const t = window.setTimeout(() => {
      if (currentRef.current) {
        const idx = nodes.findIndex((n) => n.kind === 'current')
        if (idx <= 1) {
          window.scrollTo(0, 0)
        } else {
          currentRef.current.scrollIntoView({ block: 'center' })
        }
      } else {
        window.scrollTo(0, 0)
      }
    }, 40)
    return () => window.clearTimeout(t)
  }, [nodes])

  function openNode(node: PathNode) {
    if (node.kind === 'review') {
      navigate('/revisao')
      return
    }
    setSelected(node)
  }

  function startNode(node: PathNode) {
    if (!node.passageId) return
    if (node.kind === 'locked') return
    setCurrentPassage(node.passageId)
    navigate(`/leitura/${node.passageId}`, { state: { from: '/' } })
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

  // silenciar unused
  void svgPath

  return (
    <div className="space-y-2 pb-4">
      <header className="space-y-1">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Trilha {currentWork?.trail ?? 1} ·{' '}
          {currentWork?.trail === 2 ? 'Roma e estoicos' : 'Gregos'}
        </p>
        <h1 className="screen-title" style={{ fontSize: '1.55rem' }}>
          {currentPassage?.isContext
            ? currentWork?.title
            : `${currentAuthor?.name} — ${currentWork?.title}`}
        </h1>
        <ProgressBar value={trailRatio} />
        <p className="text-xs text-[var(--ink-muted)]">
          T1 {doneT1}/{t1Passages.length} · T2 {doneT2}/{t2Passages.length} ·
          Total {doneTotal}/{ALL_PASSAGES.length}
        </p>
      </header>

      <div className="path" ref={pathRef}>
        <svg
          className="path-svg"
          width="100%"
          height={pathHeight}
          aria-hidden
        >
          {curve && (
            <path
              d={curve}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          )}
        </svg>

        {items.map((item) => {
          if (item.type === 'section') {
            return (
              <div
                key={item.key}
                className={`path-section ${item.trail === 2 ? 'trail-2' : ''}`}
              >
                <p className="path-section-title">{item.title}</p>
                <p className="path-section-meta">
                  {item.author} · {item.school} · {item.done}/{item.total}
                </p>
              </div>
            )
          }
          const { node, side } = item
          const cls =
            node.kind === 'done'
              ? 'path-node path-node-done'
              : node.kind === 'current'
                ? 'path-node path-node-current'
                : node.kind === 'review'
                  ? 'path-node path-node-review'
                  : 'path-node path-node-locked'

          return (
            <div
              key={item.key}
              className={`path-node-row side-${side}`}
              ref={node.kind === 'current' ? currentRef : undefined}
            >
              <button
                type="button"
                className={cls}
                data-path-node
                onClick={() => openNode(node)}
                aria-label={node.shortLabel}
              >
                {node.kind === 'current' && (
                  <span className="path-balloon">COMEÇAR</span>
                )}
                <NodeGlyph kind={node.kind} icon={node.icon} />
              </button>
              <button
                type="button"
                className="path-node-label"
                onClick={() => openNode(node)}
              >
                <strong>{node.shortLabel}</strong>
                <span>
                  {node.isContext ? 'Contexto · ' : ''}
                  {node.kind === 'done'
                    ? 'Feito'
                    : node.kind === 'current'
                      ? 'Atual'
                      : node.kind === 'review'
                        ? 'Revisão'
                        : 'Bloqueado'}
                </span>
              </button>
            </div>
          )
        })}
      </div>

      <Sheet open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {selected.isContext ? 'Contexto' : selected.schoolHint}
            </p>
            <h2
              className="text-xl leading-snug"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {selected.workTitle}
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              {selected.authorName}
            </p>
            <p className="text-[0.95rem]">{selected.title}</p>
            {selected.isContext && (
              <p className="text-xs text-[var(--ink-muted)]">
                Não é obra original completa — contexto da cadeia.
              </p>
            )}
            {selected.kind === 'locked' ? (
              <p className="text-sm text-[var(--ink-muted)]">
                Bloqueado — termine o nó atual antes.
              </p>
            ) : (
              <Btn variant="primary" onClick={() => startNode(selected)}>
                {selected.kind === 'done' || hasProgress ? 'Rever' : 'Começar'}
              </Btn>
            )}
          </div>
        )}
      </Sheet>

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
