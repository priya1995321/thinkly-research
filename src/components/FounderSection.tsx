import React from 'react';
import { PageRoute } from '../types';
import { SITE_CONFIG } from '../data/content';
import { GraduationCap, ArrowRight, CheckCircle2, BookOpen, BarChart3, Compass, Users } from 'lucide-react';

interface FounderSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onNavigate }) => {
  return (
    <section id="founder-section" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-5xl mx-auto bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Col: Founder Profile Card */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-md bg-[#0F172A] text-white flex flex-col items-center justify-center border-4 border-white shadow-md relative overflow-hidden">
                  <span className="text-3xl font-bold font-heading tracking-wider">TR</span>
                  <span className="text-[10px] tracking-widest uppercase text-slate-300 mt-1 font-mono">
                    THINKLY
                  </span>
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-[#D4A017]" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-white px-2.5 py-1 rounded-full border border-[#E2E8F0] shadow-xs flex items-center gap-1.5 text-[11px] font-semibold text-[#0F172A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
                  <span>DBA Scholar</span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-2xl font-bold text-[#0F172A] font-heading">
                  Research Consultant & Strategist
                </h3>
                <p className="text-sm font-semibold text-[#1E3A5F] mt-0.5">
                  Founder & Principal Lead, Thinkly Research
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-[#E2E8F0] text-xs font-medium text-slate-700">
                  <GraduationCap className="w-3.5 h-3.5 text-[#0F172A]" />
                  <span>Doctor of Business Administration (DBA) Candidate</span>
                </div>
              </div>

              <div className="mt-6 w-full pt-6 border-t border-[#E2E8F0] flex flex-wrap gap-2 justify-center lg:justify-start">
                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-xs text-slate-700 font-medium">
                  Academic Mentorship
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-xs text-slate-700 font-medium">
                  Business Intelligence
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-xs text-slate-700 font-medium">
                  Research Design
                </span>
              </div>
            </div>

            {/* Right Col: Personal & Intellectual Ethos */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center space-x-3 mb-1">
                <div className="h-[1px] w-6 bg-[#D4A017]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                  LEADERSHIP & ETHOS
                </span>
                <div className="h-[1px] w-6 bg-[#D4A017]" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-heading leading-snug">
                Bridging Rigorous Scholarship and Real-World Evidence.
              </h2>

              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                Thinkly Research was established from a clear observation: academic scholars often lack pragmatic, structured methodology mentorship, while commercial founders and leadership teams frequently make high-stakes bets on unsubstantiated assumptions.
              </p>

              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                As a multidisciplinary research professional working across academic research, business research, data-driven analysis, research strategy and research mentorship—and currently pursuing a Doctor of Business Administration (DBA)—I bring an intellectually honest, evidence-first perspective to every engagement.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-[#E2E8F0]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Hands-on doctoral research experience</span>
                </div>
                <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-[#E2E8F0]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Commercial market sizing & intelligence</span>
                </div>
                <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-[#E2E8F0]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Quantitative & qualitative analysis guidance</span>
                </div>
                <div className="flex items-start gap-2 bg-white p-3 rounded-lg border border-[#E2E8F0]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Dedicated, transparent intellectual partnership</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  id="founder-connect-cta-btn"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#0F172A] text-white px-6 py-3 rounded-sm text-sm font-semibold hover:bg-[#1E3A5F] transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Connect With Us</span>
                  <ArrowRight className="w-4 h-4 text-[#D4A017]" />
                </button>

                <a
                  id="founder-whatsapp-direct"
                  href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=Hello%2C%20I%20would%20like%20to%20connect%20with%20the%20Thinkly%20Research%20consultant.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#0F172A] hover:text-[#D4A017] underline underline-offset-4 transition-colors"
                >
                  Message directly via WhatsApp ({SITE_CONFIG.whatsapp}) →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
