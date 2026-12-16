/** Cache por trecho: só o áudio ouvido fica no aparelho. */

const CACHE_NAME = 'estudo-audio-v1'

export async function cacheAudioForPassage(
  _passageId: string,
  url: string,
): Promise<void> {
  if (!('caches' in window)) return
  try {
    const cache = await caches.open(CACHE_NAME)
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
  if (!('caches' in window)) return false
  try {
    const cache = await caches.open(CACHE_NAME)
    return Boolean(await cache.match(url))
  } catch {
    return false
  }
}

export async function resolveAudioSrc(url: string): Promise<string> {
  if (!('caches' in window)) return url
  try {
    const cache = await caches.open(CACHE_NAME)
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
