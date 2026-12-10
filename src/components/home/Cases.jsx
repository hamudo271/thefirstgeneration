import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { fadeInUp, stagger, SectionHeader, TextLink } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import YtThumb from './YtThumb.jsx';

// Case showcase — horizontal snap carousel of real videos. `onPlay` opens the
// shared lightbox.
const Cases = ({ onPlay }) => {
  const { cases } = useContent('home');
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const arrowCls = (disabled) =>
    `flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
      disabled
        ? 'cursor-default border-border-primary text-text-secondary/35'
        : 'border-border-primary bg-bg-elevated text-text-primary hover:border-text-primary'
    }`;

  return (
    <section className="overflow-hidden bg-surface-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          split
          headline={cases.headline}
          accent={cases.accent}
          subhead={cases.subhead}
          action={
            <div className="flex items-center justify-between gap-6 lg:justify-start">
              <TextLink to={cases.morePath}>{cases.moreLabel}</TextLink>
              <div className="flex gap-2">
                <button onClick={() => scroll(-1)} disabled={edge.start} aria-label="이전 사례" className={arrowCls(edge.start)}>
                  <ChevronLeft size={19} />
                </button>
                <button onClick={() => scroll(1)} disabled={edge.end} aria-label="다음 사례" className={arrowCls(edge.end)}>
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>
          }
        />
      </div>

      {/* Track — bleeds to the right edge, aligned to the container on the left */}
      <motion.div
        ref={track}
        onScroll={update}
        variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto md:gap-6 scroll-smooth pb-4 [padding-inline:max(1.5rem,calc((100vw-80rem)/2+1.5rem))] [scroll-padding-inline:max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
      >
        {cases.items.map((c, i) => (
          <motion.article
            key={c.videoId + i}
            data-card
            variants={fadeInUp}
            className="w-[84%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((80rem-3rem-3rem)/2.5)]"
          >
            <button
              onClick={() => onPlay(c.videoId)}
              className="group block w-full text-left"
              aria-label={`${c.title || c.tag} — ${cases.playLabel}`}
            >
              <div className="relative aspect-video overflow-hidden rounded-[22px] bg-ink shadow-[0_2px_4px_rgba(11,16,32,0.06),0_28px_50px_-30px_rgba(11,16,32,0.55)] transition-shadow duration-500 group-hover:shadow-[0_2px_4px_rgba(11,16,32,0.06),0_40px_70px_-34px_rgba(11,16,32,0.7)] md:rounded-[26px]">
                <YtThumb
                  id={c.videoId}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/25" />
                {c.creator && (
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/15 backdrop-blur-md md:left-4 md:top-4">
                    {c.creator}
                  </span>
                )}
                <span className="absolute bottom-3.5 right-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-primary md:bottom-4 md:right-4 md:h-14 md:w-14">
                  <Play size={19} className="ml-0.5 fill-current" />
                </span>
                {c.tag && (
                  <span className="absolute bottom-4 left-4 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-soft md:bottom-5 md:left-5">
                    {c.tag}
                  </span>
                )}
              </div>
              {c.title && (
                <h3 className="mt-5 line-clamp-2 px-1 text-[17px] font-bold leading-snug tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent-secondary md:text-xl">
                  {c.title}
                </h3>
              )}
            </button>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default Cases;
