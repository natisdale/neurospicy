import { Header } from '../components/Header';
import { Page } from '../components/Layout';
import { Section } from '../components/Tree';
import { useAppState } from '../state/context';
import natLogo from '../assets/figma/nat-logo.png';
import './AboutPage.css';

/** Figma: About (674:5653). */
export function AboutPage() {
  const { t } = useAppState();
  return (
    <Page header={<Header title={t('about')} />} className="about">
      <Section>
        <p className="paragraph">{t('about-intro')}</p>
        <p className="paragraph">{t('about-privacy')}</p>
        <p className="paragraph">{t('about-designed-by')}</p>
        <img className="about__logo" src={natLogo} alt="nāt" loading="lazy" />
      </Section>
    </Page>
  );
}
