import { useState, useEffect } from 'react';
import { Menu, X, Landmark } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'why-choose-us', label: 'Why Choose Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3.5'
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-100/50 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => handleItemClick('home')}
            className="flex items-center space-x-2.5 text-left focus:outline-none group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center text-white transition-transform group-hover:scale-105">
              <Landmark className="w-5.5 h-5.5 text-blue-500" />
            </div>
            <div>
              <span className="block text-lg font-bold text-[#0F172A] tracking-wider uppercase leading-none">
                Jasmine Advisory
              </span>
              <span className="block text-[10px] font-medium text-slate-500 tracking-widest uppercase mt-0.5">
                Sdn. Bhd.
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#2563EB]'
                    : 'text-[#0F172A] hover:text-[#2563EB]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              id="nav-cta"
              onClick={() => handleItemClick('contact')}
              className="px-5 py-2.5 bg-[#0F172A] hover:bg-[#2563EB] text-white text-xs font-bold tracking-wider uppercase rounded transition-colors duration-200 cursor-pointer shadow-sm"
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-md text-[#0F172A] hover:text-[#2563EB] hover:bg-slate-50 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
              style={{ minWidth: '44px', minHeight: '44px' }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-nav-menu"
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-md transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-link-${item.id}`}
              onClick={() => handleItemClick(item.id)}
              className={`block w-full text-left px-4 py-3 text-sm font-semibold rounded-md transition-colors ${
                activeSection === item.id
                  ? 'bg-blue-50 text-[#2563EB]'
                  : 'text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]'
              }`}
              style={{ minHeight: '44px' }}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 px-4">
            <button
              id="mobile-nav-cta"
              onClick={() => handleItemClick('contact')}
              className="w-full py-3 bg-[#0F172A] hover:bg-[#2563EB] text-white text-xs font-bold tracking-wider uppercase rounded text-center transition-colors shadow-sm"
              style={{ minHeight: '44px' }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
