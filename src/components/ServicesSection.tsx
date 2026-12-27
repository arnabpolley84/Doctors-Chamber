import { ArrowRight, FlaskConical, HeartPulse, Pill, Stethoscope } from 'lucide-react';
import { SERVICES, type EnquiryRequirement } from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onEnquire: (requirement: EnquiryRequirement) => void;
}

const SERVICE_ICONS = {
  'doctor-consultation': Stethoscope,
  'laboratory-services': FlaskConical,
  'paramedical-services': HeartPulse,
  'medicine-related-services': Pill,
} as const;

export function ServicesSection({ onEnquire }: ServicesSectionProps) {
  const [consultation, laboratory, paramedical, medicine] = SERVICES;
  const ConsultationIcon = SERVICE_ICONS['doctor-consultation'];
  const LabIcon = SERVICE_ICONS['laboratory-services'];
  const ParamedicalIcon = SERVICE_ICONS['paramedical-services'];
  const MedicineIcon = SERVICE_ICONS['medicine-related-services'];

  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <Reveal className="max-w-[680px]">
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
              Primary Healthcare Scope
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111827]">
              Healthcare Services
            </h2>
          </Reveal>
          <Reveal delayMs={100} className="max-w-[440px]">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#4B5563]">
              Overview based on the supplied listing and patient feedback. Contact the centre to
              confirm specific availability before your visit.
            </p>
          </Reveal>
        </div>

        {/* Row 1: Featured Wide Consultation Card + Laboratory Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Service 1: Featured wide asymmetric block */}
          <Reveal className="lg:col-span-7 group border border-[#E2E6EC] bg-[#F8FAFC] overflow-hidden flex flex-col transition-all duration-300 hover:border-[#0073E6]/40 hover:shadow-[0_24px_55px_-28px_rgba(15,23,36,0.22)]">
            <div className="relative h-[260px] sm:h-[320px] w-full overflow-hidden bg-[#111827]">
              {consultation.image && (
                <SafeImage
                  src={consultation.image}
                  alt={consultation.imageAlt || consultation.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1724]/55 via-transparent to-transparent"
              />
              <span className="absolute left-6 bottom-5 font-display text-[13px] font-bold tracking-[0.14em] text-white/95 tabular-nums">
                {consultation.number} / Primary Service
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-center gap-3 text-[#0073E6]">
                  <ConsultationIcon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#111827]">
                    {consultation.title}
                  </h3>
                </div>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#4B5563]">
                  {consultation.description}
                </p>
                <p className="mt-3 text-[13px] text-[#6B7280]">{consultation.note}</p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E2E6EC]">
                <button
                  type="button"
                  onClick={() => onEnquire(consultation.requirement)}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0073E6] hover:text-[#005BB8] transition-colors group/btn"
                >
                  <span>Enquire About Consultation</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Service 2: Laboratory Services */}
          <Reveal
            delayMs={90}
            className="lg:col-span-5 group border border-[#E2E6EC] bg-white overflow-hidden flex flex-col transition-all duration-300 hover:border-[#0073E6]/40 hover:shadow-[0_24px_55px_-28px_rgba(15,23,36,0.22)]"
          >
            <div className="relative h-[260px] sm:h-[320px] w-full overflow-hidden bg-[#111827]">
              {laboratory.image && (
                <SafeImage
                  src={laboratory.image}
                  alt={laboratory.imageAlt || laboratory.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1724]/55 via-transparent to-transparent"
              />
              <span className="absolute left-6 bottom-5 font-display text-[13px] font-bold tracking-[0.14em] text-white/95 tabular-nums">
                {laboratory.number} / Support Service
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-3 text-[#0073E6]">
                  <LabIcon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#111827]">
                    {laboratory.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#4B5563]">
                  {laboratory.description}
                </p>
                <p className="mt-3 text-[13px] text-[#6B7280]">{laboratory.note}</p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E2E6EC]">
                <button
                  type="button"
                  onClick={() => onEnquire(laboratory.requirement)}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0073E6] hover:text-[#005BB8] transition-colors group/btn"
                >
                  <span>Enquire About Laboratory</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Paramedical Services + Bespoke Editorial Medicine-Related Panel */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Service 3: Paramedical */}
          <Reveal
            delayMs={60}
            className="lg:col-span-6 group border border-[#E2E6EC] bg-white overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:border-[#0073E6]/40 hover:shadow-[0_24px_55px_-28px_rgba(15,23,36,0.22)]"
          >
            <div className="relative h-[220px] sm:h-auto sm:w-[46%] shrink-0 overflow-hidden bg-[#111827]">
              {paramedical.image && (
                <SafeImage
                  src={paramedical.image}
                  alt={paramedical.imageAlt || paramedical.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1724]/50 via-transparent to-transparent"
              />
              <span className="absolute left-5 bottom-4 font-display text-[12px] font-bold tracking-[0.14em] text-white tabular-nums">
                {paramedical.number}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <div className="flex items-center gap-2.5 text-[#0073E6]">
                  <ParamedicalIcon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="font-display text-[21px] font-bold tracking-[-0.015em] text-[#111827]">
                    {paramedical.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#4B5563]">
                  {paramedical.description}
                </p>
                <p className="mt-3 text-[13px] text-[#6B7280]">{paramedical.note}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2E6EC]">
                <button
                  type="button"
                  onClick={() => onEnquire(paramedical.requirement)}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0073E6] hover:text-[#005BB8] transition-colors group/btn"
                >
                  <span>Enquire Now</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Service 4: Medicine-Related Services (Editorial architectural slate panel) */}
          <Reveal
            delayMs={120}
            className="lg:col-span-6 group relative overflow-hidden bg-[#122036] text-white p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_24px_55px_-26px_rgba(15,23,36,0.38)]"
          >
            {/* Subtle architectural cross geometry */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              fill="none"
              className="pointer-events-none absolute -right-10 -bottom-10 h-[230px] w-[230px] text-[#38BDF8]/12 transition-transform duration-700 group-hover:scale-105 group-hover:rotate-3"
            >
              <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="1" />
              <path d="M120 58V182M58 120H182" stroke="currentColor" strokeWidth="14" />
            </svg>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-[13px] font-bold tracking-[0.14em] text-[#7CC4FA] tabular-nums">
                  {medicine.number} / Enquiry Service
                </span>
                <MedicineIcon className="w-5 h-5 text-[#7CC4FA]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.02em] text-white">
                {medicine.title}
              </h3>
              <p className="mt-3 max-w-[440px] text-[15px] sm:text-[16px] leading-[1.7] text-white/80">
                {medicine.description}
              </p>
              <p className="mt-3 max-w-[440px] text-[13px] text-white/60">{medicine.note}</p>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/15">
              <button
                type="button"
                onClick={() => onEnquire(medicine.requirement)}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-white hover:text-[#7CC4FA] transition-colors group/btn"
              >
                <span>Enquire About Medicine-Related Services</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
