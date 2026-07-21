import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Intersection Observer for highlighting Navbar items during scrolling
  useEffect(() => {
    const sections = ['home', 'about', 'products', 'why-choose-us', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active scanning region of the screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Navigation */}
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* 1. Hero Area */}
        <Hero onCtaClick={() => handleNavClick('contact')} />

        {/* 2. About Area */}
        <About />

        {/* 3. Products/Commodities Portfolio */}
        <Products />

        {/* 4. Pillars / Why Choose Us */}
        <WhyChooseUs />

        {/* 5. Contact Desk & Enquiry Form */}
        <Contact />
        
      </main>

      {/* Footer */}
      <Footer onNavClick={handleNavClick} />
    </div>
  );
}
