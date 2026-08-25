import React, { useState } from 'react';
import { PageRoute, ServiceItem } from '../types';
import { BUSINESS_SERVICES } from '../data/content';
import { 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Target, 
  Briefcase, 
  UserCheck, 
  Rocket, 
  PieChart, 
  Globe, 
  ShieldCheck, 
  CheckCircle,
  ChevronDown,
  ChevronUp,
  FileCheck
} from 'lucide-react';

interface BusinessSectionProps {
  onNavigate: (route: PageRoute) => void;
  isStandalonePage?: boolean;
}

export const BusinessSection: React.FC<BusinessSectionProps> = ({
  onNavigate,
  isStandalonePage = false,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getBusinessIcon = (name: string) => {
    const iconClass = "w-5 h-5 text-[#0F172A]";
    switch (name) {
      case 'TrendingUp': return <TrendingUp className={iconClass} />;
      case 'Target': return <Target className={iconClass} />;
      case 'Briefcase': return <Briefcase className={iconClass} />;
      case 'UserCheck': return <UserCheck className={iconClass} />;
      case 'Rocket': return <Rocket className={iconClass} />;
      case 'PieChart': return <PieChart className={iconClass} />;
      case 'Globe': return <Globe className={iconClass} />;
      case 'ShieldCheck': return <ShieldCheck className={iconClass} />;
      case 'CheckCircle': return <CheckCircle className={iconClass} />;
      default: return <Building2 className={iconClass} />;
    }
  };

  return (
    <section id="business-research-section" className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              COMMERCIAL & STRATEGY INTELLIGENCE
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
            Turn Information Into Business Insight.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Research designed to help founders, executive teams and organisations understand markets, competitors, opportunities and strategic challenges.
          </p>
        </div>

        {/* 4-Step Strategic Evidence Framework pill */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-5 rounded-lg border border-[#E2E8F0]">
          <div className="p-3 border-r border-[#E2E8F0] last:border-r-0">
            <span className="text-xs font-mono text-[#D4A017] block font-bold">01 / SCOPING</span>
            <span className="text-sm font-semibold text-[#0F172A] block mt-0.5">Problem Definition</span>
            <span className="text-xs text-slate-500 mt-1 block">Clarifying key strategic hypotheses</span>
          </div>
          <div className="p-3 border-r border-[#E2E8F0] last:border-r-0">
            <span className="text-xs font-mono text-[#D4A017] block font-bold">02 / EVIDENCE</span>
            <span className="text-sm font-semibold text-[#0F172A] block mt-0.5">Primary & Secondary</span>
            <span className="text-xs text-slate-500 mt-1 block">Expert interviews & commercial databases</span>
          </div>
          <div className="p-3 border-r border-[#E2E8F0] last:border-r-0">
            <span className="text-xs font-mono text-[#D4A017] block font-bold">03 / SYNTHESIS</span>
            <span className="text-sm font-semibold text-[#0F172A] block mt-0.5">Analytical Rigor</span>
            <span className="text-xs text-slate-500 mt-1 block">Triangulation & counter-bias audits</span>
          </div>
          <div className="p-3">
            <span className="text-xs font-mono text-[#D4A017] block font-bold">04 / DECISION</span>
            <span className="text-sm font-semibold text-[#0F172A] block mt-0.5">Executive Briefs</span>
            <span className="text-xs text-slate-500 mt-1 block">Clear actionable trade-off memos</span>
          </div>
        </div>

        {/* Business Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_SERVICES.map((service, idx) => {
            const isExpanded = selectedService?.id === service.id;
            return (
              <div
                key={service.id}
                id={`business-service-${service.id}`}
                className={`group rounded-lg border transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-white border-[#D4A017] shadow-md ring-1 ring-[#D4A017]/30'
                    : 'bg-white border-[#E2E8F0] hover:border-[#D4A017] hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-md bg-[#F8FAFC] flex items-center justify-center border border-[#E2E8F0] group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                      {getBusinessIcon(service.iconName)}
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] font-heading">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-[#E2E8F0] animate-in fade-in duration-150 space-y-3">
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {service.detailedDesc}
                      </p>

                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                          Key Deliverables:
                        </span>
                        <ul className="space-y-1">
                          {service.deliverables.map((item, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-1.5 text-xs text-[#475569]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-2.5 rounded-md bg-slate-50 border border-[#E2E8F0] text-[11px] text-[#475569]">
                        <span className="font-semibold text-slate-800">Ideal For: </span>
                        {service.idealFor}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <button
                    id={`toggle-business-service-${service.id}`}
                    onClick={() => setSelectedService(isExpanded ? null : service)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0F172A] cursor-pointer"
                  >
                    <span>{isExpanded ? 'Show Less' : 'View Scope & Deliverables'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    id={`discuss-business-service-${service.id}`}
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] hover:text-[#1E3A5F] cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4A017]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Call to Action Box */}
        <div className="mt-14 p-8 sm:p-10 rounded-lg bg-white border border-[#E2E8F0] text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="text-left">
            <h3 className="text-xl font-bold text-[#0F172A] font-heading">
              Have a strategic question requiring evidence?
            </h3>
            <p className="text-sm text-[#475569] mt-1 max-w-xl">
              We deliver confidential intelligence briefs, competitor audits, and market validation tailored to your leadership timeline.
            </p>
          </div>

          <div className="shrink-0">
            <button
              id="business-discuss-challenge-cta"
              onClick={() => onNavigate('contact')}
              className="bg-[#0F172A] text-white px-6 py-3 rounded-sm text-sm font-semibold hover:bg-[#1E3A5F] transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
            >
              <span>Discuss a Business Challenge</span>
              <ArrowRight className="w-4 h-4 text-[#D4A017]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
