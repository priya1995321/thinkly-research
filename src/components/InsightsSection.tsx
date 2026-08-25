import React, { useState } from 'react';
import { PageRoute, InsightArticle } from '../types';
import { INSIGHT_ARTICLES } from '../data/content';
import { ArrowRight, Clock, Calendar, Bookmark, ArrowUpRight } from 'lucide-react';

interface InsightsSectionProps {
  onNavigate: (route: PageRoute) => void;
  onReadArticle: (article: InsightArticle) => void;
  isStandalonePage?: boolean;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  onNavigate,
  onReadArticle,
  isStandalonePage = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Academic Methodology', 'Business Intelligence', 'Research Mentorship'];

  const filteredArticles = activeCategory === 'All'
    ? INSIGHT_ARTICLES
    : INSIGHT_ARTICLES.filter(a => a.category === activeCategory);

  // If on homepage, show top 4 articles; if on insights page, show all
  const displayedArticles = isStandalonePage ? filteredArticles : INSIGHT_ARTICLES.slice(0, 4);

  return (
    <section id="research-insights-section" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-[1px] w-6 bg-[#D4A017]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                EDITORIAL & PERSPECTIVES
              </span>
              <div className="h-[1px] w-6 bg-[#D4A017]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] font-heading">
              Research Insights
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              Thoughts, frameworks and practical perspectives on research, evidence, business intelligence and decision-making.
            </p>
          </div>

          {!isStandalonePage && (
            <div className="shrink-0">
              <button
                id="view-all-insights-btn"
                onClick={() => onNavigate('insights')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] hover:text-[#D4A017] transition-colors cursor-pointer group"
              >
                <span>Read Research Insights</span>
                <ArrowRight className="w-4 h-4 text-[#D4A017] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>

        {/* Category filter if on standalone insights page */}
        {isStandalonePage && (
          <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-[#E2E8F0]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Article Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {displayedArticles.map((article) => (
            <article
              key={article.id}
              id={`insight-card-${article.id}`}
              onClick={() => onReadArticle(article)}
              className="group bg-[#F8FAFC] rounded-lg p-8 border border-[#E2E8F0] shadow-xs hover:shadow-lg hover:border-[#D4A017] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-white border border-[#E2E8F0] text-[#1E3A5F]">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#0F172A] font-heading group-hover:text-[#1E3A5F] transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  {article.date}
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] group-hover:text-[#1E3A5F]">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4A017] group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Secondary link for bottom of homepage */}
        {!isStandalonePage && (
          <div className="mt-12 text-center">
            <button
              id="read-more-insights-bottom-btn"
              onClick={() => onNavigate('insights')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-sm font-semibold border border-[#E2E8F0] hover:border-[#D4A017] transition-all shadow-xs cursor-pointer"
            >
              <span>Explore All Research Insights & Frameworks</span>
              <ArrowRight className="w-4 h-4 text-[#D4A017]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
