import React, { useEffect, useState } from 'react';

const INTRO_KEY = 'tfg-intro-seen'; // also read by the inline script in index.html
const BLADES = 6;
const LIFETIME_MS = 1700; // a little past the CSS timeline, then unmount

/**
 * Camera-iris intro: six blades open from the centre to reveal the page.
 *
 * Pure CSS animation (see `.aperture-*` in index.css), so it also plays from
 * the prerendered HTML before React hydrates and never blocks clicks
 * (pointer-events: none). Plays once per browser session: an inline script in
 * index.html sets `html[data-intro-seen]` before first paint, which hides it.
 * Skipped entirely for prefers-reduced-motion.
 */
const ApertureIntro = () => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* storage blocked — the intro just plays again next time */
    }
    const t = setTimeout(() => setDone(true), LIFETIME_MS);
    return () => clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div className="aperture-intro" aria-hidden>
      {/* Square and oversized (150vmax) so the iris can rotate without exposing corners */}
      <svg className="aperture-iris" viewBox="-100 -100 200 200">
        {Array.from({ length: BLADES }, (_, i) => (
          <g key={i} transform={`rotate(${(360 / BLADES) * i})`}>
            {/* half-plane above the centre; translating it up opens the hole */}
            <path className="aperture-blade" d="M-400,-400 H400 V0 H-400 Z" />
          </g>
        ))}
      </svg>
      <span className="aperture-focus">
        <i /><i /><i /><i />
      </span>
    </div>
  );
};

export default ApertureIntro;
