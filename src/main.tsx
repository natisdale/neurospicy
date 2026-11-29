import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { HomePage } from './pages/HomePage';
import { NoteEditPage } from './pages/NoteEditPage';
import { NotesPage } from './pages/NotesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrintNotesPage } from './pages/PrintNotesPage';
import { SearchPage } from './pages/SearchPage';
import { SignInPage } from './pages/SignInPage';
import { TopicPage } from './pages/TopicPage';
import { TraitPage } from './pages/TraitPage';
import { PrintWorksheetsPage } from './pages/PrintWorksheetsPage';
import { AppStateProvider } from './state/AppState';
import './styles/global.css';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'notes', element: <NotesPage /> },
      { path: 'notes/new', element: <NoteEditPage /> },
      { path: 'notes/:id/edit', element: <NoteEditPage /> },
      { path: 'notes/print', element: <PrintNotesPage /> },
      { path: 'worksheets', element: <PrintWorksheetsPage /> },
      { path: 'sign-in', element: <SignInPage /> },
      { path: 'account', element: <AccountPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: ':topic', element: <TopicPage /> },
      { path: ':topic/:trait', element: <TraitPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  // Matches Vite's `base` (e.g. "/neurospicy/"), so routes work under the GitHub Pages subfolder.
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppStateProvider>
      <RouterProvider router={router} />
    </AppStateProvider>
  </StrictMode>,
);
