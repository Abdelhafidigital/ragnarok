import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  EXPERIENCE_STAGES,
  OFFICIAL_STREAMS,
  POSTER_ASSETS,
} from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';
import { OfficialVideoSurface } from './OfficialVideoSurface';

interface GameExperienceSectionProps {
  lang: LangCode;
}

export function GameExperienceSection({ lang }: GameExperienceSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  const t = TRANSLATIONS[lang].experience;
  const activeStage = EXPERIENCE_STAGES[activeIndex];
  const activeStageCopy = t.stages[activeIndex] ?? t.stages[0];

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EXPERIENCE_STAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoAdvance]);

  const handleSelectStage = (index: number) => {
    setAutoAdvance(false);
    setActiveIndex(index);
  };

  return (
    <section id="experience" className="py-14 sm:py-24 bg-[#090B10]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="text-xs font-medium text-[#E5A93C] mb-2 text-center">
            {t.eyebrow}
          </div>
          <h2
            className="font-display font-bold text-[#F5F3EE] leading-tight text-balance text-center"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
          >
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-9 relative h-[440px] sm:h-[540px] lg:h-[620px] rounded-xl overflow-hidden border border-white/10 bg-[#0F131C]">
            <OfficialVideoSurface
              mp4Url={activeStage.mp4Url}
              hlsUrl={OFFICIAL_STREAMS.pvTrailerHls}
              posterUrl={POSTER_ASSETS.experience}
              title={`Ragnarok: The New World — ${activeStageCopy.clipTitle}`}
              seekSeconds={activeStage.seekSeconds}
              showControls={true}
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090B10]/95 via-[#090B10]/55 to-transparent pointer-events-none z-20"
            />

            <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-8 pr-20 sm:pr-24 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStage.id}-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="text-xs font-mono tabular-nums text-[#E5A93C] mb-1">
                    {activeStage.stepNumber} / 05 · {activeStageCopy.verb}
                  </div>
                  <div className="font-display text-lg sm:text-3xl font-bold tracking-tight text-[#F5F3EE]">
                    {activeStageCopy.overlayHeadline}
                  </div>
                  <p className="hidden sm:block mt-1 text-sm text-[#D5DAE3]">
                    {activeStageCopy.overlaySubline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-center bg-[#0F131C] border border-white/10 rounded-xl p-5">
            <div className="divide-y divide-white/10">
              {EXPERIENCE_STAGES.map((stage, index) => {
                const isActive = index === activeIndex;
                const stageCopy = t.stages[index] ?? t.stages[0];
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleSelectStage(index)}
                    className={`w-full text-left py-3.5 px-3 -mx-3 rounded-lg transition-colors cursor-pointer ${
                      isActive ? 'bg-[#171E2C]' : 'hover:bg-[#141925]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-[#E5A93C]' : 'text-[#7C8598]'
                          }`}
                        >
                          {stage.stepNumber}
                        </span>
                        <span
                          className={`text-sm font-semibold truncate ${
                            isActive ? 'text-[#F5F3EE]' : 'text-[#C4CAD6]'
                          }`}
                        >
                          {stageCopy.verb}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#E5A93C]' : 'text-[#5A6275]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
