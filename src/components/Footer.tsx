import { Landmark, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#0F172A] text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand/About Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded bg-white flex items-center justify-center text-[#0F172A]">
                <Landmark className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <span className="block text-base font-bold text-white tracking-wider uppercase leading-none">
                  Jasmine Advisory
                </span>
                <span className="block text-[9px] font-medium text-slate-400 tracking-widest uppercase mt-0.5">
                  Sdn. Bhd.
                </span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed pt-2">
              Provides premier global commodity sourcing, trade facilitation, custom clearing guidance, and structured logistics mapping across South East Asia and international markets.
            </p>
            <p className="text-[11px] text-slate-500 font-mono">
              Registration No: 202401039482 (1548293-T)
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About Us' },
                { id: 'products', label: 'Commodity Divisions' },
                { id: 'why-choose-us', label: 'Why Partner With Us' },
                { id: 'contact', label: 'Contact trade Desk' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavClick(link.id)}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">
              Contact Desk
            </h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <p>
                <strong className="text-white">HQ Office:</strong><br />
                Block G-2-5, Boulevard Business Park,<br />
                Off Jalan Kuching, 51200 Kuala Lumpur,<br />
                Selangor, MALAYSIA
              </p>
              <p>
                <strong className="text-white">Email:</strong><br />
                <a href="mailto:info@jasmineadvisory.com" className="hover:text-blue-400 transition-colors block">
                  info@jasmineadvisory.com
                </a>
                <a href="mailto:jasmineadvisory@outlook.com" className="hover:text-blue-400 transition-colors block mt-0.5">
                  jasmineadvisory@outlook.com
                </a>
              </p>
              <p>
                <strong className="text-white">Telephone:</strong><br />
                <a href="tel:+60129819919" className="hover:text-blue-400 transition-colors">
                  +6012-981 9919
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p id="copyright">
            &copy; {currentYear} Jasmine Advisory Sdn. Bhd. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <span className="text-slate-600">Phase 1 Corporate Presence</span>
            <button
              onClick={handleBackToTop}
              className="inline-flex items-center justify-center w-8 h-8 rounded bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-400 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
