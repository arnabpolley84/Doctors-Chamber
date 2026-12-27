import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onNavigate: (href: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Dual-Image Composition */}
          <Reveal direction="left" className="lg:col-span-6 relative flex flex-col">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] w-full">
              <div className="h-[88%] w-[88%] overflow-hidden bg-[#F4F6F9] shadow-[0_24px_60px_-28px_rgba(15,23,36,0.28)]">
                <SafeImage
                  src={IMAGES.heroCentre}
                  alt="Representative photograph of a calm primary healthcare environment"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="absolute right-0 bottom-0 h-[48%] w-[52%] overflow-hidden bg-white p-2 shadow-[0_20px_50px_-20px_rgba(15,23,36,0.32)]">
                <div className="h-full w-full overflow-hidden">
                  <SafeImage
                    src={IMAGES.serviceConsultation}
                    alt="Representative photograph of a doctor consultation session"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy Block */}
          <Reveal direction="right" delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
              Welcome to Doctors&apos; Chamber
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.95rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#111827]">
              Primary Healthcare Services, All in One Place
            </h2>
            <p className="font-bengali mt-3 text-[16px] font-medium text-[#374151]">
              {BUSINESS.bengaliName}
            </p>

            <div className="mt-6 h-[2px] w-14 bg-[#0073E6]" aria-hidden="true" />

            <p className="mt-6 text-[16px] leading-[1.75] text-[#4B5563]">
              Doctors&apos; Chamber Primary Health Care Services is a healthcare centre located in
              Survey Park, Santoshpur, Kolkata. The centre provides patients with access to
              different doctors according to their consultation requirements.
            </p>

            <p className="mt-4 text-[16px] leading-[1.75] text-[#4B5563]">
              Based on available patient feedback, the centre is also associated with laboratory
              and paramedical services, offering patients a convenient healthcare destination.
            </p>

            {/* Hairline factual details row */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-[#E2E6EC] py-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  Address
                </p>
                <p className="mt-1.5 text-[14px] font-medium leading-[1.55] text-[#111827]">
                  {BUSINESS.addressCompact}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  Google Plus Code
                </p>
                <p className="mt-1.5 text-[14px] font-semibold tabular-nums text-[#111827]">
                  {BUSINESS.plusCode}
                </p>
                <p className="mt-1 text-[13px] text-[#6B7280]">{BUSINESS.openingInfo}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
                className="btn-sheen inline-flex items-center justify-center gap-2 bg-[#111827] hover:bg-[#0073E6] text-white text-[14px] font-semibold px-7 min-h-[48px] rounded-[3px] transition-colors whitespace-nowrap"
              >
                <span>Contact the Centre</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#111827] hover:text-[#0073E6] min-h-[48px] px-2 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0073E6]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
