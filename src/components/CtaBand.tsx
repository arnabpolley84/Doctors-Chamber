import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface CtaBandProps {
  onNavigate: (href: string) => void;
}

export function CtaBand({ onNavigate }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-[#0F1724] text-white py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroCentre}
          alt="Representative background image of a calm healthcare centre interior"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/95 via-[#0F1724]/85 to-[#0F1724]/75"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[360px] w-[480px] rounded-full bg-[#0073E6]/20 blur-[120px] animate-drift-gentle"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-10 text-center">
        <Reveal>
          <p className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7CC4FA]">
            Survey Park, Santoshpur, Kolkata
          </p>
          <h2 className="mt-4 mx-auto max-w-[820px] font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
            Your Healthcare, All in One Convenient Place.
          </h2>
          <p className="mt-5 mx-auto max-w-[640px] text-[16px] sm:text-[18px] leading-[1.68] text-white/80">
            Connect with Doctors&apos; Chamber Primary Health Care Services to enquire about doctor
            consultations and available healthcare services.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={BUSINESS.phoneHref}
              className="btn-sheen inline-flex items-center justify-center gap-2 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[14px] font-semibold px-7 min-h-[50px] rounded-[3px] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call the Centre</span>
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#services');
              }}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-[14px] font-semibold px-7 min-h-[50px] rounded-[3px] transition-colors whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-white/90 hover:text-white border-b border-white/40 hover:border-white px-1 py-2 text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
