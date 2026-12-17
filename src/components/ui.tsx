import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'round'
  children: ReactNode
}

export function Btn({
  variant = 'secondary',
  className = '',
  children,
  disabled,
  ...rest
}: BtnProps) {
  const v =
    variant === 'primary'
      ? 'btn btn-primary'
      : variant === 'ghost'
        ? 'btn btn-ghost'
        : variant === 'round'
          ? 'btn btn-round'
          : 'btn btn-secondary'
  return (
    <button
      type="button"
      className={`${v} ${disabled ? 'btn-disabled' : ''} ${className}`.trim()}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </button>
  )
}

export function BtnLink({
  to,
  variant = 'secondary',
  className = '',
  children,
}: {
  to: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  children: ReactNode
}) {
  const v =
    variant === 'primary'
      ? 'btn btn-primary'
      : variant === 'ghost'
        ? 'btn btn-ghost'
        : 'btn btn-secondary'
  return (
    <Link to={to} className={`${v} ${className}`.trim()}>
      {children}
    </Link>
  )
}

export function BackHeader({
  title,
  to = '/',
}: {
  title: string
  to?: string
}) {
  return (
    <div className="back-row">
      <Link to={to} className="btn btn-ghost" aria-label="Voltar">
        ← Voltar
      </Link>
      <h1 className="screen-title" style={{ fontSize: '1.35rem' }}>
        {title}
      </h1>
    </div>
  )
}

export function ProgressBar({ value }: { value: number }) {
  const pct = Math.min(100, Math.max(0, Math.round(value * 100)))
  return (
    <div className="progress-track" aria-hidden>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  )
}

export function FixedPrimary({ children }: { children: ReactNode }) {
  return <div className="btn-fixed-wrap">{children}</div>
}
