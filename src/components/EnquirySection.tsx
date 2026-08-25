import React, { useState } from 'react';
import { SITE_CONFIG } from '../data/content';
import { AcademicEnquiryForm, BusinessEnquiryForm } from '../types';
import { 
  GraduationCap, 
  Building2, 
  Send, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

interface EnquirySectionProps {
  initialPathway?: 'academic' | 'business';
  isStandalonePage?: boolean;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  initialPathway = 'academic',
  isStandalonePage = false,
}) => {
  const [pathway, setPathway] = useState<'academic' | 'business'>(initialPathway);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Academic Form State
  const [academicData, setAcademicData] = useState<AcademicEnquiryForm>({
    name: '',
    email: '',
    whatsapp: '',
    degreeLevel: 'PhD',
    university: '',
    researchTopic: '',
    currentStage: 'Proposal & Topic Selection',
    supportNeeded: ['Research Methodology & Design', 'Critical Literature Review'],
    message: '',
  });

  // Business Form State
  const [businessData, setBusinessData] = useState<BusinessEnquiryForm>({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    role: '',
    website: '',
    researchRequirement: 'Market Sizing & Opportunity',
    businessChallenge: '',
    timeline: '1 Month',
    message: '',
  });

  const academicSupportOptions = [
    'Research Planning & Proposal',
    'Critical Literature Review',
    'Systematic Review / PRISMA',
    'Research Methodology & Design',
    'Quantitative & Statistical Analysis',
    'Qualitative & Thematic Coding',
    'Dissertation Chapter Structuring',
    'Viva Voce Defense Preparation',
    'Journal Publication Guidance',
  ];

  const handleAcademicCheckbox = (option: string) => {
    setAcademicData(prev => {
      const exists = prev.supportNeeded.includes(option);
      return {
        ...prev,
        supportNeeded: exists
          ? prev.supportNeeded.filter(item => item !== option)
          : [...prev.supportNeeded, option],
      };
    });
  };

  const handleAcademicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!academicData.name.trim() || !academicData.email.trim() || !academicData.researchTopic.trim()) {
      setErrorMsg('Please complete all required fields (Name, Email, and Research Topic).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleBusinessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!businessData.name.trim() || !businessData.email.trim() || !businessData.company.trim()) {
      setErrorMsg('Please complete all required fields (Name, Email, and Company).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const createWhatsAppText = () => {
    if (pathway === 'academic') {
      return encodeURIComponent(
        `Hello Thinkly Research, I would like to enquire about Academic Research Mentorship.\n\n*Name:* ${academicData.name || 'Scholar'}\n*Degree:* ${academicData.degreeLevel}\n*University:* ${academicData.university || 'N/A'}\n*Topic:* ${academicData.researchTopic || 'Research Proposal'}\n*Stage:* ${academicData.currentStage}\n*Support:* ${academicData.supportNeeded.join(', ')}`
      );
    } else {
      return encodeURIComponent(
        `Hello Thinkly Research, I would like to enquire about Business Research & Intelligence.\n\n*Name:* ${businessData.name || 'Founder/Executive'}\n*Company:* ${businessData.company || 'Company'}\n*Role:* ${businessData.role || 'Executive'}\n*Requirement:* ${businessData.researchRequirement}\n*Timeline:* ${businessData.timeline}\n*Challenge:* ${businessData.businessChallenge || 'Market research and competitive intelligence'}`
      );
    }
  };

  return (
    <section id="contact-enquiry-section" className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="flex items-center space-x-3 mb-3">
            <div className="h-[1px] w-6 bg-[#D4A017]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
              CONFIDENTIAL ENGAGEMENT
            </span>
            <div className="h-[1px] w-6 bg-[#D4A017]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
            Start a Conversation.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Select your research pathway below to provide targeted context. We respond within 24 hours with clear next steps.
          </p>
        </div>

        {/* Pathway Selector Tabs */}
        <div className="mt-10 max-w-md mx-auto p-1 bg-[#E2E8F0] rounded flex items-center gap-1">
          <button
            id="tab-academic-enquiry"
            type="button"
            onClick={() => { setPathway('academic'); setSubmitted(false); setErrorMsg(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              pathway === 'academic'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-[#0F172A]" />
            <span>Academic Research</span>
          </button>

          <button
            id="tab-business-enquiry"
            type="button"
            onClick={() => { setPathway('business'); setSubmitted(false); setErrorMsg(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              pathway === 'business'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <Building2 className="w-4 h-4 text-[#0F172A]" />
            <span>Business Research</span>
          </button>
        </div>

        <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form Container */}
          <div className="lg:col-span-8 bg-white rounded-lg p-8 sm:p-10 border border-[#E2E8F0] shadow-xs">
            {submitted ? (
              <div id="enquiry-success-state" className="text-center py-10 space-y-4 animate-in fade-in duration-200">
                <div className="w-14 h-14 rounded-full bg-[#F8FAFC] flex items-center justify-center mx-auto text-[#0F172A] border border-[#E2E8F0]">
                  <CheckCircle2 className="w-8 h-8 text-[#D4A017]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] font-heading">
                  Enquiry Received
                </h3>
                <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                  Thank you for sharing your research details. Our research consultant will review your specifications and get in touch within 24 hours.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    id="enquiry-success-whatsapp-cta"
                    href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=${createWhatsAppText()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#D4A017]" />
                    <span>Send via WhatsApp for Faster Review</span>
                  </a>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 rounded-sm border border-[#E2E8F0] text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Submit Another Query
                  </button>
                </div>
              </div>
            ) : (
              <>
                {errorMsg && (
                  <div className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {pathway === 'academic' ? (
                  /* ================= ACADEMIC RESEARCH FORM ================= */
                  <form id="academic-enquiry-form" onSubmit={handleAcademicSubmit} className="space-y-5">
                    <div className="border-b border-[#E2E8F0] pb-3 mb-2">
                      <h3 className="text-lg font-bold text-[#0F172A] font-heading">
                        ACADEMIC RESEARCH ENQUIRY
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        For Master's, PhD and DBA candidates seeking structured mentorship and guidance.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="academic-name"
                          type="text"
                          required
                          value={academicData.name}
                          onChange={(e) => setAcademicData({ ...academicData, name: e.target.value })}
                          placeholder="e.g. Dr. Alex Mercer / Sarah Chen"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="academic-email"
                          type="email"
                          required
                          value={academicData.email}
                          onChange={(e) => setAcademicData({ ...academicData, email: e.target.value })}
                          placeholder="alex@university.edu"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          WhatsApp / Phone Number
                        </label>
                        <input
                          id="academic-whatsapp"
                          type="text"
                          value={academicData.whatsapp}
                          onChange={(e) => setAcademicData({ ...academicData, whatsapp: e.target.value })}
                          placeholder="+44 7123 456789 / +91 98311..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Degree Level *
                        </label>
                        <select
                          id="academic-degree-level"
                          value={academicData.degreeLevel}
                          onChange={(e) => setAcademicData({ ...academicData, degreeLevel: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        >
                          <option value="PhD">Doctor of Philosophy (PhD)</option>
                          <option value="DBA">Doctor of Business Administration (DBA)</option>
                          <option value="Masters">Master's / MSc / MRes / MBA</option>
                          <option value="PostDoc">Postdoctoral Fellow</option>
                          <option value="Faculty/Researcher">Academic Faculty / Independent Scholar</option>
                          <option value="Other">Other Research Program</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          University / Institution
                        </label>
                        <input
                          id="academic-university"
                          type="text"
                          value={academicData.university}
                          onChange={(e) => setAcademicData({ ...academicData, university: e.target.value })}
                          placeholder="e.g. University of Manchester / NUS"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Current Research Stage *
                        </label>
                        <select
                          id="academic-current-stage"
                          value={academicData.currentStage}
                          onChange={(e) => setAcademicData({ ...academicData, currentStage: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        >
                          <option value="Proposal & Topic Selection">Proposal & Topic Selection</option>
                          <option value="Literature Review">Literature Review & Conceptual Model</option>
                          <option value="Methodology & Design">Methodology & Research Design</option>
                          <option value="Data Collection">Data Collection / Instrument Piloting</option>
                          <option value="Data Analysis">Data Analysis & Statistical Interpretation</option>
                          <option value="Thesis Structuring">Full Thesis Structuring & Synthesis</option>
                          <option value="Pre-defense Review">Pre-defense / Viva Voce Preparation</option>
                          <option value="Journal Publication">Journal Manuscript Reframing</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Research Topic / Working Title *
                      </label>
                      <input
                        id="academic-topic"
                        type="text"
                        required
                        value={academicData.researchTopic}
                        onChange={(e) => setAcademicData({ ...academicData, researchTopic: e.target.value })}
                        placeholder="e.g. Impact of Algorithmic Governance on Supply Chain Resilience in Emerging Markets"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        What support are you looking for?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {academicSupportOptions.map((opt) => {
                          const isChecked = academicData.supportNeeded.includes(opt);
                          return (
                            <label
                              key={opt}
                              className={`flex items-center gap-2 p-2 rounded-sm border text-xs cursor-pointer transition-colors ${
                                isChecked
                                  ? 'bg-[#F8FAFC] border-[#0F172A] text-[#0F172A] font-bold'
                                  : 'border-[#E2E8F0] text-slate-600 hover:bg-[#F8FAFC]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => handleAcademicCheckbox(opt)}
                                className="rounded text-[#0F172A] focus:ring-[#0F172A]"
                              />
                              <span>{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Additional Context / Specific Questions
                      </label>
                      <textarea
                        id="academic-message"
                        rows={3}
                        value={academicData.message}
                        onChange={(e) => setAcademicData({ ...academicData, message: e.target.value })}
                        placeholder="Briefly describe any supervisor feedback, upcoming deadlines, or methodological questions..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                      <button
                        id="academic-submit-btn"
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-sm font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        <span>{isSubmitting ? 'Transmitting...' : 'Start a Conversation'}</span>
                        <Send className="w-4 h-4 text-[#D4A017]" />
                      </button>

                      <a
                        id="academic-whatsapp-direct"
                        href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=${createWhatsAppText()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-[#E2E8F0] hover:bg-slate-50 text-[#0F172A] text-xs font-bold transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#D4A017]" />
                        <span>Discuss Directly on WhatsApp</span>
                      </a>
                    </div>
                  </form>
                ) : (
                  /* ================= BUSINESS RESEARCH FORM ================= */
                  <form id="business-enquiry-form" onSubmit={handleBusinessSubmit} className="space-y-5">
                    <div className="border-b border-[#E2E8F0] pb-3 mb-2">
                      <h3 className="text-lg font-bold text-[#0F172A] font-heading">
                        BUSINESS RESEARCH ENQUIRY
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        For Founders, SMEs, Executives & Organisations requiring market intelligence.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="business-name"
                          type="text"
                          required
                          value={businessData.name}
                          onChange={(e) => setBusinessData({ ...businessData, name: e.target.value })}
                          placeholder="e.g. David Vance"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          id="business-email"
                          type="email"
                          required
                          value={businessData.email}
                          onChange={(e) => setBusinessData({ ...businessData, email: e.target.value })}
                          placeholder="david@company.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Company / Venture Name *
                        </label>
                        <input
                          id="business-company"
                          type="text"
                          required
                          value={businessData.company}
                          onChange={(e) => setBusinessData({ ...businessData, company: e.target.value })}
                          placeholder="e.g. Lumina Health Technologies"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Your Role / Title
                        </label>
                        <input
                          id="business-role"
                          type="text"
                          value={businessData.role}
                          onChange={(e) => setBusinessData({ ...businessData, role: e.target.value })}
                          placeholder="Founder, Head of Strategy, VP Product"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Company Website
                        </label>
                        <input
                          id="business-website"
                          type="text"
                          value={businessData.website}
                          onChange={(e) => setBusinessData({ ...businessData, website: e.target.value })}
                          placeholder="https://luminahealth.io"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Primary Research Requirement *
                        </label>
                        <select
                          id="business-requirement"
                          value={businessData.researchRequirement}
                          onChange={(e) => setBusinessData({ ...businessData, researchRequirement: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        >
                          <option value="Market Sizing & Opportunity">Market Sizing (TAM/SAM) & Opportunity</option>
                          <option value="Competitor Intelligence">Competitor Benchmarking & Intelligence</option>
                          <option value="Customer & Industry Research">Customer JTBD & Industry Deep-Dive</option>
                          <option value="Startup & Pitch Evidence">Startup Investor Deck Evidence Dossier</option>
                          <option value="Strategic Research Brief">Executive Strategic Decision Brief</option>
                          <option value="Custom Intelligence">Custom Bespoke Research Investigation</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Expected Timeline
                        </label>
                        <select
                          id="business-timeline"
                          value={businessData.timeline}
                          onChange={(e) => setBusinessData({ ...businessData, timeline: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        >
                          <option value="Immediate (< 2 weeks)">Urgent / Rapid Turnaround (&lt; 2 weeks)</option>
                          <option value="1 Month">1 Month Timeline</option>
                          <option value="Quarterly Planning">Quarterly Strategic Planning Cycle</option>
                          <option value="Flexible / Exploratory">Flexible / Exploratory</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          WhatsApp / Direct Phone
                        </label>
                        <input
                          id="business-whatsapp"
                          type="text"
                          value={businessData.whatsapp}
                          onChange={(e) => setBusinessData({ ...businessData, whatsapp: e.target.value })}
                          placeholder="+1 415... / +91 98311..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Business Challenge / Research Scope
                      </label>
                      <textarea
                        id="business-challenge"
                        rows={3}
                        value={businessData.businessChallenge}
                        onChange={(e) => setBusinessData({ ...businessData, businessChallenge: e.target.value })}
                        placeholder="Detail the specific strategic decision, market ambiguity, or competitor scenario you need evidence for..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#0F172A] focus:border-[#0F172A]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                      <button
                        id="business-submit-btn"
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-sm font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        <span>{isSubmitting ? 'Transmitting...' : 'Start a Conversation'}</span>
                        <Send className="w-4 h-4 text-[#D4A017]" />
                      </button>

                      <a
                        id="business-whatsapp-direct"
                        href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=${createWhatsAppText()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-[#E2E8F0] hover:bg-slate-50 text-[#0F172A] text-xs font-bold transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#D4A017]" />
                        <span>Discuss Directly on WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Right Col: Direct WhatsApp & Assurance Card */}
          <div className="lg:col-span-4 space-y-6">
            {/* WhatsApp Direct Connect Card */}
            <div className="bg-white rounded-lg p-6 sm:p-7 border border-[#E2E8F0] shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-[#F8FAFC] flex items-center justify-center text-[#0F172A] border border-[#E2E8F0]">
                  <MessageSquare className="w-5 h-5 text-[#0F172A]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A017]">
                    DIRECT CHANNEL
                  </span>
                  <h4 className="text-base font-bold text-[#0F172A] font-heading">
                    Instant WhatsApp
                  </h4>
                </div>
              </div>

              <p className="text-xs text-[#475569] leading-relaxed">
                Prefer immediate messaging? Reach out directly for quick scoping discussions or preliminary document checks.
              </p>

              <div className="p-3 bg-[#F8FAFC] rounded border border-[#E2E8F0] text-xs font-mono text-[#0F172A] font-bold text-center">
                WhatsApp: {SITE_CONFIG.whatsapp}
              </div>

              <a
                id="contact-sidebar-whatsapp-btn"
                href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=Hello%20Thinkly%20Research%2C%20I%20would%20like%20to%20discuss%20a%20research%20requirement.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-bold transition-colors shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>

            {/* Confidentiality & SLA Card */}
            <div className="bg-white rounded-lg p-6 sm:p-7 border border-[#E2E8F0] shadow-xs space-y-3 text-xs text-[#475569]">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Clock className="w-4 h-4 text-[#D4A017]" />
                <span>24-Hour Response SLA</span>
              </div>
              <p className="leading-relaxed">
                All enquiries are reviewed by our lead research strategist within one business day.
              </p>

              <div className="pt-2 flex items-center gap-2 text-slate-900 font-bold">
                <ShieldCheck className="w-4 h-4 text-[#D4A017]" />
                <span>Strict Confidentiality & NDA</span>
              </div>
              <p className="leading-relaxed">
                Your research ideas, company materials, and proposal drafts remain 100% confidential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
