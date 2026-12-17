import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { clearOfflineAudioCaches } from './lib/lessonFlow'
import { initPreferences } from './lib/preferences'
import {
  migrateLessonStepsOffAudio,
  reconcileTrailProgress,
} from './lib/storage'
import './index.css'

initPreferences()
reconcileTrailProgress()
migrateLessonStepsOffAudio()
void clearOfflineAudioCaches()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
