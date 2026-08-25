import React, { useState } from 'react';
import { PageRoute, ServiceItem } from '../types';
import { ACADEMIC_SERVICES } from '../data/content';
import { 
  GraduationCap, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  Compass, 
  BookOpen, 
  Layers, 
  Cpu, 
  MessageSquare, 
  BarChart2, 
  LineChart, 
  Users, 
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface AcademicSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAcademicIntegrity: () => void;
  isStandalonePage?: boolean;
}

export const AcademicSection: React.FC<AcademicSectionProps> = ({
  onNavigate,
  onOpenAcademicIntegrity,
  isStandalonePage = false,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (name: string) => {
    const iconClass = "w-5 h-5 text-[#0F172A]";
    switch (name) {
      case 'Compass': return <Compass className={iconClass} />;
      case 'BookOpen': return <BookOpen className={iconClass} />;
      case 'Layers': return <Layers className={iconClass} />;
      case 'Cpu': return <Cpu className={iconClass} />;
      case 'MessageSquare': return <MessageSquare className={iconClass} />;
      case 'BarChart2': return <BarChart2 className={iconClass} />;
      case 'LineChart': return <LineChart className={iconClass} />;
      case 'GraduationCap': return <GraduationCap className={iconClass} />;
      case 'Users': return <Users className={iconClass} />;
      case 'FileText': return <FileText className={iconClass} />;
      default: return <GraduationCap className={iconClass} />;
    }
  };

  return (
    <section id="academic-research-section" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              ACADEMIC RESEARCH DIVISION
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
            Navigate Your Research With Greater Clarity.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Thinkly Research provides structured research guidance, critical review, and intellectual mentorship for Master's, PhD and DBA researchers across the globe.
          </p>
        </div>

        {/* Mandatory Academic Integrity Notice Banner */}
        <div className="mt-8 p-6 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center border border-[#E2E8F0] shrink-0 text-[#0F172A] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#0F172A]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider">
                Academic Integrity & Mentorship Commitment
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-3xl leading-normal">
                We operate strictly as research consultants and mentors. We provide methodology support, critical reviews, analysis guidance, and structural feedback to foster independent scholarship. We do not write assessed student submissions.
              </p>
            </div>
          </div>

          <button
            id="academic-integrity-modal-btn"
            onClick={onOpenAcademicIntegrity}
            className="shrink-0 text-xs font-semibold text-[#0F172A] hover:text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
          >
            Read Full Academic Policy →
          </button>
        </div>

        {/* 10 Structured Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACADEMIC_SERVICES.map((service, idx) => {
            const isExpanded = selectedService?.id === service.id;
            return (
              <div
                key={service.id}
                id={`academic-service-${service.id}`}
                className={`group rounded-lg border transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-[#F8FAFC] border-[#D4A017] shadow-md'
                    : 'bg-white border-[#E2E8F0] hover:border-[#D4A017] hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-md bg-[#F8FAFC] flex items-center justify-center border border-[#E2E8F0] group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                      {getServiceIcon(service.iconName)}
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

                      <div className="p-2.5 rounded-md bg-white border border-[#E2E8F0] text-[11px] text-[#475569]">
                        <span className="font-semibold text-slate-800">Ideal For: </span>
                        {service.idealFor}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <button
                    id={`toggle-service-${service.id}`}
                    onClick={() => setSelectedService(isExpanded ? null : service)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0F172A] cursor-pointer"
                  >
                    <span>{isExpanded ? 'Show Less' : 'View Scope & Deliverables'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    id={`discuss-service-${service.id}`}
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
        <div className="mt-14 p-8 sm:p-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h3 className="text-xl font-bold text-[#0F172A] font-heading">
              Ready to clarify your dissertation or research project?
            </h3>
            <p className="text-sm text-[#475569] mt-1 max-w-xl">
              Schedule a preliminary discussion with our research mentor to review your research proposal, chapter draft, or methodology.
            </p>
          </div>

          <div className="shrink-0">
            <button
              id="academic-discuss-research-cta"
              onClick={() => onNavigate('contact')}
              className="bg-[#0F172A] text-white px-6 py-3 rounded-sm text-sm font-semibold hover:bg-[#1E3A5F] transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
            >
              <span>Discuss Your Research</span>
              <ArrowRight className="w-4 h-4 text-[#D4A017]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
