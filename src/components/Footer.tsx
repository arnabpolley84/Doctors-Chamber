import { ArrowUp, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B111C] text-white/80">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Branding Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#home');
              }}
              className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA] rounded-sm"
            >
              <BrandMark className="w-9 h-9 shrink-0" inverted />
              <div className="flex flex-col">
                <span className="font-display text-[17px] font-extrabold uppercase tracking-[0.06em] text-white leading-tight">
                  {BUSINESS.shortName}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7CC4FA]">
                  {BUSINESS.subName}
                </span>
              </div>
            </a>

            <p className="font-bengali mt-4 text-[16px] font-medium text-white/90">
              {BUSINESS.bengaliName}
            </p>

            <p className="mt-4 max-w-[400px] text-[14px] leading-[1.7] text-white/60">
              Primary healthcare services centre in Survey Park, Santoshpur, Kolkata. Rated{' '}
              <span className="text-white/85 font-semibold tabular-nums">
                {BUSINESS.rating} / {BUSINESS.ratingOutOf}
              </span>{' '}
              across {BUSINESS.totalReviews} Google Reviews.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="text-[14px] text-white/65 hover:text-[#7CC4FA] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address Column */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white mb-5">
              Contact Information
            </h3>

            <div className="space-y-4 text-[14px]">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2.5 text-white hover:text-[#7CC4FA] transition-colors font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#7CC4FA]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>

              <p className="leading-[1.68] text-white/65">{BUSINESS.address}</p>

              <p className="text-[13px] text-white/55">
                {BUSINESS.openingInfo} Please call to confirm current timings.
              </p>

              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-[#7CC4FA] hover:text-white font-semibold transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Back-to-Top Row */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1360px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-6">
          <div className="text-center sm:text-left text-[12px] text-white/50 space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
            </p>
            <p>Photographs are representative healthcare imagery used for illustration.</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-white/20 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/80 hover:border-[#0073E6] hover:bg-[#0073E6] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA]"
          >
            <span>Top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
