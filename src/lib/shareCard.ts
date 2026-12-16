/**
 * Gera cartão no aparelho (canvas) e abre Web Share API.
 * Sem servidor, sem conta.
 */

export type SharePayload = {
  author: string
  workTitle: string
  excerpt: string
  note: string
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = w
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

export async function shareNotebookCard(
  payload: SharePayload,
): Promise<'shared' | 'downloaded' | 'failed'> {
  const canvas = document.createElement('canvas')
  const w = 1080
  const h = 1350
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return 'failed'

  // Fundo
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, '#1a1612')
  grad.addColorStop(1, '#2c261e')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  ctx.fillStyle = '#c4a574'
  ctx.fillRect(72, 72, 120, 6)

  ctx.fillStyle = '#a89a86'
  ctx.font = '28px -apple-system, system-ui, sans-serif'
  ctx.fillText('Estudo de Filosofia', 72, 140)

  ctx.fillStyle = '#e8dfd0'
  ctx.font = '600 44px Georgia, serif'
  const authorLines = wrapText(ctx, payload.author, w - 144)
  let y = 220
  for (const line of authorLines) {
    ctx.fillText(line, 72, y)
    y += 56
  }

  ctx.fillStyle = '#c4a574'
  ctx.font = '32px Georgia, serif'
  const workLines = wrapText(ctx, payload.workTitle, w - 144)
  y += 12
  for (const line of workLines) {
    ctx.fillText(line, 72, y)
    y += 44
  }

  y += 36
  ctx.fillStyle = '#e8dfd0'
  ctx.font = '36px Georgia, serif'
  const excerptLines = wrapText(ctx, `“${payload.excerpt}”`, w - 144).slice(
    0,
    12,
  )
  for (const line of excerptLines) {
    ctx.fillText(line, 72, y)
    y += 48
  }

  if (payload.note.trim()) {
    y += 40
    ctx.fillStyle = '#a89a86'
    ctx.font = '28px -apple-system, system-ui, sans-serif'
    ctx.fillText('Minha nota', 72, y)
    y += 44
    ctx.fillStyle = '#e8dfd0'
    ctx.font = '32px Georgia, serif'
    for (const line of wrapText(ctx, payload.note, w - 144).slice(0, 8)) {
      ctx.fillText(line, 72, y)
      y += 44
    }
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  )
  if (!blob) return 'failed'

  const file = new File([blob], 'estudo-cartao.png', { type: 'image/png' })
  const text = `${payload.author} — ${payload.workTitle}\n\n“${payload.excerpt}”\n\n${payload.note}`

  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: `${payload.author} — ${payload.workTitle}`,
        text,
      })
      return 'shared'
    }
    if (navigator.share) {
      await navigator.share({ title: payload.author, text })
      return 'shared'
    }
  } catch (err) {
    if ((err as Error).name === 'AbortError') return 'failed'
  }

  // Fallback: download do cartão
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'estudo-cartao.png'
  a.click()
  URL.revokeObjectURL(url)
  return 'downloaded'
}
