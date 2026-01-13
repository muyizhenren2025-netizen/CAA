
import React from 'react';
import { useLanguage } from './LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  // NOTE: Replace '8613812345678' with your actual phone number including country code
  const whatsappNumber = "8613812345678";
  const whatsappMessage = encodeURIComponent("Hello James, I want to audit a car.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-navy/5 text-navy text-xs font-bold uppercase tracking-widest mb-6">
              {t('hero_badge')}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
              {t('hero_title_1')} <br />
              <span className="text-gray-400">{t('hero_title_2')}</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              {t('hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-navy text-white text-lg font-semibold rounded hover:bg-navy-light transition-all shadow-xl shadow-navy/20 text-center"
              >
                {t('hero_cta_primary')}
              </a>
              <a 
                href="#services-section" 
                className="px-8 py-4 bg-white text-navy border border-gray-200 text-lg font-semibold rounded hover:bg-gray-50 transition-all text-center"
              >
                {t('hero_cta_secondary')}
              </a>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60">
              <div className="text-center">
                <p className="text-2xl font-bold text-navy">15+</p>
                <p className="text-xs text-gray-500 uppercase">{t('stat_years')}</p>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center">
                <p className="text-2xl font-bold text-navy">100%</p>
                <p className="text-xs text-gray-500 uppercase">{t('stat_independent')}</p>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center">
                <p className="text-2xl font-bold text-navy">Zero</p>
                <p className="text-xs text-gray-500 uppercase">{t('stat_conflict')}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 lg:mt-0 relative">
            <div className="absolute inset-0 bg-navy/5 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="James Yang - Professional Auto Auditing" 
              className="rounded-2xl shadow-2xl object-cover w-full h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
