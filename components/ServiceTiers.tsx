
import React from 'react';
import { useLanguage } from './LanguageContext';

const ServiceTiers: React.FC = () => {
  const { t } = useLanguage();
  const tiers = [
    {
      name: t('tier_basic'),
      price: "99",
      description: "Essential documentation and remote verification.",
      features: [
        "Chassis/VIN Verification",
        "Seller Credibility Check",
        "Export License Validation",
        "Basic Documentation Audit",
        "24-Hour Report Delivery"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: t('tier_standard'),
      price: "299",
      description: "Our most popular tier for bulk B2B purchases.",
      features: [
        "On-Site Physical Inspection",
        "150-Point Technical Check",
        "Battery Health Diagnostics (EV)",
        "Paint/Accident History Audit",
        "Video Call Walkaround",
        "Independent Market Price Check"
      ],
      cta: "Secure Inspection",
      popular: true
    },
    {
      name: t('tier_expert'),
      price: "499",
      description: "Full-scale procurement agency & logistics support.",
      features: [
        "Full Procurement Management",
        "Price Negotiation (On Your Behalf)",
        "Logistics & Shipping Oversight",
        "2026 Compliance Certification",
        "Premium Priority Support",
        "Multi-Unit Discounts Available"
      ],
      cta: "Consult Expert",
      popular: false
    }
  ];

  return (
    <section id="services-section" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-navy mb-4">{t('tier_title')}</h2>
          <p className="text-gray-600">{t('tier_desc')}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <div key={idx} className={`relative p-10 rounded-2xl flex flex-col ${tier.popular ? 'bg-navy text-white shadow-2xl scale-105 z-10' : 'bg-white text-navy border border-gray-100 shadow-lg'}`}>
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  {t('tier_popular')}
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${tier.price}</span>
                  <span className={tier.popular ? 'text-blue-200' : 'text-gray-400'}>{t('tier_unit')}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 flex-shrink-0 ${tier.popular ? 'text-blue-400' : 'text-navy'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact" 
                className={`w-full py-4 text-center rounded-xl font-bold transition-all ${
                  tier.popular 
                  ? 'bg-white text-navy hover:bg-gray-100' 
                  : 'bg-navy text-white hover:bg-navy-light'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTiers;
