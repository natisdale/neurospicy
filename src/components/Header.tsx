import { useNavigate } from 'react-router';
import { useAppState } from '../state/context';
import { useMenu } from './menuContext';
import chevronBackward from '../assets/figma/chevron-backward.svg';
import menuIcon from '../assets/figma/menu.svg';
import './Header.css';

type HeaderProps = {
  title: string;
  /**
   * Figma Header variants:
   *  - default:    back button, bottom-left cell gray
   *  - connected:  back button, bottom-left cell flows into the vertical stripe below
   *  - buttonless: no back button (home)
   */
  variant?: 'default' | 'connected' | 'buttonless';
  /** Where the back button goes. Defaults to browser history. */
  backTo?: string;
  /** Home wordmark uses Bold instead of Black. */
  wordmark?: boolean;
};

export function Header({ title, variant = 'default', backTo, wordmark = false }: HeaderProps) {
  const navigate = useNavigate();
  const { t } = useAppState();
  const menu = useMenu();

  const goBack = () => {
    if (backTo) navigate(backTo);
    else navigate(-1);
  };

  return (
    <header className={`header header--${variant}`}>
      <div className="header__side header__side--left">
        <span className="header__cell header__cell--gray" />
        {variant === 'buttonless' ? (
          <span className="header__cell header__cell--primary" />
        ) : (
          <button type="button" className="header__icon-button" onClick={goBack} aria-label={t('back')}>
            <img src={chevronBackward} alt="" width={44} height={44} />
          </button>
        )}
        <span className={`header__cell ${variant === 'connected' ? 'header__cell--primary' : 'header__cell--gray'}`} />
      </div>

      <div className="header__filler" aria-hidden="true">
        <span className="header__cell header__cell--gray" />
        <span className="header__cell header__cell--primary" />
        <span className="header__cell header__cell--gray" />
      </div>

      <div className="header__title-box">
        <h1 className={`header__title${wordmark ? ' header__title--wordmark' : ''}`}>{title}</h1>
      </div>

      <div className="header__filler" aria-hidden="true">
        <span className="header__cell header__cell--gray" />
        <span className="header__cell header__cell--primary" />
        <span className="header__cell header__cell--gray" />
      </div>

      <div className="header__side header__side--right">
        <span className="header__cell header__cell--gray" />
        <button
          type="button"
          className="header__icon-button"
          onClick={menu.toggle}
          aria-label={t('menu')}
          aria-expanded={menu.open}
          aria-controls="site-menu"
        >
          <img src={menuIcon} alt="" width={44} height={44} />
        </button>
        <span className="header__cell header__cell--gray" />
      </div>
    </header>
  );
}
