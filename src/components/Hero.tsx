import React from 'react';
import { PageRoute } from '../types';
import { ArrowRight, GraduationCap, Building2, ArrowUpRight, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAcademicIntegrity: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenAcademicIntegrity }) => {
  return (
    <section id="hero-section" className="relative bg-white pt-10 pb-16 md:pt-16 md:pb-20 overflow-hidden border-b border-[#E2E8F0]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Central Core Header */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Sleek Eyebrow with gold hairline flankers */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="h-[1px] w-8 bg-[#D4A017]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#D4A017] uppercase">Thinkly Research</span>
            <div className="h-[1px] w-8 bg-[#D4A017]" />
          </div>

          {/* Main Headline with serif italic gold accent */}
          <h1 className="text-4xl sm:text-5xl md:text-[64px] leading-[1.05] font-bold text-[#0F172A] mb-6 tracking-tight font-heading">
            Research That Gives <br className="hidden sm:inline" /> You <span className="italic font-serif text-[#D4A017]">Direction.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg max-w-2xl mb-8 sm:mb-10 leading-relaxed text-[#475569]">
            Evidence-based academic and business research support for stronger research, better decisions and clearer outcomes.
          </p>

          {/* Secondary Quick Action & Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <button
              id="hero-start-conversation-btn"
              onClick={() => onNavigate('contact')}
              className="bg-[#0F172A] text-white px-7 py-3 rounded-sm text-sm font-semibold hover:bg-[#1E3A5F] transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 text-[#D4A017]" />
            </button>

            <button
              id="hero-academic-integrity-link"
              onClick={onOpenAcademicIntegrity}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#F8FAFC] hover:bg-[#F1F5F9] text-slate-700 text-sm font-medium border border-[#E2E8F0] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#0F172A]" />
              <span>Strict Academic Integrity Notice</span>
            </button>
          </div>
        </div>

        {/* Two Distinct Pathways Cards Grid with Sleek Interface styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
          {/* Pathway A: Academic Research */}
          <div
            id="pathway-academic-card"
            className="group bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10 rounded-lg text-left transition-all hover:shadow-xl hover:border-[#D4A017] flex flex-col justify-between"
          >
            <div>
              <div className="mb-6 flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1E3A5F] bg-[#E2E8F0] px-2.5 py-1 rounded">
                  For Master's, PhD & DBA
                </span>
                <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center text-[#0F172A] border border-[#E2E8F0] group-hover:border-[#D4A017] transition-colors">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A] mb-3 font-heading">
                Academic Research
              </h3>
              
              <p className="text-sm mb-6 leading-relaxed text-[#475569]">
                Structured research guidance, methodology support, and analysis for your academic journey.
              </p>

              {/* Service Highlights */}
              <div className="pt-4 border-t border-[#E2E8F0] space-y-2 mb-8">
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Research Planning & Conceptual Frameworks</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Literature Reviews & Systematic PRISMA Protocols</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Qualitative & Quantitative Methodology & Analysis</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Viva Voce Defense Preparation & Mentorship</span>
                </div>
              </div>
            </div>

            <button
              id="hero-explore-academic-btn"
              onClick={() => onNavigate('academic-research')}
              className="mt-auto inline-flex items-center text-sm font-bold text-[#0F172A] border-b-2 border-[#D4A017] pb-1 w-fit group-hover:text-[#D4A017] transition-colors cursor-pointer"
            >
              <span>Explore Academic Research</span>
              <ArrowRight className="w-4 h-4 ml-2 text-[#D4A017]" />
            </button>
          </div>

          {/* Pathway B: Business Research */}
          <div
            id="pathway-business-card"
            className="group bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10 rounded-lg text-left transition-all hover:shadow-xl hover:border-[#D4A017] flex flex-col justify-between"
          >
            <div>
              <div className="mb-6 flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1E3A5F] bg-[#E2E8F0] px-2.5 py-1 rounded">
                  For Founders & SMEs
                </span>
                <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center text-[#0F172A] border border-[#E2E8F0] group-hover:border-[#D4A017] transition-colors">
                  <Building2 className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A] mb-3 font-heading">
                Business Research
              </h3>
              
              <p className="text-sm mb-6 leading-relaxed text-[#475569]">
                Market research, competitive intelligence and evidence-based insights for smarter growth.
              </p>

              {/* Service Highlights */}
              <div className="pt-4 border-t border-[#E2E8F0] space-y-2 mb-8">
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Market Sizing (TAM/SAM/SOM) & Opportunity Scoping</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Competitor Intelligence & Defensibility Audits</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Customer Discovery & Willingness-to-Pay Analysis</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Executive Decision Briefs & Strategy Support</span>
                </div>
              </div>
            </div>

            <button
              id="hero-explore-business-btn"
              onClick={() => onNavigate('business-research')}
              className="mt-auto inline-flex items-center text-sm font-bold text-[#0F172A] border-b-2 border-[#D4A017] pb-1 w-fit group-hover:text-[#D4A017] transition-colors cursor-pointer"
            >
              <span>Explore Business Research</span>
              <ArrowRight className="w-4 h-4 ml-2 text-[#D4A017]" />
            </button>
          </div>
        </div>

        {/* Sub-hero trust metrics / positioning */}
        <div className="mt-16 pt-8 border-t border-[#E2E8F0] max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl font-bold text-[#0F172A] font-heading">100%</p>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">Ethical Mentorship</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0F172A] font-heading">DBA</p>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">Doctoral Researcher Led</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0F172A] font-heading">Evidence</p>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">Zero Guesswork</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0F172A] font-heading">Global</p>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">UK, SG, IN & EU Reach</p>
          </div>
        </div>
      </div>
    </section>
  );
};
