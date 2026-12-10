import React, { useEffect, useRef, useState } from 'react';

// Count-up: animates the leading number from 0 → target the first time the
// card scrolls into view, preserving any suffix like "억+", "명", "만", "위".
// `suffixClassName` styles the unit ("억+", "명") apart from the number.
const CountUp = ({ value, suffixClassName }) => {
  const match = String(value).match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : '';
  const decimals = match && match[1].includes('.') ? 1 : 0;
  const ref = useRef(null);
  const [display, setDisplay] = useState(target != null ? (0).toFixed(decimals) : value);

  useEffect(() => {
    if (target == null) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    // Respect reduced-motion (and act as a safety net): show the final value at once.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target.toFixed(decimals));
      return undefined;
    }
    let raf;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return;
        started = true;
        obs.disconnect();
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
          setDisplay((target * eased).toFixed(decimals));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target, decimals]);

  if (target == null) return <span ref={ref}>{value}</span>;
  if (!suffixClassName) return <span ref={ref}>{`${display}${suffix}`}</span>;
  return (
    <span ref={ref}>
      {display}
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
};

export default CountUp;
