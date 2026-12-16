import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AUTHORS, getAuthor } from '../content/authors'
import { ALL_PASSAGES, WORKS, getPassageIndex } from '../content/trail'
import type { AuthorId } from '../content/types'
import { getTrailProgress, setCurrentPassage } from '../lib/storage'

export function Trilha() {
  const [params, setParams] = useSearchParams()
  const selectedId = params.get('autor') as AuthorId | null
  const selected = selectedId ? getAuthor(selectedId) : null
  const progress = getTrailProgress()
  const currentIndex = getPassageIndex(progress.currentPassageId)
  const [tab, setTab] = useState<'obras' | 'mapa'>(
    selected ? 'mapa' : 'obras',
  )

  const timeline = useMemo(
    () => [...AUTHORS].sort((a, b) => a.yearApprox - b.yearApprox),
    [],
  )

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1
          className="text-3xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Trilha e mapa
        </h1>
        <p className="text-[var(--ink-muted)]">
          Trilhas 1 e 2 do catálogo · {ALL_PASSAGES.length} trechos · posição{' '}
          {Math.max(1, currentIndex + 1)}/{ALL_PASSAGES.length}
        </p>
      </header>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('obras')}
          className={`rounded-lg px-4 py-2 text-sm ${tab === 'obras' ? 'bg-[var(--accent)] text-[var(--bg)]' : 'border border-[var(--border)]'}`}
        >
          Obras
        </button>
        <button
          type="button"
          onClick={() => setTab('mapa')}
          className={`rounded-lg px-4 py-2 text-sm ${tab === 'mapa' ? 'bg-[var(--accent)] text-[var(--bg)]' : 'border border-[var(--border)]'}`}
        >
          Mapa
        </button>
      </div>

      {tab === 'obras' && (
        <div className="space-y-6">
          {[1, 2].map((trail) => (
            <section key={trail} className="space-y-3">
              <h2 className="text-sm uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Trilha {trail}
              </h2>
              {WORKS.filter((w) => w.trail === trail).map((work) => {
                const author = getAuthor(work.authorId)
                const done = work.passages.filter((p) =>
                  progress.completedPassageIds.includes(p.id),
                ).length
                return (
                  <article
                    key={work.id}
                    className="space-y-2 border-t border-[var(--border)] pt-4"
                  >
                    <h3 style={{ fontFamily: 'var(--font-display)' }}>
                      {author.name} — {work.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)]">
                      {done}/{work.passages.length} trechos · {author.lived}
                    </p>
                    <p className="text-sm">{author.question}</p>
                    <ul className="space-y-1 text-sm">
                      {work.passages.map((p) => {
                        const active = p.id === progress.currentPassageId
                        return (
                          <li key={p.id}>
                            <Link
                              to={`/leitura/${p.id}`}
                              onClick={() => setCurrentPassage(p.id)}
                              className={
                                active
                                  ? 'text-[var(--accent)]'
                                  : 'text-[var(--ink-muted)]'
                              }
                            >
                              {active ? '▶ ' : ''}
                              {p.title}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </article>
                )
              })}
            </section>
          ))}
        </div>
      )}

      {tab === 'mapa' && (
        <div className="space-y-4">
          <p className="text-sm text-[var(--ink-muted)]">
            Linha do tempo dos autores das trilhas 1 e 2. Toque para o contexto.
          </p>
          {timeline.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setParams({ autor: a.id })
              }}
              className="block w-full border-t border-[var(--border)] py-4 text-left"
            >
              <p className="text-xs text-[var(--ink-muted)]">{a.lived}</p>
              <p
                className="text-lg"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {a.name}
              </p>
            </button>
          ))}

          {selected && (
            <section className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
              <h3
                className="text-xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {selected.name}
              </h3>
              <p className="text-sm text-[var(--ink-muted)]">{selected.lived}</p>
              <p>{selected.question}</p>
              <p className="text-sm">
                <span className="text-[var(--ink-muted)]">Antes:</span>{' '}
                {selected.before}
              </p>
              <p className="text-sm">
                <span className="text-[var(--ink-muted)]">Depois:</span>{' '}
                {selected.after}
              </p>
              {selected.influencedBy.length > 0 && (
                <p className="text-sm">
                  Influenciado por:{' '}
                  {selected.influencedBy.map((id) => getAuthor(id).name).join(', ')}
                </p>
              )}
              {selected.disagreedWith.length > 0 && (
                <p className="text-sm">
                  Em tensão com:{' '}
                  {selected.disagreedWith.map((id) => getAuthor(id).name).join(', ')}
                </p>
              )}
              <div className="space-y-1 text-sm">
                <p className="text-[var(--ink-muted)]">Na trilha:</p>
                {WORKS.filter((w) => w.authorId === selected.id).map((w) => (
                  <Link
                    key={w.id}
                    to={`/leitura/${w.passages[0]?.id}`}
                    className="block text-[var(--accent)]"
                  >
                    {w.title}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
