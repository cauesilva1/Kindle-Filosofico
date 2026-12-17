import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CONCEPTS } from '../content/concepts'
import {
  AUTHOR_MARKERS,
  PHILOSOPHER_MARKERS,
  type MapMarker,
} from '../content/mapMarkers'
import { SCHOOLS, statusLabel, getSchool } from '../content/schools'
import { getWork } from '../content/trail'
import { Btn } from '../components/ui'

type Aba = 'escolas' | 'autores' | 'filosofas' | 'conceitos'

export function Mapa() {
  const [params, setParams] = useSearchParams()
  const aba = (params.get('aba') as Aba) || 'escolas'
  const [selected, setSelected] = useState<MapMarker | null>(null)
  const [schoolId, setSchoolId] = useState<string | null>(null)

  const school = schoolId ? getSchool(schoolId) : null
  const mainSchools = useMemo(
    () => SCHOOLS.filter((s) => s.side !== 'other'),
    [],
  )
  const otherSchools = useMemo(
    () => SCHOOLS.filter((s) => s.side === 'other'),
    [],
  )

  function setAba(next: Aba) {
    setParams(next === 'escolas' ? {} : { aba: next })
    setSelected(null)
    setSchoolId(null)
  }

  return (
    <div className="space-y-4 pb-4">
      <header className="space-y-1">
        <h1 className="screen-title">Mapa</h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Onde você está — e para onde o caminho aponta
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['escolas', 'Escolas'],
            ['autores', 'Autores'],
            ['filosofas', 'Filósofas'],
            ['conceitos', 'Conceitos'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`btn ${aba === id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ width: 'auto', minHeight: 44, padding: '0.5rem 0.85rem' }}
            onClick={() => setAba(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {aba === 'escolas' && (
        <div className="space-y-3">
          {mainSchools.map((s) => (
            <button
              key={s.id}
              type="button"
              className="btn btn-secondary w-full flex-col items-start gap-1 text-left"
              onClick={() => setSchoolId(s.id)}
            >
              <span className="text-base">{s.name}</span>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                {statusLabel(s.status)} · {s.guideQuestion}
              </span>
            </button>
          ))}
          <p className="pt-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Outro lado do mapa
          </p>
          {otherSchools.map((s) => (
            <button
              key={s.id}
              type="button"
              className="btn btn-secondary w-full flex-col items-start gap-1 text-left"
              onClick={() => setSchoolId(s.id)}
            >
              <span className="text-base">{s.name}</span>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                {statusLabel(s.status)}
              </span>
            </button>
          ))}
        </div>
      )}

      {aba === 'autores' && (
        <div className="space-y-2">
          <p className="text-sm text-[var(--ink-muted)]">Linha de marcos</p>
          {AUTHOR_MARKERS.map((m) => (
            <button
              key={m.id}
              type="button"
              className="btn btn-secondary w-full justify-between text-left"
              onClick={() => setSelected(m)}
            >
              <span>
                {m.name}
                <span className="mt-0.5 block text-xs font-semibold text-[var(--ink-muted)]">
                  {m.yearLabel}
                </span>
              </span>
              <span aria-hidden>→</span>
            </button>
          ))}
        </div>
      )}

      {aba === 'filosofas' && (
        <div className="space-y-2">
          <p className="text-sm text-[var(--ink-muted)]">
            Marcos de contexto — sem texto embutido além do que está no app
          </p>
          {PHILOSOPHER_MARKERS.map((m) => (
            <button
              key={m.id}
              type="button"
              className="btn btn-secondary w-full justify-between text-left"
              onClick={() => setSelected(m)}
            >
              <span>
                {m.name}
                <span className="mt-0.5 block text-xs font-semibold text-[var(--ink-muted)]">
                  {m.yearLabel}
                </span>
              </span>
              <span aria-hidden>→</span>
            </button>
          ))}
        </div>
      )}

      {aba === 'conceitos' && (
        <div className="space-y-2">
          {CONCEPTS.map((c) => (
            <div key={c.id} className="card space-y-2">
              <p className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                {c.phrase}
              </p>
              <p className="text-sm text-[var(--ink-muted)]">{c.author}</p>
              <p className="text-sm">{c.question}</p>
              <p className="text-xs text-[var(--ink-muted)]">Onde ler: {c.where}</p>
              {c.passageId && (
                <Link
                  to={`/leitura/${c.passageId}`}
                  className="btn btn-secondary w-full"
                >
                  Abrir trecho
                </Link>
              )}
              {!c.passageId && c.workId && getWork(c.workId) && (
                <Link
                  to={`/leitura/${getWork(c.workId)!.passages[0]?.id}`}
                  className="btn btn-secondary w-full"
                >
                  Abrir obra
                </Link>
              )}
            </div>
          ))}
        </div>
      )}

      {school && (
        <div className="card space-y-2">
          <p className="font-bold text-lg">{school.name}</p>
          <p>{school.guideQuestion}</p>
          <p className="text-sm text-[var(--ink-muted)]">{school.names}</p>
          <p className="text-sm">
            <strong>Reagiu a:</strong> {school.reactedAgainst}
          </p>
          <p className="text-sm font-semibold">{statusLabel(school.status)}</p>
          <Btn variant="ghost" className="w-full" onClick={() => setSchoolId(null)}>
            Fechar
          </Btn>
        </div>
      )}

      {selected && (
        <div className="card space-y-2">
          <p className="font-bold text-lg">{selected.name}</p>
          <p className="text-sm text-[var(--ink-muted)]">{selected.yearLabel}</p>
          <p>{selected.blurb}</p>
          {selected.schoolId && (
            <p className="text-sm">
              Escola:{' '}
              <button
                type="button"
                className="btn btn-ghost"
                style={{ display: 'inline-flex', minHeight: 36, padding: '0.3rem 0.6rem' }}
                onClick={() => {
                  setSelected(null)
                  setAba('escolas')
                  setSchoolId(selected.schoolId!)
                }}
              >
                {getSchool(selected.schoolId)?.name ?? selected.schoolId}
              </button>
            </p>
          )}
          {selected.workId && getWork(selected.workId) && (
            <Link
              to={`/leitura/${getWork(selected.workId)!.passages[0]?.id}`}
              className="btn btn-primary"
            >
              Onde está no caminho
            </Link>
          )}
          <Btn variant="ghost" className="w-full" onClick={() => setSelected(null)}>
            Fechar
          </Btn>
        </div>
      )}
    </div>
  )
}
