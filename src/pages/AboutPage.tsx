import React from 'react';
import { PageRoute } from '../types';
import { SITE_CONFIG } from '../data/content';
import { FounderSection } from '../components/FounderSection';
import { WhyThinkly } from '../components/WhyThinkly';
import { 
  ShieldCheck, 
  GraduationCap, 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Award,
  BookOpen,
  LineChart
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAcademicIntegrity: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenAcademicIntegrity }) => {
  return (
    <div id="about-page-view" className="bg-white">
      {/* About Header */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-[1px] w-6 bg-[#D4A017]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                ABOUT THINKLY RESEARCH
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] font-heading">
              Evidence-Based Intelligence for High-Stakes Inquiry.
            </h1>
            <p className="mt-5 text-lg text-[#475569] leading-relaxed">
              Thinkly Research was established to bring intellectual rigor, authentic methodological clarity, and structured mentorship to scholars, founders, and decision-makers worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Dual Mission Pillars */}
      <section className="py-16 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center border border-[#E2E8F0] mb-4 text-[#0F172A]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] font-heading">
                  In Academic Research
                </h3>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  Our mission is to foster independent scholarship. We help Master's, PhD and DBA candidates overcome isolation, refine conceptual models, defend complex methodologies, and navigate doctoral committee expectations with intellectual confidence.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                <button
                  onClick={onOpenAcademicIntegrity}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:text-[#D4A017] cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4A017]" />
                  <span>Read our Academic Integrity Policy →</span>
                </button>
              </div>
            </div>

            <div className="p-8 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center border border-[#E2E8F0] mb-4 text-[#0F172A]">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] font-heading">
                  In Business Intelligence
                </h3>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  Our mission is to eliminate costly corporate guesswork. We provide founders and leadership teams with objective market evidence, competitor vulnerability audits, and defensible research memos to support strategic investments and capital raises.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                <button
                  onClick={() => onNavigate('business-research')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:text-[#D4A017] cursor-pointer transition-colors"
                >
                  <span>Explore Business Services →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section Embedded */}
      <FounderSection onNavigate={onNavigate} />

      {/* Why Thinkly Embedded */}
      <WhyThinkly />

      {/* Values & Standards */}
      <section className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-12 flex flex-col items-center">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-[1px] w-6 bg-[#D4A017]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                STANDARDS
              </span>
              <div className="h-[1px] w-6 bg-[#D4A017]" />
            </div>
            <h2 className="text-3xl font-bold text-[#0F172A] font-heading">
              Our Research Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-6 bg-white rounded-lg border border-[#E2E8F0] shadow-xs">
              <h3 className="font-bold text-[#0F172A] text-base mb-2 font-heading">1. Authenticity</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                We present realistic methodological trade-offs and honest assessments of data limitations rather than promising unrealistic shortcuts.
              </p>
            </div>

            <div className="p-6 bg-white rounded-lg border border-[#E2E8F0] shadow-xs">
              <h3 className="font-bold text-[#0F172A] text-base mb-2 font-heading">2. Confidentiality</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                All client proposals, proprietary company materials, and discussions are protected under strict professional confidentiality and NDA.
              </p>
            </div>

            <div className="p-6 bg-white rounded-lg border border-[#E2E8F0] shadow-xs">
              <h3 className="font-bold text-[#0F172A] text-base mb-2 font-heading">3. Clarity Over Complexity</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Deep research is only valuable if it can be understood and acted upon. We distill convoluted paradigms into lucid, actionable takeaways.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-sm font-bold transition-all shadow-xs cursor-pointer"
            >
              <span>Discuss Your Research Project</span>
              <ArrowRight className="w-4 h-4 text-[#D4A017]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
