import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { useAppState } from '../state/context';

export function NotFoundPage() {
  const { t } = useAppState();
  return (
    <Page header={<Header title="404" backTo="/" />}>
      <div style={{ display: 'grid', gap: 24, padding: 'var(--p-size)', maxWidth: 363 }}>
        <p className="paragraph">{t('not-found')}</p>
        <Button to="/">{t('home')}</Button>
      </div>
    </Page>
  );
}
