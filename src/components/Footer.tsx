import React from 'react';
import { PageRoute } from '../types';
import { SITE_CONFIG } from '../data/content';
import { ShieldCheck, MessageSquare, ArrowUpRight, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAcademicIntegrity: () => void;
  onOpenPrivacyTerms: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenAcademicIntegrity,
  onOpenPrivacyTerms,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-white border-t border-[#E2E8F0] text-[#475569] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#E2E8F0]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-[#0F172A] font-heading">
                THINKLY
              </span>
              <span className="text-xl font-light tracking-widest text-[#0F172A] uppercase">
                RESEARCH
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] mb-0.5" />
            </div>

            <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              {SITE_CONFIG.tagline}
            </p>

            <p className="text-xs text-[#475569] max-w-sm leading-relaxed">
              Evidence-based academic and business research consultancy. Supporting Master's, PhD & DBA scholars, founders, and organizations with structured research strategy, methodology, and decision intelligence.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-[#0F172A]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#F8FAFC] border border-[#E2E8F0] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
                {SITE_CONFIG.domain}
              </span>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0F172A] font-bold"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>{SITE_CONFIG.whatsapp}</span>
              </a>
            </div>
          </div>

          {/* Academic Division */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-heading">
              Academic Research
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('academic-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Research Planning & Design
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('academic-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Literature & Systematic Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('academic-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Methodology & Defense Advisory
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('academic-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Qualitative & Quantitative Analysis
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAcademicIntegrity}
                  className="inline-flex items-center gap-1 text-[#0F172A] hover:text-[#D4A017] font-bold cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4A017]" />
                  <span>Academic Integrity Policy</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Business Division */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-heading">
              Business Research
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('business-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Market Sizing (TAM/SAM/SOM)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('business-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Competitor Intelligence Audits
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('business-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Customer JTBD & Willingness-to-Pay
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('business-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Startup & Pitch Evidence Dossiers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('business-research')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Strategic Executive Briefs
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Navigation & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-heading">
              Consultancy
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  About Thinkly Research
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('insights')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Research Insights
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Start a Conversation
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPrivacyTerms('privacy')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPrivacyTerms('terms')}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer text-left"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            © {new Date().getFullYear()} Thinkly Research ({SITE_CONFIG.domain}). All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-[#94A3B8]">
              Evidence • Rigor • Clarity
            </span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#0F172A] hover:text-[#D4A017] font-bold cursor-pointer transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#D4A017]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
