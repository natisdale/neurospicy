import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { LogoTracks } from '../components/LogoTracks';
import { SearchForm } from '../components/SearchForm';
import { useAppState } from '../state/context';
import './HomePage.css';

/** Figma: Home — Small (550:3724) / Large (550:6381). */
export function HomePage() {
  const { t } = useAppState();
  return (
    <Page header={<Header title="NEURⓘSPICY" variant="buttonless" wordmark />} className="home">
      <div className="home__primary">
        <p className="paragraph">{t('home-intro')}</p>
      </div>
      <div className="home__secondary">
        <div className="home__stack">
          <LogoTracks />
          <SearchForm />
        </div>
      </div>
    </Page>
  );
}
