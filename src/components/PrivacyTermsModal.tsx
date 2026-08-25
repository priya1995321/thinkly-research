import React from 'react';
import { X, Shield, FileText } from 'lucide-react';

interface PrivacyTermsModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const PrivacyTermsModal: React.FC<PrivacyTermsModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div
      id="privacy-terms-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="privacy-terms-content"
        className="relative bg-white w-full max-w-2xl rounded-lg shadow-2xl border border-[#E2E8F0] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F172A] text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-white/10 flex items-center justify-center text-[#D4A017] border border-white/10">
              {type === 'privacy' ? <Shield className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
            </div>
            <h2 className="text-lg font-bold font-heading">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
          {type === 'privacy' ? (
            <>
              <h3 className="font-bold text-[#0F172A] text-sm font-heading">1. Commitment to Confidentiality</h3>
              <p>
                Thinkly Research (ThinklyResearch.com) is committed to safeguarding the intellectual property, draft manuscripts, business briefs, and personal information of our clients.
              </p>
              <h3 className="font-bold text-[#0F172A] text-sm font-heading">2. Information We Collect</h3>
              <p>
                We only collect information voluntarily submitted through our enquiry forms, email communications, and direct messaging channels (such as WhatsApp) to facilitate consulting engagements.
              </p>
              <h3 className="font-bold text-[#0F172A] text-sm font-heading">3. Non-Disclosure & Data Security</h3>
              <p>
                We never sell, rent, or distribute your research ideas, data, or contact information to third parties. All proprietary materials are stored on encrypted, access-restricted systems. Mutual Non-Disclosure Agreements (NDAs) are provided upon request.
              </p>
            </>
          ) : (
            <>
              <h3 className="font-bold text-[#0F172A] text-sm font-heading">1. Advisory Scope</h3>
              <p>
                Thinkly Research provides professional research consultancy, methodology mentorship, critical analysis review, and business intelligence. All deliverables are designed as decision-support and scholarly advisory tools.
              </p>
              <h3 className="font-bold text-[#0F172A] text-sm font-heading">2. Academic Integrity Adherence</h3>
              <p>
                Clients engaging in academic mentorship acknowledge that Thinkly Research fosters independent scholarship and does not generate plagiarized content or ghostwrite student coursework.
              </p>
              <h3 className="font-bold text-[#0F172A] text-sm font-heading">3. Intellectual Property</h3>
              <p>
                All proprietary client data and client-originated research questions remain the exclusive property of the client.
              </p>
            </>
          )}

          <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#0F172A] text-white rounded-sm text-xs font-bold hover:bg-[#1E3A5F] transition-colors cursor-pointer shadow-xs"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
