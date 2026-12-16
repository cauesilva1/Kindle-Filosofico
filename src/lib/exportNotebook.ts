import { getAnswers, getHighlights } from './storage'

export function buildNotebookText(): string {
  const highlights = getHighlights()
  const answers = getAnswers()
  const lines: string[] = [
    'Caderno — Estudo de Filosofia',
    `Exportado em ${new Date().toLocaleString('pt-BR')}`,
    '',
    '=== MARCAÇÕES ===',
    '',
  ]

  if (highlights.length === 0) {
    lines.push('(nenhuma marcação)')
  } else {
    for (const h of highlights) {
      lines.push(`— ${h.author}, ${h.workTitle}`)
      lines.push(h.excerpt)
      if (h.note) lines.push(`Nota: ${h.note}`)
      lines.push(`Data: ${new Date(h.createdAt).toLocaleString('pt-BR')}`)
      lines.push('')
    }
  }

  lines.push('=== RESPOSTAS ===', '')
  if (answers.length === 0) {
    lines.push('(nenhuma resposta)')
  } else {
    for (const a of answers) {
      lines.push(
        `— ${a.author}, ${a.workTitle} (${a.kind === 'before' ? 'antes' : 'depois'})`,
      )
      lines.push(`Pergunta: ${a.question}`)
      lines.push(`Resposta: ${a.text}`)
      lines.push(`Data: ${new Date(a.updatedAt).toLocaleString('pt-BR')}`)
      lines.push('')
    }
  }

  return lines.join('\n')
}

export function downloadNotebook(): void {
  const text = buildNotebookText()
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `caderno-estudo-${new Date().toISOString().slice(0, 10)}.txt`
  a.click()
  URL.revokeObjectURL(url)
}
