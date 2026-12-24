import { useEffect, useRef, useState } from 'react';
import LineLoader from './ui/line-loader.jsx';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Intro loading screen shown before the home page.
 * Displays the HourlyHire wordmark, the brand tagline and an animated line
 * loader (adapted from Uiverse.io by satyamchaudharydev). Once loading ends
 * the overlay fades away and hands over to the page underneath.
 */
export default function Preloader({ onRevealStart, onFinish }) {
  const [leaving, setLeaving] = useState(false);
  const callbacks = useRef({ onRevealStart, onFinish });

  useEffect(() => {
    callbacks.current = { onRevealStart, onFinish };
  }, [onRevealStart, onFinish]);

  // Keep the page underneath still while the intro screen is on top.
  useEffect(() => {
    document.body.classList.add('preloader-locked');
    return () => document.body.classList.remove('preloader-locked');
  }, []);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const loadTime = reduced ? 600 : 1500;
    const holdTime = reduced ? 60 : 180;
    const exitTime = reduced ? 100 : 450;

    let exitTimer = 0;
    const holdTimer = window.setTimeout(() => {
      setLeaving(true);
      callbacks.current.onRevealStart?.();
      exitTimer = window.setTimeout(() => callbacks.current.onFinish?.(), exitTime);
    }, loadTime + holdTime);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  return (
    <div
      className={`preloader${leaving ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading HourlyHire"
    >
      <div className="preloader__bg" aria-hidden="true">
        <span className="hero__grid" />
        <span className="preloader__orb preloader__orb--one" />
        <span className="preloader__orb preloader__orb--two" />
      </div>

      <div className="preloader__inner">
        <div className="preloader__brand">
          <span className="logo__mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" role="presentation" focusable="false">
              <path
                d="M11.2 9.5v17M24.8 9.5v17M11.2 18h13.6"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="18" cy="18" r="2.5" fill="#A7F3D0" />
            </svg>
          </span>
          <span className="logo__word">
            Hourly<span>Hire</span>
          </span>
        </div>

        <p className="preloader__tagline">
          Find the right help.
          <em>Right when you need it.</em>
        </p>

        <LineLoader className="preloader__loader" duration={0.6} />
      </div>
    </div>
  );
}
