import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { PageRoute } from '../types';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';

interface FAQSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAcademicIntegrity: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onNavigate, onOpenAcademicIntegrity }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq-section" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              QUESTIONS & CLARIFICATIONS
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] font-heading">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569]">
            Clear, transparent answers about our advisory scope, ethics, and engagement process.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="border border-[#E2E8F0] rounded-sm overflow-hidden bg-white shadow-xs transition-colors"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0F172A] font-heading">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-sm bg-[#F8FAFC] flex items-center justify-center shrink-0 text-[#0F172A] border border-[#E2E8F0]">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#D4A017]" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] bg-[#F8FAFC]">
                    <p>{faq.answer}</p>
                    {faq.category === 'academic' && (
                      <div className="mt-3 pt-2">
                        <button
                          onClick={onOpenAcademicIntegrity}
                          className="text-xs font-bold text-[#0F172A] hover:text-[#D4A017] transition-colors"
                        >
                          View full Academic Integrity Commitment →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center text-xs text-[#64748B]">
          Have a specific question not listed here?{' '}
          <button
            onClick={() => onNavigate('contact')}
            className="text-[#0F172A] font-bold underline underline-offset-4 hover:text-[#D4A017] cursor-pointer transition-colors"
          >
            Reach out directly
          </button>
        </div>
      </div>
    </section>
  );
};
