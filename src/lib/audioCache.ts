/** Cache por trecho — só usado quando AUDIO_ENABLED em lessonFlow.ts. */

import { AUDIO_CACHE_NAME, AUDIO_ENABLED } from './lessonFlow'

export async function cacheAudioForPassage(
  _passageId: string,
  url: string,
): Promise<void> {
  if (!AUDIO_ENABLED || !('caches' in window)) return
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME)
    const existing = await cache.match(url)
    if (existing) return
    const res = await fetch(url)
    if (res.ok) await cache.put(url, res.clone())
  } catch {
    // Sem rede ou falha: segue com streaming; offline só após sucesso.
  }
}

export async function isAudioCached(
  _passageId: string,
  url: string,
): Promise<boolean> {
  if (!AUDIO_ENABLED || !('caches' in window)) return false
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME)
    return Boolean(await cache.match(url))
  } catch {
    return false
  }
}

export async function resolveAudioSrc(url: string): Promise<string> {
  if (!AUDIO_ENABLED || !('caches' in window)) return url
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME)
    const hit = await cache.match(url)
    if (hit) {
      const blob = await hit.blob()
      return URL.createObjectURL(blob)
    }
  } catch {
    /* ignore */
  }
  return url
}
