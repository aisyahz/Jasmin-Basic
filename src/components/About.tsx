import { CheckCircle2 } from 'lucide-react';
import aboutImg from '../assets/images/about_commodity_1784607538080.jpg';

export default function About() {
  const bulletPoints = [
    'Fully compliant Malaysian SME operations',
    'Strategic logistics & custom clearance advisory',
    'Reliable supplier-to-buyer network mapping',
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <span className="block text-xs font-bold text-blue-600 tracking-widest uppercase mb-3">
              Who We Are
            </span>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-6"
            >
              Establishing Secure Bridges in Global Commodity Trading
            </h2>
            
            <div id="about-paragraphs" className="space-y-6 text-slate-600 text-base leading-relaxed">
              <p>
                Jasmine Advisory Sdn. Bhd. is a highly dynamic corporate enterprise specializing in the sourcing, facilitation, and global trading of essential commodities. Based in Malaysia, we act as a trusted intermediary and strategic advisor, matching production capabilities with international buyers seeking reliability, prompt delivery, and uncompromised quality standards.
              </p>
              <p>
                By streamlining multi-regional export protocols, managing stringent quality controls, and utilizing an expansive logistics network, we enable frictionless trade across boundaries. Our absolute commitment to compliance, operational excellence, and clear communication makes us the preferred trade partner for businesses worldwide.
              </p>
            </div>

            {/* Quick checkmarks */}
            <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bulletPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-[#0F172A]">{point}</span>
                </div>
              ))}
            </div>

            {/* Scale metrics from Professional Polish Design Theme */}
            <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-slate-100">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded">
                <div className="text-[#0F172A] font-extrabold text-2xl leading-none font-display">15+</div>
                <div className="text-slate-500 text-[10px] uppercase font-bold mt-1.5 tracking-wider">Target Countries</div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded">
                <div className="text-[#0F172A] font-extrabold text-2xl leading-none font-display">200+</div>
                <div className="text-slate-500 text-[10px] uppercase font-bold mt-1.5 tracking-wider">Trade Pairs Faciliated</div>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden shadow-xl border border-slate-100 bg-slate-50">
              <img
                src={aboutImg}
                alt="Agricultural commodities and bulk grain trade"
                className="w-full h-auto object-cover object-center max-h-[420px]"
                referrerPolicy="no-referrer"
              />
              {/* Subtle design ornament */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-blue-600" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
