import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { getAuthor, getPassage, getWork, nextPassage } from '../content/trail'
import {
  ensureReviewCardForSource,
  getAnswer,
  markPassageCompleted,
  setCurrentPassage,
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
        <Link to="/" className="text-[var(--accent)]">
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
    }
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-[var(--ink-muted)]">
          {momento === 'antes' ? 'Antes de ler' : 'Depois de ler'}
        </p>
        <h1
          className="text-2xl leading-snug"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {author.name}
        </h1>
        <p className="text-[var(--ink-muted)]">
          {work.title} · {passage.title}
        </p>
      </header>

      <p className="text-lg leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>
        {question}
      </p>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setSaved(false)
        }}
        rows={8}
        placeholder="Responda com as próprias palavras…"
        className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 leading-relaxed outline-none focus:border-[var(--accent)]"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={save}
          className="rounded-lg bg-[var(--accent)] px-5 py-3 text-[var(--bg)]"
        >
          Salvar no caderno
        </button>
        {momento === 'antes' ? (
          <button
            type="button"
            onClick={() => navigate(`/leitura/${passage.id}`)}
            className="rounded-lg border border-[var(--border)] px-5 py-3"
          >
            Ir para a leitura
          </button>
        ) : (
          <Link
            to="/caderno"
            className="rounded-lg border border-[var(--border)] px-5 py-3"
          >
            Ver caderno
          </Link>
        )}
      </div>
      {saved && (
        <p className="text-sm text-[var(--accent)]">
          Salvo. Entra na revisão espaçada (1, 3, 7, 30 dias).
        </p>
      )}
    </div>
  )
}
