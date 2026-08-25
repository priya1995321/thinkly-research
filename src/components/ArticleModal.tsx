import React from 'react';
import { InsightArticle } from '../types';
import { X, Clock, Calendar, User, ArrowLeft, Bookmark, CheckCircle2, Share2 } from 'lucide-react';

interface ArticleModalProps {
  article: InsightArticle | null;
  onClose: () => void;
  onSelectCategory?: (category: string) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div
      id="article-modal-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="article-modal-content"
        className="relative bg-white w-full max-w-3xl rounded-lg shadow-2xl border border-[#E2E8F0] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky top action bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <button
            id="article-modal-back-btn"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#0F172A] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4A017]" />
            <span>Back to Insights</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold px-2.5 py-1 rounded-sm bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]">
              {article.category}
            </span>
            <button
              id="article-modal-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto">
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] font-medium pb-4 border-b border-[#E2E8F0]">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#D4A017]" />
              {article.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D4A017]" />
              {article.readTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D4A017]" />
              {article.author}
            </span>
          </div>

          {/* Title and Subtitle */}
          <div className="mt-6 mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] font-heading leading-tight">
              {article.title}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
              {article.subtitle}
            </p>
          </div>

          {/* Key Takeaways Card */}
          <div className="mb-8 p-6 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <Bookmark className="w-4 h-4 text-[#D4A017]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-heading">
                Key Methodological Takeaways
              </span>
            </div>
            <ul className="space-y-2">
              {article.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Content Paragraphs */}
          <div className="space-y-5 text-[#334155] text-sm sm:text-base leading-relaxed font-sans">
            {article.content.map((paragraph, pIdx) => {
              if (paragraph.startsWith('**') && paragraph.includes('**:')) {
                const parts = paragraph.split('**:');
                const title = parts[0].replace('**', '');
                const body = parts.slice(1).join('**:');
                return (
                  <div key={pIdx} className="pt-2">
                    <h3 className="font-bold text-[#0F172A] text-base mb-1 font-heading">
                      {title}
                    </h3>
                    <p className="text-[#475569]">{body}</p>
                  </div>
                );
              }
              return (
                <p key={pIdx} className="leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Footer of modal */}
          <div className="mt-12 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#64748B]">
              Published by <span className="font-bold text-[#0F172A]">Thinkly Research</span> Editorial Desk
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-sm bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E3A5F] transition-colors cursor-pointer shadow-xs"
            >
              Close Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
