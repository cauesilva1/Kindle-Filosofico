import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  SCHOOLS,
  effectiveSchoolStatus,
  statusLabel,
} from '../content/schools'
import { Sheet } from '../components/Sheet'
import { Btn, ProgressBar } from '../components/ui'
import { setOnboardingDone } from '../lib/storage'

const SCREENS = 5
/** No ponto zero ainda não há progresso: «lendo» = início da cadeia. */
const ONBOARDING_CURRENT_SCHOOL = 'pre-socraticos'

export function PontoZero() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const rever = params.get('rever') === '1'
  const [i, setI] = useState(0)
  const [schoolId, setSchoolId] = useState<string | null>(null)

  function finish() {
    setOnboardingDone(true)
    navigate('/', { replace: !rever })
  }

  function next() {
    if (i >= SCREENS - 1) finish()
    else {
      setI((n) => n + 1)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  const school = SCHOOLS.find((s) => s.id === schoolId)
  const mainSchools = SCHOOLS.filter((s) => s.side !== 'other')
  const otherSchools = SCHOOLS.filter((s) => s.side === 'other')

  function schoolStatus(id: string) {
    return effectiveSchoolStatus(id, ONBOARDING_CURRENT_SCHOOL)
  }

  return (
    <div className="space-y-2.5 pb-4">
      <header className="space-y-1">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Ponto zero · {i + 1}/{SCREENS}
        </p>
        <ProgressBar value={(i + 1) / SCREENS} />
      </header>

      {i === 0 && (
        <section className="space-y-2">
          <h1 className="screen-title">Bem-vindo</h1>
          <p>
            Aqui você lê autores clássicos em trechos curtos — cerca de 30
            minutos por dia, um nó por vez, na ordem da trilha.
          </p>
          <div className="card space-y-1.5 text-sm">
            <p className="font-bold">O dia:</p>
            <ol className="list-decimal space-y-0.5 pl-5">
              <li>Pergunta antes</li>
              <li>Ouvir</li>
              <li>Ler</li>
              <li>Pergunta depois</li>
              <li>Revisão quando vencer</li>
            </ol>
          </div>
        </section>
      )}

      {i === 1 && (
        <section className="space-y-2">
          <h1 className="screen-title">O que é filosofia</h1>
          <p>
            Fazer perguntas sobre como viver — e responder com argumento, não
            com opinião solta.
          </p>
          <div className="card space-y-1.5">
            <p className="font-bold">Vídeo de opinião</p>
            <p className="text-sm text-[var(--ink-muted)]">
              Alguém diz o que pensa. Pode ajudar, mas não é o texto.
            </p>
            <p className="font-bold pt-1">Ler o autor</p>
            <p className="text-sm text-[var(--ink-muted)]">
              Você encontra as razões no próprio argumento — e anota as suas.
            </p>
          </div>
        </section>
      )}

      {i === 2 && (
        <section className="space-y-2">
          <h1 className="screen-title">Por que os pré-socráticos</h1>
          <p>
            A cadeia começa com a primeira discordância: do que tudo é feito —
            e o que muda de verdade. Pré-socráticos abrem o argumento; sofistas
            levam a disputa para a cidade; Sócrates muda a pergunta da natureza
            para a vida humana.
          </p>
          <div className="card space-y-1.5 text-sm">
            <p>
              <strong>Mapa e Trilha</strong> seguem a mesma ordem, por ano:
              cada escola responde à anterior. Começamos pelo começo.
            </p>
          </div>
        </section>
      )}

      {i === 3 && (
        <section className="space-y-2">
          <h1 className="screen-title">Mapa das trilhas</h1>
          <div className="card space-y-1.5">
            <p className="font-bold">Trilha 1 — Gregos</p>
            <p className="text-sm text-[var(--ink-muted)]">
              Pré-socráticos → Sofistas → Platão → Aristóteles → Epicuro →
              Lucrécio
            </p>
          </div>
          <div className="card space-y-1.5">
            <p className="font-bold">Trilha 2 — Roma e estoicos</p>
            <p className="text-sm text-[var(--ink-muted)]">
              Cícero → Sêneca → Epicteto → Marco Aurélio
            </p>
          </div>
          <p className="text-sm text-[var(--ink-muted)]">
            Depois: outras escolas no mapa — orientação, não curso novo agora.
          </p>
        </section>
      )}

      {i === 4 && (
        <section className="space-y-2">
          <h1 className="screen-title">Mapa das escolas</h1>
          <p className="text-sm text-[var(--ink-muted)]">
            Ordem do panorama. Toque abre o cartão na hora.
          </p>
          <div className="space-y-1.5">
            {mainSchools.map((s) => (
              <button
                key={s.id}
                type="button"
                className="btn btn-secondary w-full justify-between text-left"
                onClick={() => setSchoolId(s.id)}
              >
                <span>
                  {s.name}
                  <span className="mt-0.5 block text-xs font-semibold text-[var(--ink-muted)]">
                    {s.yearLabel}
                  </span>
                </span>
                <span className="text-xs font-semibold text-[var(--ink-muted)]">
                  {statusLabel(schoolStatus(s.id))}
                </span>
              </button>
            ))}
          </div>
          <p className="pt-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Outro lado do mapa
          </p>
          <div className="space-y-1.5">
            {otherSchools.map((s) => (
              <button
                key={s.id}
                type="button"
                className="btn btn-secondary w-full justify-between text-left"
                onClick={() => setSchoolId(s.id)}
              >
                <span>
                  {s.name}
                  <span className="mt-0.5 block text-xs font-semibold text-[var(--ink-muted)]">
                    {s.yearLabel}
                  </span>
                </span>
                <span className="text-xs font-semibold text-[var(--ink-muted)]">
                  {statusLabel(schoolStatus(s.id))}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <Sheet open={!!school} onClose={() => setSchoolId(null)}>
        {school && (
          <div className="space-y-2">
            <p className="font-bold">{school.name}</p>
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

      <div className="space-y-1.5 pt-0.5">
        {i < SCREENS - 1 ? (
          <Btn variant="primary" onClick={next}>
            Continuar
          </Btn>
        ) : (
          <Btn variant="primary" onClick={finish}>
            Começar pelos pré-socráticos
          </Btn>
        )}
        {i > 0 && (
          <Btn
            variant="ghost"
            className="w-full"
            onClick={() => {
              setI((n) => n - 1)
              window.scrollTo({ top: 0, behavior: 'auto' })
            }}
          >
            ← Voltar
          </Btn>
        )}
        {rever && (
          <p className="text-center text-xs text-[var(--ink-muted)]">
            Revisão do ponto zero
          </p>
        )}
      </div>
    </div>
  )
}
