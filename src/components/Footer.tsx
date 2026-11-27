import { useAppState } from '../state/context';
import substack from '../assets/figma/substack.png';
import './Footer.css';

/** Figma: footer (247:951), variant "substack-only". */
export function Footer() {
  const { t } = useAppState();
  return (
    <footer className="footer">
      <div className="footer__rainbow" aria-hidden="true" />
      <div className="footer__bar">
        <a className="footer__social" href="https://nate527536.substack.com" target="_blank" rel="noreferrer">
          <img src={substack} alt={t('substack-link')} width={44} height={44} />
        </a>
      </div>
    </footer>
  );
}
