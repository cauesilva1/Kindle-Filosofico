import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Toda troca de rota começa no topo (nunca herda rolagem anterior). */
export function ScrollReset() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname, search])

  return null
}
