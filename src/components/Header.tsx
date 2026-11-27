import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { getInstallOfferUrl } from '../data/gameContent';
import { LangCode, STEAM_LANGUAGES, TRANSLATIONS } from '../data/translations';
import { trackEvent } from '../utils/tracking';

interface HeaderProps {
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
}

const COMPACT_HEADER_CTA: Record<LangCode, string> = {
  en: 'Play Free',
  id: 'Main Gratis',
  'zh-CN': '立即免费游玩',
  th: 'เล่นฟรีตอนนี้',
  fil: 'Maglaro Libre',
};

export function Header({ lang, onChangeLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const t = TRANSLATIONS[lang].nav;
  const fullCtaLabel = TRANSLATIONS[lang].angles.veteran.ctaAction;
  const compactCtaLabel = COMPACT_HEADER_CTA[lang];
  const ctaHref = getInstallOfferUrl('cta_00_header');
  const activeLanguage =
    STEAM_LANGUAGES.find((item) => item.code === lang) ?? STEAM_LANGUAGES[0];

  const navLinks = [
    { label: t.experience, href: '#experience' },
    { label: t.openWorld, href: '#open-world' },
    { label: t.mvpCombat, href: '#mvp-combat' },
    { label: t.reviews, href: '#reviews' },
    { label: t.playerVoices, href: '#player-reviews' },
  ];

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectLanguage = (code: LangCode) => {
    onChangeLang(code);
    setLangOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 sm:h-[72px] bg-[#090B10]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1360px] mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-6">
        <a
          href="#hero"
          aria-label="Ragnarok: The New World"
          className="inline-flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#E5A93C]"
        >
          <img
            src="./assets/images/ragnarok-logo.png"
            alt="Ragnarok: The New World"
            className="h-[46px] sm:h-[60px] w-auto object-contain select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#A9B1C2]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#F5F3EE] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#E5A93C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Minimal-Friction Steam Language Switcher (EN, ID, zh-CN, TH, FIL) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.languageLabel}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg bg-[#141925] hover:bg-[#1C2333] text-[#F5F3EE] border border-white/15 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5A93C]"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5A93C]" />
              <span>{activeLanguage.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#A9B1C2] transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.languageLabel}
                className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0F131C] border border-white/15 shadow-2xl p-1.5 z-50"
              >
                {STEAM_LANGUAGES.map((option) => {
                  const selected = option.code === lang;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleSelectLanguage(option.code)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#E5A93C] text-[#090B10] font-semibold'
                          : 'text-[#D5DAE3] hover:bg-[#141925] hover:text-[#F5F3EE]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[11px] opacity-80">
                          {option.code}
                        </span>
                        <span>{option.nativeName}</span>
                      </span>
                      {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Top-Right Menu CTA beside Language Selector */}
          <a
            href={ctaHref}
            data-afbooster-cta="header"
            target={ctaHref.startsWith('http') ? '_blank' : undefined}
            rel={ctaHref.startsWith('http') ? 'noreferrer' : undefined}
            role="button"
            onClick={() => trackEvent('CTA HEADER', { lang })}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-lg bg-[#E5A93C] hover:bg-[#F2C15A] text-[#090B10] text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(229,169,60,0.28)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            <span className="sm:hidden">{compactCtaLabel}</span>
            <span className="hidden sm:inline">{fullCtaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#141925] text-[#F5F3EE] border border-white/10 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#0F131C] border-b border-white/10 px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-3 rounded-lg text-sm font-medium text-[#D5DAE3] hover:bg-[#141925] hover:text-[#F5F3EE]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
