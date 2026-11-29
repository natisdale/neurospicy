import { useState } from 'react';
import { Button } from '../components/Button';
import { NoteCard } from '../components/NoteCard';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { useAppState } from '../state/context';
import worksheetNotes from '../assets/figma/worksheet-adhd-notes.png';
import worksheetDoodles from '../assets/figma/worksheet-adhd-doodles.png';
import './NotesPage.css';

/** Figma: Notes (550:3805) — notes--anonymous when signed out, Note List when signed in. */
export function NotesPage() {
  const { t, user, notes } = useAppState();
  // Only one note shows its action-tray at a time.
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Page header={<Header title={t('notes')} />} className="notes">
      {user ? (
        <div className="note-list">
          {notes.length === 0 && <p className="paragraph notes__empty">{t('notes-empty')}</p>}
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              open={openId === note.id}
              onToggle={() => setOpenId((cur) => (cur === note.id ? null : note.id))}
            />
          ))}
          <div className="notes__actions">
            <Button to="/notes/new">{t('make-note')}</Button>
            {notes.length > 0 ? (
              <Button variant="secondary" to="/notes/print">
                {t('print')}
              </Button>
            ) : (
              <Button variant="secondary" disabled>
                {t('print')}
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="notes-anonymous">
          <p className="paragraph">{t('notes-intro')}</p>
          <p className="paragraph">{t('notes-online')}</p>
          <Button to="/sign-in">{t('sign-in')}</Button>
          <p className="paragraph">{t('notes-offline')}</p>
          <div className="notes-anonymous__thumbs">
            <img src={worksheetNotes} alt="" width={148} height={114} />
            <img src={worksheetDoodles} alt="" width={148} height={114} />
          </div>
          <Button to="/worksheets" variant="secondary">
            {t('get-worksheets')}
          </Button>
        </div>
      )}
    </Page>
  );
}
