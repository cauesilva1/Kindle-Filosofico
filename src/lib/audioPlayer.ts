import {
  getAudioPosition,
  getAudioSpeed,
  getSpeechSentence,
  setAudioPosition,
  setAudioSpeed,
  setSpeechSentence,
} from './storage'
import { cacheAudioForPassage, resolveAudioSrc } from './audioCache'

export type PlayerMeta = {
  passageId: string
  title: string
  artist: string
  text: string
  fileUrl: string
}

type Listener = () => void

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?…])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

export class PassageAudioPlayer {
  private audio = new Audio()
  private meta: PlayerMeta | null = null
  private mode: 'file' | 'speech' = 'file'
  private fileAvailable = false
  private playing = false
  private completeListeners = new Set<() => void>()
  private sentences: string[] = []
  private sentenceIndex = 0
  private wakeLock: WakeLockSentinel | null = null
  private listeners = new Set<Listener>()
  private objectUrl: string | null = null
  private saveTimer: number | undefined
  /** Segundos de reprodução real nesta sessão de load (seek não conta). */
  private listenedAccum = 0
  private lastTickTime = 0

  constructor() {
    this.audio.preload = 'metadata'
    this.audio.setAttribute('playsinline', 'true')
    this.audio.setAttribute('webkit-playsinline', 'true')
    this.audio.addEventListener('timeupdate', () => this.onTimeUpdate())
    this.audio.addEventListener('ended', () => {
      this.playing = false
      this.releaseWakeLock()
      this.emit()
      this.completeListeners.forEach((fn) => fn())
    })
    this.audio.addEventListener('pause', () => {
      this.playing = false
      this.emit()
    })
    this.audio.addEventListener('play', () => {
      this.playing = true
      this.emit()
    })
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  /** Dispara quando o áudio do trecho chega ao fim (arquivo ou fala). */
  onComplete(fn: () => void): () => void {
    this.completeListeners.add(fn)
    return () => this.completeListeners.delete(fn)
  }

  private emit() {
    this.listeners.forEach((fn) => fn())
  }

  getState() {
    return {
      playing: this.playing,
      mode: this.mode,
      fileAvailable: this.fileAvailable,
      currentTime: this.mode === 'file' ? this.audio.currentTime : 0,
      duration: this.mode === 'file' ? this.audio.duration || 0 : 0,
      rate: this.audio.playbackRate || getAudioSpeed(),
      sentenceIndex: this.sentenceIndex,
      sentenceCount: this.sentences.length,
      passageId: this.meta?.passageId ?? null,
    }
  }

  async load(meta: PlayerMeta): Promise<void> {
    this.stop()
    this.meta = meta
    this.sentences = splitSentences(meta.text)
    this.sentenceIndex = getSpeechSentence(meta.passageId)

    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl)
    const src = await resolveAudioSrc(meta.fileUrl)
    if (src.startsWith('blob:')) this.objectUrl = src

    this.fileAvailable = await new Promise<boolean>((resolve) => {
      let done = false
      const finish = (ok: boolean) => {
        if (done) return
        done = true
        cleanup()
        resolve(ok)
      }
      const onOk = () => finish(true)
      const onErr = () => finish(false)
      const cleanup = () => {
        this.audio.removeEventListener('loadedmetadata', onOk)
        this.audio.removeEventListener('canplay', onOk)
        this.audio.removeEventListener('error', onErr)
        window.clearTimeout(timer)
      }
      const timer = window.setTimeout(() => finish(false), 8000)
      this.audio.addEventListener('loadedmetadata', onOk)
      this.audio.addEventListener('canplay', onOk)
      this.audio.addEventListener('error', onErr)
      this.audio.src = src
      this.audio.load()
    })

    if (this.fileAvailable) {
      this.mode = 'file'
      this.audio.playbackRate = getAudioSpeed()
      const saved = getAudioPosition(meta.passageId)
      if (saved && saved.seconds > 0 && Number.isFinite(this.audio.duration)) {
        this.audio.currentTime = Math.min(
          saved.seconds,
          Math.max(0, this.audio.duration - 0.5),
        )
      }
    } else {
      this.mode = 'speech'
    }
    this.resetListenedSeconds()
    this.lastTickTime = this.audio.currentTime || 0
    this.setupMediaSession()
    this.emit()
  }

  async play(): Promise<void> {
    if (!this.meta) return
    if (this.mode === 'file' && this.fileAvailable) {
      try {
        await this.audio.play()
      } catch (err) {
        this.playing = false
        this.emit()
        const raw = err instanceof Error ? err.message : ''
        if (/NotAllowedError|user didn't interact|play\(\)|NotAllowed/i.test(raw)) {
          throw new Error('O iPhone bloqueou o áudio. Toque em Tentar de novo.')
        }
        throw new Error('Não deu para tocar agora. Toque em Tentar de novo.')
      }
      void cacheAudioForPassage(this.meta.passageId, this.meta.fileUrl)
      this.playing = true
      this.setupMediaSession()
      void this.requestWakeLock()
      this.emit()
      return
    }
    await this.playSpeechFrom(this.sentenceIndex)
  }

