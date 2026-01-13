
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-navy flex items-center justify-center rounded">
                <span className="text-white font-bold text-sm">CAA</span>
              </div>
              <span className="font-bold text-navy text-lg">China Auto Audit</span>
            </div>
            <p className="text-gray-500 max-w-sm">
              An independent, senior-led automotive auditing service. We bridge the gap between global buyers and the complex Chinese auto market through 100% transparency.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-navy mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#services-section" className="hover:text-navy transition-colors">Audit Tiers</a></li>
              <li><a href="#manifesto" className="hover:text-navy transition-colors">Our Manifesto</a></li>
              <li><a href="#contact" className="hover:text-navy transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-navy transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-navy mb-4">Core Promise</h4>
            <ul className="space-y-4">
              <li className="flex gap-2 items-center text-sm text-green-600 font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No Kickbacks
              </li>
              <li className="flex gap-2 items-center text-sm text-green-600 font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Full Independence
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} China Auto Audit (CAA). All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span>Corporate Reg: SH-9488-21</span>
            <span>B2B Global Trade Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
