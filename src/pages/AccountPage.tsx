import { Navigate, useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { useAppState } from '../state/context';
import './AccountPage.css';

/** Figma: Account (674:5762). */
export function AccountPage() {
  const { t, user, deleteAccount } = useAppState();
  const navigate = useNavigate();
  if (!user) return <Navigate to="/sign-in" replace state={{ from: '/account' }} />;

  const onDelete = () => {
    if (!window.confirm(t('delete-warning'))) return;
    deleteAccount();
    navigate('/');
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
