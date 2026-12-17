import type { LessonStepId } from './storage'

/**
 * Áudio desligado até haver voz humana com permissão.
 *
 * Para religar sem reconstruir o fluxo:
 *   1. AUDIO_ENABLED = true
 *   2. A etapa «Ouvir» volta sozinha entre Antes e Ler
 *   3. Voltar a incluir public/audio/*.m4a e o runtime cache no PWA
 *
 * Nada de voz sintética nova nesta fase.
 */
export const AUDIO_ENABLED = false

export type LessonStepDef = { id: LessonStepId; label: string }

const STEPS_WITH_AUDIO: LessonStepDef[] = [
  { id: 'antes', label: 'Antes' },
  { id: 'ouvir', label: 'Ouvir' },
  { id: 'ler', label: 'Ler' },
  { id: 'depois', label: 'Depois' },
  { id: 'conclusao', label: 'Fim' },
]

const STEPS_WITHOUT_AUDIO: LessonStepDef[] = [
  { id: 'antes', label: 'Antes' },
  { id: 'ler', label: 'Ler' },
  { id: 'depois', label: 'Depois' },
  { id: 'conclusao', label: 'Fim' },
]

export const LESSON_STEPS: LessonStepDef[] = AUDIO_ENABLED
  ? STEPS_WITH_AUDIO
  : STEPS_WITHOUT_AUDIO

export const LESSON_STEP_ORDER: LessonStepId[] = LESSON_STEPS.map((s) => s.id)

/** Quem estava em Ouvir cai em Ler quando o áudio está desligado. */
export function normalizeLessonStep(step: LessonStepId): LessonStepId {
  if (!AUDIO_ENABLED && step === 'ouvir') return 'ler'
  return step
}

/** Próxima etapa depois da pergunta «antes». */
export function stepAfterAntes(): LessonStepId {
  return AUDIO_ENABLED ? 'ouvir' : 'ler'
}

/** Nome do Cache API de áudio — bump força o iPhone a largar m4a velhos. */
export const AUDIO_CACHE_NAME = 'estudo-audio-v2'

/** Caches antigos a apagar na abertura do app. */
export const AUDIO_CACHE_NAMES_TO_DELETE = [
  'estudo-audio-v1',
  'estudo-audio-runtime',
  AUDIO_CACHE_NAME, // também limpa v2 enquanto áudio estiver off
] as const

export async function clearOfflineAudioCaches(): Promise<void> {
  if (!('caches' in window)) return
  try {
    const keys = await caches.keys()
    await Promise.all(
      keys
        .filter(
          (k) =>
            k.includes('estudo-audio') ||
            k.includes('audio-runtime') ||
            AUDIO_CACHE_NAMES_TO_DELETE.includes(
              k as (typeof AUDIO_CACHE_NAMES_TO_DELETE)[number],
            ),
        )
        .map((k) => caches.delete(k)),
    )
  } catch {
    /* ignore */
  }
}
