import { useEffect } from 'react'
import { Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { setLessonStep } from '../lib/storage'

/**
 * Perguntas fundidas na tela de leitura.
 * Mantém a rota antiga para links salvos / histórico.
 */
export function Perguntas() {
  const { passageId = '' } = useParams()
  const [params] = useSearchParams()
  const location = useLocation()
  const momento = params.get('momento') === 'depois' ? 'depois' : 'antes'

  useEffect(() => {
    if (!passageId) return
    setLessonStep(passageId, momento)
  }, [passageId, momento])

  if (!passageId) {
    return <Navigate to="/" replace />
  }

  return (
    <Navigate
      to={`/leitura/${passageId}`}
      replace
      state={location.state}
    />
  )
}
