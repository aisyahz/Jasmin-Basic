import { ShieldCheck, Globe, Coins, Briefcase } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      title: 'Reliable Sourcing',
      icon: ShieldCheck,
      desc: 'We perform strict verification processes on our supply partners to guarantee quantity, chemical specifications, and overall quality consistency.',
    },
    {
      title: 'Global Network',
      icon: Globe,
      desc: 'Operating from Malaysia with extensive reach into Southeast Asia, Middle East, and European logistics corridors for seamless dispatch.',
    },
    {
      title: 'Competitive Pricing',
      icon: Coins,
      desc: 'By working directly with primary refineries and direct producers, we bypass intermediaries to pass cost efficiencies directly to our clients.',
    },
    {
      title: 'Professional Service',
      icon: Briefcase,
      desc: 'Our multilingual advisory team understands complex trade structures, compliance protocols, and banking regulations to ensure smooth transactions.',
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 tracking-widest uppercase block mb-3">
            Our Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4">
            Why Partner with Jasmine Advisory
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            We operate with the agility of a dedicated SME, ensuring personalized customer attention and customized trading frameworks.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => {
            const PillarIcon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 border border-slate-100 rounded-lg hover:bg-slate-50/50 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded bg-[#0F172A] flex items-center justify-center text-white mb-5">
                  <PillarIcon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Simple Trust Banner */}
        <div className="mt-16 bg-slate-50 border border-slate-100 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base font-bold text-[#0F172A] mb-1">
              Need custom trade arrangements or verified supply specifications?
            </h4>
            <p className="text-sm text-slate-500">
              Speak directly to our advisory consultants to map out bulk container requirements.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase rounded transition-colors duration-200"
          >
            Initiate Consultation
          </a>
        </div>

      </div>
    </section>
  );
}
