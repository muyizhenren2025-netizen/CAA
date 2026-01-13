
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import ServiceTiers from './components/ServiceTiers';
import TrustManifesto from './components/TrustManifesto';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { LanguageProvider } from './components/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-navy selection:bg-navy selection:text-white">
        <Header />
        <main>
          <Hero />
          <PainPoints />
          <ServiceTiers />
          <TrustManifesto />
          <ContactForm />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
};

export default App;
