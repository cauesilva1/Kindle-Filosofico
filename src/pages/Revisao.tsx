import { useState } from 'react'
import {
  getDueReviewCards,
  reviewRemembered,
  type ReviewCard,
} from '../lib/storage'
import { maybeRecordReviewCleared } from '../lib/streak'

export function Revisao() {
  const [cards, setCards] = useState(() => getDueReviewCards())
  const [draft, setDraft] = useState('')
  const current = cards[0] as ReviewCard | undefined

  function answer(remembered: boolean) {
    if (!current) return
    const before = cards.length
    reviewRemembered(current.id, remembered)
    setDraft('')
    const next = getDueReviewCards()
    setCards(next)
    maybeRecordReviewCleared(before, next.length)
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1
          className="text-3xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Revisão
        </h1>
        <p className="text-[var(--ink-muted)]">
          Intervalos: 1, 3, 7 e 30 dias. Sem pontos nem ranking.
        </p>
      </header>

      {!current ? (
        <p className="text-[var(--ink-muted)]">
          Nenhum cartão vencido. Volte amanhã ou depois de marcar/responder.
        </p>
      ) : (
        <section className="space-y-4">
          <p className="text-sm text-[var(--ink-muted)]">
            {cards.length} restante(s) hoje
          </p>
          <h2
            className="text-xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {current.title}
          </h2>
          <p className="text-[var(--ink-muted)]">{current.prompt}</p>
          <p className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 leading-relaxed">
            {current.body}
          </p>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            placeholder="Tente lembrar com as próprias palavras (opcional)…"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 outline-none focus:border-[var(--accent)]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => answer(false)}
              className="rounded-lg border border-[var(--border)] px-4 py-3"
            >
              Não lembrei
            </button>
            <button
              type="button"
              onClick={() => answer(true)}
              className="rounded-lg bg-[var(--accent)] px-4 py-3 text-[var(--bg)]"
            >
              Lembrei
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
