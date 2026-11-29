import { createContext, useContext } from 'react';
import type { Lang, StringKey } from '../i18n/strings';
import type { Theme } from '../content/topics';

export type Note = {
  id: string;
  text: string;
  theme: Theme;
  /** Route the note was created from, e.g. "/adhd/impulsivity". */
  source?: string;
  createdAt: number;
};

export type AppState = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
  user: string | null;
  signIn: (username: string) => void;
  signOut: () => void;
  deleteAccount: () => void;
  /** Figma "show-splash": the splash overlay is due (first visit, or after deleting the account). */
  showSplash: boolean;
  dismissSplash: () => void;
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
  updateNote: (id: string, changes: Partial<Pick<Note, 'text' | 'theme'>>) => void;
  deleteNote: (id: string) => void;
};

export const AppStateContext = createContext<AppState | null>(null);

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside <AppStateProvider>');
  return ctx;
}
