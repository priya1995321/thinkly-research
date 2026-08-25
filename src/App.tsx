import React, { useState, useEffect } from 'react';
import { PageRoute, InsightArticle } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustPillars } from './components/TrustPillars';
import { AcademicSection } from './components/AcademicSection';
import { BusinessSection } from './components/BusinessSection';
import { WhyThinkly } from './components/WhyThinkly';
import { ProcessSection } from './components/ProcessSection';
import { FounderSection } from './components/FounderSection';
import { InsightsSection } from './components/InsightsSection';
import { EnquirySection } from './components/EnquirySection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { ArticleModal } from './components/ArticleModal';
import { AcademicIntegrityModal } from './components/AcademicIntegrityModal';
import { PrivacyTermsModal } from './components/PrivacyTermsModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const [integrityModalOpen, setIntegrityModalOpen] = useState<boolean>(false);
  const [privacyTermsType, setPrivacyTermsType] = useState<'privacy' | 'terms' | null>(null);

  // Sync route with URL hash for clean SPA bookmarking and navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      const validRoutes: PageRoute[] = [
        'home',
        'academic-research',
        'business-research',
        'about',
        'insights',
        'contact',
      ];
      if (validRoutes.includes(hash as PageRoute)) {
        setCurrentRoute(hash as PageRoute);
      } else if (!hash) {
        setCurrentRoute('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: PageRoute) => {
    setCurrentRoute(route);
    if (route === 'home') {
      window.history.pushState(null, '', '#/');
    } else {
      window.history.pushState(null, '', `#/${route}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-700 font-sans selection:bg-slate-900 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-grow">
        {/* ===================== HOME VIEW ===================== */}
        {currentRoute === 'home' && (
          <>
            <Hero
              onNavigate={navigateTo}
              onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
            />
            <TrustPillars />
            <AcademicSection
              onNavigate={navigateTo}
              onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
            />
            <BusinessSection
              onNavigate={navigateTo}
            />
            <WhyThinkly />
            <ProcessSection />
            <FounderSection
              onNavigate={navigateTo}
            />
            <InsightsSection
              onNavigate={navigateTo}
              onReadArticle={(art) => setActiveArticle(art)}
            />
            <FAQSection
              onNavigate={navigateTo}
              onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
            />
            <EnquirySection
              initialPathway="academic"
            />
          </>
        )}

        {/* ===================== ACADEMIC RESEARCH VIEW ===================== */}
        {currentRoute === 'academic-research' && (
          <div>
            <div className="py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
                <div className="max-w-3xl">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="h-[1px] w-6 bg-[#D4A017]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                      DIVISION 01 • ACADEMIC RESEARCH
                    </span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] font-heading">
                    Structured Guidance for Doctoral & Postgraduate Scholars.
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                    Mentorship, critical review, methodology alignment, and analytical guidance for Master's, PhD, and DBA candidates.
                  </p>
                </div>
              </div>
            </div>

            <AcademicSection
              onNavigate={navigateTo}
              onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
              isStandalonePage
            />

            <ProcessSection />

            <div className="bg-[#F8FAFC] py-16 border-b border-[#E2E8F0]">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-2xl font-bold text-[#0F172A] font-heading mb-3">
                  Have an impending supervisor deadline or methodology defense?
                </h2>
                <p className="text-[#475569] text-sm mb-6">
                  Schedule a preliminary diagnostic review with our research mentor.
                </p>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-6 py-3 rounded-sm bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1E3A5F] shadow-xs cursor-pointer transition-colors"
                >
                  Submit Academic Enquiry
                </button>
              </div>
            </div>

            <FAQSection
              onNavigate={navigateTo}
              onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
            />
          </div>
        )}

        {/* ===================== BUSINESS RESEARCH VIEW ===================== */}
        {currentRoute === 'business-research' && (
          <div>
            <div className="py-16 bg-white border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
                <div className="max-w-3xl">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="h-[1px] w-6 bg-[#D4A017]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                      DIVISION 02 • BUSINESS RESEARCH & INTELLIGENCE
                    </span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] font-heading">
                    Evidence-Based Market Intelligence & Strategic Decision Support.
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                    Derisk high-stakes strategic choices, product expansions, and investor presentations with verifiable market data.
                  </p>
                </div>
              </div>
            </div>

            <BusinessSection
              onNavigate={navigateTo}
              isStandalonePage
            />

            <WhyThinkly />

            <div className="bg-white py-16 border-b border-[#E2E8F0]">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-2xl font-bold text-[#0F172A] font-heading mb-3">
                  Require a bespoke executive research brief or competitor audit?
                </h2>
                <p className="text-[#475569] text-sm mb-6">
                  We formulate custom intelligence dossiers tailored to your board or investor milestones.
                </p>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-6 py-3 rounded-sm bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1E3A5F] shadow-xs cursor-pointer transition-colors"
                >
                  Discuss a Business Challenge
                </button>
              </div>
            </div>

            <FAQSection
              onNavigate={navigateTo}
              onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
            />
          </div>
        )}

        {/* ===================== ABOUT VIEW ===================== */}
        {currentRoute === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
          />
        )}

        {/* ===================== INSIGHTS VIEW ===================== */}
        {currentRoute === 'insights' && (
          <div>
            <div className="py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
                <div className="max-w-3xl">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="h-[1px] w-6 bg-[#D4A017]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                      EDITORIAL DESK
                    </span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] font-heading">
                    Research Insights & Frameworks.
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                    Thoughts, frameworks and practical perspectives on research, evidence, business intelligence and decision-making.
                  </p>
                </div>
              </div>
            </div>

            <InsightsSection
              onNavigate={navigateTo}
              onReadArticle={(art) => setActiveArticle(art)}
              isStandalonePage
            />
          </div>
        )}

        {/* ===================== CONTACT VIEW ===================== */}
        {currentRoute === 'contact' && (
          <div>
            <div className="py-16 bg-white border-b border-[#E2E8F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
                <div className="max-w-3xl">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="h-[1px] w-6 bg-[#D4A017]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A017]">
                      GET IN TOUCH
                    </span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] font-heading">
                    Start a Conversation.
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
                    Whether you are developing a doctoral dissertation or seeking commercial market intelligence, we look forward to reviewing your requirements.
                  </p>
                </div>
              </div>
            </div>

            <EnquirySection
              initialPathway="academic"
              isStandalonePage
            />
          </div>
        )}
      </main>

      {/* Floating Discreet WhatsApp Widget */}
      <WhatsAppButton />

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenAcademicIntegrity={() => setIntegrityModalOpen(true)}
        onOpenPrivacyTerms={(type) => setPrivacyTermsType(type)}
      />

      {/* Modals */}
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <AcademicIntegrityModal
        isOpen={integrityModalOpen}
        onClose={() => setIntegrityModalOpen(false)}
      />

      <PrivacyTermsModal
        type={privacyTermsType}
        onClose={() => setPrivacyTermsType(null)}
      />
    </div>
  );
}
