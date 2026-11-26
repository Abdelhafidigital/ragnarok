import { useState } from 'react';
import { MonitorSmartphone, Scale, ShieldCheck, Wifi } from 'lucide-react';
import { OBJECTION_VISUAL_MEDIA } from '../data/gameContent';
import { LangCode, TRANSLATIONS } from '../data/translations';

interface ObjectionsSectionProps {
  lang: LangCode;
}

const OBJECTION_ICONS = {
  'real-ro': MonitorSmartphone,
  autoplay: ShieldCheck,
  'p2w-disclosure': Scale,
  'regions-latency': Wifi,
} as const;

export function ObjectionsSection({ lang }: ObjectionsSectionProps) {
  const t = TRANSLATIONS[lang].objections;
  const [selectedId, setSelectedId] = useState<string>(t.items[0].id);

  const activeItem = t.items.find((item) => item.id === selectedId) ?? t.items[0];
  const activeImage =
    OBJECTION_VISUAL_MEDIA[activeItem.id] ?? './assets/images/review-crossplay.jpg';
  const ActiveIcon =
    OBJECTION_ICONS[activeItem.id as keyof typeof OBJECTION_ICONS] ?? ShieldCheck;

  return (
    <section
      id="objections"
      className="py-14 sm:py-20 bg-[#090B10] border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="text-xs font-medium text-[#E5A93C] mb-2">{t.eyebrow}</div>
          <h2
            className="font-display font-bold text-[#F5F3EE] leading-tight text-balance"
            style={{ fontSize: 'clamp(1.65rem, 3vw, 2.45rem)' }}
          >
            {t.title}
          </h2>
        </div>

        {/* Visual Split Showcase on Desktop + Visual Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Large Visual Answer Stage */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden border border-white/10 bg-[#0F131C] flex items-end">
            <img
              src={activeImage}
              alt={activeItem.question}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/70 to-[#090B10]/15"
            />
            <div className="relative z-10 p-5 sm:p-8 w-full">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5A93C] mb-2">
                <ActiveIcon className="w-4 h-4" />
                <span>{activeItem.tag}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EE] leading-snug">
                {activeItem.question}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#D5DAE3] leading-relaxed max-w-2xl">
                {activeItem.answer}
              </p>
            </div>
          </div>

          {/* 4 Visual Thumbnail Selector Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {t.items.map((item) => {
              const selected = item.id === activeItem.id;
              const thumbUrl =
                OBJECTION_VISUAL_MEDIA[item.id] ?? './assets/images/review-crossplay.jpg';
              const IconComponent =
                OBJECTION_ICONS[item.id as keyof typeof OBJECTION_ICONS] ?? ShieldCheck;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={selected}
                  className={`relative h-[165px] sm:h-[182px] rounded-xl overflow-hidden border text-left transition-all cursor-pointer group ${
                    selected
                      ? 'border-[#E5A93C] ring-1 ring-[#E5A93C]/50'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img
                    src={thumbUrl}
                    alt={item.question}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-colors ${
                      selected
                        ? 'bg-gradient-to-t from-[#090B10] via-[#090B10]/70 to-[#090B10]/20'
                        : 'bg-gradient-to-t from-[#090B10] via-[#090B10]/75 to-[#090B10]/35'
                    }`}
                  />
                  <div className="relative z-10 h-full p-4 flex flex-col justify-end">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E5A93C] mb-1">
                      <IconComponent className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.tag}</span>
                    </div>
                    <div className="font-display text-sm font-bold text-[#F5F3EE] leading-snug">
                      {item.question}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
