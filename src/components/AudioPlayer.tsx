import { useEffect, useState } from 'react'
import {
  audioUrlFor,
  passageMeta,
  passagePlainText,
} from '../content/trail'
import { passagePlayer } from '../lib/audioPlayer'
import { getAudioSpeed } from '../lib/storage'
import { recordStudySession } from '../lib/streak'

const RATES = [0.75, 1, 1.25, 1.5]

export function AudioPlayer({ passageId }: { passageId: string }) {
  const [, bump] = useState(0)
  const [ready, setReady] = useState(false)
  const [rate, setRate] = useState(getAudioSpeed)

  useEffect(() => {
    const { passage, work, author } = passageMeta(passageId)
    if (!passage || !work || !author) return

    let cancelled = false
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
        bump((n) => n + 1)
      }
    })()

    const unsub = passagePlayer.subscribe(() => bump((n) => n + 1))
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
    <section className="mt-6 space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-[var(--ink-muted)]">Áudio do trecho</p>
        <p className="text-xs text-[var(--ink-muted)]">
          {!ready
            ? 'Carregando…'
            : state.fileAvailable
              ? 'Arquivo'
              : 'Voz do sistema (reserva)'}
        </p>
      </div>

      {state.mode === 'file' && state.fileAvailable ? (
        <p className="text-xs text-[var(--ink-muted)]">
          {format(state.currentTime)} / {format(state.duration)}
        </p>
      ) : (
        <p className="text-xs text-[var(--ink-muted)]">
          Frase {Math.min(state.sentenceIndex + 1, state.sentenceCount)} /{' '}
          {state.sentenceCount} · tela permanece acesa enquanto toca
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
          onClick={() => passagePlayer.skip(-15)}
        >
          −15s
        </button>
        <button
          type="button"
          className="rounded-lg bg-[var(--accent)] px-5 py-2 text-sm text-[var(--bg)]"
          onClick={() => passagePlayer.toggle()}
        >
          {state.playing ? 'Pausar' : 'Ouvir'}
        </button>
        <button
          type="button"
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
          onClick={() => passagePlayer.skip(15)}
        >
          +15s
        </button>
        <button
          type="button"
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
          onClick={onRate}
        >
          {rate}x
        </button>
      </div>
    </section>
  )
}
