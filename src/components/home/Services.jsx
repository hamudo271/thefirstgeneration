import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fadeInUp, stagger, SectionHeader, TextLink } from '../common/ui.jsx';
import { useContent } from '../../context/ContentContext.jsx';

// Services — editorial rows (title · what it is · a small frame of the work). Sourced from serviceDetail.services so cards stay in
// sync with the Service Detail pages they link to.
const Services = () => {
  const { services } = useContent('serviceDetail');
  const { servicesIntro: intro } = useContent('home');
  const items = services.items;
  return (
    <section className="bg-bg-primary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          split
          headline={intro.headline}
          accent={intro.accent}
          subhead={intro.subhead}
          action={<TextLink to="/service">{intro.moreLabel}</TextLink>}
        />
        <motion.ul
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="border-b border-border-primary"
        >
          {items.map((s) => (
            <motion.li key={s.id} variants={fadeInUp} className="border-t border-border-primary">
              <Link
                to={`/service/${s.id}`}
                className="group relative isolate grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-4 py-7 md:grid-cols-12 md:gap-x-8 md:py-9"
              >
                {/* Hover wash that bleeds slightly past the column */}
                <span
                  aria-hidden
                  className="absolute -inset-x-4 inset-y-0 -z-10 rounded-[24px] bg-surface-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:-inset-x-6"
                />
                <div className="min-w-0 md:col-span-5">
                  <h3 className="text-[1.45rem] font-black leading-tight tracking-[-0.03em] text-text-primary transition-transform duration-300 group-hover:translate-x-1 md:text-[2.1rem]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-secondary">{s.subtitle}</p>
                </div>
                <div className="relative h-20 w-24 overflow-hidden rounded-2xl bg-surface-muted md:order-last md:col-span-2 md:h-24 md:w-full">
                  <img
                    src={s.heroImage} alt="" loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <p className="col-span-2 max-w-md text-[15px] leading-relaxed text-text-secondary md:col-span-4 md:text-base">{s.desc}</p>
                <span className="hidden h-12 w-12 items-center justify-center justify-self-end rounded-full border border-border-primary text-text-primary transition-all duration-300 group-hover:border-transparent group-hover:bg-accent-primary group-hover:text-accent-ink md:order-last md:col-span-1 md:flex">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Services;
