export interface VideoAsset {
  id: string;
  title: string;
  sourceLabel: string;
  mp4Url: string;
  hlsUrl?: string;
  posterUrl: string;
  startSeconds?: number;
}

export interface CreativeAngle {
  id: 'veteran' | 'explorer' | 'collector';
  label: string;
  kicker: string;
  headline: string;
  subheadline: string;
  ctaContext: string;
  ctaAction: string;
}

export interface ExperienceStage {
  id: string;
  stepNumber: string;
  verb: string;
  overlayHeadline: string;
  overlaySubline: string;
  seekSeconds: number;
  mp4Url: string;
  clipTitle: string;
}

export interface TraversalMode {
  id: 'climb' | 'swim' | 'fly';
  label: string;
  region: string;
  description: string;
  seekSeconds: number;
  mp4Url: string;
}

export interface CombatAct {
  id: 'encounter' | 'ride';
  headline: string;
  subheadline: string;
  sequence: string[];
  description: string;
  mp4Url: string;
  clipLabel: string;
  seekSeconds: number;
}

export interface PlayableClass {
  id: string;
  name: string;
  role: string;
  weapon: string;
  highlight: string;
  mp4Url: string;
  seekSeconds: number;
}

export interface PlayerBenefit {
  id: string;
  feature: string;
  playerImpact: string;
  imageUrl: string;
}

export const POSTER_ASSETS = {
  hero: './assets/images/hero-midgard-poster.jpg',
  experience: './assets/images/experience-showcase-poster.jpg',
  openWorld: './assets/images/open-world-poster.jpg',
  mvpCombat: './assets/images/mvp-combat-poster.jpg',
  customization: './assets/images/customization-wardrobe-poster.jpg',
} as const;

export const LOCAL_VIDEOS = {
  hero: './assets/videos/hero-gameplay.mp4',
  experience: './assets/videos/experience-showcase.mp4',
  openWorld: './assets/videos/open-world-exploration.mp4',
  mvpCombat: './assets/videos/mvp-combat.mp4',
  customization: './assets/videos/character-customization.mp4',
} as const;

export const LOCAL_AUDIO = {
  midgardTheme: './assets/audio/midgard-theme.mp3',
} as const;

export const HERO_MUSIC_URL = LOCAL_AUDIO.midgardTheme;

export const OFFICIAL_STREAMS = {
  openWorldTrailerHls:
    'https://video.akamai.steamstatic.com/store_trailers/4212480/247566644/93bac4cbb55c38157a6c4cb203ad9eb1768803c5/1775620731/hls_264_master.m3u8?t=1776247405',
  pvTrailerHls:
    'https://video.akamai.steamstatic.com/store_trailers/4212480/39565784/97b667e6e8026376064390ed81cf54163913fbd8/1787307582/hls_264_master.m3u8?t=1787308459',
} as const;

export function getInstallOfferUrl(_ctaSource?: string): string {
  if (typeof document !== 'undefined') {
    const candidates = [
      document.getElementById('afbooster-offer-link'),
      ...Array.from(document.querySelectorAll('a[data-afbooster-cta]')),
    ];
    for (const anchor of candidates) {
      const resolved = anchor?.getAttribute('href');
      if (resolved && resolved !== '#go2offer#' && !resolved.startsWith('#')) {
        return resolved;
      }
    }
  }
  return '#go2offer#';
}

export const HERO_VIDEO: VideoAsset = {
  id: 'hero-gameplay',
  title: 'Ragnarok: The New World — Official Open-World Gameplay Trailer',
  sourceLabel: 'Official Gameplay · Gravity Game Vision Ltd',
  mp4Url: LOCAL_VIDEOS.hero,
  hlsUrl: OFFICIAL_STREAMS.openWorldTrailerHls,
  posterUrl: POSTER_ASSETS.hero,
  startSeconds: 0,
};

