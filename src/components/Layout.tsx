import type { ReactElement } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { dueReviewDebt } from '../lib/streak'

type NavItem = {
  to: string
  label: string
  end?: boolean
  icon: (props: { className?: string }) => ReactElement
}

const links: NavItem[] = [
  { to: '/', label: 'Hoje', end: true, icon: IconHoje },
  { to: '/leitura', label: 'Leitura', icon: IconLeitura },
  { to: '/caderno', label: 'Caderno', icon: IconCaderno },
  { to: '/revisao', label: 'Revisão', icon: IconRevisao },
  { to: '/trilha', label: 'Trilha', icon: IconTrilha },
]

function IconHoje({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.05 5.05l1.55 1.55M17.4 17.4l1.55 1.55M5.05 18.95l1.55-1.55M17.4 6.6l1.55-1.55"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconLeitura({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 5.5c2.2-1 4.5-1.3 8-1.3s5.8.3 8 1.3v13c-2.2-1-4.5-1.3-8-1.3s-5.8.3-8 1.3v-13Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M12 4.2v13" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

function IconCaderno({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="6"
        y="3.5"
        width="13"
        height="17"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M9.5 3.5v17M4.5 7.5h3M4.5 12h3M4.5 16.5h3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconRevisao({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="5"
        y="6"
        width="11"
        height="14"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8 3.5h9.5A1.5 1.5 0 0 1 19 5v12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8 11h5M8 14.5h3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconTrilha({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17" cy="12" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M9 6.8 15 11.2M15 12.8 9 17.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Layout() {
  const debt = dueReviewDebt()

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col">
      <main className="app-main flex-1 px-5">
        <Outlet />
      </main>

      <nav className="app-nav" aria-label="Navegação principal">
        <div className="app-nav-inner mx-auto flex max-w-lg">
          {links.map((l) => {
            const Icon = l.icon
            return (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `app-nav-item ${isActive ? 'app-nav-item-active' : 'app-nav-item-idle'}`
                }
              >
                <span className="relative inline-flex">
                  <Icon className="h-5 w-5 shrink-0" />
                  {l.to === '/revisao' && debt > 0 && (
                    <span className="app-nav-badge" aria-label={`${debt} vencidas`}>
                      {debt > 99 ? '99+' : debt}
                    </span>
                  )}
                </span>
                <span className="leading-none">{l.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
