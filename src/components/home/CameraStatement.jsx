import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { useContent } from '../../context/ContentContext.jsx';

// ── Iris icon geometry (computed once) ──────────────────────────
// Classic aperture mark: a hexagonal opening whose edges run on to the rim.
const R = 48;
const INNER = 20;
const HEX = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2;
  return [INNER * Math.cos(a), INNER * Math.sin(a)];
});
const BLADE_LINES = HEX.map((v, i) => {
  const n = HEX[(i + 1) % 6];
  const len = Math.hypot(n[0] - v[0], n[1] - v[1]);
  const d = [(n[0] - v[0]) / len, (n[1] - v[1]) / len];
  const b = n[0] * d[0] + n[1] * d[1];
  const t = -b + Math.sqrt(b * b - (INNER * INNER - R * R));
  return [v, [n[0] + t * d[0], n[1] + t * d[1]]];
});

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const BLADES = 6;
const TEXT_END = 0.62; // words are all in focus by here
const REVEAL_START = 0.72; // then the iris opens onto the next section

// One word pulling focus: dim + blurred → bright + sharp, in sequence.
const Word = ({ progress, index, count, accent, children }) => {
  const a = useTransform(progress, (p) => clamp01((p / TEXT_END) * count - index));
  const opacity = useTransform(a, [0, 1], [0.16, 1]);
  const filter = useTransform(a, (v) => `blur(${((1 - v) * 4).toFixed(2)}px)`);
  const y = useTransform(a, [0, 1], [10, 0]);
  return (
    <motion.span
      className={`inline-block ${accent ? 'text-gradient' : 'text-white'}`}
      style={{ opacity, filter, y }}
    >
      {children}
    </motion.span>
  );
};

/**
 * Scroll interlude between the hero and BrandIntro (NEO.V-style).
 * The section is taller than the screen; its panel sticks while a gold iris
 * ring turns and widens, the statement pulls focus word by word, then the
 * iris blades (same look as ApertureIntro) part onto white — handing off
 * seamlessly to BrandIntro.
 */
const CameraStatement = () => {
  const { statement } = useContent('home');
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const fRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.25]);
  const glow = useTransform(scrollYProgress, [0, 0.6, REVEAL_START, REVEAL_START + 0.07], [0, 0.9, 0.9, 0]);
  const irisRotate = useTransform(scrollYProgress, [REVEAL_START, 1], [0, -32]);
  const fadeOut = useTransform(scrollYProgress, [REVEAL_START, REVEAL_START + 0.07], [1, 0]);
  const ringFade = useTransform(scrollYProgress, [0, 0.5, REVEAL_START, REVEAL_START + 0.14], [0.18, 0.55, 0.4, 0]);
  // Blades: half-planes pushed outward (viewBox units; ≥95 clears any viewport corner)
  const bladeOpen = useTransform(scrollYProgress, [REVEAL_START, 1], [0, -100]);
  const bladeEdge = useTransform(scrollYProgress, [REVEAL_START - 0.04, REVEAL_START + 0.04], [0, 0.4]);

  // F-number readout steps down as the iris opens (written to the DOM, no re-render).
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const stops = statement?.fstops;
    if (!fRef.current || !stops?.length) return;
    fRef.current.textContent = stops[Math.min(stops.length - 1, Math.floor(clamp01(p / REVEAL_START) * stops.length))];
  });

  if (!statement) return null;
  // "\n" in the copy = a deliberate line break; each line balances on its own.
  const lines = statement.text.split('\n').map((l) => l.split(' ').filter(Boolean));
  const words = lines.flat();
  const lineStart = lines.map((_, li) => lines.slice(0, li).reduce((n, l) => n + l.length, 0));
  const accentWords = new Set((statement.accent || '').split(' ').filter(Boolean));

  // Reduced motion: a plain dark statement band, no scroll choreography.
  if (reduce) {
    return (
      <section className="bg-ink px-6 py-28 text-center md:py-36">
        <p className="mb-6 font-mono text-xs font-semibold tracking-[0.24em] text-accent-soft">{statement.eyebrow}</p>
        <p className="mx-auto max-w-5xl text-4xl font-extrabold leading-[1.18] tracking-tight text-white [text-wrap:balance] [word-break:keep-all] md:text-6xl">
          {lines.map((line, li) => (
            <span key={li} className="block [text-wrap:balance]">
              {line.map((w, i) => (
                <span key={i} className={accentWords.has(w) ? 'text-gradient' : undefined}>{w}{' '}</span>
              ))}
            </span>
          ))}
        </p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[200vh] bg-[linear-gradient(to_bottom,var(--ink)_50%,var(--bg-primary)_50%)] lg:h-[240vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-bg-primary">
        {/* Iris blades — closed, they ARE the dark backdrop; they part to reveal the white next scene */}
        <motion.svg
          aria-hidden
          viewBox="-100 -100 200 200"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2"
          style={{ rotate: irisRotate }}
        >
          {Array.from({ length: BLADES }, (_, i) => (
            <g key={i} transform={`rotate(${(360 / BLADES) * i})`}>
              <motion.path
                d="M-400,-400 H400 V0 H-400 Z"
                fill="#0f1116"
                stroke="#eaa400"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                style={{ y: bladeOpen, strokeOpacity: bladeEdge }}
              />
            </g>
          ))}
        </motion.svg>

        {/* Gold glow behind the lens */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,164,0,0.28),transparent_66%)]"
          style={{ opacity: glow }}
        />

        {/* Iris ring: turns and widens with scroll */}
        <motion.svg
          aria-hidden
          viewBox="-50 -50 100 100"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(88vmin,900px)] w-[min(88vmin,900px)] -translate-x-1/2 -translate-y-1/2 text-accent-soft"
          style={{ rotate: ringRotate, scale: ringScale, opacity: ringFade }}
        >
          <circle r={R} fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          {BLADE_LINES.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          ))}
        </motion.svg>

        {/* Statement — pulls focus word by word */}
        <motion.div className="relative z-10 mx-auto max-w-6xl px-6 text-center" style={{ opacity: fadeOut }}>
          <p className="mb-8 font-mono text-xs font-semibold tracking-[0.24em] text-accent-soft md:mb-10">{statement.eyebrow}</p>
          <p className="text-[2rem] font-extrabold leading-[1.18] tracking-tight [text-wrap:balance] [word-break:keep-all] sm:text-5xl md:text-6xl lg:text-[5.4rem]">
            {lines.map((line, li) => (
              <span key={li} className="block [text-wrap:balance]">
                {line.map((w, i) => (
                  <React.Fragment key={i}>
                    <Word progress={scrollYProgress} index={lineStart[li] + i} count={words.length} accent={accentWords.has(w)}>
                      {w}
                    </Word>{' '}
                  </React.Fragment>
                ))}
              </span>
            ))}
          </p>
        </motion.div>

        {/* Exposure readout */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-white/55"
          style={{ opacity: fadeOut }}
        >
          <span>IRIS</span>
          <span ref={fRef} className="tabular-nums text-accent-soft">{statement.fstops?.[0]}</span>
        </motion.div>

      </div>
    </section>
  );
};

export default CameraStatement;
