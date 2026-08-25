import React, { useState } from 'react';
import { SITE_CONFIG } from '../data/content';
import { MessageSquare, X } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  return (
    <div id="floating-whatsapp-widget" className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {!tooltipDismissed && (
        <div className="hidden md:flex items-center gap-2 bg-white px-3.5 py-2 rounded-md border border-[#E2E8F0] shadow-xs text-xs text-[#0F172A] animate-in fade-in slide-in-from-right-4 duration-300 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Quick consultation via WhatsApp</span>
          <button
            onClick={() => setTooltipDismissed(true)}
            className="text-[#64748B] hover:text-[#0F172A] ml-1 cursor-pointer"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <a
        id="floating-whatsapp-trigger"
        href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=Hello%20Thinkly%20Research%2C%20I%20would%20like%20to%20discuss%20a%20research%20requirement.`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#0F172A] hover:bg-[#1E3A5F] text-white flex items-center justify-center shadow-xs transition-all duration-200 group border-2 border-white cursor-pointer"
        aria-label="Chat on WhatsApp with Thinkly Research"
      >
        <MessageSquare className="w-5 h-5 text-[#D4A017] group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
};
