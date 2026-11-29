import closeIcon from '../assets/figma/close-circle.svg';
import printIcon from '../assets/figma/print.svg';
import { useAppState } from '../state/context';
import './PrintTray.css';

/**
 * Figma: print-button-tray (815:7917) — close above print, floating over the first page of a
 * print preview. Close returns to `onClose`; print opens the browser's print dialog.
 */
export function PrintTray({ onClose }: { onClose: () => void }) {
  const { t } = useAppState();
  return (
    <div className="print-tray">
      <button type="button" className="print-tray__button" onClick={onClose} aria-label={t('close')} title={t('close')}>
        <img src={closeIcon} alt="" width={44} height={44} />
      </button>
      <button
        type="button"
        className="print-tray__button print-tray__button--print"
        onClick={() => window.print()}
        aria-label={t('print')}
        title={t('print')}
      >
        <img src={printIcon} alt="" width={37} height={37} />
      </button>
    </div>
  );
}
