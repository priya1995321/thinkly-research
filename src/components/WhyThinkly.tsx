import React from 'react';
import { WHY_THINKLY_POINTS } from '../data/content';
import { Brain, Network, Scale, UserCheck } from 'lucide-react';

export const WhyThinkly: React.FC = () => {
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Brain className="w-5 h-5 text-[#0F172A]" />;
      case 1: return <Network className="w-5 h-5 text-[#0F172A]" />;
      case 2: return <Scale className="w-5 h-5 text-[#0F172A]" />;
      case 3: return <UserCheck className="w-5 h-5 text-[#0F172A]" />;
      default: return <Brain className="w-5 h-5 text-[#0F172A]" />;
    }
  };

  return (
    <section id="why-thinkly-section" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              DISTINCTIVE CAPABILITIES
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
            A Research-Led Approach to Complex Questions.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            We bridge scholarly rigor and practical application to provide authentic, evidence-based direction without exaggeration.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {WHY_THINKLY_POINTS.map((point, idx) => (
            <div
              key={point.title}
              id={`why-thinkly-item-${idx + 1}`}
              className="bg-[#F8FAFC] rounded-lg p-8 border border-[#E2E8F0] shadow-xs hover:shadow-lg hover:border-[#D4A017] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-md bg-white flex items-center justify-center border border-[#E2E8F0]">
                    {getIcon(idx)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1E3A5F] bg-[#E2E8F0] px-2.5 py-1 rounded">
                    {point.highlight}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0F172A] font-heading">
                  {point.title}
                </h3>

                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {point.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
                <span className="text-xs font-medium text-slate-500">Uncompromising intellectual standards</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
