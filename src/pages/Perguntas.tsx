import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { getAuthor, getPassage, getWork, nextPassage } from '../content/trail'
import { BackHeader, Btn, FixedPrimary } from '../components/ui'
import { stepAfterAntes } from '../lib/lessonFlow'
import {
  ensureReviewCardForSource,
  getAnswer,
  markPassageCompleted,
  patchLessonDone,
  setCurrentPassage,
  setLessonStep,
  upsertAnswer,
} from '../lib/storage'
import { recordStudySession } from '../lib/streak'

export function Perguntas() {
  const { passageId = '' } = useParams()
  const [params] = useSearchParams()
  const momento = params.get('momento') === 'depois' ? 'depois' : 'antes'
  const kind = momento === 'antes' ? 'before' : 'after'
  const navigate = useNavigate()
  const location = useLocation()
  const from =
    (location.state as { from?: string } | null)?.from === '/trilha'
      ? '/trilha'
      : '/'

  const passage = getPassage(passageId)
  const work = passage ? getWork(passage.workId) : undefined
  const author = work ? getAuthor(work.authorId) : undefined
  const question =
    kind === 'before' ? passage?.questionBefore : passage?.questionAfter

  const existing = useMemo(
    () => (passage ? getAnswer(passage.id, kind) : undefined),
    [passage, kind],
  )
  const [text, setText] = useState(existing?.text ?? '')
  const [saved, setSaved] = useState(false)

  if (!passage || !work || !author || !question) {
    return (
      <p>
        Trecho não encontrado.{' '}
        <Link to="/" className="btn btn-ghost">
          Voltar
        </Link>
      </p>
    )
  }

  function finishAfter(opts: { answered: boolean }) {
    if (!passage) return
    if (opts.answered) {
      patchLessonDone(passage.id, { depois: true, depoisSkipped: false })
    } else {
      patchLessonDone(passage.id, { depoisSkipped: true })
    }
    markPassageCompleted(passage.id)
    recordStudySession()
    const n = nextPassage(passage.id)
    if (n) setCurrentPassage(n.id)
    setLessonStep(passage.id, 'conclusao')
    patchLessonDone(passage.id, { conclusao: true })
    navigate(`/conclusao/${passage.id}`, { state: { from } })
  }

  function save() {
    if (!passage || !work || !author || !question) return
    const trimmed = text.trim()
    if (!trimmed) return
    const ans = upsertAnswer({
      passageId: passage.id,
      workTitle: work.title,
      author: author.name,
      kind,
      question,
      text: trimmed,
    })
    ensureReviewCardForSource({
      sourceType: 'answer',
      sourceId: ans.id,
      passageId: passage.id,
      title: `${author.name} — resposta (${kind === 'before' ? 'antes' : 'depois'})`,
      body: trimmed,
      prompt: question,
    })
    setSaved(true)
    if (kind === 'after') {
      finishAfter({ answered: true })
    } else {
      patchLessonDone(passage.id, { antes: true, antesSkipped: false })
      setLessonStep(passage.id, stepAfterAntes())
      navigate(`/leitura/${passage.id}`, { state: { from } })
    }
  }

  function skipQuestion() {
    if (kind === 'after') {
      finishAfter({ answered: false })
      return
    }
    if (!passage) return
    patchLessonDone(passage.id, { antesSkipped: true })
    setLessonStep(passage.id, stepAfterAntes())
    navigate(`/leitura/${passage.id}`, { state: { from } })
  }

  const canSubmit = text.trim().length > 0

  return (
    <div className="space-y-5 lesson-pad">
      <BackHeader
        title={momento === 'antes' ? 'Pergunta antes' : 'Pergunta depois'}
        to={`/leitura/${passage.id}`}
      />
      <p className="text-sm text-[var(--ink-muted)]">
        {author.name} · {passage.title}
      </p>
      <p
        className="text-xl leading-snug"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {question}
      </p>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setSaved(false)
        }}
        rows={7}
        placeholder="Responda com as próprias palavras…"
        className="w-full resize-y rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4 leading-relaxed outline-none focus:border-[var(--accent)]"
      />
      {saved && (
        <p className="text-sm text-[var(--success)]">
          Salvo no caderno e na revisão.
        </p>
      )}
      <FixedPrimary>
        <Btn variant="primary" onClick={save} disabled={!canSubmit}>
          Responder
        </Btn>
        <Btn variant="secondary" className="mt-2 w-full" onClick={skipQuestion}>
          Pular pergunta
        </Btn>
      </FixedPrimary>
    </div>
  )
}
