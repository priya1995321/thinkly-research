import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { SITE_CONFIG } from '../data/content';
import { Menu, X, ArrowUpRight, MessageSquare, ShieldCheck, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenAcademicIntegrity: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenAcademicIntegrity,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Academic Research', route: 'academic-research' },
    { label: 'Business Research', route: 'business-research' },
    { label: 'Research Insights', route: 'insights' },
    { label: 'About', route: 'about' },
    { label: 'Contact', route: 'contact' },
  ];

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs'
          : 'bg-white border-b border-[#E2E8F0]'
      }`}
    >
      {/* Subtle top notification bar for Academic Integrity & Global Reach */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-[#475569] font-medium">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#0F172A] font-bold uppercase tracking-wider text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
              THINKLY RESEARCH
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline text-slate-500 text-xs">{SITE_CONFIG.tagline}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              id="nav-integrity-btn"
              onClick={onOpenAcademicIntegrity}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0F172A] transition-colors cursor-pointer text-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F172A]" />
              <span>Academic Integrity Statement</span>
            </button>
            <span className="text-slate-300 hidden md:inline">|</span>
            <a
              id="top-whatsapp-link"
              href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=Hello%20Thinkly%20Research%2C%20I%20would%20like%20to%20discuss%20a%20research%20requirement.`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-slate-700 hover:text-[#0F172A] font-medium text-xs transition-colors"
            >
              <MessageSquare className="w-3 h-3 text-[#D4A017]" />
              <span>WhatsApp: {SITE_CONFIG.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-hidden text-left"
          >
            <div className="w-2 h-2 bg-[#D4A017] rounded-full" />
            <span className="text-[#0F172A] font-bold text-xl tracking-tight font-heading uppercase group-hover:text-[#1E3A5F] transition-colors">
              Thinkly Research
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-[#1E3A5F]">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  id={`nav-link-${item.route}`}
                  onClick={() => handleLinkClick(item.route)}
                  className={`transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0F172A] font-bold border-b-2 border-[#D4A017] pb-0.5'
                      : 'hover:text-[#D4A017]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Primary CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="nav-primary-cta"
              onClick={() => handleLinkClick('contact')}
              className="bg-[#0F172A] text-white px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-[#1E3A5F] transition-all shadow-xs cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Start a Conversation</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-slate-700 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="md:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 shadow-lg animate-in fade-in duration-150">
          <div className="space-y-1">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  id={`mobile-nav-link-${item.route}`}
                  onClick={() => handleLinkClick(item.route)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-md text-base font-medium transition-colors cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#F8FAFC] text-[#0F172A] font-bold border-l-2 border-[#D4A017]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F172A]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-3">
            <button
              id="mobile-drawer-cta"
              onClick={() => handleLinkClick('contact')}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#0F172A] text-white font-semibold text-sm shadow-xs"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4A017]" />
            </button>

            <a
              id="mobile-drawer-whatsapp"
              href={`https://wa.me/${SITE_CONFIG.whatsappClean}?text=Hello%20Thinkly%20Research%2C%20I%20would%20like%20to%20discuss%20a%20research%20requirement.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-[#E2E8F0] text-slate-700 text-sm font-medium hover:bg-slate-50"
            >
              <MessageSquare className="w-4 h-4 text-[#D4A017]" />
              <span>Direct WhatsApp: {SITE_CONFIG.whatsapp}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
