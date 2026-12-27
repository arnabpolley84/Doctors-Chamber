import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS, TESTIMONIALS } from '../data/siteData';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showUrlNotice, setShowUrlNotice] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(goToNext, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) goToPrev();
    if (delta < -45) goToNext();
    touchStartX.current = null;
  };

  const currentReview = TESTIMONIALS[activeIndex];
  const hasExternalUrl = BUSINESS.googleReviewsUrl.trim().length > 0;

  return (
    <section
      id="reviews"
      className="relative bg-[#F4F6F9] py-20 sm:py-24 lg:py-32 border-b border-[#E2E6EC]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-10">
        {/* Heading + Google Rating Summary */}
        <Reveal className="flex flex-col items-center text-center">
          <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
            Google Reviews
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#111827]">
            What Patients Say About Us
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[15px] text-[#374151]">
            <div className="flex items-center gap-1" aria-label="Rated 4.9 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-display font-extrabold tabular-nums text-[#111827]">
              {BUSINESS.rating} / {BUSINESS.ratingOutOf}
            </span>
            <span aria-hidden="true" className="text-[#9CA3AF]">
              ·
            </span>
            <span>{BUSINESS.totalReviews} Google Reviews</span>
          </div>
        </Reveal>

        {/* Wide Editorial Carousel Card */}
        <Reveal delayMs={100} className="mt-12 relative bg-white border border-[#E2E6EC] px-6 py-12 sm:px-14 sm:py-16 shadow-[0_24px_60px_-34px_rgba(15,23,36,0.2)]">
          <Quote
            className="mx-auto w-11 h-11 text-[#0073E6]/25 mb-6"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <div
            key={currentReview.id}
            className="animate-testimonial-in min-h-[175px] sm:min-h-[150px] flex flex-col items-center justify-center text-center"
            aria-live="polite"
          >
            <div
              className="mb-5 flex items-center gap-1"
              aria-label={`${currentReview.rating} out of 5 stars`}
            >
              {Array.from({ length: currentReview.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="max-w-[760px] font-display text-[clamp(1.2rem,2.4vw,1.65rem)] font-medium leading-[1.52] tracking-[-0.015em] text-[#111827]">
              &ldquo;{currentReview.quote}&rdquo;
            </blockquote>

            <div className="mt-7 flex items-center justify-center gap-2 text-[14px]">
              <span className="font-display font-bold text-[#111827]">{currentReview.reviewer}</span>
              <span aria-hidden="true" className="text-[#9CA3AF]">
                ·
              </span>
              <span className="text-[#6B7280]">{currentReview.source}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#ECEFF4] pt-7">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE2EA] text-[#374151] hover:border-[#0073E6] hover:bg-[#0073E6] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Review pagination">
              {TESTIMONIALS.map((review, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View review by ${review.reviewer}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2 ${
                      isActive ? 'w-8 bg-[#0073E6]' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE2EA] text-[#374151] hover:border-[#0073E6] hover:bg-[#0073E6] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>

        {/* Read More Google Reviews Action */}
        <div className="mt-9 flex flex-col items-center gap-3 text-center">
          {hasExternalUrl ? (
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#111827] hover:bg-[#111827] hover:text-white text-[#111827] text-[14px] font-semibold px-7 min-h-[46px] rounded-[3px] transition-colors whitespace-nowrap"
            >
              <span>Read More Google Reviews</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowUrlNotice((prev) => !prev)}
                className="inline-flex items-center gap-2 border border-[#111827] hover:bg-[#111827] hover:text-white text-[#111827] text-[14px] font-semibold px-7 min-h-[46px] rounded-[3px] transition-colors whitespace-nowrap"
              >
                <span>Read More Google Reviews</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </button>
              {showUrlNotice && (
                <p className="max-w-[520px] text-[13px] text-[#4B5563]">
                  Direct Google Review link will be connected once the centre&apos;s official review
                  profile URL is configured.
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1.5 font-semibold text-[#0073E6] hover:underline"
                  >
                    View location on Google Maps
                  </a>
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
