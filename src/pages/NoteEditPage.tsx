import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { SectionLabelPicker } from '../components/Tree';
import { topics, type Theme } from '../content/topics';
import { useAppState } from '../state/context';
import './NoteEditPage.css';

type NoteLocationState = { theme?: Theme; source?: string } | null;

/** Figma `note-category` default. */
const DEFAULT_CATEGORY: Theme = 'executive-function';

/**
 * Figma: Note (550:3799) — themed header, section-label Variant2 (category + pencil),
 * note__form (Note-Field, Save, Cancel). Used for /notes/new and /notes/:id/edit.
 */
export function NoteEditPage() {
  const { id } = useParams();
  // Keyed so switching between notes (or new/edit) starts with fresh form state.
  return <NoteEditor key={id ?? 'new'} id={id} />;
}

const asCategory = (theme: Theme | undefined): Theme => (theme && theme !== 'general' ? theme : DEFAULT_CATEGORY);

function NoteEditor({ id }: { id?: string }) {
  const { t, user, notes, addNote, updateNote } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as NoteLocationState;
  const existing = id ? notes.find((n) => n.id === id) : undefined;
  const [text, setText] = useState(existing?.text ?? '');
  const [category, setCategory] = useState<Theme>(asCategory(existing?.theme ?? state?.theme));

  if (!user) return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  if (id && !existing) return <Navigate to="/notes" replace />;

  const options = topics.map((topic) => ({ value: topic.theme, label: t(topic.title) }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (existing) updateNote(existing.id, { text: text.trim(), theme: category });
    else addNote({ text: text.trim(), theme: category, source: state?.source });
    navigate('/notes');
  };

  return (
    <Page theme={category} header={<Header title={t('note')} />} className="note-edit">
      <SectionLabelPicker value={category} options={options} onChange={setCategory} label={t('change-category')} />
      <form className="note-edit__form" onSubmit={onSubmit}>
        <label htmlFor="note-text" className="visually-hidden">
          {t('note')}
        </label>
        <textarea
          id="note-text"
          className="note-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('note-entry-placeholder')}
          autoFocus
        />
        <Button type="submit" disabled={!text.trim()}>
          {t('save-btn-label')}
        </Button>
        <Button variant="secondary" onClick={() => navigate(-1)}>
          {t('cancel-btn-label')}
        </Button>
      </form>
    </Page>
  );
}
