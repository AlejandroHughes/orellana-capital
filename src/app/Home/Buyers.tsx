import { useLanguage } from '../i18n/LanguageContext';

const Buyers = () => {
  const { t } = useLanguage();
  return (
    <section id='buyers' className="bg-light-blue overflow-hidden">
      <div className="container max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row md:items-center gap-12 md:gap-20">
        <div className="px-4 md:px-0 md:w-1/2">
          <h2 className="text-xl md:text-3xl font-bold text-dark-blue md:leading-[48px] font-h2">{t.buyers.title}</h2>
          <div className="h-[3px] w-12 bg-blue rounded-full my-6" />
          <p className="text-dark-blue font-light leading-[29px] text-base font-body fade-up-init md:text-justify">
            {t.buyers.text}
          </p>
        </div>

        <ol className="px-4 md:px-0 md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {t.buyers.steps.map((step, index) => (
            <li
              key={step}
              className="bg-white rounded-xl px-6 py-5 shadow-md shadow-dark-blue/5 ring-1 ring-dark-blue/5 fade-up-init"
            >
              <p className="text-blue font-bold font-h2 text-2xl">{String(index + 1).padStart(2, '0')}</p>
              <p className="text-dark-blue font-body text-base mt-2">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Buyers;
