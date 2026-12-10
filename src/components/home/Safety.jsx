import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sprout } from 'lucide-react';
import { fadeInUp, stagger, Accented } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';

// One promise figure: oversized tabular number, gold unit, quiet label.
// Hairline dividers: a 2×2 grid on phones, one row of four from md up.
const divider = (i) =>
  [i % 2 ? 'border-l' : '', i > 1 ? 'border-t md:border-t-0' : '', i === 2 ? 'md:border-l' : ''].join(' ');

const Figure = ({ value, unit, label, index }) => (
  <motion.div
    variants={fadeInUp}
    className={`flex flex-col-reverse border-white/10 px-5 py-8 md:px-8 md:py-10 ${divider(index)}`}
  >
    <p className="mt-3 text-sm font-semibold leading-snug text-white/55 md:text-[15px]">{label}</p>
    <p className="text-[3.2rem] font-extrabold leading-none tracking-[-0.045em] text-white tabular-nums md:text-[4.6rem]">
      {value}
      <span className="ml-1 text-[0.36em] font-bold tracking-normal text-accent-soft">{unit}</span>
    </p>
  </motion.div>
);

// Safety — "안심하셔도 좋습니다" as an ink panel with gauges + two promises
const Safety = () => {
  const { safety } = useContent('home');
  const cards = [
    { title: safety.card1Title, body: safety.card1Body, icon: ShieldCheck },
    { title: safety.card2Title, body: safety.card2Body, icon: Sprout },
  ];
  const metrics = safety.metrics || [];

  return (
    <section className="bg-bg-primary px-4 py-6 md:px-6 md:py-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-ink px-6 py-20 md:rounded-[40px] md:px-14 md:py-28">
        <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,#000_30%,transparent_75%)]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(640px circle at 20% 0%, rgba(234,164,0,0.22), transparent 60%), radial-gradient(560px circle at 95% 100%, rgba(180,119,10,0.26), transparent 60%)',
          }}
        />
        <div className="relative z-10">
          <div className="mx-auto mb-14 max-w-2xl text-center md:mb-16">
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="mb-4 text-base text-white/55 md:text-lg"
            >
              {safety.subhead}
            </motion.p>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="text-[2rem] font-black tracking-[-0.03em] text-white md:text-5xl lg:text-[3.4rem]"
            >
              <Accented text={safety.headline} accent={safety.accent} />
            </motion.h2>
          </div>

          {metrics.length > 0 && (
            <motion.div
              variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="mx-auto grid max-w-6xl grid-cols-2 border-y border-white/10 md:grid-cols-4"
            >
              {metrics.map((m, i) => (
                <Figure key={m.label} {...m} index={i} />
              ))}
            </motion.div>
          )}

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 md:mt-16 md:grid-cols-2 md:gap-14">
            {cards.map((c) => (
              <motion.div
                key={c.title}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="flex gap-5 px-1 md:px-8"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-soft/40 text-accent-soft">
                  <c.icon size={21} strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white md:text-xl">{c.title}</h3>
                  <p className="mt-2.5 whitespace-pre-line text-[15px] leading-relaxed text-white/60">{c.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Safety;
