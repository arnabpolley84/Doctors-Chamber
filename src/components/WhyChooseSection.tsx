import { ArrowRight, Star } from 'lucide-react';
import { BUSINESS, WHY_CHOOSE_FEATURES } from '../data/siteData';
import { Reveal } from './Reveal';

interface WhyChooseSectionProps {
  onNavigate: (href: string) => void;
}

export function WhyChooseSection({ onNavigate }: WhyChooseSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#0F1724] text-white py-20 sm:py-24 lg:py-32">
      {/* Subtle animated atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#0073E6]/15 blur-[120px] animate-drift-gentle"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[480px] rounded-full bg-[#38BDF8]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky-Style Editorial Lead */}
          <Reveal direction="left" className="lg:col-span-5">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#7CC4FA]">
              Why Choose Doctors&apos; Chamber
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.5vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
              Convenient Healthcare, Thoughtfully Connected
            </h2>
            <p className="mt-5 text-[16px] leading-[1.72] text-white/75">
              One convenient location for healthcare-related enquiries and consultation in Survey
              Park, Santoshpur, Kolkata.
            </p>

            {/* Google Rating Architectural Summary */}
            <div className="mt-9 border-t border-b border-white/15 py-7">
              <div className="flex items-end gap-3">
                <span className="font-display text-[48px] font-extrabold leading-none tabular-nums text-white">
                  {BUSINESS.rating}
                </span>
                <span className="pb-1 font-display text-[18px] font-semibold text-white/55 tabular-nums">
                  / {BUSINESS.ratingOutOf}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 text-[14px] text-white/75">
                  Based on {BUSINESS.totalReviews} Google Reviews
                </span>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#enquiry');
                }}
                className="btn-sheen inline-flex items-center gap-2 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[14px] font-semibold px-7 min-h-[48px] rounded-[3px] transition-colors whitespace-nowrap"
              >
                <span>Submit an Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Right 4 Editorial Feature Rows */}
          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {WHY_CHOOSE_FEATURES.map((feature, idx) => (
              <Reveal
                key={feature.number}
                delayMs={idx * 75}
                className="group py-8 sm:py-9 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 transition-colors hover:bg-white/[0.02] px-2 -mx-2"
              >
                <span className="font-display text-[14px] font-bold tracking-[0.14em] text-[#7CC4FA] tabular-nums shrink-0 pt-1">
                  {feature.number}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-white">
                      {feature.title}
                    </h3>
                    {feature.highlight && (
                      <span className="font-display text-[18px] font-bold tabular-nums text-[#FBBF24]">
                        {feature.highlight}
                        {feature.highlightSub && (
                          <span className="ml-2 text-[13px] font-normal text-white/60">
                            · {feature.highlightSub}
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.68] text-white/75">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
