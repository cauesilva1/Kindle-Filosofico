import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AudioPlayer } from "../components/AudioPlayer";
import { ALL_PASSAGES, getAuthor, getPassage, getWork } from "../content/trail";
import {
  cycleFontSize,
  getFontSize,
  getTheme,
  setTheme,
  type FontSize,
  type Theme,
} from "../lib/preferences";
import {
  addHighlight,
  ensureReviewCardForSource,
  getReadingPosition,
  getTrailProgress,
  markStudiedToday,
  setCurrentPassage,
  setReadingPosition,
} from "../lib/storage";
import { recordStudySession } from "../lib/streak";

export function Leitura() {
  const { passageId: paramId } = useParams();
  const navigate = useNavigate();
  const progress = getTrailProgress();
  const passageId = paramId ?? progress.currentPassageId ?? ALL_PASSAGES[0]?.id;
  const passage = getPassage(passageId);
  const work = passage ? getWork(passage.workId) : undefined;
  const author = work ? getAuthor(work.authorId) : undefined;

  const articleRef = useRef<HTMLElement>(null);
  const restoredRef = useRef(false);
  const [theme, setThemeState] = useState<Theme>(() => getTheme());
  const [fontSize, setFontSizeState] = useState<FontSize>(() => getFontSize());
  const [markMsg, setMarkMsg] = useState("");

  useEffect(() => {
    restoredRef.current = false;
  }, [passageId]);

  useEffect(() => {
    if (!passage) return;
    setCurrentPassage(passage.id);
    if (restoredRef.current) return;
    const saved = getReadingPosition(passage.id);

    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (saved && max > 0) {
        window.scrollTo(0, saved.scrollRatio * max);
      }
      restoredRef.current = true;
      markStudiedToday();
    });
  }, [passage]);

  useEffect(() => {
    if (!passage) return;
    let timer: number | undefined;

    function onScroll() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max <= 0 ? 0 : window.scrollY / max;
        setReadingPosition(passage!.id, ratio);
        if (ratio >= 0.95) recordStudySession();
      }, 120);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    markStudiedToday();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max <= 0 ? 0 : window.scrollY / max;
      setReadingPosition(passage.id, ratio);
    };
  }, [passage]);

  if (!passage || !work || !author) {
    return (
      <p className="text-[var(--ink-muted)]">
        Trecho não encontrado.{" "}
        <Link to="/" className="text-[var(--accent)]">
          Voltar
        </Link>
      </p>
    );
  }

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    setThemeState(next);
  }

  function bumpFont() {
    setFontSizeState(cycleFontSize(fontSize));
  }

  function markSelection() {
    if (!passage || !work || !author) return;
    const sel = window.getSelection()?.toString().trim();
    const excerpt =
      sel && sel.length > 0
        ? sel.slice(0, 600)
        : (passage.paragraphs[0]?.slice(0, 280) ?? "");
    if (!excerpt) return;
    const hl = addHighlight({
      passageId: passage.id,
      workTitle: work.title,
      author: author.name,
      excerpt,
      note: "",
    });
    ensureReviewCardForSource({
      sourceType: "highlight",
      sourceId: hl.id,
      passageId: passage.id,
      title: `${author.name} — marcação`,
      body: excerpt,
      prompt: "Lembra por que marcou este trecho?",
    });
    setMarkMsg(
      sel
        ? "Trecho selecionado marcado e salvo no caderno."
        : "Primeiro parágrafo marcado (selecione texto para marcar outro).",
    );
    window.setTimeout(() => setMarkMsg(""), 2500);
  }

  const fontLabel =
    fontSize === "base" ? "A" : fontSize === "medium" ? "A+" : "A++";

  return (
    <div className="pb-8">
      <header className="mb-6 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="text-sm text-[var(--ink-muted)]">{author.name}</p>
          <h1
            className="text-2xl leading-snug"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {work.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)]">{passage.title}</p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={bumpFont}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-sm"
            aria-label={`Tamanho da fonte: ${fontSize}`}
          >
            {fontLabel}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-sm"
          >
            {theme === "dark" ? "Claro" : "Escuro"}
          </button>
        </div>
      </header>

      {passage.contextBefore && (
        <p className="mb-5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          {passage.contextBefore}
        </p>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        <Link
          to={`/perguntas/${passage.id}?momento=antes`}
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
        >
          Pergunta antes
        </Link>
        <button
          type="button"
          onClick={markSelection}
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
        >
          Marcar trecho
        </button>
        <Link
          to={`/perguntas/${passage.id}?momento=depois`}
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
        >
          Pergunta depois
        </Link>
      </div>
      {markMsg && (
        <p className="mb-3 text-sm text-[var(--accent)]">{markMsg}</p>
      )}

      <AudioPlayer passageId={passage.id} />

      <article
        ref={articleRef}
        className="mt-8 space-y-5 leading-[1.75] text-[var(--ink)]"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--reader-font-size)",
        }}
      >
        {passage.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>

      {passage.translatorNotes && (
        <aside className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--ink-muted)]">
          <p className="mb-1 font-medium text-[var(--ink)]">
            Nota (fora da leitura)
          </p>
          <p>{passage.translatorNotes}</p>
        </aside>
      )}

      <p className="mt-6 text-xs text-[var(--ink-muted)]">{work.sourceNote}</p>

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-lg bg-[var(--accent)] px-4 py-3 text-sm text-[var(--bg)]"
          onClick={() => navigate(`/perguntas/${passage.id}?momento=depois`)}
        >
          Responder pergunta depois
        </button>
      </div>
    </div>
  );
}
