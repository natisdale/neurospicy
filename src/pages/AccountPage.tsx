import { useState } from 'react';
import { Navigate } from 'react-router';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { useAppState } from '../state/context';
import './AccountPage.css';

/** Figma: Account (674:5762). */
export function AccountPage() {
  const { t, user, deleteAccount } = useAppState();
  // Set on delete so the signed-out guard below sends the user Home, not to sign-in.
  const [deleted, setDeleted] = useState(false);
  if (!user) {
    return deleted ? <Navigate to="/" replace /> : <Navigate to="/sign-in" replace state={{ from: '/account' }} />;
  }

  // Figma: dialog overlay (815:7846) — OK signs out (authenticated=false, Anonymous mode) and goes Home.
  const onDelete = () => {
    if (!window.confirm(t('confirm-account-deletion'))) return;
    setDeleted(true);
    deleteAccount();
  };

  return (
    <Page header={<Header title={t('account')} />} className="account">
      <p className="paragraph account__warning">{t('delete-warning')}</p>
      <div className="account__actions">
        <Button onClick={onDelete}>{t('delete-account')}</Button>
      </div>
    </Page>
  );
}
