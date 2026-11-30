'use client'

import Image from 'next/image';
import { trackEvent } from '../Utility/AnalyticsHelpers';
import { scrollToSection } from '../Utility/ScrollHelpers';
import { useLanguage } from '../i18n/LanguageContext';

const handleBuyersCTAClick = () => {
  trackEvent('button_click', {
    button_name: 'Buyers CTA',
    section: 'Buyers'
  });

  scrollToSection('contact');
};

// One icon per process step: search, valuation chart, negotiation, closing
const stepIcons = [
  'M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z',
  'M4 19h16M7 15l3-4 3 2 4-6',
  'M8 10h8M8 14h5M21 12c0 4.4-4 8-9 8-1.6 0-3.1-.4-4.4-1L3 20l1.2-3.6C3.4 15.1 3 13.6 3 12c0-4.4 4-8 9-8s9 3.6 9 8z',
  'M5 13l4 4L19 7',
];

const Buyers = () => {
  const { t } = useLanguage();
  return (
    <section id='buyers' className="relative bg-white overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-light-blue blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-light-blue/70 blur-3xl" />

      <div className="relative container max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row md:items-center gap-12 md:gap-16">
        <div className="px-4 md:px-0 md:w-1/2">
          <p className="inline-block text-xs uppercase tracking-[0.15em] text-blue font-semibold font-body bg-light-blue rounded-full px-4 py-1.5 mb-5 fade-up-init">
            {t.buyers.eyebrow}
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-dark-blue md:leading-[52px] font-h2">{t.buyers.title}</h2>
          <div className="h-[3px] w-12 bg-blue rounded-full my-6" />
          <p className="text-dark-blue font-light leading-[29px] text-base font-body fade-up-init md:text-justify">
            {t.buyers.text}
          </p>

          <ul className="flex flex-wrap gap-2 mt-8 fade-up-init">
            {t.buyers.audiences.map((audience) => (
              <li
                key={audience}
                className="text-sm text-dark-blue font-body border border-blue/25 rounded-full px-4 py-1.5 hover:bg-blue hover:text-white hover:border-blue duration-300"
              >
                {audience}
              </li>
            ))}
          </ul>

          <button
            onClick={handleBuyersCTAClick}
            className="group mt-10 inline-flex items-center gap-3 text-base px-7 py-3.5 bg-dark-blue hover:bg-blue text-white duration-300 rounded-lg font-semibold font-body shadow-lg shadow-dark-blue/25 hover:shadow-xl hover:-translate-y-0.5"
          >
            {t.buyers.cta}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div className="md:w-1/2 fade-in-init">
          <div className="group/card relative rounded-2xl bg-dark-blue p-8 md:p-10 shadow-2xl shadow-dark-blue/30 overflow-hidden">
            <Image
              src="/images/buyers-handshake.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover transition-transform duration-[1500ms] group-hover/card:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-dark-blue/95 via-dark-blue/80 to-blue/60" />

            <p className="relative text-xs uppercase tracking-[0.15em] text-white/60 font-semibold font-body mb-8">
              {t.buyers.processLabel}
            </p>

            <ol className="relative">
              {t.buyers.steps.map((step, index) => {
                const isLast = index === t.buyers.steps.length - 1;
                return (
                  <li key={step} className="group relative flex gap-5 pb-8 last:pb-0">
                    {!isLast && (
                      <span aria-hidden="true" className="absolute left-6 top-12 bottom-0 w-px bg-gradient-to-b from-white/40 to-white/10" />
                    )}
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 text-white group-hover:bg-white group-hover:text-dark-blue duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d={stepIcons[index]} />
                      </svg>
                    </span>
                    <div className="pt-1">
                      <p className="text-white/50 text-xs font-semibold font-body tracking-[0.15em]">{String(index + 1).padStart(2, '0')}</p>
                      <p className="text-white text-lg font-semibold font-h2 mt-0.5">{step}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Buyers;
