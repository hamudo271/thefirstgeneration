import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, FileText, Scissors, Smartphone } from 'lucide-react';
import { SectionHeader, EASE_STANDARD } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';

// ── Mini visuals, one per step (decorative) ─────────────────────────────

// 1 — the channel plan as a checklist, written with the step's own lines
const PlanVisual = ({ item }) => (
  <div className="relative mx-auto w-[70%] rounded-[20px] bg-white p-4 shadow-[0_20px_44px_-28px_rgba(11,16,32,0.4)]">
    <div className="mb-2 flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-primary/12 text-accent-secondary">
        <FileText size={14} />
      </span>
      <span className="text-[11px] font-bold text-text-primary">{item?.title}</span>
    </div>
    <ul className="divide-y divide-border-primary">
      {(item?.desc || []).map((d) => (
        <li key={d.value} className="flex items-start gap-2 py-2 text-[10px] leading-snug text-text-secondary">
          <span className="mt-px flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-accent-primary text-accent-ink">
            <Check size={8} strokeWidth={3.4} />
          </span>
          {d.value}
        </li>
      ))}
    </ul>
  </div>
);

// 2 — rising probability bars
const ProbabilityVisual = () => {
  const reduce = useReducedMotion();
  const bars = [30, 44, 38, 58, 72, 66, 92];
  return (
    <div className="mx-auto flex h-28 w-[70%] items-end gap-2 rounded-[20px] bg-white p-4 shadow-[0_20px_44px_-28px_rgba(11,16,32,0.4)]">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={`block flex-1 origin-bottom rounded-md ${i === bars.length - 1 ? 'bg-brand-gradient' : 'bg-accent-primary/25'}`}
          style={{ height: `${h}%` }}
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 + i * 0.06, ease: EASE_STANDARD }}
        />
      ))}
    </div>
  );
};

// 3 — editing timeline tracks
const EditVisual = () => (
  <div className="mx-auto w-[72%] rounded-[20px] bg-white p-4 shadow-[0_20px_44px_-28px_rgba(11,16,32,0.4)]">
    <div className="mb-3 flex items-center gap-2 text-[10px] font-bold text-text-secondary">
      <Scissors size={13} className="text-accent-secondary" /> 00:12:08
    </div>
    {[
      [18, 26, 14, 30],
      [30, 12, 22, 24],
      [10, 40, 20, 18],
    ].map((row, r) => (
      <div key={r} className="mb-1.5 flex gap-1">
        {row.map((w, i) => (
          <span
            key={i}
            style={{ width: `${w}%` }}
            className={`h-3 rounded ${r === 0 ? 'bg-accent-primary/70' : r === 1 ? 'bg-text-primary/70' : 'bg-accent-primary/25'}`}
          />
        ))}
      </div>
    ))}
    <span className="relative mt-2 block h-px bg-border-primary">
      <span className="absolute -top-1.5 left-[46%] h-4 w-0.5 rounded bg-red-500" />
    </span>
  </div>
);

// 4 — one long video becomes several shorts
const ShortsVisual = () => (
  <div className="mx-auto flex w-[70%] items-center justify-center gap-2.5">
    <span className="flex aspect-video w-[44%] items-center justify-center rounded-xl bg-text-primary text-[10px] font-bold text-white/70">LONG</span>
    <ArrowRight size={18} strokeWidth={2.6} className="shrink-0 text-accent-secondary" />
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="flex aspect-[9/16] w-[13%] items-end justify-center rounded-lg bg-brand-gradient pb-1 shadow-[0_12px_24px_-14px_rgba(234,164,0,0.9)]"
      >
        <Smartphone size={10} />
      </span>
    ))}
  </div>
);

// 5 — limited monthly slots (live from the scarcity settings)
const QuotaVisual = () => {
  const { scarcity } = useContent('home');
  const total = scarcity?.monthlyTotal ?? 20;
  const left = Math.min(total, scarcity?.remainingCount ?? 0);
  return (
    <div className="mx-auto w-[70%] rounded-[20px] bg-white p-4 shadow-[0_20px_44px_-28px_rgba(11,16,32,0.4)]">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[11px] font-bold text-text-secondary">{scarcity?.remainingLabel}</span>
        <span className="text-sm font-bold text-accent-secondary">
          {left}{scarcity?.remainingUnit}
          <span className="text-text-secondary"> / {total}</span>
        </span>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={`aspect-square rounded-[4px] ${i < total - left ? 'bg-accent-primary' : 'bg-border-primary'}`} />
        ))}
      </div>
    </div>
  );
};

const VISUALS = [PlanVisual, ProbabilityVisual, EditVisual, ShortsVisual, QuotaVisual];

// The stage the visual sits on — one flat, soft-gray plate.
const Stage = ({ children, className = '' }) => (
  <div className={`relative flex items-center overflow-hidden rounded-[32px] bg-surface-muted ${className}`}>
    <div aria-hidden className="relative w-full">{children}</div>
  </div>
);

// One step on the right-hand rail. Reports itself as active when it crosses
// the middle of the viewport, which drives the sticky visual on the left.
const Step = ({ item, index, active, onActive }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const Visual = VISUALS[index % VISUALS.length];
  return (
    <li
      ref={ref}
      className={`py-10 transition-opacity duration-500 first:pt-0 md:py-14 lg:min-h-[56vh] lg:py-16 ${
        active ? 'lg:opacity-100' : 'lg:opacity-30'
      }`}
    >
      {/* Phones and tablets get the visual inline */}
      <Stage className="mb-8 h-64 lg:hidden">
        <div className="origin-center scale-[1.12]">
          <Visual item={item} />
        </div>
      </Stage>
      <span className="text-sm font-bold text-accent-secondary">{item.step}</span>
      <h3 className="mt-3 text-[1.6rem] font-bold leading-[1.35] tracking-[-0.028em] text-text-primary [text-wrap:balance] md:text-[2.1rem]">
        {item.title}
      </h3>
      <ul className="mt-6 space-y-3">
        {item.desc.map((line, j) => (
          <li key={j} className="flex items-start gap-3 text-base leading-[1.7] text-text-secondary md:text-[17px]">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" aria-hidden />
            <span>{line.value}</span>
          </li>
        ))}
      </ul>
    </li>
  );
};

// Growth steps — sticky stage on the left, the five steps scroll past on the right.
const Growth = () => {
  const { growth } = useContent('home');
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const onActive = useCallback((i) => setActive(i), []);
  const steps = growth.steps;
  const Visual = VISUALS[active % VISUALS.length];

  return (
    <section className="bg-bg-primary py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader calm headline={growth.headline} accent="성장" subhead={growth.subhead} className="mb-10! lg:mb-12!" />
            <div className="hidden lg:block">
              <Stage className="h-[min(56vh,460px)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={reduce ? undefined : { opacity: 0, y: -14, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: EASE_STANDARD }}
                    className="origin-center scale-[1.3]"
                  >
                    <Visual item={steps[active]} />
                  </motion.div>
                </AnimatePresence>
              </Stage>
              {/* Step ticks under the stage */}
              <div className="mt-5 flex gap-1.5" aria-hidden>
                {steps.map((s, i) => (
                  <span
                    key={s.step}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-accent-primary' : 'bg-border-primary'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:pt-2">
          {steps.map((item, i) => (
            <Step key={item.step} item={item} index={i} active={i === active} onActive={onActive} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Growth;
