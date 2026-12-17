import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AudioPlayer } from '../components/AudioPlayer'
import { OndeEstou } from '../components/OndeEstou'
import { Btn, FixedPrimary } from '../components/ui'
import { ALL_PASSAGES, getAuthor, getPassage, getWork, nextPassage } from '../content/trail'
import {
  AUDIO_ENABLED,
  LESSON_STEPS,
  LESSON_STEP_ORDER,
  stepAfterAntes,
} from '../lib/lessonFlow'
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
  getAnswer,
  getLessonDone,
  getLessonStep,
  getReadingPosition,
  getTrailProgress,
  markPassageCompleted,
  markStudiedToday,
  patchLessonDone,
  setCurrentPassage,
  setLessonStep,
  setReadingPosition,
  upsertAnswer,
  type LessonStepId,
} from '../lib/storage'
import { recordStudySession } from '../lib/streak'
import { passagePlayer } from '../lib/audioPlayer'

const STEP_LABEL: Record<LessonStepId, string> = {
  antes: 'Antes',
  ouvir: 'Ouvir',
  ler: 'Ler',
  depois: 'Depois',
  conclusao: 'Fim',
}

export function Leitura() {
  const { passageId: paramId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const fromRaw = (location.state as { from?: string } | null)?.from
  const from =
    fromRaw === '/' || fromRaw === '/trilha' || fromRaw === '/mapa'
      ? fromRaw
      : '/trilha'
  const progress = getTrailProgress()
  const passageId = paramId ?? progress.currentPassageId ?? ALL_PASSAGES[0]?.id
  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined

  const articleRef = useRef<HTMLElement>(null)
  const restoredRef = useRef(false)
  const [theme, setThemeState] = useState<Theme>(() => getTheme())
  const [fontSize, setFontSizeState] = useState<FontSize>(() => getFontSize())
  const [showSettings, setShowSettings] = useState(false)
  const [markMsg, setMarkMsg] = useState('')
  const [step, setStep] = useState<LessonStepId>(() =>
    passageId ? getLessonStep(passageId) : 'antes',
  )
  const [done, setDone] = useState(() =>
    passageId ? getLessonDone(passageId) : {},
  )
  const [listenProgress, setListenProgress] = useState(0)
  const [resumeSeen, setResumeSeen] = useState(false)
  const [skipConfirm, setSkipConfirm] = useState(false)
  const [antesText, setAntesText] = useState('')
  const [depoisText, setDepoisText] = useState('')

  const existingAntes = useMemo(
    () => (passageId ? getAnswer(passageId, 'before') : undefined),
    [passageId],
  )
  const existingDepois = useMemo(
    () => (passageId ? getAnswer(passageId, 'after') : undefined),
    [passageId],
  )

  useEffect(() => {
    if (!passageId) return
    const s = getLessonStep(passageId)
    setStep(s)
    setDone(getLessonDone(passageId))
    setAntesText(getAnswer(passageId, 'before')?.text ?? '')
    setDepoisText(getAnswer(passageId, 'after')?.text ?? '')
    setResumeSeen(s === 'antes')
    setSkipConfirm(false)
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
      if (saved && max > 0 && step === 'ler' && resumeSeen) {
        window.scrollTo(0, saved.scrollRatio * max)
      }
      restoredRef.current = true
      markStudiedToday()
    })
  }, [passage, step, resumeSeen])

  useEffect(() => {
    if (!passage || step !== 'ler' || !resumeSeen) return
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
  }, [passage, step, resumeSeen])

  useEffect(() => {
    if (!AUDIO_ENABLED || step !== 'ouvir') return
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
        Texto não encontrado.{' '}
        <Link to="/trilha" className="btn btn-ghost">
          Voltar
        </Link>
      </p>
    )
  }

  const p = passage
  const w = work
  const a = author

  function goStep(next: LessonStepId) {
    if (next === 'conclusao') {
      navigate(`/conclusao/${p.id}`, { state: { from } })
      return
    }
    setLessonStep(p.id, next)
    setStep(next)
    setSkipConfirm(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  function isStepDone(id: LessonStepId): boolean {
    if (id === 'antes') return !!done.antes
    if (id === 'ouvir') return !!done.ouvir
    if (id === 'ler') return !!done.ler
    if (id === 'depois') return !!done.depois
    if (id === 'conclusao') return !!done.conclusao
    return false
  }

  function isStepPassed(id: LessonStepId): boolean {
    if (id === 'antes') return !!done.antes || !!done.antesSkipped
    if (id === 'depois') return !!done.depois || !!done.depoisSkipped
    return isStepDone(id)
  }

  function canOpenStep(id: LessonStepId): boolean {
    if (id === 'conclusao') return false
    if (id === step) return true
    if (isStepPassed(id)) return true
    const idx = LESSON_STEP_ORDER.indexOf(id)
    if (idx <= 0) return true
    const prev = LESSON_STEP_ORDER[idx - 1]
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

  function saveAntes() {
    const trimmed = antesText.trim()
    if (!trimmed) return
    const ans = upsertAnswer({
      passageId: p.id,
      workTitle: w.title,
      author: a.name,
      kind: 'before',
      question: p.questionBefore,
      text: trimmed,
    })
    ensureReviewCardForSource({
      sourceType: 'answer',
      sourceId: ans.id,
      passageId: p.id,
      title: `${a.name} — resposta (antes)`,
      body: trimmed,
      prompt: p.questionBefore,
    })
    setDone(patchLessonDone(p.id, { antes: true, antesSkipped: false }))
    goStep(stepAfterAntes())
  }

  function saveDepoisAndFinish() {
    const trimmed = depoisText.trim()
    if (!trimmed) return
    const ans = upsertAnswer({
      passageId: p.id,
      workTitle: w.title,
      author: a.name,
      kind: 'after',
      question: p.questionAfter,
      text: trimmed,
    })
    ensureReviewCardForSource({
      sourceType: 'answer',
      sourceId: ans.id,
      passageId: p.id,
      title: `${a.name} — resposta (depois)`,
      body: trimmed,
      prompt: p.questionAfter,
    })
    setDone(
      patchLessonDone(p.id, {
        depois: true,
        depoisSkipped: false,
        conclusao: true,
      }),
    )
    markPassageCompleted(p.id)
    recordStudySession()
    const n = nextPassage(p.id)
    if (n) setCurrentPassage(n.id)
    setLessonStep(p.id, 'conclusao')
    navigate(`/conclusao/${p.id}`, { state: { from } })
  }

  function confirmSkip() {
    if (step === 'antes') {
      setDone(patchLessonDone(p.id, { antesSkipped: true }))
      setSkipConfirm(false)
      goStep(stepAfterAntes())
      return
    }
    if (step === 'depois') {
      // Não conclui o texto — só sai sem avançar progresso.
      setDone(patchLessonDone(p.id, { depoisSkipped: true }))
      setSkipConfirm(false)
      navigate(from === '/mapa' ? '/mapa' : '/trilha', { replace: false })
    }
  }

  const fontLabel =
    fontSize === 'base' ? 'A' : fontSize === 'medium' ? 'A+' : 'A++'
  const showResume = !resumeSeen && step !== 'antes'
  const canSaveAntes = antesText.trim().length > 0
  const canSaveDepois = depoisText.trim().length > 0
  const canFinishRead = !!done.ler || (getReadingPosition(p.id)?.scrollRatio ?? 0) >= 0.85

  if (showResume) {
    return (
      <div className="space-y-4 lesson-pad">
        <Link to={from} className="btn btn-ghost sticky-back">
          ← Voltar
        </Link>
        <h1 className="screen-title" style={{ fontSize: '1.55rem' }}>
          Continuar
        </h1>
        <div className="card space-y-2">
          <p className="text-sm text-[var(--ink-muted)]">{w.title}</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
            Você parou no {STEP_LABEL[step]}
          </p>
          <p className="text-sm">{p.title}</p>
        </div>
        <FixedPrimary>
          <Btn variant="primary" onClick={() => setResumeSeen(true)}>
            Continuar de onde parei
          </Btn>
          <Btn
            variant="ghost"
            className="w-full mt-2"
            onClick={() => {
              setResumeSeen(true)
              goStep('antes')
            }}
          >
            Recomeçar do início
          </Btn>
        </FixedPrimary>
      </div>
    )
  }

  return (
    <div className="space-y-3 lesson-pad">
      <div className="sticky-back-row">
        <Link to={from} className="btn btn-ghost sticky-back">
          ← Voltar
        </Link>
        <Btn
          variant="ghost"
          className="shrink-0"
          onClick={() => setShowSettings((v) => !v)}
        >
          Ajustes
        </Btn>
      </div>

      {passage.isContext && (
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Contexto · não é obra original completa
        </p>
      )}

      <div className="lesson-steps" role="list">
        {LESSON_STEPS.map((s) => {
          const finished = isStepDone(s.id)
          const active = s.id === step
          const isFim = s.id === 'conclusao'
          return (
            <button
              key={s.id}
              type="button"
              role="listitem"
              disabled={isFim}
              className={`lesson-step ${active ? 'lesson-step-active' : ''} ${finished ? 'lesson-step-done' : ''} ${isFim ? 'lesson-step-fim' : ''}`}
              onClick={() => {
                if (isFim) return
                if (canOpenStep(s.id)) goStep(s.id)
              }}
            >
              {finished ? '✓ ' : ''}
              {s.label}
            </button>
          )
        })}
      </div>

      {showSettings && (
        <div className="card flex gap-2">
          <Btn variant="secondary" className="flex-1" onClick={bumpFont}>
            Fonte {fontLabel}
          </Btn>
          <Btn variant="secondary" className="flex-1" onClick={toggleTheme}>
            Tema {theme === 'dark' ? 'claro' : 'escuro'}
          </Btn>
        </div>
      )}

      <OndeEstou workId={work.id} collapsed />

      {step === 'antes' && (
        <div className="space-y-3">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Pergunta antes
          </h2>
          <p>{passage.questionBefore}</p>
          <textarea
            value={antesText}
            onChange={(e) => setAntesText(e.target.value)}
            rows={6}
            placeholder="Escreva com as suas palavras…"
            className="w-full resize-y rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4 leading-relaxed outline-none focus:border-[var(--accent)]"
          />
          {existingAntes && (
            <p className="text-xs text-[var(--ink-muted)]">
              Já havia uma resposta salva — pode editar.
            </p>
          )}
          <FixedPrimary>
            <Btn
              variant="primary"
              onClick={saveAntes}
              disabled={!canSaveAntes}
            >
              {canSaveAntes ? 'Salvar e ler' : 'Escreva algo para continuar'}
            </Btn>
            {!skipConfirm ? (
              <button
                type="button"
                className="skip-link"
                onClick={() => setSkipConfirm(true)}
              >
                Pular pergunta
              </button>
            ) : (
              <div className="card space-y-2 mt-2 text-sm">
                <p>
                  Pular não marca o texto como feito. Só segue para a leitura.
                </p>
                <Btn variant="secondary" className="w-full" onClick={confirmSkip}>
                  Entendi, pular
                </Btn>
                <Btn
                  variant="ghost"
                  className="w-full"
                  onClick={() => setSkipConfirm(false)}
                >
                  Cancelar
                </Btn>
              </div>
            )}
          </FixedPrimary>
        </div>
      )}

      {AUDIO_ENABLED && step === 'ouvir' && (
        <div className="space-y-4">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Ouvir
          </h2>
          <AudioPlayer
            passageId={passage.id}
            lessonMode
            onRealPlayback={(secs) => {
              if (secs < 5) return
              setDone(patchLessonDone(passage.id, { ouvir: true }))
            }}
          />
          <p className="text-xs text-[var(--ink-muted)]" aria-hidden>
            {Math.round(listenProgress * 100)}%
          </p>
          <FixedPrimary>
            <Btn variant="primary" onClick={() => goStep('ler')}>
              Continuar para ler
            </Btn>
          </FixedPrimary>
        </div>
      )}

      {step === 'ler' && (
        <div className="space-y-3">
          <Btn variant="secondary" className="w-full" onClick={markSelection}>
            ✎ Marcar trecho
          </Btn>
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
            <Btn
              variant="primary"
              onClick={() => {
                setDone(patchLessonDone(p.id, { ler: true }))
                goStep('depois')
              }}
              disabled={!canFinishRead}
            >
              {canFinishRead
                ? 'Terminei de ler'
                : 'Role até o fim para continuar'}
            </Btn>
          </FixedPrimary>
        </div>
      )}

      {step === 'depois' && (
        <div className="space-y-3">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Pergunta depois
          </h2>
          <p>{passage.questionAfter}</p>
          <textarea
            value={depoisText}
            onChange={(e) => setDepoisText(e.target.value)}
            rows={6}
            placeholder="Escreva com as suas palavras…"
            className="w-full resize-y rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4 leading-relaxed outline-none focus:border-[var(--accent)]"
          />
          {existingDepois && (
            <p className="text-xs text-[var(--ink-muted)]">
              Já havia uma resposta salva — pode editar.
            </p>
          )}
          <FixedPrimary>
            <Btn
              variant="primary"
              onClick={saveDepoisAndFinish}
              disabled={!canSaveDepois}
            >
              {canSaveDepois
                ? 'Salvar e concluir'
                : 'Escreva algo para continuar'}
            </Btn>
            {!skipConfirm ? (
              <button
                type="button"
                className="skip-link"
                onClick={() => setSkipConfirm(true)}
              >
                Pular pergunta
              </button>
            ) : (
              <div className="card space-y-2 mt-2 text-sm">
                <p>
                  Pular não marca o texto como feito e não destrava o próximo.
                  Você volta para a trilha com este texto ainda pendente.
                </p>
                <Btn variant="secondary" className="w-full" onClick={confirmSkip}>
                  Entendi, sair sem concluir
                </Btn>
                <Btn
                  variant="ghost"
                  className="w-full"
                  onClick={() => setSkipConfirm(false)}
                >
                  Cancelar
                </Btn>
              </div>
            )}
          </FixedPrimary>
        </div>
      )}
    </div>
  )
}
