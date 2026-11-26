/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CREATIVE_ANGLES, CreativeAngle } from './data/gameContent';
import { LangCode } from './data/translations';
import { trackEvent } from './utils/tracking';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { GameExperienceSection } from './components/GameExperienceSection';
import { OpenWorldSection } from './components/OpenWorldSection';
import { MvpCombatSection } from './components/MvpCombatSection';
import { CustomizationSection } from './components/CustomizationSection';
import { PlayerBenefitsAndCtaSection } from './components/PlayerBenefitsAndCtaSection';
import { SocialProofSection } from './components/SocialProofSection';
import { PlayerReviewsSection } from './components/PlayerReviewsSection';
import { ObjectionsSection } from './components/ObjectionsSection';
import { PlayJourneySection } from './components/PlayJourneySection';
import { FinalCtaSection } from './components/FinalCtaSection';

export default function App() {
  const [angleId, setAngleId] = useState<CreativeAngle['id']>('veteran');
  const [lang, setLang] = useState<LangCode>('en');

  const activeAngle =
    CREATIVE_ANGLES.find((angle) => angle.id === angleId) ?? CREATIVE_ANGLES[0];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      trackEvent('PAGE VIEW', { lang, angle: angleId });
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F5F3EE] overflow-x-hidden">
      <Header lang={lang} onChangeLang={setLang} />

      <main>
        <HeroSection
          activeAngle={activeAngle}
          onSelectAngle={setAngleId}
          lang={lang}
        />

        <GameExperienceSection lang={lang} />
        <OpenWorldSection lang={lang} />
        <MvpCombatSection lang={lang} />
        <CustomizationSection lang={lang} />
        <PlayerBenefitsAndCtaSection activeAngle={activeAngle} lang={lang} />
        <SocialProofSection lang={lang} />
        <PlayerReviewsSection lang={lang} />
        <ObjectionsSection lang={lang} />
        <PlayJourneySection lang={lang} />
        <FinalCtaSection activeAngle={activeAngle} lang={lang} />
      </main>
    </div>
  );
}