export const FINAL_CTA_VIDEO: VideoAsset = {
  id: 'cta-gameplay',
  title: 'Ragnarok: The New World — Launch Showcase',
  sourceLabel: 'Official Trailer · Gravity Game Vision Ltd',
  mp4Url: LOCAL_VIDEOS.experience,
  hlsUrl: OFFICIAL_STREAMS.pvTrailerHls,
  posterUrl: POSTER_ASSETS.hero,
  startSeconds: 0,
};

export const CREATIVE_ANGLES: CreativeAngle[] = [
  {
    id: 'veteran',
    label: 'Returning Veteran',
    kicker: 'Free-to-Play · Open World · PC & Mobile',
    headline: 'Midgard Remembers You',
    subheadline: 'Porings, Prontera & MVP hunts rebuilt in 3D with free skill resets.',
    ctaContext: 'Return to Midgard',
    ctaAction: 'Play Free Now',
  },
  {
    id: 'explorer',
    label: 'Open-World Explorer',
    kicker: '8 Classes · 1 Hero · Manual + Offline',
    headline: 'One Hero. All 8 Classes.',
    subheadline: 'Climb, swim, and glide across Midgard—shapeshift with the new Druid.',
    ctaContext: 'Choose Your Class',
    ctaAction: 'Play Free Now',
  },
  {
    id: 'collector',
    label: 'Social Collector',
    kicker: '100+ Looks · MVP Mounts · 5-Player Squads',
    headline: 'Give Midgard Your Style',
    subheadline: 'Dye outfits, tame boss mounts, and roam with guilds and couples.',
    ctaContext: 'Create Your Hero',
    ctaAction: 'Play Free Now',
  },
];

export const EXPERIENCE_STAGES: ExperienceStage[] = [
  {
    id: 'explore',
    stepNumber: '01',
    verb: 'Explore',
    overlayHeadline: 'EXPLORE MIDGARD',
    overlaySubline: 'Seamless 3D continents from Prontera to Glast Heim',
    seekSeconds: 0,
    mp4Url: LOCAL_VIDEOS.experience,
    clipTitle: 'Explore Midgard',
  },
  {
    id: 'fight',
    stepNumber: '02',
    verb: 'Fight',
    overlayHeadline: 'BATTLE POWERFUL ENEMIES',
    overlaySubline: 'Switch 8 classes freely · Real-time squad combat',
    seekSeconds: 0,
    mp4Url: LOCAL_VIDEOS.mvpCombat,
    clipTitle: 'Battle Powerful Enemies',
  },
  {
    id: 'discover',
    stepNumber: '03',
    verb: 'Discover',
    overlayHeadline: 'UNCOVER HIDDEN SECRETS',
    overlaySubline: 'Classic Porings, relics & roaming field MVPs',
    seekSeconds: 0,
    mp4Url: LOCAL_VIDEOS.openWorld,
    clipTitle: 'Uncover Hidden Secrets',
  },
  {
    id: 'customize',
    stepNumber: '04',
    verb: 'Customize',
    overlayHeadline: 'BUILD YOUR OWN ADVENTURE',
    overlaySubline: '100+ looks, dyes, weapon transmogs & pets',
    seekSeconds: 0,
    mp4Url: LOCAL_VIDEOS.customization,
    clipTitle: 'Build Your Own Adventure',
  },
  {
    id: 'connect',
    stepNumber: '05',
    verb: 'Connect',
    overlayHeadline: 'PLAY WITH OTHERS',
    overlaySubline: 'Guilds, 5-player parties, couple teleport & market',
    seekSeconds: 4,
    mp4Url: LOCAL_VIDEOS.hero,
    clipTitle: 'Play With Others',
  },
];

