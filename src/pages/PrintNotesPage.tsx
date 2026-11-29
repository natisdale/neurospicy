import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import closeIcon from '../assets/figma/close-circle.svg';
import printIcon from '../assets/figma/print.svg';
import keyAdhd from '../assets/figma/key-adhd.png';
import keyAutism from '../assets/figma/key-autism.png';
import keyDyscalculia from '../assets/figma/key-dyscalculia.png';
import keyDyslexia from '../assets/figma/key-dyslexia.png';
import keyDyspraxia from '../assets/figma/key-dyspraxia.png';
import keyExecutiveFunction from '../assets/figma/key-executive-function.png';
import keyTourettes from '../assets/figma/key-tourettes.png';
import { topics, type Theme } from '../content/topics';
import { useAppState } from '../state/context';
import type { Note } from '../state/context';
import './PrintNotesPage.css';

/** Key shape in the upper corner of each notes-export_page variant (388:3641). */
const KEYS: Record<Exclude<Theme, 'general'>, string> = {
  'executive-function': keyExecutiveFunction,
  adhd: keyAdhd,
  autism: keyAutism,
  dyslexia: keyDyslexia,
  dyspraxia: keyDyspraxia,
  dyscalculia: keyDyscalculia,
  tourettes: keyTourettes,
};

/** notes-export_page geometry, in Figma px (1px = 1pt, so 612 × 792 is US Letter). */
const PAGE_CONTENT_HEIGHT = 792 - 2 * 10;
const GAP = 10;
const KEY_HEIGHT = 201;
const COLUMNS = 2;

type Category = keyof typeof KEYS;
type PrintPage = { category: Category; notes: Note[] };

/** Older notes saved without a category print with Executive Function, like the Notes list. */
const categoryOf = (note: Note): Category => (note.theme === 'general' ? 'executive-function' : note.theme);

/**
 * Split each category into Letter pages. Mirrors the Figma layout (vertical auto-layout that wraps
 * into a second column): the key starts column one, notes fill down, then across, then a new page,
 * which repeats the key.
 */
function paginate(groups: { category: Category; notes: Note[] }[], heights: Map<string, number>): PrintPage[] {
  const pages: PrintPage[] = [];
  for (const { category, notes } of groups) {
    let page: PrintPage = { category, notes: [] };
    let column = 0;
    let used = KEY_HEIGHT;
    for (const note of notes) {
      const h = heights.get(note.id) ?? 0;
      if (used > 0 && used + GAP + h > PAGE_CONTENT_HEIGHT) {
        column += 1;
        used = 0;
        if (column === COLUMNS) {
          pages.push(page);
          page = { category, notes: [] };
          column = 0;
          used = KEY_HEIGHT;
        }
      }
      page.notes.push(note);
      used += (used > 0 ? GAP : 0) + h;
    }
    pages.push(page);
  }
  return pages;
}

function PrintNote({ note, category }: { note: Note; category: Category }) {
  return (
    <div className="print-note" data-theme={category}>
      <p className="print-note__text">{note.text}</p>
    </div>
  );
}

/**
 * Figma: print-notes (550:4183) — print preview of notes-export_page (388:3641) Letter pages,
 * one category per page with its key shape, plus print-button-tray (815:7917): close and print.
 */
export function PrintNotesPage() {
  const { t, user, notes } = useAppState();
  const navigate = useNavigate();

  const groups = useMemo(
    () =>
      topics
        .map((topic) => topic.theme as Category)
        .map((category) => ({
          category,
          notes: notes.filter((n) => categoryOf(n) === category).sort((a, b) => a.createdAt - b.createdAt),
        }))
        .filter((g) => g.notes.length > 0),
    [notes],
  );

  // Notes are measured off-screen at page width, then split into pages.
  const measureRef = useRef<HTMLDivElement>(null);
  const [heights, setHeights] = useState<Map<string, number> | null>(null);
  useLayoutEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (!el) return;
      const next = new Map<string, number>();
      el.querySelectorAll<HTMLElement>('[data-note-id]').forEach((n) => next.set(n.dataset.noteId!, n.offsetHeight));
      setHeights(next);
    };
    measure();
    // Re-measure once Lexend Deca has loaded, since it changes line breaks.
    let active = true;
    document.fonts?.ready.then(() => active && measure());
    return () => {
      active = false;
    };
  }, [groups]);

  const pages = useMemo(() => (heights ? paginate(groups, heights) : []), [groups, heights]);

  if (!user) return <Navigate to="/sign-in" replace state={{ from: '/notes/print' }} />;
  if (notes.length === 0) return <Navigate to="/notes" replace />;

  return (
    <div className="print-notes">
      <h1 className="visually-hidden">{t('print')}</h1>
      <div className="print-notes__stage">
        <div className="print-notes__tray">
          <button type="button" className="print-notes__button" onClick={() => navigate('/notes')} aria-label={t('close')} title={t('close')}>
            <img src={closeIcon} alt="" width={44} height={44} />
          </button>
          <button
            type="button"
            className="print-notes__button print-notes__button--print"
            onClick={() => window.print()}
            aria-label={t('print')}
            title={t('print')}
          >
            <img src={printIcon} alt="" width={37} height={37} />
          </button>
        </div>

        <div className="print-notes__pages">
          {pages.map((page, i) => (
            <section key={`${page.category}-${i}`} className="print-page" aria-label={t(topics.find((x) => x.theme === page.category)!.title)}>
              <img className="print-page__key" src={KEYS[page.category]} alt="" width={280} height={201} />
              {page.notes.map((note) => (
                <PrintNote key={note.id} note={note} category={page.category} />
              ))}
            </section>
          ))}
        </div>
      </div>

      <div className="print-notes__measure" ref={measureRef} aria-hidden="true">
        {groups.flatMap((g) =>
          g.notes.map((note) => (
            <div key={note.id} data-note-id={note.id}>
              <PrintNote note={note} category={g.category} />
            </div>
          )),
        )}
      </div>
    </div>
  );
}
