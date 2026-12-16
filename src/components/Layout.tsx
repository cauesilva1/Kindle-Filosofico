import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Hoje', end: true },
  { to: '/leitura', label: 'Leitura' },
  { to: '/caderno', label: 'Caderno' },
  { to: '/revisao', label: 'Revisão' },
  { to: '/trilha', label: 'Trilha' },
]

export function Layout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col">
      <main className="flex-1 px-5 pb-28 pt-[max(1.25rem,var(--safe-top))]">
        <Outlet />
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md"
        style={{ paddingBottom: 'max(0.75rem, var(--safe-bottom))' }}
        aria-label="Navegação principal"
      >
        <div className="mx-auto flex max-w-lg justify-between gap-1 overflow-x-auto px-2 pt-3 text-xs">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `shrink-0 px-2 py-1 ${isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
