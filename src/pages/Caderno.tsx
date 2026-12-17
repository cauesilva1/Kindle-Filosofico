import { useMemo, useState } from 'react'
import { downloadNotebook } from '../lib/exportNotebook'
import { shareNotebookCard } from '../lib/shareCard'
import { getAnswers, getHighlights } from '../lib/storage'
import { Btn } from '../components/ui'

export function Caderno() {
  const [q, setQ] = useState('')
  const [msg, setMsg] = useState('')
  const highlights = getHighlights()
  const answers = getAnswers()

  const filteredHighlights = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return highlights
    return highlights.filter(
      (h) =>
        h.excerpt.toLowerCase().includes(needle) ||
        h.note.toLowerCase().includes(needle) ||
        h.author.toLowerCase().includes(needle) ||
        h.workTitle.toLowerCase().includes(needle),
    )
  }, [highlights, q])

  const filteredAnswers = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return answers
    return answers.filter(
      (a) =>
        a.text.toLowerCase().includes(needle) ||
        a.question.toLowerCase().includes(needle) ||
        a.author.toLowerCase().includes(needle) ||
        a.workTitle.toLowerCase().includes(needle),
    )
  }, [answers, q])

  async function share(payload: {
    author: string
    workTitle: string
    excerpt: string
    note: string
  }) {
    const result = await shareNotebookCard(payload)
    setMsg(
      result === 'shared'
        ? 'Compartilhamento aberto.'
        : result === 'downloaded'
          ? 'Cartão baixado (share nativo indisponível).'
          : 'Não foi possível compartilhar.',
    )
    window.setTimeout(() => setMsg(''), 2500)
  }

  return (
    <div className="space-y-5 pb-4">
      <header className="space-y-2">
        <h1 className="screen-title">Caderno</h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Marcações e respostas. Nada some sozinho.
        </p>
      </header>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar…"
        className="w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 outline-none focus:border-[var(--accent)]"
        style={{ minHeight: 48 }}
      />

      <Btn variant="secondary" className="w-full" onClick={() => downloadNotebook()}>
        Exportar caderno (.txt)
      </Btn>
      {msg && <p className="text-sm text-[var(--success)]">{msg}</p>}

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Marcações ({filteredHighlights.length})
        </h2>
        {filteredHighlights.length === 0 && (
          <p className="text-[var(--ink-muted)]">Nenhuma marcação.</p>
        )}
        {filteredHighlights.map((h) => (
          <article key={h.id} className="card space-y-2">
            <p className="text-sm text-[var(--ink-muted)]">
              {h.author} — {h.workTitle}
            </p>
            <p style={{ fontFamily: 'var(--font-display)' }}>“{h.excerpt}”</p>
            {h.note && <p className="text-sm">{h.note}</p>}
            <Btn
              variant="secondary"
              className="w-full"
              onClick={() =>
                void share({
                  author: h.author,
                  workTitle: h.workTitle,
                  excerpt: h.excerpt,
                  note: h.note || 'Trecho marcado no estudo.',
                })
              }
            >
              Compartilhar
            </Btn>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Respostas ({filteredAnswers.length})
        </h2>
        {filteredAnswers.length === 0 && (
          <p className="text-[var(--ink-muted)]">Nenhuma resposta.</p>
        )}
        {filteredAnswers.map((a) => (
          <article key={a.id} className="card space-y-2">
            <p className="text-sm text-[var(--ink-muted)]">
              {a.author} — {a.workTitle} ·{' '}
              {a.kind === 'before' ? 'antes' : 'depois'}
            </p>
            <p className="text-sm text-[var(--ink-muted)]">{a.question}</p>
            <p style={{ fontFamily: 'var(--font-display)' }}>{a.text}</p>
            <Btn
              variant="secondary"
              className="w-full"
              onClick={() =>
                void share({
                  author: a.author,
                  workTitle: a.workTitle,
                  excerpt: a.question,
                  note: a.text,
                })
              }
            >
              Compartilhar
            </Btn>
          </article>
        ))}
      </section>
    </div>
  )
}
