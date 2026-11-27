import { Link, useNavigate } from 'react-router';
import { useAppState } from '../state/context';
import type { Lang } from '../i18n/strings';
import { useMenu } from './menuContext';
import divider from '../assets/figma/divider.svg';
import './Menu.css';

const languages: Lang[] = ['en', 'es'];

/** Figma: MENU-LIST (44:301) + Language-Selector (553:7377). */
export function Menu() {
  const { t, user, signOut, lang, setLang } = useAppState();
  const { close } = useMenu();
  const navigate = useNavigate();

  return (
    <>
      <div className="menu-overlay" onClick={close} aria-hidden="true" />
      <nav id="site-menu" className="menu" aria-label={t('menu')}>
        <ul className="menu__list">
          <li>
            {user ? (
              <button
                type="button"
                className="menu__item"
                onClick={() => {
                  signOut();
                  close();
                  navigate('/');
                }}
              >
                {t('sign-out')}
              </button>
            ) : (
              <Link className="menu__item" to="/sign-in" onClick={close}>
                {t('sign-in')}
              </Link>
            )}
          </li>
          <li>
            <Link className="menu__item" to="/" onClick={close}>
              {t('home')}
            </Link>
          </li>
          <li>
            <Link className="menu__item" to="/notes" onClick={close}>
              {t('notes')}
            </Link>
          </li>
          {user && (
            <li>
              <Link className="menu__item" to="/account" onClick={close}>
                {t('account')}
              </Link>
            </li>
          )}
          <li>
            <Link className="menu__item" to="/about" onClick={close}>
              {t('about')}
            </Link>
          </li>
        </ul>

        <div className="menu__language">
          <img src={divider} alt="" width={95} height={3} className="menu__divider" />
          <p className="menu__item" id="language-label">
            {t('language')}
          </p>
          <div className="menu__language-list" role="group" aria-labelledby="language-label">
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                className={`menu__language-option${code === lang ? ' is-current' : ''}`}
                aria-pressed={code === lang}
                onClick={() => setLang(code)}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
