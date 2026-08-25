import React from 'react';
import { TRUST_PILLARS } from '../data/content';
import { Compass, Database, Award, Check } from 'lucide-react';

export const TrustPillars: React.FC = () => {
  const getIcon = (icon: string) => {
    switch (icon) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-[#0F172A]" />;
      case 'Database':
        return <Database className="w-6 h-6 text-[#0F172A]" />;
      case 'Award':
        return <Award className="w-6 h-6 text-[#0F172A]" />;
      default:
        return <Compass className="w-6 h-6 text-[#0F172A]" />;
    }
  };

  return (
    <section id="trust-statement-section" className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              CORE PHILOSOPHY
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
            Research Is More Than Words.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Strong research begins with the right question, a clear methodology, credible evidence and thoughtful interpretation.
          </p>
        </div>

        {/* Three Minimalist Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRUST_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              id={`trust-pillar-${idx + 1}`}
              className="bg-white rounded-lg p-8 border border-[#E2E8F0] shadow-xs hover:shadow-lg hover:border-[#D4A017] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-md bg-[#F8FAFC] flex items-center justify-center border border-[#E2E8F0]">
                    {getIcon(pillar.icon)}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#0F172A] font-heading">
                  {pillar.title}
                </h3>
                <p className="text-sm font-semibold text-[#1E3A5F] mt-1 mb-3">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center gap-2 text-xs font-medium text-slate-500">
                <Check className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Evidence-driven standards</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