  pause(): void {
    if (this.mode === 'file') {
      this.audio.pause()
      this.persistFilePosition()
    } else {
      window.speechSynthesis?.cancel()
      this.releaseWakeLock()
    }
    this.playing = false
    this.emit()
  }

  async toggle(): Promise<void> {
    if (this.playing) {
      this.pause()
      return
    }
    await this.play()
  }

  getListenedSeconds(): number {
    return this.listenedAccum
  }

  resetListenedSeconds(): void {
    this.listenedAccum = 0
    this.lastTickTime = 0
  }

  skip(seconds: number): void {
    if (this.mode === 'file' && this.fileAvailable) {
      const next = Math.max(
        0,
        Math.min(
          (this.audio.duration || 0) - 0.25,
          this.audio.currentTime + seconds,
        ),
      )
      this.audio.currentTime = next
      this.lastTickTime = next
      this.persistFilePosition()
      this.emit()
      return
    }
    // Reserva speech: ±1 frase ~ equivalente grosseiro a 15s
    const delta = seconds < 0 ? -1 : 1
    this.sentenceIndex = Math.max(
      0,
      Math.min(this.sentences.length - 1, this.sentenceIndex + delta),
    )
    if (this.meta) setSpeechSentence(this.meta.passageId, this.sentenceIndex)
    if (this.playing) void this.playSpeechFrom(this.sentenceIndex)
    else this.emit()
  }

  setRate(rate: number): void {
    setAudioSpeed(rate)
    this.audio.playbackRate = rate
    this.emit()
  }

  stop(): void {
    this.audio.pause()
    try {
      this.audio.removeAttribute('src')
      this.audio.load()
    } catch {
      /* ignore */
    }
    window.speechSynthesis?.cancel()
    this.releaseWakeLock()
    this.playing = false
    this.persistFilePosition()
  }

  private onTimeUpdate() {
    if (this.playing && this.mode === 'file') {
      const t = this.audio.currentTime || 0
      const delta = t - this.lastTickTime
      // Só conta avanço contínuo; seek (±15s) salta > 2s e não marca etapa
      if (delta > 0 && delta < 2) {
        this.listenedAccum += delta
      }
      this.lastTickTime = t
      this.emit()
    }
    window.clearTimeout(this.saveTimer)
    this.saveTimer = window.setTimeout(() => this.persistFilePosition(), 250)
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.setPositionState({
          duration: this.audio.duration || 0,
          playbackRate: this.audio.playbackRate,
          position: this.audio.currentTime,
        })
      } catch {
        /* Safari pode rejeitar valores inválidos */
      }
    }
  }

  private persistFilePosition() {
    if (!this.meta || this.mode !== 'file') return
    if (!Number.isFinite(this.audio.currentTime)) return
    setAudioPosition(this.meta.passageId, this.audio.currentTime)
  }

  private setupMediaSession() {
    if (!('mediaSession' in navigator) || !this.meta) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: this.meta.title,
      artist: this.meta.artist,
      album: 'KindleFilosofico',
    })
    navigator.mediaSession.setActionHandler('play', () => void this.play())
    navigator.mediaSession.setActionHandler('pause', () => this.pause())
    navigator.mediaSession.setActionHandler('seekbackward', () => this.skip(-15))
    navigator.mediaSession.setActionHandler('seekforward', () => this.skip(15))
  }

  private async playSpeechFrom(start: number): Promise<void> {
    if (!this.meta || !window.speechSynthesis) return
    this.mode = 'speech'
    window.speechSynthesis.cancel()
    this.sentenceIndex = start
    await this.requestWakeLock()
    this.playing = true
    this.emit()
    this.speakNext()
  }

  private speakNext(): void {
    if (!this.meta || !this.playing) return
    if (this.sentenceIndex >= this.sentences.length) {
      this.playing = false
      this.releaseWakeLock()
      this.emit()
      this.completeListeners.forEach((fn) => fn())
      return
    }
    setSpeechSentence(this.meta.passageId, this.sentenceIndex)
    const u = new SpeechSynthesisUtterance(this.sentences[this.sentenceIndex])
    u.lang = 'pt-BR'
    u.rate = getAudioSpeed()
    const voices = window.speechSynthesis.getVoices()
    const pt =
      voices.find((v) => v.lang === 'pt-BR') ||
      voices.find((v) => v.lang.startsWith('pt'))
    if (pt) u.voice = pt
    u.onend = () => {
      this.sentenceIndex += 1
      this.speakNext()
      this.emit()
    }
    u.onerror = () => {
      this.playing = false
      this.releaseWakeLock()
      this.emit()
    }
    window.speechSynthesis.speak(u)
  }

  private async requestWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        this.wakeLock = await navigator.wakeLock.request('screen')
      }
    } catch {
      /* sem permissão */
    }
  }

  private releaseWakeLock() {
    void this.wakeLock?.release()
    this.wakeLock = null
  }
}

export const passagePlayer = new PassageAudioPlayer()
