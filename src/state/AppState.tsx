import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { strings, type Lang, type StringKey } from '../i18n/strings';
import { AppStateContext, type AppState, type Note } from './context';

/**
 * Proof-of-concept app state, persisted to localStorage.
 *
 * - language  -> Figma "Localization" modes (en / es)
 * - user      -> Figma "authenticated" variable (Anonymous / Authenticated modes).
 *                Sign-in is mocked: any username signs you in locally.
 * - showSplash -> Figma "show-splash" variable: true on first visit and after deleting the account.
 * - notes     -> stored per browser; each note keeps the color category of the
 *                page it was written from (Figma Note: "border reflects category").
 */

const STORAGE = {
  lang: 'neurospicy:lang',
  user: 'neurospicy:user',
  notes: 'neurospicy:notes',
  showSplash: 'neurospicy:show-splash',
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode) – state stays in memory */
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => read<Lang>(STORAGE.lang, 'en'));
  const [user, setUser] = useState<string | null>(() => read<string | null>(STORAGE.user, null));
  const [notes, setNotes] = useState<Note[]>(() => read<Note[]>(STORAGE.notes, []));
  const [showSplash, setShowSplash] = useState<boolean>(() => read<boolean>(STORAGE.showSplash, true));

  useEffect(() => {
    write(STORAGE.lang, lang);
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => write(STORAGE.user, user), [user]);
  useEffect(() => write(STORAGE.notes, notes), [notes]);
  useEffect(() => write(STORAGE.showSplash, showSplash), [showSplash]);

  const t = useCallback<AppState['t']>(
    (key, vars) => {
      const table = strings[lang] as Record<StringKey, string>;
      let value = table[key] ?? strings.en[key] ?? key;
      if (vars) for (const [k, v] of Object.entries(vars)) value = value.replace(`{${k}}`, String(v));
      return value;
    },
    [lang],
  );

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang,
      t,
      user,
      signIn: (username) => setUser(username.trim() || 'Test User'),
      signOut: () => setUser(null),
      // Figma: account dialog OK sets show-splash, so the next screen starts like a first visit.
      deleteAccount: () => {
        setNotes([]);
        setUser(null);
        setShowSplash(true);
      },
      showSplash,
      dismissSplash: () => setShowSplash(false),
      notes,
      addNote: (note) =>
        setNotes((prev) => [{ ...note, id: crypto.randomUUID(), createdAt: Date.now() }, ...prev]),
      updateNote: (id, changes) => setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...changes } : n))),
      deleteNote: (id) => setNotes((prev) => prev.filter((n) => n.id !== id)),
    }),
    [lang, t, user, notes, showSplash],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}
