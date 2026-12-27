import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E6EC] shadow-[0_6px_28px_-14px_rgba(15,23,36,0.22)]'
          : 'bg-gradient-to-b from-[#0F1724]/75 via-[#0F1724]/35 to-transparent border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[78px] max-w-[1360px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2 rounded-sm"
          aria-label={BUSINESS.name}
        >
          <BrandMark className="w-7 h-7 lg:w-8 lg:h-8 shrink-0" inverted={!solidHeader} />
          <span
            className={`font-display text-[17px] lg:text-[19px] font-bold tracking-[-0.02em] transition-colors ${
              solidHeader ? 'text-[#111827]' : 'text-white'
            }`}
          >
            {BUSINESS.shortName}
          </span>
        </a>

        {/* Zone 2: Single-line Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`nav-link-line whitespace-nowrap shrink-0 text-[12px] xl:text-[13px] font-semibold uppercase tracking-[0.09em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] rounded-sm py-1 ${
                  isActive
                    ? solidHeader
                      ? 'text-[#0073E6] active'
                      : 'text-white active'
                    : solidHeader
                      ? 'text-[#374151] hover:text-[#0073E6]'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#enquiry"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#enquiry');
            }}
            className="hidden lg:inline-flex items-center justify-center btn-sheen whitespace-nowrap shrink-0 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[12px] xl:text-[13px] font-semibold tracking-[0.03em] px-5 xl:px-6 py-2.5 rounded-[3px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2"
          >
            Book a Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[3px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] ${
              solidHeader
                ? 'text-[#111827] hover:bg-[#F4F6F9]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-white border-b border-[#E2E6EC] ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-5 py-4 flex flex-col">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`flex items-center min-h-[44px] text-[14px] font-semibold uppercase tracking-[0.08em] border-b border-[#F1F3F6] last:border-b-0 transition-colors ${
                  isActive ? 'text-[#0073E6]' : 'text-[#1F2937] hover:text-[#0073E6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#enquiry"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#enquiry');
            }}
            className="mt-4 inline-flex items-center justify-center min-h-[46px] bg-[#0073E6] hover:bg-[#005BB8] text-white text-[13px] font-semibold tracking-[0.04em] px-6 rounded-[3px] transition-colors"
          >
            Book a Consultation
          </a>
        </nav>
      </div>
    </header>
  );
}
