import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { useAppState } from '../state/context';
import './SignInPage.css';

/**
 * Figma: sign-in (550:4195). Proof of concept only — there is no backend,
 * so any username signs in locally (password is not checked or stored).
 */
export function SignInPage() {
  const { t, signIn } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/notes';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    signIn(username);
    navigate(from, { replace: true });
  };

  return (
    <main className="sign-in">
      <h1 className="visually-hidden">{t('sign-in')}</h1>
      <form className="sign-in__form" onSubmit={onSubmit}>
        <label className="visually-hidden" htmlFor="username">
          {t('username')}
        </label>
        <input
          id="username"
          className="sign-in__field"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Test User"
          autoComplete="username"
        />
        <label className="visually-hidden" htmlFor="password">
          {t('password')}
        </label>
        <input
          id="password"
          className="sign-in__field"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="************"
          autoComplete="current-password"
        />
        <Button type="submit">{t('sign-in')}</Button>
        <Button variant="secondary" onClick={() => navigate(-1)}>
          {t('cancel-btn-label')}
        </Button>
      </form>
    </main>
  );
}
