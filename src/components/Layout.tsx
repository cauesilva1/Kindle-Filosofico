import type { ReactElement } from 'react'
import { NavLink, Outlet, useLocation, Navigate, Link } from 'react-router-dom'
import { dueReviewDebt, computeStreak } from '../lib/streak'
import {
  getTrailProgress,
  isOnboardingDone,
  getStudyDayCount,
} from '../lib/storage'
import { ALL_PASSAGES } from '../content/trail'
import { ScrollReset } from './ScrollReset'

type NavItem = {
  to: string
  label: string
  end?: boolean
  icon: (props: { className?: string }) => ReactElement
}

function IconHoje({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.2 13.2 8.5 18.5 9.7 13.2 10.9 12 16.2 10.8 10.9 5.5 9.7 10.8 8.5 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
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

function IconMapa({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7.5 9.5 5l5 2.5L20 5v13.5L14.5 21l-5-2.5L4 21V7.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 5v13.5M14.5 7.5V21"
        stroke="currentColor"
        strokeWidth="1.75"
      />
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

const links: NavItem[] = [
  { to: '/', label: 'Hoje', end: true, icon: IconHoje },
  { to: '/trilha', label: 'Trilha', icon: IconTrilha },
  { to: '/mapa', label: 'Mapa', icon: IconMapa },
  { to: '/caderno', label: 'Caderno', icon: IconCaderno },
]

function streakLabel(n: number): string {
  return n === 1 ? 'dia seguido' : 'dias seguidos'
}

function TopBar() {
  const streak = computeStreak()
  const debt = dueReviewDebt()
  const progress = getTrailProgress()
  const pages = progress.completedPassageIds.length
  const studyDays = getStudyDayCount()
  const streakDays = streak.current || studyDays

  return (
    <header className="app-topbar">
      <Link to="/" className="app-topbar-stat" title="Dias seguidos">
        <span className="app-topbar-stat-row">
          <span aria-hidden>🔥</span>
          <span>{streakDays}</span>
        </span>
        <span className="app-topbar-stat-label">
          {streakLabel(streakDays)}
        </span>
      </Link>
      <div className="app-topbar-stat" title="Textos feitos">
        <span className="app-topbar-stat-row">
          <span aria-hidden>●</span>
          <span>
            {pages}/{ALL_PASSAGES.length}
          </span>
        </span>
        <span className="app-topbar-stat-label">textos</span>
      </div>
      {debt > 0 ? (
        <Link
          to="/revisao"
          className="app-topbar-stat app-topbar-stat-link"
          title="Revisões pendentes"
          style={{ borderColor: 'var(--accent-deep)' }}
        >
          <span className="app-topbar-stat-row">
            <span aria-hidden>↻</span>
            <span>{debt}</span>
          </span>
          <span className="app-topbar-stat-label">revisar</span>
        </Link>
      ) : (
        <div className="app-topbar-stat app-topbar-stat-quiet" title="Sem revisões">
          <span className="app-topbar-stat-row">
            <span aria-hidden>↻</span>
            <span>0</span>
          </span>
          <span className="app-topbar-stat-label">em dia</span>
        </div>
      )}
    </header>
  )
}

export function Layout() {
  const location = useLocation()
  const onboarding = isOnboardingDone()
  const hideChrome =
    location.pathname.startsWith('/ponto-zero') ||
    location.pathname.startsWith('/perguntas') ||
    location.pathname.startsWith('/leitura') ||
    location.pathname.startsWith('/conclusao')

  if (!onboarding && !location.pathname.startsWith('/ponto-zero')) {
    return <Navigate to="/ponto-zero" replace />
  }

  return (
    <div className={`app-shell ${hideChrome ? 'app-shell-focus' : ''}`}>
      <ScrollReset />
      {!hideChrome && <TopBar />}
      <main className="app-main">
        <Outlet />
      </main>
      {!hideChrome && (
        <nav className="app-nav" aria-label="Navegação principal">
          <div className="app-nav-inner">
            {links.map((l) => {
              const Icon = l.icon
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `app-nav-item ${isActive ? 'app-nav-item-active' : ''}`
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{l.label}</span>
                </NavLink>
              )
            })}
          </div>
        </nav>
      )}
    </div>
  )
}
