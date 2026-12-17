import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Caderno } from './pages/Caderno'
import { Conclusao } from './pages/Conclusao'
import { Hoje } from './pages/Hoje'
import { Leitura } from './pages/Leitura'
import { Mapa } from './pages/Mapa'
import { Perguntas } from './pages/Perguntas'
import { PontoZero } from './pages/PontoZero'
import { Revisao } from './pages/Revisao'
import { Trilha } from './pages/Trilha'

/** Basename alinhado ao `base` do Vite (GitHub Pages). */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Hoje />} />
          <Route path="ponto-zero" element={<PontoZero />} />
          <Route path="leitura" element={<Leitura />} />
          <Route path="leitura/:passageId" element={<Leitura />} />
          <Route path="perguntas/:passageId" element={<Perguntas />} />
          <Route path="conclusao/:passageId" element={<Conclusao />} />
          <Route path="caderno" element={<Caderno />} />
          <Route path="revisao" element={<Revisao />} />
          <Route path="trilha" element={<Trilha />} />
          <Route path="mapa" element={<Mapa />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
