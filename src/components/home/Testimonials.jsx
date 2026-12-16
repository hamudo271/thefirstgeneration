import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';

// One review: stars first, the words big, the reviewer last.
const Review = ({ t, className = '' }) => (
  <figure className={`relative flex flex-col overflow-hidden rounded-[28px] bg-surface-muted p-7 md:p-9 ${className}`}>
    <span className="flex items-center gap-0.5 text-accent-primary" aria-label={`평점 ${t.rating.toFixed(1)}`}>
      {Array.from({ length: 5 }).map((_, s) => (
        <Star key={s} size={15} className="fill-current" />
      ))}
    </span>
    <blockquote className="relative mt-5 flex-1 whitespace-pre-line text-base leading-[1.75] tracking-[-0.01em] text-text-primary md:text-[17px]">
      {t.body}
    </blockquote>
    <figcaption className="mt-8 flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-bold text-accent-soft">
        {t.name.charAt(0)}
      </span>
      <span className="font-bold text-text-primary">{t.name}</span>
      <span className="ml-auto text-sm font-bold tabular-nums text-text-secondary">{t.rating.toFixed(1)}</span>
    </figcaption>
  </figure>
);

// Testimonials (paged, 3 per page on desktop; a swipe row on phones)
const Testimonials = () => {
  const { testimonials } = useContent('home');
  const items = testimonials.items;
  const [page, setPage] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(items.length / perPage);
  const shown = items.slice(page * perPage, page * perPage + perPage);

  const arrow =
    'flex h-11 w-11 items-center justify-center rounded-full bg-surface-muted text-text-primary transition-colors hover:bg-text-primary hover:text-white';

  return (
    <section className="bg-bg-primary py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          split
          calm
          headline={testimonials.headline}
          accent={testimonials.accent}
          action={
            pages > 1 && (
              <div className="hidden items-center gap-4 md:flex lg:justify-end">
                <span className="text-sm font-bold tabular-nums text-text-primary">
                  {String(page + 1).padStart(2, '0')}
                  <span className="text-text-secondary/60"> / {String(pages).padStart(2, '0')}</span>
                </span>
                <div className="flex gap-2">
                  <button onClick={() => setPage((p) => (p - 1 + pages) % pages)} aria-label="이전 후기" className={arrow}>
                    <ChevronLeft size={19} />
                  </button>
                  <button onClick={() => setPage((p) => (p + 1) % pages)} aria-label="다음 후기" className={arrow}>
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            )
          }
        />
        {/* Phones: swipe through every review */}
        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 md:hidden">
          {items.map((t, i) => (
            <Review key={i} t={t} className="w-[86%] shrink-0 snap-center" />
          ))}
        </div>

        {/* Desktop: three per page */}
        <div className="hidden grid-cols-3 gap-5 md:grid">
          <AnimatePresence mode="wait">
            {shown.map((t, i) => (
              <motion.div
                key={page + '-' + i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex"
              >
                <Review t={t} className="w-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