export const PLAYER_BENEFITS: PlayerBenefit[] = [
  {
    id: 'class-freedom',
    feature: '8 Classes + Free Resets',
    playerImpact: 'Experiment freely on 1 hero',
    imageUrl: './assets/images/benefit-classes.jpg',
  },
  {
    id: 'mvp-mounts',
    feature: 'MVP Boss Taming',
    playerImpact: 'Ride the legends you defeat',
    imageUrl: './assets/images/benefit-mvp-mounts.jpg',
  },
  {
    id: 'offline-rhythm',
    feature: 'Offline Resource Gains',
    playerImpact: 'Progress even when busy',
    imageUrl: './assets/images/benefit-offline.jpg',
  },
  {
    id: 'self-expression',
    feature: '100+ Looks, Dyes & Pets',
    playerImpact: 'Stand out in every squad',
    imageUrl: './assets/images/benefit-looks.jpg',
  },
  {
    id: 'social-levers',
    feature: 'Guilds, Couples & Market',
    playerImpact: '5-player coop & open trade',
    imageUrl: './assets/images/benefit-social.jpg',
  },
];

export const TRAVERSAL_MODES: TraversalMode[] = [
  {
    id: 'climb',
    label: 'Climb Peaks',
    region: 'Mount Mjolnir',
    description: 'Scale granite cliffs manually.',
    seekSeconds: 0,
    mp4Url: LOCAL_VIDEOS.openWorld,
  },
  {
    id: 'swim',
    label: 'Swim Waters',
    region: 'Byalan Coast',
    description: 'Dive across crystal estuaries.',
    seekSeconds: 4,
    mp4Url: LOCAL_VIDEOS.openWorld,
  },
  {
    id: 'fly',
    label: 'Glide Horizons',
    region: 'Prontera Valley',
    description: 'Soar cleanly with zero loading.',
    seekSeconds: 6,
    mp4Url: LOCAL_VIDEOS.hero,
  },
];

export const COMBAT_ACTS: CombatAct[] = [
  {
    id: 'encounter',
    headline: 'FACE THE LEGENDS OF MIDGARD',
    subheadline: '5-Player Squad → Encounter → Combat → MVP → Victory',
    sequence: ['Encounter', 'Combat', 'MVP Boss', 'Victory'],
    description: 'Team up in 5-player squads and reset builds free before any boss hunt.',
    mp4Url: LOCAL_VIDEOS.mvpCombat,
    clipLabel: 'Combat & MVP Showcase',
    seekSeconds: 0,
  },
  {
    id: 'ride',
    headline: 'DEFEAT THEM. RIDE THEM.',
    subheadline: 'Turn Midgard’s bosses into your mounts',
    sequence: ['Defeat MVP', 'Tame Boss', 'Wardrobe Vehicle', 'Ride Midgard'],
    description: 'Capture fallen MVPs like Mysteltainn and summon them straight from your Wardrobe.',
    mp4Url: LOCAL_VIDEOS.mvpCombat,
    clipLabel: 'MVP Mount Showcase',
    seekSeconds: 5,
  },
];

