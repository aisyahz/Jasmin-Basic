import { Droplet, Sprout, Wheat, Droplets, Boxes, Utensils, CreditCard, Ship } from 'lucide-react';
import metalsImg from '../assets/images/commodity_metals_1784607556150.jpg';

export default function Products() {
  const categories = [
    {
      title: 'Petroleum Products',
      icon: Droplet,
      desc: 'High-speed Diesel (EN590 10ppm), Jet A1 Aviation Fuel, and crude oil sourcing via reliable global refineries.',
      specs: ['EN590 Diesel', 'Jet A1 Fuel', 'Crude Oil Grades'],
    },
    {
      title: 'Fertilizers',
      icon: Sprout,
      desc: 'High-grade sulphur granular, agricultural urea, and custom NPK compound fertilizers for major markets.',
      specs: ['Sulphur Granular', 'Urea 46%', 'NPK Complexes'],
    },
    {
      title: 'Agricultural Commodities',
      icon: Wheat,
      desc: 'Bulk sourcing of grains, wheat, yellow corn, sugar, and animal feed ingredients with strict quality validation.',
      specs: ['Milling Wheat', 'Yellow Corn', 'Refined Sugar'],
    },
    {
      title: 'Edible Oils & Spices',
      icon: Droplets,
      desc: 'Premium refined, bleached, and deodorized (RBD) palm oil, vegetable cooking oils, and select bulk spices.',
      specs: ['RBD Palm Olein', 'Sunflower Oil', 'Bulk Ground Spices'],
    },
    {
      title: 'Metals & Minerals',
      icon: Boxes,
      desc: 'Sourcing of structural steel plates, wire rods, copper cathodes, and raw industrial mineral ores.',
      specs: ['Copper Cathodes', 'Structural Steel', 'Industrial Ores'],
    },
    {
      title: 'Frozen Poultry',
      icon: Utensils,
      desc: 'Sourcing and supply of Halal-certified frozen chicken cuts, whole birds, and processed poultry parts.',
      specs: ['Halal Certified', 'Grade A Chicken Cuts', 'Export Packaging'],
    },
  ];

  const tradeTerms = [
    {
      title: 'Delivery Options',
      icon: Ship,
      items: [
        { name: 'CIF Delivery', desc: 'Cost, Insurance & Freight to major ports worldwide.' },
        { name: 'FOB Delivery', desc: 'Free On Board loading port procedures as per Incoterms®.' },
      ],
    },
    {
      title: 'Accepted Payment Terms',
      icon: CreditCard,
      items: [
        { name: 'Irrevocable LC', desc: 'Confirmed Letter of Credit at Sight or 90/120 Days.' },
        { name: 'MT103 / TT', desc: 'Secure bank-to-bank telegraphic wire transfers.' },
        { name: 'SBLC / DLC', desc: 'Standby or Documentary Letters of Credit for trading security.' },
      ],
    },
  ];

  return (
    <section id="products" className="py-20 md:py-28 bg-slate-50 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 tracking-widest uppercase block mb-3">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Global Sourcing &amp; Trading Categories
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            We specialize in matching high-volume international demand with vetted suppliers. Our focus is on maintaining continuous, resilient supply chains across six primary divisions.
          </p>
        </div>

        {/* 3x2 Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-lg p-8 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">
                    {cat.desc}
                  </p>
                </div>
                
                {/* Specs List */}
                <div className="pt-5 border-t border-slate-50 flex flex-wrap gap-2">
                  {cat.specs.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-block text-[11px] font-semibold text-slate-600 bg-slate-100/80 px-2.5 py-1 rounded"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trade and Payment Terms subsection */}
        <div className="mt-20 pt-16 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tradeTerms.map((term, tIdx) => {
            const TermIcon = term.icon;
            return (
              <div key={tIdx} className="bg-white border border-slate-200/60 rounded-lg p-7 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 bg-[#0F172A] text-white rounded">
                    <TermIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider">
                    {term.title}
                  </h3>
                </div>
                <div className="space-y-5">
                  {term.items.map((item, iIdx) => (
                    <div key={iIdx} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 mb-0.5">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Third Column: Stacked Metals/Industrial Commodity Photo */}
          <div className="bg-white border border-slate-200/60 rounded-lg p-4 shadow-sm flex flex-col justify-between">
            <div className="relative rounded overflow-hidden h-48 md:h-full min-h-[180px] bg-slate-150">
              <img
                src={metalsImg}
                alt="Industrial Metal Commodities and Materials Stack"
                className="absolute inset-0 w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* Subtle tint overlay */}
              <div className="absolute inset-0 bg-slate-900/10" />
            </div>
            <div className="pt-4 px-2">
              <span className="block text-[10px] font-bold text-blue-600 tracking-widest uppercase mb-1">
                Material Standards
              </span>
              <p className="text-xs text-slate-500 leading-relaxed">
                Direct-from-source metals and mineral ores compliant with global ASTM/ISO standards.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
