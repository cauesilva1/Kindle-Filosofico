import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CONCEPTS } from '../content/concepts'
import {
  AUTHOR_MARKERS,
  ERA_LABELS,
  PHILOSOPHER_MARKERS,
  sortByYear,
  type MapMarker,
} from '../content/mapMarkers'
import {
  SCHOOLS,
  statusLabel,
  getSchool,
  effectiveSchoolStatus,
} from '../content/schools'
import { getWork, getWorkForPassage } from '../content/trail'
import { getWorkContext } from '../content/workContext'
import { getTrailProgress } from '../lib/storage'
import { Sheet } from '../components/Sheet'

type Aba = 'escolas' | 'autores' | 'filosofas' | 'conceitos'

export function Mapa() {
  const [params, setParams] = useSearchParams()
  const aba = (params.get('aba') as Aba) || 'escolas'
  const [marker, setMarker] = useState<MapMarker | null>(null)
  const [schoolId, setSchoolId] = useState<string | null>(null)

  const progress = getTrailProgress()
  const currentWork = getWorkForPassage(progress.currentPassageId)
  const currentSchoolId =
    (currentWork && getWorkContext(currentWork.id)?.schoolId) ?? null

  const school = schoolId ? getSchool(schoolId) : null
  const mainSchools = useMemo(
    () => SCHOOLS.filter((s) => s.side !== 'other'),
    [],
  )
  const otherSchools = useMemo(
    () => SCHOOLS.filter((s) => s.side === 'other'),
    [],
  )

  function schoolStatus(id: string) {
    return effectiveSchoolStatus(id, currentSchoolId)
  }

  const authorsByEra = useMemo(() => {
    const sorted = sortByYear(AUTHOR_MARKERS)
    const groups: { era: MapMarker['era']; items: MapMarker[] }[] = []
    for (const m of sorted) {
      const last = groups[groups.length - 1]
      if (!last || last.era !== m.era) groups.push({ era: m.era, items: [m] })
      else last.items.push(m)
    }
    return groups
  }, [])

  const philosophersByEra = useMemo(() => {
    const sorted = sortByYear(PHILOSOPHER_MARKERS)
    const groups: { era: MapMarker['era']; items: MapMarker[] }[] = []
    for (const m of sorted) {
      const last = groups[groups.length - 1]
      if (!last || last.era !== m.era) groups.push({ era: m.era, items: [m] })
      else last.items.push(m)
    }
    return groups
  }, [])

  function setAba(next: Aba) {
    setParams(next === 'escolas' ? {} : { aba: next })
    setMarker(null)
    setSchoolId(null)
  }

  return (
    <div className="space-y-3 pb-4">
      <header className="space-y-0.5">
        <h1 className="screen-title">Mapa</h1>
        <p className="text-xs text-[var(--ink-muted)]">
          Escolas na ordem do panorama; autores e filósofas por ano
        </p>
      </header>

      <div className="mapa-tabs" role="tablist" aria-label="Abas do mapa">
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
            role="tab"
            aria-selected={aba === id}
            className={`btn ${aba === id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setAba(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {aba === 'escolas' && (
        <div className="space-y-2">
          <p className="text-xs text-[var(--ink-muted)]">
            Ordem Filosofatos (cadeia de discordância). Anos no cartão.
          </p>
          {mainSchools.map((s) => {
            const st = schoolStatus(s.id)
            const mapOnly = st === 'map-only'
            return (
              <button
                key={s.id}
                type="button"
                className={`mapa-school-card w-full justify-between text-left ${
                  mapOnly ? 'mapa-school-quiet' : 'btn btn-secondary'
                } ${st === 'reading' ? 'marker-major' : ''}`}
                onClick={() => setSchoolId(s.id)}
              >
                <span className="mapa-school-line">
                  <span className="font-bold">{s.name}</span>
                  <span className="text-xs font-semibold text-[var(--ink-muted)]">
                    {s.yearLabel}
                  </span>
                </span>
                <span className="text-xs font-semibold text-[var(--ink-muted)] shrink-0">
                  {statusLabel(st)}
                </span>
              </button>
            )
          })}
          <p className="mapa-era">Outro lado do mapa</p>
          {otherSchools.map((s) => {
            const st = schoolStatus(s.id)
            const mapOnly = st === 'map-only'
            return (
              <button
                key={s.id}
                type="button"
                className={`mapa-school-card w-full justify-between text-left ${
                  mapOnly ? 'mapa-school-quiet' : 'btn btn-secondary'
                }`}
                onClick={() => setSchoolId(s.id)}
              >
                <span className="mapa-school-line">
                  <span className="font-bold">{s.name}</span>
                  <span className="text-xs font-semibold text-[var(--ink-muted)]">
                    {s.yearLabel}
                  </span>
                </span>
                <span className="text-xs font-semibold text-[var(--ink-muted)] shrink-0">
                  {statusLabel(st)}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {aba === 'autores' && (
        <div className="space-y-2">
          {authorsByEra.map((g) => (
            <div key={g.era}>
              <p className="mapa-era">{ERA_LABELS[g.era]}</p>
              {g.items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`w-full justify-between text-left mb-2 ${
                    m.workId
                      ? `btn btn-secondary ${m.major ? 'marker-major' : ''}`
                      : 'mapa-school-quiet'
                  }`}
                  onClick={() => setMarker(m)}
                >
                  <span>
                    {m.name}
                    <span className="mt-0.5 block text-xs font-semibold text-[var(--ink-muted)]">
                      {m.yearLabel}
                    </span>
                    {m.workId ? (
                      <span className="badge-in-app">No caminho</span>
                    ) : (
                      <span className="badge-map-only">Só no mapa</span>
                    )}
                  </span>
                  {m.workId ? <span aria-hidden>→</span> : null}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {aba === 'filosofas' && (
        <div className="space-y-2">
          {philosophersByEra.map((g) => (
            <div key={g.era}>
              <p className="mapa-era">{ERA_LABELS[g.era]}</p>
              {g.items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`w-full justify-between text-left mb-2 ${
                    m.workId
                      ? `btn btn-secondary ${m.major ? 'marker-major' : ''}`
                      : 'mapa-school-quiet'
                  }`}
                  onClick={() => setMarker(m)}
                >
                  <span>
                    {m.name}
                    <span className="mt-0.5 block text-xs font-semibold text-[var(--ink-muted)]">
                      {m.yearLabel}
                    </span>
                    {!m.workId && (
                      <span className="badge-map-only">Só no mapa</span>
                    )}
                  </span>
                  {m.workId ? <span aria-hidden>→</span> : null}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {aba === 'conceitos' && (
        <div className="space-y-2">
          <p className="text-xs text-[var(--ink-muted)]">
            Só o caminho grego e romano nesta fase
          </p>
          {CONCEPTS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="btn btn-secondary w-full flex-col items-start gap-1 text-left"
              onClick={() =>
                setMarker({
                  id: c.id,
                  name: c.phrase,
                  kind: 'author',
                  blurb: `${c.question} · ${c.where}`,
                  yearLabel: c.author,
                  yearApprox: 0,
                  era: 'grecia',
                  workId: c.workId,
                })
              }
            >
              <span className="text-base">{c.phrase}</span>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                {c.author}
              </span>
            </button>
          ))}
        </div>
      )}

      <Sheet open={!!school} onClose={() => setSchoolId(null)}>
        {school && (
          <div className="space-y-2">
            <p className="font-bold text-lg">{school.name}</p>
            <p className="text-sm text-[var(--ink-muted)]">{school.yearLabel}</p>
            <p>{school.guideQuestion}</p>
            <p className="text-sm text-[var(--ink-muted)]">{school.names}</p>
            <p className="text-sm">
              <strong>Reagiu a:</strong> {school.reactedAgainst}
            </p>
            <p className="text-sm font-semibold">
              {statusLabel(schoolStatus(school.id))}
            </p>
          </div>
        )}
      </Sheet>

      <Sheet open={!!marker} onClose={() => setMarker(null)}>
        {marker && (
          <div className="space-y-2">
            <p className="font-bold text-lg">{marker.name}</p>
            <p className="text-sm text-[var(--ink-muted)]">{marker.yearLabel}</p>
            <p>{marker.blurb}</p>
            {(marker.id === 'lucrecio' || marker.id === 'cicero') && (
              <p className="text-sm text-[var(--ink-muted)]">
                Contemporâneos (séc. I a.C.). Na trilha Lucrécio fecha os
                gregos e Cícero abre Roma — ordem da cadeia, sem afirmar
                cronologia perfeita entre os dois.
              </p>
            )}
            {marker.schoolId && (
              <p className="text-sm">
                Escola: {getSchool(marker.schoolId)?.name ?? marker.schoolId}
              </p>
            )}
            {marker.workId && getWork(marker.workId) && (
              <Link
                to={`/leitura/${getWork(marker.workId)!.passages[0]?.id}`}
                state={{ from: '/mapa' }}
                className="btn btn-primary"
                onClick={() => setMarker(null)}
              >
                Onde está no caminho
              </Link>
            )}
          </div>
        )}
      </Sheet>
    </div>
  )
}