export const PLAYABLE_CLASSES: PlayableClass[] = [
  {
    id: 'druid',
    name: 'Druid',
    role: 'Shapeshifter',
    weapon: 'Staff & Claws',
    highlight: 'Shifts between Werewolf, Wereraptor & Arcanist.',
    mp4Url: LOCAL_VIDEOS.customization,
    seekSeconds: 0,
  },
  {
    id: 'swordman',
    name: 'Swordman',
    role: 'Vanguard Tank',
    weapon: 'Greatsword',
    highlight: 'Holds boss aggro with heavy parries & charges.',
    mp4Url: LOCAL_VIDEOS.mvpCombat,
    seekSeconds: 2,
  },
  {
    id: 'mage',
    name: 'Mage',
    role: 'Elementalist',
    weapon: 'Arcane Rod',
    highlight: 'Unleashes fire, frost & lightning AoE bursts.',
    mp4Url: LOCAL_VIDEOS.experience,
    seekSeconds: 4,
  },
  {
    id: 'archer',
    name: 'Archer',
    role: 'Marksman',
    weapon: 'Longbow',
    highlight: 'Kites MVPs at range with arrow rain & falcons.',
    mp4Url: LOCAL_VIDEOS.openWorld,
    seekSeconds: 2,
  },
  {
    id: 'gunslinger',
    name: 'Gunslinger',
    role: 'Outlaw',
    weapon: 'Dual Pistols',
    highlight: 'Rapid-fire combos + signature motorcycle mount.',
    mp4Url: LOCAL_VIDEOS.customization,
    seekSeconds: 4,
  },
  {
    id: 'acolyte',
    name: 'Acolyte',
    role: 'Support',
    weapon: 'Mace & Tome',
    highlight: 'Sustains 5-player squads with buffs & wards.',
    mp4Url: LOCAL_VIDEOS.experience,
    seekSeconds: 8,
  },
  {
    id: 'thief',
    name: 'Thief',
    role: 'Assassin',
    weapon: 'Twin Daggers',
    highlight: 'Stealth dashes, venom blades & critical hits.',
    mp4Url: LOCAL_VIDEOS.customization,
    seekSeconds: 7,
  },
  {
    id: 'merchant',
    name: 'Merchant',
    role: 'Artisan',
    weapon: 'War Axe & Cart',
    highlight: 'Forging, cart smash & Auction House trading.',
    mp4Url: LOCAL_VIDEOS.hero,
    seekSeconds: 6,
  },
];

export const STEAM_REVIEW_SUMMARY = {
  positivePercent: '33%',
  totalReviews: '1,216',
  period: 'Jul–Nov 2026 · Live Steam Ratio',
  praisedPoints: [
    {
      label: 'Free skill resets & single-hero class switching',
      imageUrl: './assets/images/benefit-classes.jpg',
    },
    {
      label: '100+ wardrobe looks, dyes & pets',
      imageUrl: './assets/images/benefit-looks.jpg',
    },
    {
      label: 'PC & mobile crossplay sync',
      imageUrl: './assets/images/review-crossplay.jpg',
    },
    {
      label: '3D Midgard visuals, soundtrack & nostalgia',
      imageUrl: './assets/images/review-world3d.jpg',
    },
    {
      label: 'New Druid class & MVP mounts',
      imageUrl: './assets/images/review-druid.jpg',
    },
  ],
  bestFor: 'RO fans, cosmetic collectors & casual cross-play squads.',
};

export const PLAYER_REVIEW_MEDIA: Record<
  string,
  { avatarUrl: string; bannerUrl: string }
> = {
  snuke: {
    avatarUrl: './assets/images/avatar-snuke.jpg',
    bannerUrl: './assets/images/benefit-classes.jpg',
  },
  denss: {
    avatarUrl: './assets/images/avatar-denss.jpg',
    bannerUrl: './assets/images/review-crossplay.jpg',
  },
  zenin: {
    avatarUrl: './assets/images/avatar-zenin.jpg',
    bannerUrl: './assets/images/benefit-mvp-mounts.jpg',
  },
  lictertan: {
    avatarUrl: './assets/images/avatar-lictertan.jpg',
    bannerUrl: './assets/images/review-world3d.jpg',
  },
  sojj: {
    avatarUrl: './assets/images/avatar-sojj.jpg',
    bannerUrl: './assets/images/review-druid.jpg',
  },
  jed: {
    avatarUrl: './assets/images/avatar-jed.jpg',
    bannerUrl: './assets/images/benefit-looks.jpg',
  },
  miexits: {
    avatarUrl: './assets/images/avatar-zenin.jpg',
    bannerUrl: './assets/images/review-sea-world.jpg',
  },
};

export const OBJECTION_VISUAL_MEDIA: Record<string, string> = {
  'real-ro': './assets/images/review-crossplay.jpg',
  autoplay: './assets/images/open-world-poster.jpg',
  'p2w-disclosure': './assets/images/benefit-classes.jpg',
  'regions-latency': './assets/images/review-sea-world.jpg',
};
