import { Link } from 'react-router-dom'
import { getAuthor } from '../content/authors'
import { ALL_PASSAGES, WORKS, getPassageIndex } from '../content/trail'
import {
  IconCheck,
  IconLock,
  IconPlay,
} from '../components/PathIcons'
import { ProgressBar } from '../components/ui'
import { getTrailProgress, setCurrentPassage } from '../lib/storage'

export function Trilha() {
  const progress = getTrailProgress()
  const currentIndex = getPassageIndex(progress.currentPassageId)

  return (
    <div className="space-y-3 pb-4">
      <header className="space-y-1">
        <h1 className="screen-title">Trilha</h1>
        <p className="text-xs text-[var(--ink-muted)]">
          {ALL_PASSAGES.length} trechos · nó{' '}
          {Math.max(1, currentIndex + 1)}/{ALL_PASSAGES.length}
        </p>
      </header>

      <div className="flex gap-2">
        <button type="button" className="btn btn-primary flex-1">
          Obras
        </button>
        <Link to="/mapa" className="btn btn-secondary flex-1">
          Mapa
        </Link>
      </div>

      <div className="space-y-4">
        {[1, 2].map((trail) => {
          const works = WORKS.filter((w) => w.trail === trail)
          return (
            <section key={trail} className="space-y-2">
              <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Trilha {trail} ·{' '}
                {trail === 1 ? 'Gregos' : 'Roma e estoicos'}
              </h2>
              {works.map((work) => {
                const author = getAuthor(work.authorId)
                const done = work.passages.filter((p) =>
                  progress.completedPassageIds.includes(p.id),
                ).length
                const ratio = done / work.passages.length
                return (
                  <article key={work.id} className="card space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3
                          className="text-base leading-snug"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {work.title}
                        </h3>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {author.name}
                        </p>
                      </div>
                      <span className="text-lg text-[var(--ink-muted)]" aria-hidden>
                        →
                      </span>
                    </div>
                    <ProgressBar value={ratio} />
                    <p className="text-xs text-[var(--ink-muted)]">
                      {done}/{work.passages.length} trechos
                    </p>
                    <ul className="space-y-1.5">
                      {work.passages.map((p) => {
                        const isDone = progress.completedPassageIds.includes(p.id)
                        const isCurrent = p.id === progress.currentPassageId
                        const locked = !isDone && !isCurrent
                        return (
                          <li key={p.id}>
                            {locked ? (
                              <div className="btn btn-secondary w-full justify-start opacity-60 gap-2">
                                <IconLock className="h-4 w-4 shrink-0" />
                                <span className="text-left">{p.title}</span>
                              </div>
                            ) : (
                              <Link
                                to={`/leitura/${p.id}`}
                                state={{ from: '/trilha' }}
                                onClick={() => setCurrentPassage(p.id)}
                                className={`btn w-full justify-start text-left gap-2 ${
                                  isCurrent ? 'btn-primary' : 'btn-secondary'
                                }`}
                              >
                                {isDone ? (
                                  <IconCheck className="h-4 w-4 shrink-0" />
                                ) : (
                                  <IconPlay className="h-4 w-4 shrink-0" />
                                )}
                                <span>
                                  {isCurrent ? 'Continuar aqui — ' : ''}
                                  {p.title}
                                </span>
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

      <Link to="/ponto-zero?rever=1" className="btn btn-ghost w-full">
        Rever ponto zero
      </Link>
    </div>
  )
}
