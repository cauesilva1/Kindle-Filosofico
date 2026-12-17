import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { initPreferences } from './lib/preferences'
import { reconcileTrailProgress } from './lib/storage'
import './index.css'

initPreferences()
reconcileTrailProgress()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
