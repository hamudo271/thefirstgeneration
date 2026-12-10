import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, FileText, Scissors, Smartphone } from 'lucide-react';
import { SectionHeader, EASE_STANDARD } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';

// ── Mini visuals, one per step (decorative) ─────────────────────────────

// 1 — channel plan document with data tags
const PlanVisual = () => (
  <div className="relative mx-auto w-[78%] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgba(11,16,32,0.45)]">
    <div className="mb-3 flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-primary/12 text-accent-secondary">
        <FileText size={14} />
      </span>
      <span className="h-2 w-24 rounded-full bg-text-primary/80" />
    </div>
    <div className="space-y-2">
      <span className="block h-1.5 w-full rounded-full bg-border-primary" />
      <span className="block h-1.5 w-5/6 rounded-full bg-border-primary" />
      <span className="block h-1.5 w-2/3 rounded-full bg-border-primary" />
    </div>
    <div className="mt-4 flex flex-wrap gap-1.5">
      {['데이터 분석', '소재 발굴', '원스톱'].map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full bg-accent-primary px-2.5 py-1 text-[10px] font-bold text-accent-ink">
          <Check size={10} strokeWidth={3.2} />
          {t}
        </span>
      ))}
    </div>
  </div>
);

// 2 — rising probability bars
const ProbabilityVisual = () => {
  const reduce = useReducedMotion();
  const bars = [30, 44, 38, 58, 72, 66, 92];
  return (
    <div className="mx-auto flex h-28 w-[78%] items-end gap-2 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgba(11,16,32,0.45)]">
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
  <div className="mx-auto w-[82%] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgba(11,16,32,0.45)]">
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
  <div className="mx-auto flex w-[82%] items-center justify-center gap-2.5">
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
    <div className="mx-auto w-[80%] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgba(11,16,32,0.45)]">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[11px] font-bold text-text-secondary">{scarcity?.remainingLabel}</span>
        <span className="text-sm font-black text-accent-secondary">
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

// The stage the visual sits on — warm paper, faint grid, a frame counter.
const Stage = ({ index, total, children, className = '' }) => (
  <div className={`relative flex items-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fff6dc] via-[#faf7ef] to-surface-muted ring-1 ring-black/[0.04] ${className}`}>
    <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)]" />
    <span className="absolute left-5 top-4 text-xs font-bold tabular-nums tracking-[0.14em] text-accent-secondary/80">
      {String(index + 1).padStart(2, '0')}
      <span className="text-text-secondary/45"> / {String(total).padStart(2, '0')}</span>
    </span>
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
      className={`border-t border-border-primary py-10 transition-opacity duration-500 first:border-t-0 first:pt-0 md:py-14 lg:min-h-[52vh] lg:py-16 ${
        active ? 'lg:opacity-100' : 'lg:opacity-45'
      }`}
    >
      {/* Phones and tablets get the visual inline */}
      <Stage index={index} total={VISUALS.length} className="mb-8 h-52 lg:hidden">
        <Visual />
      </Stage>
      <span className="text-sm font-bold text-accent-secondary">{item.step}</span>
      <h3 className="mt-3 text-[1.55rem] font-black leading-[1.25] tracking-[-0.03em] text-text-primary [text-wrap:balance] md:text-[2.1rem]">
        {item.title}
      </h3>
      <ul className="mt-6 space-y-3">
        {item.desc.map((line, j) => (
          <li key={j} className="flex items-start gap-3 text-[15px] leading-relaxed text-text-secondary md:text-[17px]">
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
    <section className="bg-bg-primary py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader headline={growth.headline} accent="성장" subhead={growth.subhead} className="mb-10! lg:mb-12!" />
            <div className="hidden lg:block">
              <Stage index={active} total={steps.length} className="h-[min(56vh,460px)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={reduce ? undefined : { opacity: 0, y: -14, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: EASE_STANDARD }}
                    className="origin-center scale-[1.3]"
                  >
                    <Visual />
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
