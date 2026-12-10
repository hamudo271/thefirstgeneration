import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessagesSquare, FileSignature, ClipboardList, Clapperboard, Scissors, RefreshCcw, Rocket, Circle } from 'lucide-react';
import { fadeInUp, stagger, SectionHeader, ButtonLink, EASE_STANDARD } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';

// Icon per step, in order (상담 → 완성). Extra steps fall back to a dot.
const STEP_ICONS = [MessagesSquare, FileSignature, ClipboardList, Clapperboard, Scissors, RefreshCcw, Rocket];
// Process — a timeline: one horizontal track on desktop, a vertical rail on phones.
// The gold line draws across once when the track scrolls into view.
const Process = () => {
  const { process } = useContent('home');
  const reduce = useReducedMotion();
  const steps = process.steps;

  return (
    <section className="bg-surface-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          split
          headline={process.title}
          subhead={process.subhead?.replace('{n}', steps.length)}
        />

        <div className="relative">
          {/* Desktop track: grey rail + gold fill, centred on the nodes */}
          <div aria-hidden className="absolute left-[calc(100%/14)] right-[calc(100%/14)] top-7 hidden h-px bg-border-primary lg:block">
            <motion.span
              className="bg-brand-gradient absolute inset-0 origin-left"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 1.6, ease: EASE_STANDARD }}
            />
          </div>

          <motion.ol
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            className="relative grid grid-cols-1 lg:grid-cols-7 lg:gap-4"
          >
            {steps.map((item, i) => {
              const Icon = STEP_ICONS[i] || Circle;
              const last = i === steps.length - 1;
              return (
                <motion.li
                  key={item.step}
                  variants={fadeInUp}
                  className="group relative flex gap-5 pb-9 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
                >
                  {/* Phone rail */}
                  {!last && <span aria-hidden className="absolute bottom-0 left-7 top-14 w-px bg-border-primary lg:hidden" />}
                  <span
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-[6px] ring-surface-muted transition-colors duration-300 ${
                      last
                        ? 'bg-brand-gradient'
                        : 'bg-bg-elevated text-text-primary shadow-[0_8px_20px_-12px_rgba(11,16,32,0.4)] group-hover:bg-ink group-hover:text-accent-soft'
                    }`}
                  >
                    <Icon size={21} strokeWidth={2} />
                  </span>
                  <div className="min-w-0 pt-1 lg:pt-6">
                    <span className="text-xs font-bold tabular-nums tracking-[0.14em] text-accent-secondary">{item.step}</span>
                    <h3 className="mt-1.5 text-lg font-black tracking-tight text-text-primary lg:text-[1.15rem]">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-text-secondary lg:px-1 lg:text-sm">{item.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>

        {/* Closing CTA row */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="relative mt-16 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] bg-ink px-7 py-8 text-white md:mt-20 md:flex-row md:items-center md:px-10 md:py-9"
        >
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(420px circle at 0% 100%, rgba(234,164,0,0.3), transparent 65%)' }}
            aria-hidden
          />
          <p className="relative text-xl font-black leading-snug md:text-2xl">
            {process.ctaTitle}
            <span className="mt-1.5 block text-[15px] font-medium leading-relaxed text-white/60 md:text-base">{process.ctaBody}</span>
          </p>
          <ButtonLink to="/contact" size="lg" className="relative shrink-0">{process.ctaButton}</ButtonLink>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
