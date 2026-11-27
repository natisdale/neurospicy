import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { useAppState } from '../state/context';
import type { StringKey } from '../i18n/strings';
import efRing from '../assets/figma/ef-ring-large.svg';
import efLabel from '../assets/figma/ef-label.svg';
import './LogoTracks.css';

/**
 * Figma: logo--tracks, variant "traits" (273:649), 365 × 262.476.
 * Geometry is copied from Figma; each colored track links to its neurotype.
 */

type Track = {
  to: string;
  label: StringKey;
  color: string;
  /** Axis-aligned box around the (rotated) pill, as inset percentages. */
  inset: string;
  rotate?: number;
  /** Rounded labels sit in their own rotated box. */
  labelStyle: CSSProperties;
  labelRotate?: number;
  labelShadow?: boolean;
};

const PILL_W = 'hypot(84.2007cqw, 63.9829cqh)';
const PILL_H = 'hypot(15.7993cqw, 36.0171cqh)';

const tracks: Track[] = [
  {
    to: '/dyslexia',
    label: 'dyslexia',
    color: 'var(--red)',
    inset: '-8% 55.19% 60.36% -0.27%',
    rotate: 30,
    labelStyle: { left: 21, top: 0, width: 67.524, height: 49.954 },
    labelRotate: 30,
  },
  {
    to: '/dyscalculia',
    label: 'dyscalculia',
    color: 'var(--green)',
    inset: '52.18% 55.07% 0.18% -0.15%',
    rotate: 150,
    labelStyle: { left: 21, top: 'calc(50% + 47.26px)', width: 88.308, height: 61.954 },
    labelRotate: -30,
  },
  {
    to: '/tourettes',
    label: 'tourette',
    color: 'var(--turquoise)',
    inset: '52.18% -0.27% 0.18% 55.19%',
    rotate: -150,
    labelStyle: { left: 'calc(50% + 84.5px)', top: 'calc(50% + 51.76px)', width: 78.782, height: 56.454 },
    labelRotate: 30,
    labelShadow: true,
  },
  {
    to: '/dyspraxia',
    label: 'dyspraxia',
    color: 'var(--purple)',
    inset: '-8% -0.15% 60.36% 55.07%',
    rotate: -30,
    labelStyle: { left: 'calc(50% + 84.5px)', top: 0, width: 77.916, height: 55.954 },
    labelRotate: -30,
  },
  {
    to: '/adhd',
    label: 'adhd',
    color: '#f28f00',
    inset: '35.43% 63.29% 44.76% -0.55%',
    labelStyle: { left: 9, top: 'calc(25% + 43.38px)' },
  },
  {
    to: '/autism',
    label: 'asd',
    color: 'var(--yellow)',
    inset: '35.43% -0.27% 44.76% 63.01%',
    labelStyle: { left: 'calc(50% + 138.5px)', top: 'calc(25% + 43.38px)' },
  },
];

export function LogoTracks() {
  const { t } = useAppState();

  return (
    <nav className="logo-tracks" aria-label={t('search-prompt')}>
      {tracks.map((track) => (
        <div
          key={track.to}
          className="logo-tracks__pill-box"
          style={{ inset: track.inset }}
        >
          <Link
            to={track.to}
            className="logo-tracks__pill"
            aria-label={t(track.label)}
            style={
              track.rotate === undefined
                ? { background: track.color, width: '100%', height: '100%' }
                : { background: track.color, width: PILL_W, height: PILL_H, rotate: `${track.rotate}deg` }
            }
          />
        </div>
      ))}

      {tracks.map((track) => (
        <span
          key={`${track.to}-label`}
          className="logo-tracks__label-box"
          style={track.labelStyle}
          aria-hidden="true"
        >
          <span
            className={`logo-tracks__label${track.labelShadow ? ' logo-tracks__label--shadow' : ''}`}
            style={track.labelRotate ? { rotate: `${track.labelRotate}deg` } : undefined}
          >
            {t(track.label)}
          </span>
        </span>
      ))}

      <Link to="/executive-function" className="logo-tracks__ring" aria-label={t('executive-function')}>
        <img src={efRing} alt="" className="logo-tracks__ring-img" />
        <img src={efLabel} alt="" className="logo-tracks__ring-label" width={127} height={41} />
      </Link>
    </nav>
  );
}
