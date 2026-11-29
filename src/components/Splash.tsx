import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ring from '../assets/figma/ef-ring-large.svg';
import splashAnimation from '../assets/lottie/splash.json?url';
import { useAppState } from '../state/context';
import './Splash.css';

/** Figma: After delay 3s (the Lottie is 180 frames at 60fps). */
const DURATION_MS = 3000;
/** Matches the .splash--leaving fade in Splash.css. */
const FADE_MS = 300;
/** If the animation hasn't started by then (slow network), show the still ring instead. */
const LOAD_TIMEOUT_MS = 1000;

/**
 * Figma: splash--lottie (700:5077) / Splash (700:5031), opened as an overlay from Home
 * while `show-splash` is true. It covers whatever page was requested, so deep links keep
 * their destination. It closes when the animation ends, or right away on any tap or key press.
 *
 * The Lottie player and animation load only when the splash shows. With reduced motion,
 * the finished logo shows without animating.
 */
export function Splash() {
  const { showSplash } = useAppState();
  return showSplash ? <SplashOverlay /> : null;
}

function SplashOverlay() {
  const { dismissSplash } = useAppState();
  const stageRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fade out, then close. Reduced motion closes without the fade. A timer (not animationend)
  // closes it, so it still goes away if the browser pauses CSS animations.
  const leave = useRef(() => {});
  useLayoutEffect(() => {
    leave.current = () => {
      if (reduceMotion) return dismissSplash();
      setLeaving(true);
      window.setTimeout(dismissSplash, FADE_MS);
    };
  });

  useEffect(() => {
    let cancelled = false;
    let destroy = () => {};
    let endTimer = 0;
    const startTimer = (ms: number) => {
      window.clearTimeout(endTimer);
      endTimer = window.setTimeout(() => leave.current(), ms);
    };
    // Still ring for the full 3s if the animation is slow or fails to load.
    const loadTimer = window.setTimeout(() => {
      cancelled = true;
      setFallback(true);
      startTimer(DURATION_MS - LOAD_TIMEOUT_MS);
    }, LOAD_TIMEOUT_MS);

    import('lottie-web/build/player/lottie_light')
      .then(({ default: lottie }) => {
        if (cancelled || !stageRef.current) return;
        window.clearTimeout(loadTimer);
        const anim = lottie.loadAnimation({
          container: stageRef.current,
          renderer: 'svg',
          loop: false,
          autoplay: !reduceMotion,
          path: splashAnimation,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
        destroy = () => anim.destroy();
        anim.addEventListener('DOMLoaded', () => {
          if (reduceMotion) anim.goToAndStop(anim.totalFrames - 1, true);
          startTimer(reduceMotion ? DURATION_MS : anim.getDuration() * 1000);
        });
        anim.addEventListener('data_failed', () => {
          setFallback(true);
          startTimer(DURATION_MS);
        });
      })
      .catch(() => {
        window.clearTimeout(loadTimer);
        setFallback(true);
        startTimer(DURATION_MS);
      });

    const onKey = () => leave.current();
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      window.clearTimeout(loadTimer);
      window.clearTimeout(endTimer);
      window.removeEventListener('keydown', onKey);
      destroy();
    };
  }, [reduceMotion]);

  // Decorative only: screen readers go straight to the page underneath.
  return (
    <div
      className={`splash${leaving ? ' splash--leaving' : ''}`}
      aria-hidden="true"
      onPointerDown={() => leave.current()}
    >
      {fallback ? (
        <img className="splash__still" src={ring} alt="" width={208} height={186} />
      ) : (
        <div className="splash__stage" ref={stageRef} />
      )}
    </div>
  );
}
