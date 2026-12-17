import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAuthor } from '../content/authors'
import { ALL_PASSAGES, WORKS, getPassageIndex } from '../content/trail'
import { ProgressBar } from '../components/ui'
import { getTrailProgress, setCurrentPassage } from '../lib/storage'

export function Trilha() {
  const progress = getTrailProgress()
  const currentIndex = getPassageIndex(progress.currentPassageId)
  const [tab, setTab] = useState<'obras' | 'info'>('obras')

  return (
    <div className="space-y-5 pb-4">
      <header className="space-y-2">
        <h1 className="screen-title">Trilha</h1>
        <p className="text-sm text-[var(--ink-muted)]">
          {ALL_PASSAGES.length} trechos · nó{' '}
          {Math.max(1, currentIndex + 1)}/{ALL_PASSAGES.length}
        </p>
      </header>

      <div className="flex gap-2">
        <button
          type="button"
          className={`btn flex-1 ${tab === 'obras' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('obras')}
        >
          Obras
        </button>
        <Link to="/mapa" className="btn btn-secondary flex-1">
          Mapa
        </Link>
      </div>

      {tab === 'obras' && (
        <div className="space-y-6">
          {[1, 2].map((trail) => {
            const works = WORKS.filter((w) => w.trail === trail)
            return (
              <section key={trail} className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Trilha {trail} · {trail === 1 ? 'Estoicos' : 'Gregos'}
                </h2>
                {works.map((work) => {
                  const author = getAuthor(work.authorId)
                  const done = work.passages.filter((p) =>
                    progress.completedPassageIds.includes(p.id),
                  ).length
                  const ratio = done / work.passages.length
                  return (
                    <article key={work.id} className="card space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3
                            className="text-lg leading-snug"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {work.title}
                          </h3>
                          <p className="text-sm text-[var(--ink-muted)]">
                            {author.name}
                          </p>
                        </div>
                        <span className="text-xl text-[var(--ink-muted)]" aria-hidden>
                          →
                        </span>
                      </div>
                      <ProgressBar value={ratio} />
                      <p className="text-xs text-[var(--ink-muted)]">
                        {done}/{work.passages.length} trechos
                      </p>
                      <ul className="space-y-2">
                        {work.passages.map((p, idx) => {
                          const pIndex = getPassageIndex(p.id)
                          const isDone = progress.completedPassageIds.includes(p.id)
                          const isCurrent = p.id === progress.currentPassageId
                          const isNext = pIndex === currentIndex + 1
                          const locked =
                            !isDone && !isCurrent && pIndex > currentIndex + 1
                          return (
                            <li key={p.id}>
                              {locked ? (
                                <div className="btn btn-secondary w-full justify-start opacity-60">
                                  🔒 {p.title}
                                </div>
                              ) : (
                                <Link
                                  to={`/leitura/${p.id}`}
                                  onClick={() => setCurrentPassage(p.id)}
                                  className={`btn w-full justify-start text-left ${
                                    isCurrent ? 'btn-primary' : 'btn-secondary'
                                  }`}
                                >
                                  {isDone ? '✓ ' : isCurrent ? '▶ ' : isNext ? '○ ' : ''}
                                  {isCurrent ? 'Continuar aqui — ' : ''}
                                  {p.title}
                                  {idx === 0 && !isCurrent && !isDone ? '' : ''}
                                </Link>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </article>
                  )
                })}
              </section>
            )
          })}
        </div>
      )}

      <Link to="/ponto-zero?rever=1" className="btn btn-ghost w-full">
        Rever ponto zero
      </Link>
    </div>
  )
}
