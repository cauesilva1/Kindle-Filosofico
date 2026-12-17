import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { getAuthor, getPassage, getWork, nextPassage } from '../content/trail'
import { BackHeader, Btn, FixedPrimary } from '../components/ui'
import {
  ensureReviewCardForSource,
  getAnswer,
  markPassageCompleted,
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
      markPassageCompleted(passage.id)
      recordStudySession()
      const n = nextPassage(passage.id)
      if (n) setCurrentPassage(n.id)
      setLessonStep(passage.id, 'conclusao')
      navigate(`/conclusao/${passage.id}`)
    } else {
      setLessonStep(passage.id, 'ouvir')
      navigate(`/leitura/${passage.id}`)
    }
  }

  return (
    <div className="space-y-5 pb-28">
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
        <p className="text-sm text-[var(--success)]">Salvo no caderno e na revisão.</p>
      )}
      <FixedPrimary>
        <Btn variant="primary" onClick={save} disabled={!text.trim()}>
          Responder
        </Btn>
      </FixedPrimary>
    </div>
  )
}
