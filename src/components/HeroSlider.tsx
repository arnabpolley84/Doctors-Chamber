import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS, HERO_SLIDES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  onNavigate: (href: string) => void;
}

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(goToNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext, activeIndex]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 900) {
        setParallaxY(y * 0.22);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) goToPrev();
    if (delta < -50) goToNext();
    touchStartX.current = null;
  };

  return (
    <section
      id="home"
      aria-label="Doctors' Chamber Primary Health Care Services showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[640px] lg:min-h-[760px] h-[92svh] max-h-[900px] w-full overflow-hidden bg-[#0F1724] text-white"
    >
      {/* Background slides with crossfade + Ken Burns + subtle parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div
                key={`${slide.id}-${isActive ? activeIndex : 'idle'}`}
                className={`w-full h-full ${isActive ? 'animate-ken-burns' : ''}`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover ${slide.imagePosition}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Measured Betheme Classic editorial scrim overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-r from-[#0B1220]/90 via-[#0F1724]/70 to-[#0F1724]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-t from-[#0F1724]/85 via-transparent to-[#0F1724]/45"
      />

      {/* Subtle atmospheric geometric accent shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 z-20 h-[440px] w-[440px] rounded-full bg-[#0073E6]/18 blur-[110px] animate-drift-gentle"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 bottom-0 z-20 h-[280px] w-[520px] rounded-full bg-[#38BDF8]/10 blur-[100px]"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1360px] flex-col justify-between px-4 sm:px-6 lg:px-10 pt-24 pb-10 lg:pt-32 lg:pb-12">
        <div className="my-auto max-w-[760px]">
          {/* Brand identity block inside Hero */}
          <div className="animate-hero-rise mb-5 flex flex-col gap-1">
            <span className="font-display text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.18em] text-[#7CC4FA]">
              {BUSINESS.shortName} · {BUSINESS.subName}
            </span>
            <span className="font-bengali text-[15px] sm:text-[17px] font-medium text-white/90">
              {BUSINESS.bengaliName}
            </span>
          </div>

          {/* Animated Slide Headline & Copy */}
          <div key={currentSlide.id}>
            <p className="animate-hero-rise text-[14px] sm:text-[15px] font-medium tracking-[0.02em] text-white/80 mb-3">
              {currentSlide.eyebrow}
            </p>
            <h1 className="animate-hero-rise-delay-1 font-display text-[clamp(2.1rem,5.1vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              {currentSlide.heading}
            </h1>
            <p className="animate-hero-rise-delay-2 mt-5 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.65] text-white/85">
              {currentSlide.description}
            </p>
          </div>

          {/* Hero Action Buttons */}
          <div className="animate-hero-rise-delay-3 mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#services');
              }}
              className="btn-sheen inline-flex items-center justify-center gap-2 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[14px] font-semibold px-6 sm:px-7 min-h-[48px] rounded-[3px] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1724]"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white text-[14px] font-semibold px-6 min-h-[48px] rounded-[3px] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={BUSINESS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-white/90 hover:text-white border-b border-white/40 hover:border-white pb-1 pt-1 px-1 text-[14px] font-semibold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Bottom Slider Controls & Pagination */}
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-5">
          <div className="flex items-center gap-5" role="tablist" aria-label="Hero slide pagination">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.heading}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col items-start gap-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA] rounded-sm"
                >
                  <span
                    className={`font-display text-[12px] font-bold tabular-nums tracking-[0.08em] transition-colors ${
                      isActive ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative block h-[2px] w-12 sm:w-16 overflow-hidden bg-white/25">
                    {isActive && (
                      <span
                        key={`${slide.id}-progress-${activeIndex}-${isPaused ? 'p' : 'r'}`}
                        className={`block h-full w-full bg-[#38BDF8] ${
                          isPaused ? 'scale-x-50' : 'animate-slide-progress'
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-[#0073E6] hover:border-[#0073E6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-[#0073E6] hover:border-[#0073E6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle representative imagery caption */}
      <span className="sr-only">Representative healthcare photography is used for visual illustration.</span>
    </section>
  );
}

/**
 * Full-width Betheme Classic editorial trust bar anchored directly below the hero.
 */
export function HeroTrustBar() {
  return (
    <div className="w-full border-b border-[#E2E6EC] bg-[#F4F6F9]">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDE2EA]">
        <div className="flex flex-col gap-1 px-5 py-6 lg:px-8">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
            Google Rating
          </span>
          <div className="flex items-center gap-2">
            <span className="font-display text-[22px] font-extrabold tabular-nums text-[#111827]">
              {BUSINESS.rating} / {BUSINESS.ratingOutOf}
            </span>
            <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
          </div>
          <span className="text-[13px] text-[#4B5563]">
            Based on {BUSINESS.totalReviews} Google Reviews
          </span>
        </div>

        <div className="flex flex-col gap-1 px-5 py-6 lg:px-8">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
            Location
          </span>
          <span className="font-display text-[17px] font-bold text-[#111827]">
            Survey Park, Santoshpur
          </span>
          <span className="text-[13px] text-[#4B5563]">Kolkata, West Bengal 700075</span>
        </div>

        <div className="flex flex-col gap-1 px-5 py-6 lg:px-8">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
            Listed Hours
          </span>
          <span className="font-display text-[17px] font-bold text-[#111827]">
            Open until 11 PM
          </span>
          <span className="text-[13px] text-[#4B5563]">Confirm timings by phone</span>
        </div>

        <a
          href={BUSINESS.phoneHref}
          className="group flex flex-col gap-1 px-5 py-6 lg:px-8 hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0073E6]"
        >
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0073E6]">
            Enquiry Desk
          </span>
          <span className="font-display text-[20px] font-extrabold tabular-nums text-[#111827] group-hover:text-[#0073E6] transition-colors">
            {BUSINESS.phoneDisplay}
          </span>
          <span className="text-[13px] text-[#4B5563]">Tap to call the centre</span>
        </a>
      </div>
    </div>
  );
}
