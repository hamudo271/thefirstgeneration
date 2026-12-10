import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const FPS = 24;
const TICKS = 17;
const pad = (n) => String(n).padStart(2, '0');

/**
 * Camera viewfinder HUD laid over the (dark) home hero: frame corners,
 * a blinking REC dot with a running 24fps timecode, exposure readout, and a
 * side scale whose marker follows the scroll through the hero.
 * `caption` (the active slide's label) rides next to the timecode as a HUD datum.
 * Purely decorative — aria-hidden and pointer-events: none.
 */
const Viewfinder = ({ labels, target, caption }) => {
  const reduce = useReducedMotion();
  const tcRef = useRef(null);
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] });
  const markerY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Timecode written straight to the DOM — no React re-render per frame.
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const frames = Math.floor(((now - start) / 1000) * FPS);
      const s = Math.floor(frames / FPS);
      if (tcRef.current) {
        tcRef.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames % FPS)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!labels) return null;
  const corner = 'absolute h-5 w-5 border-white/45 md:h-7 md:w-7';

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-x-3 bottom-3 top-[80px] z-20 md:inset-x-6 md:bottom-6 md:top-[100px]"
      initial={reduce ? false : { opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.5 }}
    >
      {/* Frame corners */}
      <span className={`${corner} left-0 top-0 border-l-[1.5px] border-t-[1.5px]`} />
      <span className={`${corner} right-0 top-0 border-r-[1.5px] border-t-[1.5px]`} />
      <span className={`${corner} bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]`} />
      <span className={`${corner} bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]`} />

      {/* REC + timecode */}
      <div className="absolute bottom-2.5 left-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-white/75 md:bottom-3 md:left-6">
        <span className="rec-dot h-2 w-2 rounded-full bg-[#ff3b30] shadow-[0_0_10px_rgba(255,59,48,0.8)]" />
        <span>{labels.rec}</span>
        <span ref={tcRef} className="tabular-nums text-white">00:00:00:00</span>
        {caption && (
          <span key={caption} className="hidden truncate border-l border-white/25 pl-3 text-accent-soft sm:inline">{caption}</span>
        )}
      </div>

      {/* Exposure readout */}
      {labels.settings?.length > 0 && (
        <div className="absolute bottom-2.5 right-4 hidden items-center gap-4 font-mono text-[11px] font-semibold tracking-[0.12em] text-white/55 sm:flex md:bottom-3 md:right-6">
          {labels.settings.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      )}

      {/* Side scale — the gold marker tracks scroll through the hero */}
      <div className="absolute right-2 top-1/2 hidden h-44 w-4 -translate-y-1/2 min-[1400px]:block">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`absolute right-0 h-px bg-white/30 ${i % 4 === 0 ? 'w-4' : 'w-2'}`}
            style={{ top: `${(i / (TICKS - 1)) * 100}%` }}
          />
        ))}
        <motion.span
          className="absolute -right-1 h-[2px] w-6 -translate-y-1/2 rounded-full bg-accent-soft shadow-[0_0_10px_rgba(245,184,46,0.7)]"
          style={{ top: markerY }}
        />
      </div>
    </motion.div>
  );
};

export default Viewfinder;
