import { useState } from 'react';
import { OFFICIAL_STREAMS, PLAYABLE_CLASSES, POSTER_ASSETS } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { OfficialVideoSurface } from './OfficialVideoSurface';

interface CustomizationSectionProps {
  lang: LangCode;
}

export function CustomizationSection({ lang }: CustomizationSectionProps) {
  const [selectedClassId, setSelectedClassId] = useState(PLAYABLE_CLASSES[0].id);

  const t = TRANSLATIONS[lang].customization;
  const activeClass =
    PLAYABLE_CLASSES.find((cls) => cls.id === selectedClassId) ?? PLAYABLE_CLASSES[0];
  const activeClassCopy = t.classes[activeClass.id] ?? {
    name: activeClass.name,
    role: activeClass.role,
    weapon: activeClass.weapon,
    highlight: activeClass.highlight,
  };

  return (
    <section id="customization" className="py-16 sm:py-28 bg-[#090B10]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <div className="text-xs font-medium text-[#E5A93C] tracking-wide mb-3">
            {t.kicker}
          </div>
          <h2 className="font-display font-bold text-[#F5F3EE] leading-tight text-balance text-center text-[28.6px]">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Compact Class & Style Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#0F131C] border border-white/10 rounded-xl p-5 order-2 lg:order-1">
            <div>
              <div className="grid grid-cols-2 gap-2">
                {PLAYABLE_CLASSES.map((cls) => {
                  const selected = cls.id === selectedClassId;
                  const clsCopy = t.classes[cls.id] ?? cls;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setSelectedClassId(cls.id)}
                      className={`px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#171E2C] border-[#E5A93C]/70 text-[#F5F3EE]'
                          : 'bg-[#090B10] border-white/10 text-[#A9B1C2] hover:text-[#F5F3EE]'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-semibold">{clsCopy.name}</div>
                      <div className="text-[11px] text-[#7C8598] truncate">{clsCopy.weapon}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="text-xs text-[#E5A93C] mb-1">
                  {activeClassCopy.role} · {activeClassCopy.weapon}
                </div>
                <h3 className="font-display text-lg font-bold text-[#F5F3EE]">
                  {activeClassCopy.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#D5DAE3]">
                  {activeClassCopy.highlight}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-[#A9B1C2]">
              {t.footerNote}
            </div>
          </div>

          {/* 67% Visual Customization & Class Showcase Video */}
          <div className="lg:col-span-8 relative h-[440px] sm:h-[540px] lg:h-[620px] rounded-xl overflow-hidden border border-white/10 bg-[#0F131C] order-1 lg:order-2">
            <OfficialVideoSurface
              mp4Url={activeClass.mp4Url}
              hlsUrl={OFFICIAL_STREAMS.pvTrailerHls}
              posterUrl={POSTER_ASSETS.customization}
              title={`Ragnarok: The New World — ${activeClassCopy.name}`}
              seekSeconds={activeClass.seekSeconds}
              showControls={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
