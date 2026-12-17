import { useEffect, useState } from 'react'
import {
  audioUrlFor,
  passageMeta,
  passagePlainText,
} from '../content/trail'
import { passagePlayer } from '../lib/audioPlayer'
import { getAudioSpeed } from '../lib/storage'
import { recordStudySession } from '../lib/streak'
import { Btn } from './ui'

const RATES = [0.75, 1, 1.25, 1.5]

export function AudioPlayer({
  passageId,
  lessonMode = false,
}: {
  passageId: string
  lessonMode?: boolean
}) {
  const [tick, setTick] = useState(0)
  const [ready, setReady] = useState(false)
  const [rate, setRate] = useState(getAudioSpeed)

  useEffect(() => {
    const { passage, work, author } = passageMeta(passageId)
    if (!passage || !work || !author) return

    let cancelled = false
    setReady(false)
    void (async () => {
      await passagePlayer.load({
        passageId,
        title: `${work.title} — ${passage.title}`,
        artist: author.name,
        text: passagePlainText(passage),
        fileUrl: audioUrlFor(passageId),
      })
      if (!cancelled) {
        setReady(true)
        setTick((n) => n + 1)
      }
    })()

    const unsub = passagePlayer.subscribe(() => setTick((n) => n + 1))
    const unsubDone = passagePlayer.onComplete(() => {
      recordStudySession()
    })
    return () => {
      cancelled = true
      unsub()
      unsubDone()
      passagePlayer.pause()
    }
  }, [passageId])

  const state = passagePlayer.getState()
  void tick

  function format(t: number) {
    if (!Number.isFinite(t) || t < 0) return '0:00'
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  function onRate() {
    const i = RATES.indexOf(rate)
    const next = RATES[(i + 1) % RATES.length] ?? 1
    setRate(next)
    passagePlayer.setRate(next)
  }

  return (
    <section className="card space-y-4" style={{ marginBottom: lessonMode ? '0.5rem' : 0 }}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-[var(--ink-muted)]">Áudio</p>
        <p className="text-xs text-[var(--ink-muted)]">
          {!ready
            ? 'Carregando…'
            : state.fileAvailable
              ? 'Arquivo'
              : 'Voz do sistema'}
        </p>
      </div>

      {state.mode === 'file' && state.fileAvailable ? (
        <p className="text-sm text-[var(--ink-muted)]">
          {format(state.currentTime)} / {format(state.duration)}
        </p>
      ) : (
        <p className="text-xs text-[var(--ink-muted)]">
          Frase {Math.min(state.sentenceIndex + 1, state.sentenceCount)} /{' '}
          {state.sentenceCount}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pb-2">
        <Btn
          variant="round"
          onClick={() => passagePlayer.skip(-15)}
          aria-label="Voltar 15 segundos"
        >
          −15
        </Btn>
        <Btn
          variant="primary"
          style={{ width: '11rem', minWidth: '11rem' }}
          onClick={() => {
            void passagePlayer.toggle()
            setTick((n) => n + 1)
          }}
        >
          {state.playing ? '❚❚ Pausar' : '▶ Ouvir'}
        </Btn>
        <Btn
          variant="round"
          onClick={() => passagePlayer.skip(15)}
          aria-label="Avançar 15 segundos"
        >
          +15
        </Btn>
        <Btn variant="round" onClick={onRate} aria-label="Velocidade">
          {rate}x
        </Btn>
      </div>
    </section>
  )
}
