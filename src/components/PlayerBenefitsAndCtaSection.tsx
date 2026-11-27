import { ArrowRight } from 'lucide-react';
import {
  CreativeAngle,
  PLAYER_BENEFITS,
  getInstallOfferUrl,
} from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { trackEvent } from '../utils/tracking';

interface PlayerBenefitsAndCtaSectionProps {
  activeAngle: CreativeAngle;
  lang: LangCode;
}

export function PlayerBenefitsAndCtaSection({
  activeAngle,
  lang,
}: PlayerBenefitsAndCtaSectionProps) {
  const angleCopy = TRANSLATIONS[lang].angles[activeAngle.id];
  const localizedBenefits = PLAYER_BENEFITS.map((benefit, index) => ({
    ...benefit,
    feature: TRANSLATIONS[lang].benefits[index]?.feature ?? benefit.feature,
    playerImpact:
      TRANSLATIONS[lang].benefits[index]?.playerImpact ?? benefit.playerImpact,
  }));
  const marqueeItems = [...localizedBenefits, ...localizedBenefits];
  const ctaHref = getInstallOfferUrl(`cta_02_mid_${activeAngle.id}`);

  return (
    <section
      id="benefits"
      aria-label="Player benefits and mid-page call to action"
      className="py-12 sm:py-16 bg-[#0F131C] border-y border-white/10 overflow-hidden"
    >
      {/* Visual Left-to-Right Moving Benefit Showcase */}
      <div className="relative marquee-wrapper w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-[#0F131C] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-[#0F131C] to-transparent"
        />

        <div className="animate-marquee-ltr gap-4 sm:gap-5 px-2">
          {marqueeItems.map((benefit, index) => (
            <article
              key={`${benefit.id}-${index}`}
              aria-hidden={index >= localizedBenefits.length}
              className="relative w-[275px] sm:w-[340px] lg:w-[380px] h-[180px] sm:h-[220px] shrink-0 rounded-xl overflow-hidden border border-white/10 bg-[#090B10] group select-none"
            >
              <img
                src={benefit.imageUrl}
                alt={benefit.feature}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="text-[11px] sm:text-xs font-semibold text-[#E5A93C]">
                  {benefit.feature}
                </div>
                <div className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#F5F3EE] leading-snug">
                  {benefit.playerImpact}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA 02 — Mid-Page Direct Install Offer Link #2 */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="mt-8 pt-7 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="font-display text-lg sm:text-2xl font-bold text-[#F5F3EE]">
            {angleCopy.midHeading}
          </div>
          <a
            href={ctaHref}
            data-afbooster-cta="middle"
            target={ctaHref.startsWith('http') ? '_blank' : undefined}
            rel={ctaHref.startsWith('http') ? 'noreferrer' : undefined}
            role="button"
            onClick={() => trackEvent('CTA MIDDLE', { lang, angle: activeAngle.id })}
            className="inline-flex items-center justify-center gap-3 px-6 py-2.5 sm:py-3 rounded-lg bg-[#E5A93C] hover:bg-[#F2C15A] text-[#090B10] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            <span className="flex flex-col items-start text-left">
              <span className="text-[10px] sm:text-[11px] font-medium text-[#090B10]/80 leading-tight">
                {angleCopy.midContext}
              </span>
              <span className="text-sm sm:text-base font-bold leading-tight">
                {angleCopy.midAction}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
