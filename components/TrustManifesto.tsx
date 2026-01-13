
import React from 'react';
import { useLanguage } from './LanguageContext';

const TrustManifesto: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section id="manifesto" className="py-24 bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          <div>
            <div className="w-12 h-1.5 bg-blue-500 mb-8"></div>
            <h2 className="text-4xl font-bold mb-8 italic leading-tight">
              "{t('manifesto_quote')}"
            </h2>
            
            <div className="space-y-6 text-lg text-blue-100 leading-relaxed">
              <p>{t('manifesto_p1')}</p>
              <p>{t('manifesto_p2')}</p>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <span className="text-navy font-bold text-2xl">JY</span>
              </div>
              <div>
                <p className="font-bold text-xl">James Yang</p>
                <p className="text-blue-400 text-sm uppercase tracking-widest">Founder & Lead Auditor</p>
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-0 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <h4 className="text-3xl font-bold mb-1">0%</h4>
                <p className="text-sm text-blue-200">Commission from Sellers</p>
              </div>
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <h4 className="text-3xl font-bold mb-1">15+</h4>
                <p className="text-sm text-blue-200">{t('stat_years')}</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <h4 className="text-3xl font-bold mb-1">2.5k</h4>
                <p className="text-sm text-blue-200">Vehicles Inspected</p>
              </div>
              <div className="bg-blue-500/20 p-8 rounded-2xl backdrop-blur-sm border border-blue-500/30">
                <h4 className="text-3xl font-bold mb-1">∞</h4>
                <p className="text-sm text-blue-200">Commitment to Truth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustManifesto;
