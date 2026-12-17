import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { downloadNotebook } from '../lib/exportNotebook'
import { shareNotebookCard } from '../lib/shareCard'
import {
  getAnswers,
  getHighlights,
  resetProgress,
} from '../lib/storage'
import { Btn } from '../components/ui'
import { Sheet } from '../components/Sheet'

export function Caderno() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [msg, setMsg] = useState('')
  const [resetOpen, setResetOpen] = useState(false)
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

  function doReset(clearNotebook: boolean) {
    resetProgress({ clearNotebook })
    setResetOpen(false)
    setMsg(
      clearNotebook
        ? 'Progresso e caderno reiniciados.'
        : 'Progresso reiniciado. Caderno mantido.',
    )
    window.setTimeout(() => {
      setMsg('')
      navigate('/', { replace: true })
    }, 800)
  }

  return (
    <div className="space-y-3 pb-4">
      <header className="space-y-0.5">
        <h1 className="screen-title">Caderno</h1>
        <p className="text-xs text-[var(--ink-muted)]">
          Marcações e respostas. Nada some sozinho.
        </p>
      </header>

      <div className="space-y-2">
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
        <Btn variant="ghost" className="w-full" onClick={() => setResetOpen(true)}>
          Recomeçar progresso…
        </Btn>
      </div>
      {msg && <p className="text-sm text-[var(--success)]">{msg}</p>}

      <Sheet open={resetOpen} onClose={() => setResetOpen(false)}>
        <div className="space-y-3">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Recomeçar progresso?
          </h2>
          <p className="text-sm">
            Apaga trechos feitos e a sequência de dias. O ponto zero já feito
            permanece.
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            Recomendado: exportar o caderno antes, se quiser guardar marcações
            e respostas.
          </p>
          <Btn
            variant="secondary"
            className="w-full"
            onClick={() => downloadNotebook()}
          >
            Exportar caderno agora
          </Btn>
          <Btn
            variant="primary"
            className="w-full"
            onClick={() => doReset(false)}
          >
            Só progresso (manter caderno)
          </Btn>
          <Btn
            variant="secondary"
            className="w-full"
            onClick={() => doReset(true)}
          >
            Progresso e caderno
          </Btn>
        </div>
      </Sheet>

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Marcações ({filteredHighlights.length})
        </h2>
        {filteredHighlights.length === 0 && (
          <p className="empty-compact card text-sm text-[var(--ink-muted)]">
            Nenhuma marcação ainda.
          </p>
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
          <p className="empty-compact card text-sm text-[var(--ink-muted)]">
            Nenhuma resposta ainda.
          </p>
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
