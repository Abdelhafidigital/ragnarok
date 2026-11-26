import { useState } from 'react';
import { OFFICIAL_STREAMS, POSTER_ASSETS, TRAVERSAL_MODES } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { OfficialVideoSurface } from './OfficialVideoSurface';

interface OpenWorldSectionProps {
  lang: LangCode;
}

export function OpenWorldSection({ lang }: OpenWorldSectionProps) {
  const [activeModeId, setActiveModeId] = useState<'climb' | 'swim' | 'fly'>('climb');

  const t = TRANSLATIONS[lang].openWorld;
  const activeMode =
    TRAVERSAL_MODES.find((item) => item.id === activeModeId) ?? TRAVERSAL_MODES[0];
  const activeModeCopy =
    t.modes.find((item) => item.id === activeModeId) ?? t.modes[0];

  return (
    <section id="open-world" className="py-14 sm:py-24 bg-[#090B10]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <h2
            className="font-display font-bold text-[#F5F3EE] leading-tight text-balance text-center"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.1rem)' }}
          >
            {t.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#D5DAE3]">{t.subtitle}</p>
        </div>

        {/* Full-Width Widescreen Environment Video */}
        <div className="relative w-full h-[440px] sm:h-[540px] lg:h-[640px] rounded-xl overflow-hidden border border-white/10 bg-[#0F131C]">
          <OfficialVideoSurface
            mp4Url={activeMode.mp4Url}
            hlsUrl={OFFICIAL_STREAMS.openWorldTrailerHls}
            posterUrl={POSTER_ASSETS.openWorld}
            title={`Ragnarok: The New World — ${activeModeCopy.region} (${activeModeCopy.label})`}
            seekSeconds={activeMode.seekSeconds}
            showControls={true}
          />
        </div>

        {/* Minimal 3-Tab Traversal Bar */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TRAVERSAL_MODES.map((mode) => {
            const selected = mode.id === activeModeId;
            const modeCopy =
              t.modes.find((item) => item.id === mode.id) ?? t.modes[0];
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveModeId(mode.id)}
                className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#141925] border-[#E5A93C]/60'
                    : 'bg-[#0F131C] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm sm:text-base font-bold text-[#F5F3EE]">
                    {modeCopy.label}
                  </span>
                  <span className="text-xs text-[#E5A93C]">{modeCopy.region}</span>
                </div>
                <div className="mt-1 text-xs text-[#A9B1C2]">{modeCopy.description}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
