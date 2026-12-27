import { useState } from 'react';
import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyPlusCode = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.plusCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <Reveal className="max-w-[680px] mb-14">
          <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
            Contact &amp; Location
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.5vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111827]">
            Visit Doctors&apos; Chamber
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Address & Contact Card */}
          <Reveal
            direction="left"
            className="lg:col-span-5 flex flex-col justify-between bg-[#F4F6F9] border border-[#E2E6EC] p-7 sm:p-10"
          >
            <div className="space-y-7">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  Business Name
                </p>
                <h3 className="mt-1.5 font-display text-[21px] font-bold leading-[1.3] text-[#111827]">
                  {BUSINESS.name}
                </h3>
                <p className="font-bengali mt-1 text-[15px] text-[#374151]">
                  {BUSINESS.bengaliName}
                </p>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#DDE2EA] pt-6">
                <MapPin className="w-5 h-5 text-[#0073E6] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                    Address
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.65] text-[#111827]">
                    {BUSINESS.address}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[13px] text-[#4B5563]">
                    <span>Plus Code:</span>
                    <span className="font-semibold tabular-nums text-[#111827]">
                      {BUSINESS.plusCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPlusCode}
                      aria-label="Copy Google Plus Code"
                      className="inline-flex items-center gap-1 text-[#0073E6] hover:text-[#005BB8] font-semibold transition-colors"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#DDE2EA] pt-6">
                <Phone className="w-5 h-5 text-[#0073E6] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                    Phone
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 inline-block font-display text-[21px] font-extrabold tabular-nums text-[#111827] hover:text-[#0073E6] transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#DDE2EA] pt-6">
                <Clock className="w-5 h-5 text-[#0073E6] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                    Listed Opening Information
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#111827]">
                    {BUSINESS.openingInfo}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4B5563]">
                    {BUSINESS.openingNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE2EA] flex flex-wrap gap-3">
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center gap-2 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[14px] font-semibold px-6 min-h-[48px] rounded-[3px] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-[#111827] hover:bg-[#111827] hover:text-white text-[#111827] text-[14px] font-semibold px-6 min-h-[48px] rounded-[3px] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Centre</span>
              </a>
            </div>
          </Reveal>

          {/* Interactive Google Map Embed */}
          <Reveal
            direction="right"
            delayMs={100}
            className="lg:col-span-7 min-h-[380px] sm:min-h-[440px] border border-[#E2E6EC] bg-[#F4F6F9] overflow-hidden relative"
          >
            <iframe
              title="Map showing Doctors' Chamber Primary Health Care Services in Survey Park, Santoshpur, Kolkata"
              src={BUSINESS.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[380px] sm:min-h-[440px] border-0"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
