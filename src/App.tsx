import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ContactSection } from './components/ContactSection';
import { CtaBand } from './components/CtaBand';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider, HeroTrustBar } from './components/HeroSlider';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { NAV_ITEMS, type EnquiryRequirement } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedRequirement, setSelectedRequirement] =
    useState<EnquiryRequirement>('Doctor Consultation');

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);

    const handleScrollSpy = () => {
      const scrollMarker = window.scrollY + 140;
      let current = 'home';

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const navigateTo = useCallback((href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (!target) return;
    const headerOffset = 72;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  const handleEnquireWithRequirement = useCallback(
    (requirement: EnquiryRequirement) => {
      setSelectedRequirement(requirement);
      navigateTo('#enquiry');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0073E6] focus:text-white focus:px-4 focus:py-2 focus:rounded-[3px]"
      >
        Skip to main content
      </a>

      <Header activeSection={activeSection} onNavigate={navigateTo} />

      <main id="main-content" className="flex-1">
        <HeroSlider onNavigate={navigateTo} />
        <HeroTrustBar />
        <AboutSection onNavigate={navigateTo} />
        <ConsultationSection onEnquire={handleEnquireWithRequirement} />
        <ServicesSection onEnquire={handleEnquireWithRequirement} />
        <WhyChooseSection onNavigate={navigateTo} />
        <TestimonialsSection />
        <AdvantagesSection onEnquire={handleEnquireWithRequirement} />
        <EnquirySection
          selectedRequirement={selectedRequirement}
          onRequirementChange={setSelectedRequirement}
        />
        <ContactSection />
        <CtaBand onNavigate={navigateTo} />
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
