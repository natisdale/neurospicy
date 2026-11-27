import { useLocation } from 'react-router';
import type { Theme } from '../content/topics';
import { useAppState } from '../state/context';
import { Button } from './Button';
import './ContextButtons.css';

/**
 * Figma: context-buttons (777:7001) — a primary "Make Note" button at the end of topic
 * and trait pages. It opens the Note page with this page's color and note category
 * preselected. Shown only when signed in (the `authenticated` variable).
 */
export function ContextButtons({ theme }: { theme: Theme }) {
  const { t, user } = useAppState();
  const location = useLocation();
  if (!user) return null;

  return (
    <div className="context-buttons">
      <Button to="/notes/new" state={{ theme, source: location.pathname }}>
        {t('make-note')}
      </Button>
    </div>
  );
}
