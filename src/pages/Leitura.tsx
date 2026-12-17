import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AudioPlayer } from '../components/AudioPlayer'
import { OndeEstou } from '../components/OndeEstou'
import { BackHeader, Btn, FixedPrimary, ProgressBar } from '../components/ui'
import { ALL_PASSAGES, getAuthor, getPassage, getWork } from '../content/trail'
import {
  cycleFontSize,
  getFontSize,
  getTheme,
  setTheme,
  type FontSize,
  type Theme,
} from '../lib/preferences'
import {
  addHighlight,
  ensureReviewCardForSource,
  getLessonDone,
  getLessonStep,
  getReadingPosition,
  getTrailProgress,
  markStudiedToday,
  patchLessonDone,
  setCurrentPassage,
  setLessonStep,
  setReadingPosition,
  type LessonStepId,
} from '../lib/storage'
import { recordStudySession } from '../lib/streak'
import { passagePlayer } from '../lib/audioPlayer'

const STEPS: { id: LessonStepId; label: string }[] = [
  { id: 'antes', label: 'Antes' },
  { id: 'ouvir', label: 'Ouvir' },
  { id: 'ler', label: 'Ler' },
  { id: 'depois', label: 'Depois' },
  { id: 'conclusao', label: 'Fim' },
]

export function Leitura() {
  const { passageId: paramId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const fromRaw = (location.state as { from?: string } | null)?.from
  const from =
    fromRaw === '/trilha' || fromRaw === '/mapa' ? fromRaw : '/'
  const progress = getTrailProgress()
  const passageId = paramId ?? progress.currentPassageId ?? ALL_PASSAGES[0]?.id
  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined

  const articleRef = useRef<HTMLElement>(null)
  const restoredRef = useRef(false)
  const [theme, setThemeState] = useState<Theme>(() => getTheme())
  const [fontSize, setFontSizeState] = useState<FontSize>(() => getFontSize())
  const [markMsg, setMarkMsg] = useState('')
  const [step, setStep] = useState<LessonStepId>(() =>
    passageId ? getLessonStep(passageId) : 'antes',
  )
  const [done, setDone] = useState(() =>
    passageId ? getLessonDone(passageId) : {},
  )
  const [listenProgress, setListenProgress] = useState(0)

  const onRealPlayback = useCallback(
    (secs: number) => {
      if (!passageId || secs < 5) return
      setDone(patchLessonDone(passageId, { ouvir: true }))
    },
    [passageId],
  )

  useEffect(() => {
    if (!passageId) return
    setStep(getLessonStep(passageId))
    setDone(getLessonDone(passageId))
    restoredRef.current = false
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [passageId])

  useEffect(() => {
    if (!passage) return
    setCurrentPassage(passage.id)
    if (restoredRef.current) return
    const saved = getReadingPosition(passage.id)
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (saved && max > 0 && step === 'ler') {
        window.scrollTo(0, saved.scrollRatio * max)
      }
      restoredRef.current = true
      markStudiedToday()
    })
  }, [passage, step])

  useEffect(() => {
    if (!passage || step !== 'ler') return
    let timer: number | undefined
    function onScroll() {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const ratio = max <= 0 ? 0 : window.scrollY / max
        setReadingPosition(passage!.id, ratio)
        if (ratio >= 0.95) {
          recordStudySession()
          setDone(patchLessonDone(passage!.id, { ler: true }))
        }
      }, 120)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [passage, step])

  useEffect(() => {
    if (step !== 'ouvir') return
    const unsub = passagePlayer.subscribe(() => {
      const s = passagePlayer.getState()
      if (s.duration > 0) setListenProgress(s.currentTime / s.duration)
      else if (s.sentenceCount > 0)
        setListenProgress((s.sentenceIndex + 1) / s.sentenceCount)
    })
    return unsub
  }, [step, passageId])

  if (!passage || !work || !author) {
    return (
      <p className="text-[var(--ink-muted)]">
        Trecho não encontrado.{' '}
        <Link to="/" className="btn btn-ghost">
          Voltar
        </Link>
      </p>
    )
  }

  const p = passage
  const w = work
  const a = author

  function goStep(next: LessonStepId) {
    setLessonStep(p.id, next)
    setStep(next)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (next === 'antes') {
      navigate(`/perguntas/${p.id}?momento=antes`, { state: { from } })
    } else if (next === 'depois') {
      navigate(`/perguntas/${p.id}?momento=depois`, { state: { from } })
    } else if (next === 'conclusao') {
      navigate(`/conclusao/${p.id}`, { state: { from } })
    }
  }

  /** Check na etapa: só quando feito de verdade (pulo não conta). */
  function isStepDone(id: LessonStepId): boolean {
    if (id === 'antes') return !!done.antes
    if (id === 'ouvir') return !!done.ouvir
    if (id === 'ler') return !!done.ler
    if (id === 'depois') return !!done.depois
    if (id === 'conclusao') return !!done.conclusao
    return false
  }

  /** Liberou a etapa (feito ou pulado). */
  function isStepPassed(id: LessonStepId): boolean {
    if (id === 'antes') return !!done.antes || !!done.antesSkipped
    if (id === 'depois') return !!done.depois || !!done.depoisSkipped
    return isStepDone(id)
  }

  function canOpenStep(id: LessonStepId): boolean {
    if (id === step) return true
    if (isStepPassed(id)) return true
    const order: LessonStepId[] = [
      'antes',
      'ouvir',
      'ler',
      'depois',
      'conclusao',
    ]
    const idx = order.indexOf(id)
    if (idx <= 0) return true
    const prev = order[idx - 1]
    return isStepPassed(prev) || step === prev
  }

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
  }

  function bumpFont() {
    setFontSizeState(cycleFontSize(fontSize))
  }

  function markSelection() {
    const sel = window.getSelection()?.toString().trim()
    const excerpt =
      sel && sel.length > 0
        ? sel.slice(0, 600)
        : (p.paragraphs[0]?.slice(0, 280) ?? '')
    if (!excerpt) return
    const hl = addHighlight({
      passageId: p.id,
      workTitle: w.title,
      author: a.name,
      excerpt,
      note: '',
    })
    ensureReviewCardForSource({
      sourceType: 'highlight',
      sourceId: hl.id,
      passageId: p.id,
      title: `${a.name} — marcação`,
      body: excerpt,
      prompt: 'Lembra por que marcou este trecho?',
    })
    setMarkMsg(
      sel
        ? 'Trecho marcado e salvo no caderno.'
        : 'Primeiro parágrafo marcado.',
    )
    window.setTimeout(() => setMarkMsg(''), 2500)
  }

  function finishReadAndAsk() {
    setDone(patchLessonDone(p.id, { ler: true }))
    goStep('depois')
  }

  function continueAfterListen() {
    // Só avança; check de Ouvir vem de reprodução real (≥5s)
    goStep('ler')
  }

  const readPos = getReadingPosition(p.id)
  const barValue =
    step === 'ouvir'
      ? listenProgress
      : step === 'ler'
        ? (readPos?.scrollRatio ?? 0)
        : STEPS.findIndex((s) => s.id === step) / (STEPS.length - 1)

  const fontLabel =
    fontSize === 'base' ? 'A' : fontSize === 'medium' ? 'A+' : 'A++'

  const depoisReady = isStepPassed('depois')

  return (
    <div className="space-y-4 lesson-pad">
      <BackHeader title={passage.title} to={from} />
      {passage.isContext && (
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Contexto · não é obra original completa
        </p>
      )}
      <ProgressBar value={barValue} />

      <div className="lesson-steps" role="list">
        {STEPS.map((s) => {
          const finished = isStepDone(s.id)
          const active = s.id === step
          // Fim só ativo se depois feita/pulada
          const blockedFim =
            s.id === 'conclusao' && !depoisReady && !active
          return (
            <button
              key={s.id}
              type="button"
              role="listitem"
              className={`lesson-step ${active ? 'lesson-step-active' : ''} ${finished ? 'lesson-step-done' : ''}`}
              onClick={() => {
                if (blockedFim) return
                if (canOpenStep(s.id)) goStep(s.id)
              }}
            >
              {finished ? '✓ ' : ''}
              {s.label}
            </button>
          )
        })}
      </div>

      <div className="flex gap-2">
        <Btn variant="ghost" onClick={bumpFont}>
          {fontLabel}
        </Btn>
        <Btn variant="ghost" onClick={toggleTheme}>
          {theme === 'dark' ? 'Claro' : 'Escuro'}
        </Btn>
      </div>

      <OndeEstou workId={work.id} />

      {step === 'antes' && (
        <div className="card space-y-3">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Pergunta antes
          </h2>
          <p>{passage.questionBefore}</p>
          <FixedPrimary>
            <Btn variant="primary" onClick={() => goStep('antes')}>
              Responder
            </Btn>
          </FixedPrimary>
        </div>
      )}

      {step === 'ouvir' && (
        <div className="space-y-4">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Ouvir
          </h2>
          <AudioPlayer
            passageId={passage.id}
            lessonMode
            onRealPlayback={onRealPlayback}
          />
          <FixedPrimary>
            <Btn variant="primary" onClick={continueAfterListen}>
              Continuar para ler
            </Btn>
          </FixedPrimary>
        </div>
      )}

      {step === 'ler' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Btn variant="round" onClick={markSelection} title="Marcar trecho">
              ✎
            </Btn>
          </div>
          {markMsg && (
            <p className="text-sm text-[var(--success)]">{markMsg}</p>
          )}
          {passage.contextBefore && (
            <p className="text-sm text-[var(--ink-muted)]">
              {passage.contextBefore}
            </p>
          )}
          <article
            ref={articleRef}
            className="card-paper space-y-4"
            style={{ fontSize: 'var(--reader-font-size)', lineHeight: 1.65 }}
          >
            {passage.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </article>
          <FixedPrimary>
            <Btn variant="primary" onClick={finishReadAndAsk}>
              Responder
            </Btn>
          </FixedPrimary>
        </div>
      )}

      {step === 'depois' && (
        <div className="card space-y-3">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Pergunta depois
          </h2>
          <p>{passage.questionAfter}</p>
          <FixedPrimary>
            <Btn variant="primary" onClick={() => goStep('depois')}>
              Responder
            </Btn>
          </FixedPrimary>
        </div>
      )}

      {step === 'conclusao' && (
        <FixedPrimary>
          <Btn
            variant="primary"
            disabled={!depoisReady}
            onClick={() => goStep('conclusao')}
          >
            Continuar
          </Btn>
        </FixedPrimary>
      )}
    </div>
  )
}
