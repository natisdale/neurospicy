import { Link } from 'react-router';
import deleteIcon from '../assets/figma/delete.svg';
import editIcon from '../assets/figma/edit-note.svg';
import type { Note } from '../state/context';
import { useAppState } from '../state/context';
import './NoteCard.css';

type NoteCardProps = {
  note: Note;
  /** The "-tapped" variant: action-tray visible. */
  open: boolean;
  onToggle: () => void;
};

/**
 * Figma: Note (171:280). Tapping a note switches to its "-tapped" variant, which shows
 * the action-tray (777:7189) with edit and delete. The border uses the note's category color.
 */
export function NoteCard({ note, open, onToggle }: NoteCardProps) {
  const { t, deleteNote } = useAppState();
  const trayId = `note-tray-${note.id}`;

  const onDelete = () => {
    if (window.confirm(t('confirm-note-deletion'))) deleteNote(note.id);
  };

  return (
    <article
      className={`note${open ? ' note--tapped' : ''}`}
      data-theme={note.theme}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') onToggle();
      }}
    >
      <button type="button" className="note__toggle" aria-expanded={open} aria-controls={trayId} onClick={onToggle}>
        <span className="paragraph note__text">{note.text}</span>
      </button>
      {open && (
        <div className="action-tray" id={trayId}>
          <Link className="action-tray__button" to={`/notes/${note.id}/edit`} aria-label={t('edit-note')} title={t('edit-note')}>
            <img src={editIcon} alt="" width={44} height={44} />
          </Link>
          <button
            type="button"
            className="action-tray__button"
            onClick={onDelete}
            aria-label={t('delete-note')}
            title={t('delete-note')}
          >
            <img src={deleteIcon} alt="" width={44} height={44} />
          </button>
        </div>
      )}
    </article>
  );
}
