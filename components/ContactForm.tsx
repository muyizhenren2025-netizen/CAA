
import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';

const ContactForm: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const email = "muyizhenren2025@gmail.com";

  // We use AJAX to submit to Formspree to maintain the professional SPA feel and show our success state
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        alert("Submission failed. Please try again or contact us directly via email.");
      }
    } catch (error) {
      alert("An error occurred. Please try again or contact us directly via email.");
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden lg:grid lg:grid-cols-2">
          <div className="p-10 lg:p-16 bg-navy text-white">
            <h2 className="text-3xl font-bold mb-6">{t('contact_title')}</h2>
            <p className="text-blue-100 mb-10 text-lg">{t('contact_desc')}</p>

            <div className="space-y-8">
              <a href={`mailto:${email}`} className="flex gap-4 group transition-colors">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold">Email Us</h4>
                  <p className="text-blue-200 group-hover:text-white transition-colors">{email}</p>
                </div>
              </a>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold">Headquarters</h4>
                  <p className="text-blue-200">Automotive District, Shanghai, PRC</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-navy font-bold">
                JY
              </div>
              <div>
                <p className="font-bold">James Yang</p>
                <p className="text-xs text-blue-300 uppercase tracking-widest">Lead Auditor</p>
              </div>
            </div>
          </div>

          <div className="p-10 lg:p-16">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-navy mb-2">{t('contact_success')}</h3>
                <p className="text-gray-500 mb-8">James Yang will review your specifications shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)} 
                  className="text-navy font-semibold hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form 
                action="https://formspree.io/f/mnjjqoaq" 
                method="POST" 
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{t('contact_name')}</label>
                    <input 
                      name="full-name" 
                      type="text" 
                      required 
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-navy/20 focus:border-navy outline-none transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{t('contact_company')}</label>
                    <input 
                      name="company" 
                      type="text" 
                      required 
                      placeholder="Your Corporate Entity"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-navy/20 focus:border-navy outline-none transition-all" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t('contact_email')}</label>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    placeholder="executive@company.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-navy/20 focus:border-navy outline-none transition-all" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t('contact_type')}</label>
                  <select 
                    name="service-tier"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-navy/20 focus:border-navy outline-none transition-all"
                  >
                    <option value="standard">{t('tier_standard')} ($299)</option>
                    <option value="expert">{t('tier_expert')} ($499+)</option>
                    <option value="basic">{t('tier_basic')} ($99)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t('contact_details')}</label>
                  <textarea 
                    name="project-specs" 
                    rows={4} 
                    required 
                    placeholder="Please provide vehicle details or project requirements..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-navy/20 focus:border-navy outline-none transition-all"
                  ></textarea>
                </div>
                
                {/* Anti-spam field for Formspree */}
                <input type="text" name="_gotcha" style={{ display: 'none' }} />

                <button 
                  type="submit" 
                  className="w-full py-4 bg-navy text-white font-bold rounded-lg hover:bg-navy-light transition-all shadow-lg shadow-navy/20 active:scale-[0.98]"
                >
                  {t('contact_send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
