import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { Btn } from './ui'

/** Folha inferior fixa — cartão no ponto do toque, com Fechar. */
export function Sheet({
  open,
  onClose,
  children,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  return (
    <div className="sheet-root" role="dialog" aria-modal="true">
      <button
        type="button"
        className="sheet-backdrop"
        aria-label="Fechar"
        onClick={onClose}
      />
      <div className="sheet-panel">
        <div className="sheet-handle" aria-hidden />
        {children}
        <Btn variant="ghost" className="w-full mt-2" onClick={onClose}>
          Fechar
        </Btn>
      </div>
    </div>
  )
}
