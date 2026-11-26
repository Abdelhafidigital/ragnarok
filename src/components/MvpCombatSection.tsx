import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COMBAT_ACTS, OFFICIAL_STREAMS, POSTER_ASSETS } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { OfficialVideoSurface } from './OfficialVideoSurface';

interface MvpCombatSectionProps {
  lang: LangCode;
}

export function MvpCombatSection({ lang }: MvpCombatSectionProps) {
  const [actIndex, setActIndex] = useState<0 | 1>(0);

  const t = TRANSLATIONS[lang].mvpCombat;
  const currentAct = COMBAT_ACTS[actIndex];
  const actCopy = t.acts[actIndex] ?? t.acts[0];

  return (
    <section id="mvp-combat" className="py-14 sm:py-24 bg-[#0F131C] border-y border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-medium text-[#E5A93C] mb-2">
              {actCopy.subheadline}
            </div>
            <AnimatePresence mode="wait">
              <motion.h2
                key={`${currentAct.id}-${lang}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[#F5F3EE] leading-tight text-balance text-center"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.1rem)' }}
              >
                {actCopy.headline}
              </motion.h2>
            </AnimatePresence>
          </div>

          <div
            role="tablist"
            aria-label="Combat progression phase"
            className="inline-flex items-center p-1 rounded-lg bg-[#090B10] border border-white/10 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={actIndex === 0}
              onClick={() => setActIndex(0)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                actIndex === 0
                  ? 'bg-[#E5A93C] text-[#090B10]'
                  : 'text-[#A9B1C2] hover:text-[#F5F3EE]'
              }`}
            >
              {t.tab01}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={actIndex === 1}
              onClick={() => setActIndex(1)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                actIndex === 1
                  ? 'bg-[#E5A93C] text-[#090B10]'
                  : 'text-[#A9B1C2] hover:text-[#F5F3EE]'
              }`}
            >
              {t.tab02}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-9 relative h-[440px] sm:h-[540px] lg:h-[620px] rounded-xl overflow-hidden border border-white/10 bg-[#090B10]">
            <OfficialVideoSurface
              mp4Url={currentAct.mp4Url}
              hlsUrl={OFFICIAL_STREAMS.pvTrailerHls}
              posterUrl={POSTER_ASSETS.mvpCombat}
              title={actCopy.clipLabel}
              seekSeconds={currentAct.seekSeconds}
              showControls={true}
            />
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between bg-[#090B10] border border-white/10 rounded-xl p-5">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#E5A93C] mb-3">
                {actCopy.sequence.map((step, i) => (
                  <span key={step} className="inline-flex items-center gap-1.5">
                    <span>{step}</span>
                    {i < actCopy.sequence.length - 1 && (
                      <span aria-hidden="true" className="text-[#5A6275]">→</span>
                    )}
                  </span>
                ))}
              </div>

              <p className="text-sm text-[#D5DAE3] leading-snug">{actCopy.description}</p>

              <button
                type="button"
                onClick={() => setActIndex(actIndex === 0 ? 1 : 0)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:text-[#F2C15A] cursor-pointer"
              >
                <span>{actIndex === 0 ? t.nextLabel : t.backLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                {t.mounts.map((mount) => (
                  <div
                    key={mount.name}
                    className="flex items-center justify-between gap-2 text-xs py-1 border-b border-white/5 last:border-b-0"
                  >
                    <span className="font-semibold text-[#F5F3EE]">{mount.name}</span>
                    <span className="text-[#7C8598]">{mount.source}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
