import React from 'react';
import { X, ShieldCheck, CheckCircle2, AlertTriangle, Scale, BookOpen } from 'lucide-react';

interface AcademicIntegrityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcademicIntegrityModal: React.FC<AcademicIntegrityModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="academic-integrity-modal-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="academic-integrity-modal-content"
        className="relative bg-white w-full max-w-2xl rounded-lg shadow-2xl border border-[#E2E8F0] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0F172A] text-white p-6 sm:p-8 flex items-start justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center text-[#D4A017] shrink-0 border border-white/10">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D4A017]">
                ETHICAL RESEARCH PLEDGE
              </span>
              <h2 className="text-xl font-bold font-heading text-white">
                Academic Integrity & Mentorship Policy
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close integrity policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 text-sm text-[#475569] leading-relaxed">
          <div>
            <h3 className="font-bold text-[#0F172A] text-base mb-2 font-heading">
              Our Core Philosophical Principle
            </h3>
            <p>
              Thinkly Research operates strictly as an academic research advisory, critical review, and intellectual mentorship practice. We exist to empower scholars to develop their own critical reasoning, robust methodology, and analytical capabilities.
            </p>
          </div>

          {/* What We Provide vs What We Do Not */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* What we do */}
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs">
              <div className="flex items-center gap-2 text-[#0F172A] font-bold text-xs uppercase tracking-wider mb-3 font-heading">
                <CheckCircle2 className="w-4 h-4 text-[#D4A017]" />
                <span>What Thinkly Research Does</span>
              </div>
              <ul className="space-y-2 text-xs text-[#334155]">
                <li>• Epistemological and research design advisory</li>
                <li>• Theoretical framework synthesis & guidance</li>
                <li>• Statistical interpretation & coding training</li>
                <li>• Critical structural reviews of chapter drafts</li>
                <li>• Mock viva voce defenses and rebuttal prep</li>
                <li>• Guidance on responding to supervisor critiques</li>
              </ul>
            </div>

            {/* What we never do */}
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs">
              <div className="flex items-center gap-2 text-red-900 font-bold text-xs uppercase tracking-wider mb-3 font-heading">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span>What We Strictly Avoid</span>
              </div>
              <ul className="space-y-2 text-xs text-[#334155]">
                <li>• Writing assessed essays, theses, or assignments</li>
                <li>• Fabricating, altering, or falsifying datasets</li>
                <li>• Impersonating students in examinations or vivas</li>
                <li>• Plagiarizing or bypassing academic honesty codes</li>
                <li>• Acting as an "essay mill" or contract-cheating broker</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#0F172A] text-base mb-1 font-heading">
              Global University Alignment
            </h3>
            <p className="text-xs text-[#475569]">
              Our advisory model mirrors the standard developmental role of external doctoral advisors, writing center mentors, and methodological consultants recognized across accredited universities in the UK, Europe, the Americas, and Asia-Pacific.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
            <span className="text-xs text-[#64748B] font-medium">
              ThinklyResearch.com • Evidence-Based Research
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-sm bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E3A5F] transition-colors cursor-pointer shadow-xs"
            >
              I Understand & Agree
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
