import { Link } from 'react-router-dom'
import { getWorkContext } from '../content/workContext'

export function OndeEstou({ workId }: { workId: string }) {
  const ctx = getWorkContext(workId)
  if (!ctx) return null

  return (
    <aside className="card mb-4 space-y-2">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
        Onde estou
      </p>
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
