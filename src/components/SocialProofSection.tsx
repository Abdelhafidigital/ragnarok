import { ThumbsUp } from 'lucide-react';
import { POSTER_ASSETS, STEAM_REVIEW_SUMMARY } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';

interface SocialProofSectionProps {
  lang: LangCode;
}

export function SocialProofSection({ lang }: SocialProofSectionProps) {
  const t = TRANSLATIONS[lang].socialProof;

  return (
    <section id="reviews" className="py-14 sm:py-20 bg-[#090B10]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        {/* Visual Steam Score Banner (No Reported Criticisms subsection) */}
        <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#0F131C] mb-6">
          <img
            src={POSTER_ASSETS.experience}
            alt="Ragnarok: The New World party combat"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#090B10] via-[#090B10]/85 to-[#090B10]/70"
          />

          <div className="relative z-10 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl">
              <div className="text-xs font-medium text-[#E5A93C] mb-1.5">
                {t.period}
              </div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-[#F5F3EE] tabular-nums">
                  {STEAM_REVIEW_SUMMARY.positivePercent}
                </span>
                <span className="text-sm sm:text-base text-[#D5DAE3] tabular-nums">
                  {t.ratioText}
                </span>
              </div>

              <div className="mt-4 w-full max-w-md">
                <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden flex">
                  <div
                    className="h-full bg-[#E5A93C]"
                    style={{ width: '33%' }}
                    aria-label="33 percent positive reviews"
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#A9B1C2]">
                  <span className="text-[#E5A93C] font-semibold">{t.fitLabel} </span>
                  {t.bestFor}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#E5A93C]">
              <ThumbsUp className="w-4 h-4" />
              <span>{t.praiseBadge}</span>
            </div>
          </div>
        </div>

        {/* Visual Screenshot Cards Grid — Praised by Players Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STEAM_REVIEW_SUMMARY.praisedPoints.map((item, idx) => {
            const localizedLabel = t.praisedLabels[idx] ?? item.label;
            return (
              <article
                key={item.imageUrl}
                className="relative h-[195px] sm:h-[225px] rounded-xl overflow-hidden border border-white/10 bg-[#0F131C] group"
              >
                <img
                  src={item.imageUrl}
                  alt={localizedLabel}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/55 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E5A93C]">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{t.praiseBadge}</span>
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#F5F3EE] leading-snug">
                    {localizedLabel}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
