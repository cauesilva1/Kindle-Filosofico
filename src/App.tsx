import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Caderno } from './pages/Caderno'
import { Hoje } from './pages/Hoje'
import { Leitura } from './pages/Leitura'
import { Perguntas } from './pages/Perguntas'
import { Revisao } from './pages/Revisao'
import { Trilha } from './pages/Trilha'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Hoje />} />
          <Route path="leitura" element={<Leitura />} />
          <Route path="leitura/:passageId" element={<Leitura />} />
          <Route path="perguntas/:passageId" element={<Perguntas />} />
          <Route path="caderno" element={<Caderno />} />
          <Route path="revisao" element={<Revisao />} />
          <Route path="trilha" element={<Trilha />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
