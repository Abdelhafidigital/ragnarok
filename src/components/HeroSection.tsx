import { ArrowRight } from 'lucide-react';
import {
  CREATIVE_ANGLES,
  CreativeAngle,
  HERO_MUSIC_URL,
  HERO_VIDEO,
  getInstallOfferUrl,
} from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { trackEvent } from '../utils/tracking';
import { OfficialVideoSurface } from './OfficialVideoSurface';

interface HeroSectionProps {
  activeAngle: CreativeAngle;
  onSelectAngle: (angleId: CreativeAngle['id']) => void;
  lang: LangCode;
}

export function HeroSection({
  activeAngle,
  onSelectAngle,
  lang,
}: HeroSectionProps) {
  const angleCopy = TRANSLATIONS[lang].angles[activeAngle.id];

  return (
    <section
      id="hero"
      className="relative w-full h-[88svh] sm:h-screen min-h-[580px] sm:min-h-[760px] max-h-[1040px] flex items-end overflow-hidden border-b border-white/10"
    >
      {/* Full-bleed Official Gameplay Video */}
      <div className="absolute inset-0 z-0">
        <OfficialVideoSurface
          mp4Url={HERO_VIDEO.mp4Url}
          hlsUrl={HERO_VIDEO.hlsUrl}
          musicUrl={HERO_MUSIC_URL}
          posterUrl={HERO_VIDEO.posterUrl}
          title={HERO_VIDEO.title}
          showControls={true}
          priority={true}
          controlsClassName="top-20 right-4 sm:top-auto sm:bottom-4 sm:right-4"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#090B10] via-[#090B10]/35 sm:via-[#090B10]/45 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-0 z-20 bg-gradient-to-r from-[#090B10]/75 via-[#090B10]/20 to-transparent pointer-events-none"
        />
      </div>

      {/* Bottom-Anchored Compact Hero Copy + CTA 01 (Install Offer Link #1) + Angle Switcher */}
      <div className="relative z-30 w-full max-w-[1360px] mx-auto px-4 sm:px-6 pb-6 sm:pb-20 pt-24">
        <div className="max-w-lg">
          <div className="text-[11px] sm:text-xs font-medium text-[#E5A93C] mb-1.5">
            {angleCopy.kicker}
          </div>

          <h1
            className="font-display font-bold tracking-tight text-[#F5F3EE] leading-[1.05] text-balance"
            style={{ fontSize: 'clamp(1.75rem, 4.4vw, 4.1rem)' }}
          >
            {angleCopy.headline}
          </h1>

          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#D5DAE3] leading-snug max-w-md">
            {angleCopy.subheadline}
          </p>

          {/* CTA 01 — Direct Install Offer Link #1 */}
          {(() => {
            const ctaHref = getInstallOfferUrl(`cta_01_hero_${activeAngle.id}`);
            return (
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={ctaHref}
              target={ctaHref.startsWith('http') ? '_blank' : undefined}
              rel={ctaHref.startsWith('http') ? 'noreferrer' : undefined}
              role="button"
              onClick={() => trackEvent('CTA HERO', { lang, angle: activeAngle.id })}
              className="inline-flex items-center gap-3 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-[#E5A93C] hover:bg-[#F2C15A] text-[#090B10] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
            >
              <span className="flex flex-col items-start text-left">
                <span className="text-[10px] sm:text-[11px] font-medium text-[#090B10]/80 leading-tight">
                  {angleCopy.ctaContext}
                </span>
                <span className="text-sm sm:text-base font-bold leading-tight">
                  {angleCopy.ctaAction}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            </a>
          </div>
            );
          })()}

          {/* Angle Tabs Placed BELOW Hero CTA */}
          <div
            role="tablist"
            aria-label="Player perspective"
            className="mt-3 sm:mt-4 inline-flex items-center gap-1 p-0.5 rounded-md bg-[#090B10]/70 border border-white/10 backdrop-blur-sm"
          >
            {CREATIVE_ANGLES.map((angle) => {
              const selected = angle.id === activeAngle.id;
              const localizedAngle = TRANSLATIONS[lang].angles[angle.id];
              return (
                <button
                  key={angle.id}
                  type="button"
                  role="tab"
                  data-compact-tab="true"
                  aria-selected={selected}
                  onClick={() => onSelectAngle(angle.id)}
                  className={`px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#E5A93C] text-[#090B10]'
                      : 'text-[#A9B1C2] hover:text-[#F5F3EE]'
                  }`}
                >
                  <span className="sm:hidden">{localizedAngle.mobileLabel}</span>
                  <span className="hidden sm:inline">{localizedAngle.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
