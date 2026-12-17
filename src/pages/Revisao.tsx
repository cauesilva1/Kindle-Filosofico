import { useState } from 'react'
import {
  getDueReviewCards,
  reviewRemembered,
  type ReviewCard,
} from '../lib/storage'
import { maybeRecordReviewCleared } from '../lib/streak'
import { BackHeader, Btn } from '../components/ui'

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
    <div className="space-y-5 pb-8">
      <BackHeader title="Revisão" to="/" />
      <p className="text-sm text-[var(--ink-muted)]">
        Intervalos 1, 3, 7 e 30 dias. Dívida só some quando você responde.
      </p>

      {!current ? (
        <div className="card">
          <p className="text-[var(--ink-muted)]">
            Nenhum cartão vencido. Continue o caminho — a revisão aparece como nó
            quando houver dívida.
          </p>
        </div>
      ) : (
        <section className="space-y-4">
          <p className="text-sm font-semibold text-[var(--accent-deep)]">
            {cards.length} na fila
          </p>
          <h2
            className="text-xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {current.title}
          </h2>
          <p className="text-[var(--ink-muted)]">{current.prompt}</p>
          <div className="card-paper leading-relaxed">{current.body}</div>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            placeholder="Lembrar com as próprias palavras (opcional)…"
            className="w-full resize-y rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4 outline-none focus:border-[var(--accent)]"
          />
          <div className="flex flex-col gap-2">
            <Btn variant="primary" onClick={() => answer(true)}>
              Lembrei
            </Btn>
            <Btn variant="secondary" className="w-full" onClick={() => answer(false)}>
              Não lembrei
            </Btn>
          </div>
        </section>
      )}
    </div>
  )
}
