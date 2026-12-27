import { ArrowRight, PhoneCall } from 'lucide-react';
import {
  BUSINESS,
  CONSULTATION_PILLARS,
  IMAGES,
  VERIFIED_DOCTOR_PROFILES,
} from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ConsultationSectionProps {
  onEnquire: (requirement: 'Doctor Consultation') => void;
}

export function ConsultationSection({ onEnquire }: ConsultationSectionProps) {
  return (
    <section
      id="consultation"
      className="relative bg-[#F4F6F9] py-20 sm:py-24 lg:py-32 border-t border-b border-[#E2E6EC]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
              Multi-Doctor Consultation
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111827]">
              Consult Different Doctors at One Place
            </h2>
          </Reveal>
          <Reveal delayMs={100} className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-[#4B5563]">
              Find a convenient place to explore doctor consultations according to your healthcare
              requirements. Contact the centre directly to confirm current doctor availability and
              consultation arrangements.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Visual Showcase + 4 Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal direction="left" className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] overflow-hidden bg-[#111827] shadow-[0_24px_55px_-28px_rgba(15,23,36,0.3)]">
              <SafeImage
                src={IMAGES.heroConsultation}
                alt="Representative photograph of a doctor consultation environment"
                className="h-full w-full object-cover object-[72%_center] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1724]/88 via-[#0F1724]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7CC4FA]">
                  Availability Enquiry
                </p>
                <p className="mt-2 font-display text-[21px] font-bold leading-[1.3]">
                  Confirm doctor schedules and consultation arrangements before visiting.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onEnquire('Doctor Consultation')}
                    className="btn-sheen inline-flex items-center gap-2 bg-[#0073E6] hover:bg-[#005BB8] text-white text-[13px] font-semibold px-5 min-h-[44px] rounded-[3px] transition-colors whitespace-nowrap"
                  >
                    <span>Send Consultation Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/90 hover:text-white underline underline-offset-4 whitespace-nowrap tabular-nums"
                  >
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CONSULTATION_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.number}
                delayMs={index * 80}
                className="group bg-white p-7 sm:p-8 border border-[#E2E6EC] transition-all duration-300 hover:border-[#0073E6]/40 hover:shadow-[0_18px_42px_-24px_rgba(15,23,36,0.22)] flex flex-col"
              >
                <span className="font-display text-[32px] font-extrabold leading-none tabular-nums text-[#0073E6]/25 group-hover:text-[#0073E6] transition-colors">
                  {pillar.number}
                </span>
                <h3 className="mt-5 font-display text-[20px] font-bold tracking-[-0.015em] text-[#111827]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#4B5563]">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Future-ready configurable doctor roster slot (hidden gracefully when no verified profiles are supplied) */}
        {VERIFIED_DOCTOR_PROFILES.length > 0 && (
          <div className="mt-14 pt-12 border-t border-[#DDE2EA]">
            <h3 className="font-display text-[22px] font-bold text-[#111827] mb-6">
              Verified Doctors
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {VERIFIED_DOCTOR_PROFILES.map((doc) => (
                <div key={doc.id} className="bg-white border border-[#E2E6EC] p-6">
                  <p className="font-display text-[18px] font-bold text-[#111827]">{doc.name}</p>
                  <p className="mt-1 text-[14px] text-[#4B5563]">{doc.designation}</p>
                  {doc.scheduleNote && (
                    <p className="mt-2 text-[13px] text-[#6B7280]">{doc.scheduleNote}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
