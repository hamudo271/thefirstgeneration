import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Globe, GraduationCap, Rocket, Circle } from 'lucide-react';
import SEO from '../components/SEO';
import FaqAccordion from '../components/common/FaqAccordion.jsx';
import { PageHero, SectionHeader, CTABand, Eyebrow, Accented, ButtonLink, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

// Inquiries from this page land on the contact form with this service preselected.
const CONTACT_PATH = '/contact?service=web';

const BUILD_ICONS = { shop: ShoppingBag, brand: Globe, class: GraduationCap, launch: Rocket };

// Why a creator needs a site of their own — numbered 2×2 cards.
const WhySection = () => {
  const { why } = useContent('webDev');
  return (
    <section className="bg-surface-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader split eyebrow={why.eyebrow} headline={why.headline} accent={why.accent} subhead={why.subhead} />
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {why.items.map((item, i) => (
            <motion.div key={item.title} variants={fadeInUp} className="card-surface rounded-[28px] p-8 md:p-10">
              <span className="text-gradient text-4xl font-black leading-none tracking-tight md:text-5xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-7 text-2xl font-black tracking-tight text-text-primary">{item.title}</h3>
              <p className="mt-3 leading-[1.85] text-text-secondary">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// What we build — icon tiles, one per site type.
const BuildSection = () => {
  const { build } = useContent('webDev');
  return (
    <section className="bg-bg-primary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader split eyebrow={build.eyebrow} headline={build.headline} accent={build.accent} subhead={build.subhead} />
        <motion.ul
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {build.items.map((item) => {
            const Icon = BUILD_ICONS[item.icon] || Circle;
            return (
              <motion.li key={item.title} variants={fadeInUp} className="card-surface group flex flex-col rounded-[28px] p-7 md:p-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-muted transition-colors duration-500 group-hover:bg-accent-primary/[0.12]">
                  <Icon
                    size={28} strokeWidth={1.6} aria-hidden
                    className="text-text-primary transition-colors duration-500 group-hover:text-accent-secondary"
                  />
                </span>
                <h3 className="mt-7 text-xl font-black tracking-tight text-text-primary">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-text-secondary">{item.desc}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const { process } = useContent('webDev');
  return (
    <section className="bg-bg-primary pb-24 md:pb-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="lg:sticky lg:top-28">
            <Eyebrow>{process.eyebrow}</Eyebrow>
            <h2 className="mt-5 whitespace-pre-line text-[2rem] font-black leading-[1.12] tracking-[-0.03em] text-text-primary md:text-5xl">
              <Accented text={process.headline} accent={process.accent} />
            </h2>
          </motion.div>
        </div>
        <motion.ol
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="space-y-3 lg:col-span-8"
        >
          {process.steps.map((item, i) => (
            <motion.li key={item.step} variants={fadeInUp} className="card-surface flex gap-5 rounded-[24px] p-6 md:gap-7 md:p-7">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-black ${
                  i % 2 === 0 ? 'bg-brand-gradient' : 'bg-text-primary text-white'
                }`}
              >
                {item.step}
              </span>
              <div>
                <h3 className="text-lg font-black tracking-tight text-text-primary md:text-xl">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-text-secondary">{item.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
};

const WebDev = () => {
  const { seo, hero, faq, cta } = useContent('webDev');
  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/web" />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} accent={hero.accent} subhead={hero.subhead}>
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.25 }} className="mt-10 md:mt-12">
          <ButtonLink to={CONTACT_PATH} size="lg">{hero.button}</ButtonLink>
        </motion.div>
      </PageHero>
      <WhySection />
      <BuildSection />
      <ProcessSection />
      <FaqAccordion faq={faq} className="bg-surface-muted py-24 md:py-32" showCta={false} />
      <CTABand
        eyebrow={cta.eyebrow}
        headline={cta.headline}
        subhead={cta.subhead}
        button={cta.button}
        to={CONTACT_PATH}
        secondary={cta.secondary}
        secondaryTo={cta.secondaryTo}
      />
    </div>
  );
};

export default WebDev;
