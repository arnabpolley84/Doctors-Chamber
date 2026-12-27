import { ArrowRight } from 'lucide-react';
import { ADVANTAGE_BLOCKS, type EnquiryRequirement } from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface AdvantagesSectionProps {
  onEnquire: (requirement: EnquiryRequirement) => void;
}

export function AdvantagesSection({ onEnquire }: AdvantagesSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <Reveal className="max-w-[720px] mb-16 lg:mb-20">
          <p className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0073E6]">
            Primary Healthcare Advantages
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111827]">
            More Than Just a Consultation
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.7] text-[#4B5563]">
            Discover the convenience of accessing different healthcare-related services at one
            location.
          </p>
        </Reveal>

        <div className="flex flex-col gap-16 lg:gap-24">
          {ADVANTAGE_BLOCKS.map((block, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={block.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                <Reveal
                  direction={reverse ? 'right' : 'left'}
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6F9] shadow-[0_24px_60px_-30px_rgba(15,23,36,0.26)]">
                    <SafeImage
                      src={block.image}
                      alt={block.imageAlt}
                      className={`h-full w-full object-cover ${
                        block.imagePosition || 'object-center'
                      } transition-transform duration-700 group-hover:scale-[1.04]`}
                    />
                  </div>
                </Reveal>

                <Reveal
                  direction={reverse ? 'left' : 'right'}
                  delayMs={90}
                  className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0073E6]">
                    <span className="tabular-nums">{block.number}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      /
                    </span>
                    <span>{block.kicker}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(1.55rem,2.6vw,2.2rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#111827]">
                    {block.title}
                  </h3>
                  <div className="mt-5 h-[2px] w-12 bg-[#0073E6]" aria-hidden="true" />
                  <p className="mt-5 max-w-[500px] text-[16px] leading-[1.75] text-[#4B5563]">
                    {block.description}
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onEnquire(block.requirement)}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#111827] hover:text-[#0073E6] transition-colors group/btn"
                    >
                      <span>Enquire About {block.kicker}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
