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

/** Mínimo de reprodução real para considerar a etapa Ouvir feita. */
export const OUVIR_MIN_SECONDS = 5

export function AudioPlayer({
  passageId,
  lessonMode = false,
  onRealPlayback,
}: {
  passageId: string
  lessonMode?: boolean
  /** Dispara só com reprodução real (não seek). */
  onRealPlayback?: (listenedSeconds: number) => void
}) {
  const [tick, setTick] = useState(0)
  const [ready, setReady] = useState(false)
  const [rate, setRate] = useState(getAudioSpeed)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const { passage, work, author } = passageMeta(passageId)
    if (!passage || !work || !author) return

    let cancelled = false
    setReady(false)
    setError(null)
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

    const unsub = passagePlayer.subscribe(() => {
      setTick((n) => n + 1)
      const listened = passagePlayer.getListenedSeconds()
      if (listened >= OUVIR_MIN_SECONDS) onRealPlayback?.(listened)
    })
    const unsubDone = passagePlayer.onComplete(() => {
      recordStudySession()
      onRealPlayback?.(Math.max(OUVIR_MIN_SECONDS, passagePlayer.getListenedSeconds()))
    })
    return () => {
      cancelled = true
      unsub()
      unsubDone()
      passagePlayer.pause()
    }
  }, [passageId, onRealPlayback])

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

  async function onToggle() {
    setBusy(true)
    setError(null)
    try {
      await passagePlayer.toggle()
      setTick((n) => n + 1)
    } catch (err) {
      const raw = err instanceof Error ? err.message : ''
      const blocked =
        /NotAllowedError|user didn't interact|play\(\)|NotAllowed/i.test(raw)
      const missing =
        /no supported source|MEDIA_ERR|decode|network|404|Failed to load/i.test(
          raw,
        )
      setError(
        blocked
          ? 'O iPhone bloqueou o áudio. Toque em Tentar de novo.'
          : missing
            ? 'Não foi possível carregar o áudio. Toque em Tentar de novo.'
            : 'Não deu para tocar agora. Toque em Tentar de novo.',
      )
    } finally {
      setBusy(false)
      setTick((n) => n + 1)
    }
  }

  return (
    <section
      className="card space-y-2.5"
      style={{ marginBottom: lessonMode ? '0.5rem' : 0 }}
    >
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

      {error && (
        <div className="card space-y-2" style={{ background: 'color-mix(in srgb, #b54a3a 12%, var(--bg-elevated))' }}>
          <p className="text-sm font-semibold" style={{ color: '#8a3428' }}>
            {error}
          </p>
          <Btn variant="secondary" className="w-full" onClick={() => void onToggle()}>
            Tentar de novo
          </Btn>
        </div>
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
          disabled={busy || !ready}
          onClick={() => void onToggle()}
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
