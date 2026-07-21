import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import heroImg from '../assets/images/commodity_hero_1784607520774.jpg';

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-slate-950 pt-20 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img
          src={heroImg}
          alt="Global Commodity Shipping Vessel"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Modern dark gradient overlay for optimal readability and high-contrast professional styling */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/80 to-transparent md:bg-gradient-to-r md:from-slate-950/95 md:via-slate-950/75 md:to-slate-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-8 text-left"
          >
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>International Presence</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none mb-6 font-display"
            >
              Global Commodity Trading &amp; <br className="hidden sm:inline" />
              <span className="text-blue-500">Export Facilitation</span>
            </h1>

            <p
              id="hero-description"
              className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal mb-10 max-w-xl font-sans"
            >
              Jasmine Advisory Sdn. Bhd. provides professional international commodity sourcing, export facilitation, and reliable global trading solutions. We bridge high-demand global markets with dependable suppliers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                id="hero-cta-btn"
                onClick={onCtaClick}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-wide rounded transition-all duration-200 cursor-pointer shadow-lg shadow-blue-900/30 group"
                style={{ minHeight: '48px' }}
              >
                Contact Us Today
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                id="hero-secondary-btn"
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white font-semibold text-sm tracking-wide rounded transition-colors duration-200 cursor-pointer"
                style={{ minHeight: '48px' }}
              >
                View Products
              </a>
            </div>
          </motion.div>

          {/* Live Market Status Widget - Styled with extreme precision matching the theme */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-4"
          >
            <div className="bg-slate-900/95 backdrop-blur-sm border border-slate-800 rounded-lg p-6 shadow-2xl relative overflow-hidden max-w-sm mx-auto lg:ml-auto">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600" />
              
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-blue-400 font-bold uppercase tracking-widest text-[10px] font-sans">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                  Live Market Status
                </div>
                <span className="text-[9px] font-mono text-slate-500">Delay: ~10m</span>
              </div>

              <div className="space-y-4 font-sans">
                <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-semibold">Crude Oil</span>
                    <span className="text-[10px] text-slate-500">Brent Futures</span>
                  </div>
                  <span className="text-emerald-400 text-sm font-mono font-bold">
                    $78.42 <span className="text-[11px] ml-0.5">▲</span>
                  </span>
                </div>

                <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-semibold">Soybean Oil</span>
                    <span className="text-[10px] text-slate-500">CBOT Global</span>
                  </div>
                  <span className="text-rose-400 text-sm font-mono font-bold">
                    $45.10 <span className="text-[11px] ml-0.5">▼</span>
                  </span>
                </div>

                <div className="flex justify-between items-center pb-1">
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-semibold">Steel Billet</span>
                    <span className="text-[10px] text-slate-500">LME Spot</span>
                  </div>
                  <span className="text-slate-400 text-sm font-mono font-bold">
                    $540.00 <span className="text-[11px] ml-0.5">—</span>
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/40 flex items-center justify-between text-[10px] text-slate-500">
                <span>Commodity Index</span>
                <span className="font-mono text-slate-400 font-semibold">Updated Realtime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-slate-800 to-transparent" />
    </section>
  );
}
