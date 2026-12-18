import React from 'react';
import SEO from '../components/SEO';
import { useContent } from '../context/ContentContext.jsx';

const Privacy = () => {
  const { seo, headline, intro, sections, effectiveDate } = useContent('privacy');
  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/privacy" />
      <section className="mx-auto max-w-3xl px-6 pb-28 pt-36 md:pb-40 md:pt-48">
        <h1 className="text-[2rem] font-bold leading-[1.28] tracking-[-0.03em] text-text-primary md:text-5xl">
          {headline}
        </h1>
        <p className="mt-6 text-[17px] leading-[1.7] text-text-secondary">{intro}</p>
        <div className="mt-14 space-y-10">
          {sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="text-xl font-bold tracking-[-0.02em] text-text-primary md:text-2xl">{sec.title}</h2>
              <div className="mt-4 space-y-2 text-base leading-[1.75] text-text-secondary">
                {sec.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-14 text-sm text-text-secondary">{effectiveDate}</p>
      </section>
    </div>
  );
};

export default Privacy;
