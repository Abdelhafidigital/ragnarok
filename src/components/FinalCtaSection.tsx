import { ArrowRight } from 'lucide-react';
import {
  CreativeAngle,
  FINAL_CTA_VIDEO,
  getInstallOfferUrl,
} from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { trackEvent } from '../utils/tracking';
import { OfficialVideoSurface } from './OfficialVideoSurface';

interface FinalCtaSectionProps {
  activeAngle: CreativeAngle;
  lang: LangCode;
}

export function FinalCtaSection({ activeAngle, lang }: FinalCtaSectionProps) {
  const angleCopy = TRANSLATIONS[lang].angles[activeAngle.id];
  const t = TRANSLATIONS[lang].finalCta;
  const ctaHref = getInstallOfferUrl(`cta_03_final_${activeAngle.id}`);

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#090B10]">
      <div className="relative min-h-[460px] sm:min-h-[520px] flex items-center">
        <div className="absolute inset-0 z-0">
          <OfficialVideoSurface
            mp4Url={FINAL_CTA_VIDEO.mp4Url}
            hlsUrl={FINAL_CTA_VIDEO.hlsUrl}
            posterUrl={FINAL_CTA_VIDEO.posterUrl}
            title={FINAL_CTA_VIDEO.title}
            seekSeconds={FINAL_CTA_VIDEO.startSeconds}
            showControls={false}
            isBackground={true}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-[#090B10]/75 backdrop-blur-[2px]"
          />
        </div>

        <div className="relative z-30 max-w-[1360px] mx-auto px-4 sm:px-6 py-20 w-full text-center">
          <div className="text-xs font-medium text-[#E5A93C] mb-3">
            {t.eyebrow}
          </div>
          <h2
            className="font-display font-bold text-[#F5F3EE] max-w-3xl mx-auto leading-tight text-balance"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {angleCopy.finalHeadline}
          </h2>

          {/* CTA 03 — Footer Direct Install Offer Link #3 */}
          <div className="mt-7 flex justify-center">
            <a
              href={ctaHref}
              data-afbooster-cta="final"
              target={ctaHref.startsWith('http') ? '_blank' : undefined}
              rel={ctaHref.startsWith('http') ? 'noreferrer' : undefined}
              role="button"
              onClick={() => trackEvent('CTA FINAL', { lang, angle: activeAngle.id })}
              className="inline-flex items-center gap-3.5 px-7 py-3 sm:py-3.5 rounded-lg bg-[#E5A93C] hover:bg-[#F2C15A] text-[#090B10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
            >
              <span className="flex flex-col items-start text-left">
                <span className="text-[11px] sm:text-xs font-medium text-[#090B10]/80 leading-tight">
                  {angleCopy.finalContext}
                </span>
                <span className="text-base sm:text-lg font-bold leading-tight">
                  {angleCopy.finalAction}
                </span>
              </span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <footer className="relative z-30 border-t border-white/10 bg-[#090B10]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7C8598]">
          <div>
            <span className="font-display font-semibold text-[#D5DAE3]">
              Ragnarok: The New World
            </span>
            <span className="mx-2">·</span>
            <span>{t.footerPublisher}</span>
          </div>
          <div className="text-[#7C8598]">{t.footerPlatforms}</div>
        </div>
      </footer>
    </section>
  );
}
