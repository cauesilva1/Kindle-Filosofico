import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getWorkContext } from '../content/workContext'

export function OndeEstou({
  workId,
  collapsed = false,
}: {
  workId: string
  collapsed?: boolean
}) {
  const ctx = getWorkContext(workId)
  const [open, setOpen] = useState(!collapsed)

  if (!ctx) return null

  if (collapsed && !open) {
    return (
      <button
        type="button"
        className="onde-collapsed"
        onClick={() => setOpen(true)}
        aria-expanded={false}
      >
        <span>Onde estou · {ctx.schoolName}</span>
        <span aria-hidden>▾</span>
      </button>
    )
  }

  return (
    <aside className="card space-y-2">
      <button
        type="button"
        className="onde-header"
        onClick={() => collapsed && setOpen(false)}
        aria-expanded={true}
      >
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Onde estou
        </span>
        {collapsed && <span aria-hidden>▴</span>}
      </button>
      <p className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)' }}>
        {ctx.schoolName}
      </p>
      <p className="text-[0.95rem] leading-snug">{ctx.guideQuestion}</p>
      <ul className="space-y-1 text-sm text-[var(--ink-muted)]">
        <li>
          <span className="font-semibold text-[var(--ink)]">Veio depois de:</span>{' '}
          {ctx.cameAfter}
        </li>
        <li>
          <span className="font-semibold text-[var(--ink)]">Discordou de:</span>{' '}
          {ctx.disagreedWith}
        </li>
        <li>
          <span className="font-semibold text-[var(--ink)]">Próxima obra:</span>{' '}
          {ctx.nextWork}
        </li>
      </ul>
      <Link to="/mapa?aba=escolas" className="btn btn-ghost mt-1 w-full">
        Ver no mapa das escolas
      </Link>
    </aside>
  )
}
