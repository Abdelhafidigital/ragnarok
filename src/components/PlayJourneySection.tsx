import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  Monitor,
  MousePointerClick,
  Smartphone,
  UserPlus,
} from 'lucide-react';
import { POSTER_ASSETS } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';

interface PlayJourneySectionProps {
  lang: LangCode;
}

const STEP_BACKDROPS: Record<
  'click-cta' | 'create-steam' | 'download-steam' | 'play-crossplay',
  string
> = {
  'click-cta': POSTER_ASSETS.hero,
  'create-steam': './assets/images/benefit-classes.jpg',
  'download-steam': POSTER_ASSETS.openWorld,
  'play-crossplay': './assets/images/review-crossplay.jpg',
};

const STEP_ICONS = {
  'click-cta': MousePointerClick,
  'create-steam': UserPlus,
  'download-steam': Download,
  'play-crossplay': Monitor,
} as const;

export function PlayJourneySection({ lang }: PlayJourneySectionProps) {
  const t = TRANSLATIONS[lang].playJourney;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = t.steps[activeIndex] ?? t.steps[0];
  const backdropUrl = STEP_BACKDROPS[activeStep.id] ?? POSTER_ASSETS.hero;

  return (
    <section
      id="how-to-play"
      className="py-14 sm:py-24 bg-[#0F131C] border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="text-xs font-medium text-[#E5A93C] mb-2">
            {t.eyebrow}
          </div>
          <h2
            className="font-display font-bold text-[#F5F3EE] leading-tight text-balance"
            style={{ fontSize: 'clamp(1.65rem, 3vw, 2.55rem)' }}
          >
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#A9B1C2] max-w-2xl leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 12-Column Visual Journey: Interactive 4-Step Flow + Rich Visual Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 5 Columns: Connected 4-Step Path */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#090B10] border border-white/10 rounded-xl p-5 sm:p-6">
            <div className="relative space-y-2.5">
              {t.steps.map((step, index) => {
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;
                const Icon = STEP_ICONS[step.id];

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                      isActive
                        ? 'bg-[#141925] border-[#E5A93C] text-[#F5F3EE]'
                        : 'bg-[#0F131C]/60 border-white/10 hover:border-white/25 text-[#A9B1C2]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isActive
                          ? 'bg-[#E5A93C] border-[#E5A93C] text-[#090B10]'
                          : isCompleted
                            ? 'bg-[#171E2C] border-[#E5A93C]/40 text-[#E5A93C]'
                            : 'bg-[#090B10] border-white/15 text-[#A9B1C2]'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-[#E5A93C]">
                        <span>
                          {t.stepPrefix} {step.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans truncate text-[#A9B1C2]">
                          {step.shortLabel}
                        </span>
                      </div>
                      <div
                        className={`mt-0.5 font-display text-sm sm:text-base font-bold leading-snug ${
                          isActive ? 'text-[#F5F3EE]' : 'text-[#D5DAE3]'
                        }`}
                      >
                        {step.title}
                      </div>
                      <p className="mt-1 text-xs text-[#A9B1C2] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Columns: Live Visual Step Preview Stage */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[450px] rounded-xl overflow-hidden border border-white/10 bg-[#090B10] flex flex-col justify-between">
            <img
              src={backdropUrl}
              alt={activeStep.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/80 to-[#090B10]/45"
            />

            {/* Top Step Indicator */}
            <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between gap-4 border-b border-white/10 bg-[#090B10]/45 backdrop-blur-sm">
              <div className="text-xs font-mono tabular-nums text-[#E5A93C]">
                {activeStep.number} / 04 · {activeStep.title}
              </div>
              <div className="flex items-center gap-1.5">
                {t.steps.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    aria-label={`${t.stepPrefix} ${step.number}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-[#E5A93C]'
                        : 'w-2.5 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Center Interactive Visual Illustration of the Active Step */}
            <div className="relative z-10 flex-1 flex items-center justify-center p-5 sm:p-8">
              {activeStep.id === 'click-cta' && (
                <div className="w-full max-w-md bg-[#0F131C]/95 border border-white/15 rounded-xl p-6 text-center shadow-2xl">
                  <div className="text-xs font-mono text-[#E5A93C] mb-3">
                    01 · {activeStep.shortLabel}
                  </div>
                  <div className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-[#E5A93C] text-[#090B10] font-extrabold text-base sm:text-lg shadow-[0_12px_30px_rgba(229,169,60,0.35)]">
                    <span>{t.ctaPreviewLabel}</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#D5DAE3]">
                    <MousePointerClick className="w-4 h-4 text-[#E5A93C]" />
                    <span>{activeStep.visualCaption}</span>
                  </div>
                </div>
              )}

              {activeStep.id === 'create-steam' && (
                <div className="w-full max-w-md bg-[#0F131C]/95 border border-white/15 rounded-xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#F5F3EE]">
                      <UserPlus className="w-4 h-4 text-[#E5A93C]" />
                      <span>{t.steamCreateTitle}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#A9B1C2]">Steam</span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <div className="px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/10 text-xs text-[#A9B1C2] flex items-center justify-between">
                      <span>player@email.com</span>
                      <Check className="w-3.5 h-3.5 text-[#E5A93C]" />
                    </div>
                    <div className="px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/10 text-xs text-[#A9B1C2] flex items-center justify-between">
                      <span>••••••••••••</span>
                      <span className="text-[11px] text-[#E5A93C]">{t.steamEmailLabel}</span>
                    </div>
                  </div>
                  <div className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#171E2C] border border-[#E5A93C]/50 text-center text-xs sm:text-sm font-semibold text-[#F5F3EE]">
                    {t.steamButtonLabel}
                  </div>
                </div>
              )}

              {activeStep.id === 'download-steam' && (
                <div className="w-full max-w-md bg-[#0F131C]/95 border border-white/15 rounded-xl p-6 shadow-2xl">
                  <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
                    <img
                      src="./assets/images/ragnarok-logo.png"
                      alt="Ragnarok: The New World"
                      className="h-10 w-auto object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#F5F3EE] truncate">
                        Ragnarok: The New World
                      </div>
                      <div className="text-[11px] font-mono text-[#E5A93C] truncate">
                        {t.steamFreeLabel}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-[#D5DAE3] mb-2">
                      <span>{t.steamInstallLabel}</span>
                      <span className="font-mono tabular-nums text-[#E5A93C]">100%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#090B10] overflow-hidden border border-white/10">
                      <div className="h-full w-full bg-[#E5A93C]" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#A9B1C2]">
                    <Download className="w-4 h-4 text-[#E5A93C] shrink-0" />
                    <span>{activeStep.visualCaption}</span>
                  </div>
                </div>
              )}

              {activeStep.id === 'play-crossplay' && (
                <div className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="bg-[#0F131C]/95 border border-[#E5A93C]/50 rounded-xl p-5 shadow-2xl">
                    <Monitor className="w-6 h-6 text-[#E5A93C] mb-3" />
                    <div className="font-display text-base font-bold text-[#F5F3EE]">
                      {t.pcPlatformLabel}
                    </div>
                    <p className="mt-1 text-xs text-[#A9B1C2]">
                      Steam · Keyboard & Mouse
                    </p>
                  </div>
                  <div className="bg-[#0F131C]/95 border border-[#E5A93C]/50 rounded-xl p-5 shadow-2xl">
                    <Smartphone className="w-6 h-6 text-[#E5A93C] mb-3" />
                    <div className="font-display text-base font-bold text-[#F5F3EE]">
                      {t.mobilePlatformLabel}
                    </div>
                    <p className="mt-1 text-xs text-[#A9B1C2]">
                      {t.crossplaySyncLabel}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Step Caption + Next/Prev Flow Controls */}
            <div className="relative z-10 p-5 sm:p-7 border-t border-white/10 bg-[#090B10]/70 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#D5DAE3]">
                {activeStep.visualCaption}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + t.steps.length) % t.steps.length)
                  }
                  className="px-3.5 py-2 rounded-lg bg-[#141925] hover:bg-[#1C2333] text-[#D5DAE3] border border-white/10 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  ← {t.steps[(activeIndex - 1 + t.steps.length) % t.steps.length].number}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % t.steps.length)}
                  className="px-4 py-2 rounded-lg bg-[#E5A93C] hover:bg-[#F2C15A] text-[#090B10] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.steps[(activeIndex + 1) % t.steps.length].number} →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
