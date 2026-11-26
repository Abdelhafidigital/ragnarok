import { ThumbsUp } from 'lucide-react';
import { PLAYER_REVIEW_MEDIA } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';

interface PlayerReviewsSectionProps {
  lang: LangCode;
}

export function PlayerReviewsSection({ lang }: PlayerReviewsSectionProps) {
  const t = TRANSLATIONS[lang].playerReviews;
  const marqueeReviews = [...t.reviews, ...t.reviews];

  return (
    <section
      id="player-reviews"
      className="py-14 sm:py-20 bg-[#0F131C] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 mb-8">
        <div className="text-xs font-medium text-[#E5A93C] mb-2">{t.eyebrow}</div>
        <h2
          className="font-display font-bold text-[#F5F3EE] leading-tight text-balance"
          style={{ fontSize: 'clamp(1.65rem, 3vw, 2.45rem)' }}
        >
          {t.title}
        </h2>
      </div>

      {/* Visual Continuously Moving Official Steam Player Review Cards */}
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
          {marqueeReviews.map((review, index) => {
            const media = PLAYER_REVIEW_MEDIA[review.id] ?? {
              avatarUrl: './assets/images/avatar-snuke.jpg',
              bannerUrl: './assets/images/benefit-classes.jpg',
            };
            return (
              <article
                key={`${review.id}-${index}`}
                aria-hidden={index >= t.reviews.length}
                className="w-[295px] sm:w-[360px] shrink-0 rounded-xl overflow-hidden border border-white/10 bg-[#090B10] flex flex-col justify-between group select-none"
              >
                {/* Official Game Screenshot Visual Banner */}
                <div className="relative h-28 sm:h-32 w-full overflow-hidden">
                  <img
                    src={media.bannerUrl}
                    alt={`${review.author} — Ragnarok: The New World`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent"
                  />
                  <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#E5A93C]">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{t.recommendedLabel}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#D5DAE3] tabular-nums">
                      {review.hours} {t.hoursSuffix}
                    </span>
                  </div>
                </div>

                {/* Review Quote & Verified Steam Author */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#D5DAE3] leading-relaxed">
                    “{review.quote}”
                  </p>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={media.avatarUrl}
                        alt={review.author}
                        loading="lazy"
                        className="w-8 h-8 rounded-md object-cover border border-white/15 shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-semibold text-[#F5F3EE] truncate">
                        {review.author}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#7C8598] whitespace-nowrap shrink-0">
                      Steam · {review.date}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
