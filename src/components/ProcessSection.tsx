import React from 'react';
import { PROCESS_STEPS } from '../data/content';
import { ArrowRight, Check } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process-section" className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              HOW WE ENGAGE
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
            A Clearer Way to Begin.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Our structured 4-stage engagement model eliminates confusion and delivers focused, evidence-backed outcomes.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              id={`process-step-${step.step}`}
              className="bg-white rounded-lg p-6 sm:p-7 border border-[#E2E8F0] shadow-xs flex flex-col justify-between relative group hover:border-[#D4A017] hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl sm:text-3xl font-black text-[#0F172A] font-heading tracking-tight">
                    {step.step}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#D4A017]" />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#0F172A] font-heading">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  {step.timeframe}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
