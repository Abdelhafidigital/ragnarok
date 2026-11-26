export type LangCode = 'en' | 'id' | 'zh-CN' | 'th' | 'fil';

export interface LanguageOption {
  code: LangCode;
  shortLabel: string;
  nativeName: string;
}

export const STEAM_LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'id', shortLabel: 'ID', nativeName: 'Bahasa Indonesia' },
  { code: 'zh-CN', shortLabel: '中文', nativeName: '简体中文' },
  { code: 'th', shortLabel: 'TH', nativeName: 'ไทย' },
  { code: 'fil', shortLabel: 'FIL', nativeName: 'Filipino' },
];

export interface LocalizedContent {
  nav: {
    experience: string;
    openWorld: string;
    mvpCombat: string;
    reviews: string;
    playerVoices: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  angles: Record<
    'veteran' | 'explorer' | 'collector',
    {
      label: string;
      mobileLabel: string;
      kicker: string;
      headline: string;
      subheadline: string;
      ctaContext: string;
      ctaAction: string;
      midHeading: string;
      midContext: string;
      midAction: string;
      finalHeadline: string;
      finalContext: string;
      finalAction: string;
    }
  >;
  experience: {
    eyebrow: string;
    title: string;
    stages: {
      id: string;
      verb: string;
      overlayHeadline: string;
      overlaySubline: string;
      clipTitle: string;
    }[];
  };
  openWorld: {
    title: string;
    subtitle: string;
    modes: {
      id: 'climb' | 'swim' | 'fly';
      label: string;
      region: string;
      description: string;
    }[];
  };
  mvpCombat: {
    tab01: string;
    tab02: string;
    nextLabel: string;
    backLabel: string;
    acts: {
      id: 'encounter' | 'ride';
      headline: string;
      subheadline: string;
      sequence: string[];
      description: string;
      clipLabel: string;
    }[];
    mounts: {
      name: string;
      source: string;
    }[];
  };
  customization: {
    kicker: string;
    title: string;
    footerNote: string;
    classes: Record<
      string,
      {
        name: string;
        role: string;
        weapon: string;
        highlight: string;
      }
    >;
  };
  benefits: {
    id: string;
    feature: string;
    playerImpact: string;
  }[];
  socialProof: {
    period: string;
    ratioText: string;
    fitLabel: string;
    bestFor: string;
    praiseBadge: string;
    praisedLabels: string[];
  };
  playerReviews: {
    eyebrow: string;
    title: string;
    recommendedLabel: string;
    hoursSuffix: string;
    reviews: {
      id: string;
      author: string;
      hours: string;
      date: string;
      quote: string;
    }[];
  };
  objections: {
    eyebrow: string;
    title: string;
    items: {
      id: string;
      tag: string;
      question: string;
      answer: string;
    }[];
  };
  playJourney: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepPrefix: string;
    ctaPreviewLabel: string;
    steamCreateTitle: string;
    steamEmailLabel: string;
    steamButtonLabel: string;
    steamFreeLabel: string;
    steamInstallLabel: string;
    pcPlatformLabel: string;
    mobilePlatformLabel: string;
    crossplaySyncLabel: string;
    steps: {
      id: 'click-cta' | 'create-steam' | 'download-steam' | 'play-crossplay';
      number: string;
      title: string;
      shortLabel: string;
      description: string;
      visualCaption: string;
    }[];
  };
  finalCta: {
    eyebrow: string;
    footerPublisher: string;
    footerPlatforms: string;
  };
}

export const TRANSLATIONS: Record<LangCode, LocalizedContent> = {
  en: {
    nav: {
      experience: 'Experience',
      openWorld: 'Open World',
      mvpCombat: 'MVP Combat',
      reviews: 'Highlights',
      playerVoices: 'Reviews',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language',
    },
    angles: {
      veteran: {
        label: 'Returning Veteran',
        mobileLabel: 'Veteran',
        kicker: 'Free-to-Play · Open World · PC & Mobile',
        headline: 'Midgard Remembers You',
        subheadline: 'Porings, Prontera & MVP hunts rebuilt in 3D with free skill resets.',
        ctaContext: 'Return to Midgard',
        ctaAction: 'Play Free Now',
        midHeading: 'Tame Your First MVP and Ride Midgard',
        midContext: 'Tame Your First MVP',
        midAction: 'Play Free Now',
        finalHeadline: 'Your Old Home, Rebuilt in 3D',
        finalContext: 'Your Old Home, Rebuilt',
        finalAction: 'Play Free Now',
      },
      explorer: {
        label: 'Open-World Explorer',
        mobileLabel: 'Explorer',
        kicker: '8 Classes · 1 Hero · Manual + Offline',
        headline: 'One Hero. All 8 Classes.',
        subheadline: 'Climb, swim, and glide across Midgard—shapeshift with the new Druid.',
        ctaContext: 'Choose Your Class',
        ctaAction: 'Play Free Now',
        midHeading: 'Try All 8 Classes & Shapeshift With Druid',
        midContext: 'Try the Druid',
        midAction: 'Play Free Now',
        finalHeadline: 'One Hero. All 8 Classes.',
        finalContext: 'Forge Your Hero',
        finalAction: 'Play Free Now',
      },
      collector: {
        label: 'Social Collector',
        mobileLabel: 'Collector',
        kicker: '100+ Looks · MVP Mounts · 5-Player Squads',
        headline: 'Give Midgard Your Style',
        subheadline: 'Dye outfits, tame boss mounts, and roam with guilds and couples.',
        ctaContext: 'Create Your Hero',
        ctaAction: 'Play Free Now',
        midHeading: 'Dye Your Look & Join a 5-Player Squad',
        midContext: 'Dress Up & Ride',
        midAction: 'Play Free Now',
        finalHeadline: 'Bring Your Friends to Midgard',
        finalContext: 'Bring Your Friends',
        finalAction: 'Play Free Now',
      },
    },
    experience: {
      eyebrow: 'Explore → Fight → Discover → Customize → Connect',
      title: 'See How Midgard Actually Plays',
      stages: [
        {
          id: 'explore',
          verb: 'Explore',
          overlayHeadline: 'EXPLORE MIDGARD',
          overlaySubline: 'Seamless 3D continents from Prontera to Glast Heim',
          clipTitle: 'Explore Midgard',
        },
        {
          id: 'fight',
          verb: 'Fight',
          overlayHeadline: 'BATTLE POWERFUL ENEMIES',
          overlaySubline: 'Switch 8 classes freely · Real-time squad combat',
          clipTitle: 'Battle Powerful Enemies',
        },
        {
          id: 'discover',
          verb: 'Discover',
          overlayHeadline: 'UNCOVER HIDDEN SECRETS',
          overlaySubline: 'Classic Porings, relics & roaming field MVPs',
          clipTitle: 'Uncover Hidden Secrets',
        },
        {
          id: 'customize',
          verb: 'Customize',
          overlayHeadline: 'BUILD YOUR OWN ADVENTURE',
          overlaySubline: '100+ looks, dyes, weapon transmogs & pets',
          clipTitle: 'Build Your Own Adventure',
        },
        {
          id: 'connect',
          verb: 'Connect',
          overlayHeadline: 'PLAY WITH OTHERS',
          overlaySubline: 'Guilds, 5-player parties, couple teleport & market',
          clipTitle: 'Play With Others',
        },
      ],
    },
    openWorld: {
      title: 'A WORLD MADE TO BE EXPLORED',
      subtitle: 'Climb, swim and fly across Midgard and discover what lies beyond the next horizon.',
      modes: [
        {
          id: 'climb',
          label: 'Climb Peaks',
          region: 'Mount Mjolnir',
          description: 'Scale granite cliffs manually.',
        },
        {
          id: 'swim',
          label: 'Swim Waters',
          region: 'Byalan Coast',
          description: 'Dive across crystal estuaries.',
        },
        {
          id: 'fly',
          label: 'Glide Horizons',
          region: 'Prontera Valley',
          description: 'Soar cleanly with zero loading.',
        },
      ],
    },
    mvpCombat: {
      tab01: '01. Face Legends',
      tab02: '02. Defeat & Ride',
      nextLabel: 'Next: DEFEAT THEM. RIDE THEM.',
      backLabel: 'Back: FACE LEGENDS',
      acts: [
        {
          id: 'encounter',
          headline: 'FACE THE LEGENDS OF MIDGARD',
          subheadline: '5-Player Squad → Encounter → Combat → MVP → Victory',
          sequence: ['Encounter', 'Combat', 'MVP Boss', 'Victory'],
          description: 'Team up in 5-player squads and reset builds free before any boss hunt.',
          clipLabel: 'Combat & MVP Showcase',
        },
        {
          id: 'ride',
          headline: 'DEFEAT THEM. RIDE THEM.',
          subheadline: 'Turn Midgard’s bosses into your mounts',
          sequence: ['Defeat MVP', 'Tame Boss', 'Wardrobe Vehicle', 'Ride Midgard'],
          description: 'Capture fallen MVPs like Mysteltainn and summon them straight from your Wardrobe.',
          clipLabel: 'MVP Mount Showcase',
        },
      ],
      mounts: [
        { name: 'Mysteltainn', source: 'Field MVP Capture' },
        { name: 'Gunslinger Cycle', source: 'Job Vehicle' },
        { name: 'Wolf & Vadon', source: 'Achievement Mount' },
        { name: 'Starter Poring', source: 'Companion Mount' },
      ],
    },
    customization: {
      kicker: 'Character Identity · 8 Classes · 100+ Wardrobe Looks',
      title: 'MAKE YOUR ADVENTURER YOUR OWN',
      footerNote: '100+ wardrobe looks, dyes & free skill resets on one character.',
      classes: {
        druid: {
          name: 'Druid',
          role: 'Shapeshifter',
          weapon: 'Staff & Claws',
          highlight: 'Shifts between Werewolf, Wereraptor & Arcanist.',
        },
        swordman: {
          name: 'Swordman',
          role: 'Vanguard Tank',
          weapon: 'Greatsword',
          highlight: 'Holds boss aggro with heavy parries & charges.',
        },
        mage: {
          name: 'Mage',
          role: 'Elementalist',
          weapon: 'Arcane Rod',
          highlight: 'Unleashes fire, frost & lightning AoE bursts.',
        },
        archer: {
          name: 'Archer',
          role: 'Marksman',
          weapon: 'Longbow',
          highlight: 'Kites MVPs at range with arrow rain & falcons.',
        },
        gunslinger: {
          name: 'Gunslinger',
          role: 'Outlaw',
          weapon: 'Dual Pistols',
          highlight: 'Rapid-fire combos + signature motorcycle mount.',
        },
        acolyte: {
          name: 'Acolyte',
          role: 'Support',
          weapon: 'Mace & Tome',
          highlight: 'Sustains 5-player squads with buffs & wards.',
        },
        thief: {
          name: 'Thief',
          role: 'Assassin',
          weapon: 'Twin Daggers',
          highlight: 'Stealth dashes, venom blades & critical hits.',
        },
        merchant: {
          name: 'Merchant',
          role: 'Artisan',
          weapon: 'War Axe & Cart',
          highlight: 'Forging, cart smash & Auction House trading.',
        },
      },
    },
    benefits: [
      { id: 'class-freedom', feature: '8 Classes + Free Resets', playerImpact: 'Experiment freely on 1 hero' },
      { id: 'mvp-mounts', feature: 'MVP Boss Taming', playerImpact: 'Ride the legends you defeat' },
      { id: 'offline-rhythm', feature: 'Offline Resource Gains', playerImpact: 'Progress even when busy' },
      { id: 'self-expression', feature: '100+ Looks, Dyes & Pets', playerImpact: 'Stand out in every squad' },
      { id: 'social-levers', feature: 'Guilds, Couples & Market', playerImpact: '5-player coop & open trade' },
    ],
    socialProof: {
      period: 'Jul–Nov 2026 · Live Steam Ratio',
      ratioText: 'Positive across 1,216 Steam reviews',
      fitLabel: 'Fit:',
      bestFor: 'RO fans, cosmetic collectors & casual cross-play squads.',
      praiseBadge: 'Praised by Players',
      praisedLabels: [
        'Free skill resets & single-hero class switching',
        '100+ wardrobe looks, dyes & pets',
        'PC & mobile crossplay sync',
        '3D Midgard visuals, soundtrack & nostalgia',
        'New Druid class & MVP mounts',
      ],
    },
    playerReviews: {
      eyebrow: 'Verified Steam Community · App 4212480',
      title: 'What Players Say on Steam',
      recommendedLabel: 'Recommended',
      hoursSuffix: 'hrs on record',
      reviews: [
        {
          id: 'snuke',
          author: 'Snuke',
          hours: '119.3',
          date: 'Aug 12',
          quote:
            'What I really like is you can play every class on one character, play manually whenever you want, or let auto-farm run in the background. Really solid game.',
        },
        {
          id: 'denss',
          author: 'DensS',
          hours: '1,740.2',
          date: 'Jul 27',
          quote:
            'Native PC client runs super smooth at 120 FPS. Offline Idle helps busy players keep up, and Safe Refine makes gear progression much friendlier.',
        },
        {
          id: 'zenin',
          author: 'zeninjojo1999',
          hours: '1,763.2',
          date: 'Nov 5',
          quote: 'Super fun! Even low-spenders and casual players can enjoy and thrive comfortably.',
        },
        {
          id: 'lictertan',
          author: 'lictertan0410',
          hours: '4.6',
          date: 'Nov 14',
          quote: 'Beautiful art style and very easy to pick up and start playing right away.',
        },
        {
          id: 'sojj',
          author: 'Sojj',
          hours: '985.8',
          date: 'Nov 12',
          quote: 'Nice game! Easy to drop into daily MVP hunts and party runs with friends.',
        },
        {
          id: 'jed',
          author: 'Jed',
          hours: '14.3',
          date: 'Nov 16',
          quote: 'I really love this game—classic Midgard vibes modernized cleanly on Steam.',
        },
      ],
    },
    objections: {
      eyebrow: 'Verified Facts · Honest Answers',
      title: 'Important Questions Before You Play',
      items: [
        {
          id: 'real-ro',
          tag: 'Native PC + Crossplay',
          question: 'Real Ragnarok, or just a mobile port?',
          answer:
            'Built by Gravity Game Vision Ltd natively for Windows PC (Steam & official client) and mobile crossplay with Prontera, Porings, MVPs, and Auction House.',
        },
        {
          id: 'autoplay',
          tag: 'Manual + Offline Gains',
          question: 'Another pure auto-play mobile game?',
          answer:
            'Manual climbing, swimming, gliding, and 5-player boss tactics sit alongside optional auto-combat and offline resource gains—you choose your pace.',
        },
        {
          id: 'p2w-disclosure',
          tag: 'Free-to-Play + IAP',
          question: 'Is it pay-to-win? How does progression work?',
          answer:
            'Free-to-play with optional purchases. Steam players report P2W pressure in competitive tiers; all 8 classes, free skill resets, and offline gains stay free.',
        },
        {
          id: 'regions-latency',
          tag: 'SEA Launch · Ping Info',
          question: 'Worth it? Veterans, beginners & ping?',
          answer:
            'Best for RO fans, cosmetic collectors & casual crossplay squads. Officially launched in SEA (PH, ID, TH, MY/SG); NA and EU may see higher latency.',
        },
      ],
    },
    playJourney: {
      eyebrow: 'How to Start · 4 Simple Steps',
      title: 'Your Path From Here to Midgard',
      subtitle: 'Go from clicking Play Free Now to exploring Midgard on PC or mobile in minutes.',
      stepPrefix: 'Step',
      ctaPreviewLabel: 'Play Free Now',
      steamCreateTitle: 'Create Free Steam Account',
      steamEmailLabel: 'Email & Password · 100% Free',
      steamButtonLabel: 'Create Steam Account',
      steamFreeLabel: 'Free To Play · Steam App 4212480',
      steamInstallLabel: 'Download via Steam',
      pcPlatformLabel: 'Windows PC · 120 FPS',
      mobilePlatformLabel: 'iOS & Android · Crossplay',
      crossplaySyncLabel: 'One account synced across PC & phone',
      steps: [
        {
          id: 'click-cta',
          number: '01',
          title: 'Click "Play Free Now"',
          shortLabel: 'Click the CTA button',
          description: 'Tap any Play Free Now button on this page to open the official store destination.',
          visualCaption: 'Starts your official install flow in one click.',
        },
        {
          id: 'create-steam',
          number: '02',
          title: 'Create Your Free Steam Account',
          shortLabel: 'Sign up free on Steam',
          description: 'Register or sign in to Steam with your email in under a minute—no subscription needed.',
          visualCaption: 'Quick, free registration on Steam for Windows PC.',
        },
        {
          id: 'download-steam',
          number: '03',
          title: 'Download Ragnarok via Steam',
          shortLabel: 'Install App 4212480',
          description: 'Click Play Game on Ragnarok: The New World in Steam to download the native client.',
          visualCaption: 'Official Gravity Game Vision Ltd build via Steam.',
        },
        {
          id: 'play-crossplay',
          number: '04',
          title: 'Play Free on PC or Phone',
          shortLabel: 'Seamless cross-play',
          description: 'Launch Midgard on Windows PC or continue seamlessly on Android and iOS anytime.',
          visualCaption: 'Same hero, wardrobe & progress on PC and mobile.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Free-to-Play (In-App Purchases) · Official SEA Launch · PC & Mobile Crossplay',
      footerPublisher: 'Gravity Game Vision Ltd (Gravity Co., Ltd.) · SEA Launch',
      footerPlatforms: 'Free-to-Play · Windows PC, Steam, iOS & Android Crossplay',
    },
  },

  id: {
    nav: {
      experience: 'Gameplay',
      openWorld: 'Dunia Terbuka',
      mvpCombat: 'Lawan MVP',
      reviews: 'Sorotan',
      playerVoices: 'Ulasan',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      languageLabel: 'Bahasa',
    },
    angles: {
      veteran: {
        label: 'Veteran RO',
        mobileLabel: 'Veteran',
        kicker: 'Gratis Dimainkan · Open World · PC & Mobile',
        headline: 'Midgard Masih Mengingatmu',
        subheadline: 'Poring, Prontera & perburuan MVP hadir kembali dalam 3D dengan reset skill gratis.',
        ctaContext: 'Kembali ke Midgard',
        ctaAction: 'Main Gratis Sekarang',
        midHeading: 'Jinakkan MVP Pertamamu & Jelajahi Midgard',
        midContext: 'Jinakkan MVP Pertamamu',
        midAction: 'Main Gratis Sekarang',
        finalHeadline: 'Rumah Lamamu, Hadir Kembali dalam 3D',
        finalContext: 'Rumah Lamamu Kembali',
        finalAction: 'Main Gratis Sekarang',
      },
      explorer: {
        label: 'Penjelajah Dunia',
        mobileLabel: 'Penjelajah',
        kicker: '8 Job · 1 Karakter · Manual + Offline',
        headline: 'Satu Hero. Semua 8 Job.',
        subheadline: 'Panjat, berenang, dan meluncur di Midgard—berubah wujud dengan job baru Druid.',
        ctaContext: 'Pilih Job Kamu',
        ctaAction: 'Main Gratis Sekarang',
        midHeading: 'Coba Semua 8 Job & Berubah Wujud Bersama Druid',
        midContext: 'Coba Job Druid',
        midAction: 'Main Gratis Sekarang',
        finalHeadline: 'Satu Hero. Semua 8 Job.',
        finalContext: 'Bentuk Pahlawanmu',
        finalAction: 'Main Gratis Sekarang',
      },
      collector: {
        label: 'Kolektor Sosial',
        mobileLabel: 'Kolektor',
        kicker: '100+ Kostum · Mount MVP · Squad 5 Pemain',
        headline: 'Beri Gaya Kamu di Midgard',
        subheadline: 'Warnai kostum, jinakkan mount bos MVP, dan bertualang bersama guild & pasangan.',
        ctaContext: 'Buat Hero Kamu',
        ctaAction: 'Main Gratis Sekarang',
        midHeading: 'Warnai Kostum & Gabung Squad 5 Pemain',
        midContext: 'Gaya & Tunggangi',
        midAction: 'Main Gratis Sekarang',
        finalHeadline: 'Ajak Temanmu ke Midgard',
        finalContext: 'Ajak Temanmu',
        finalAction: 'Main Gratis Sekarang',
      },
    },
    experience: {
      eyebrow: 'Jelajah → Bertarung → Temukan → Kustomisasi → Terhubung',
      title: 'Lihat Cara Midgard Dimainkan',
      stages: [
        {
          id: 'explore',
          verb: 'Jelajah',
          overlayHeadline: 'JELAJAHI MIDGARD',
          overlaySubline: 'Benua 3D mulus dari Prontera hingga Glast Heim',
          clipTitle: 'Jelajahi Midgard',
        },
        {
          id: 'fight',
          verb: 'Bertarung',
          overlayHeadline: 'KALAHKAN MUSUH TANGGUH',
          overlaySubline: 'Ganti 8 job bebas · Pertarungan tim real-time',
          clipTitle: 'Kalahkan Musuh Tangguh',
        },
        {
          id: 'discover',
          verb: 'Temukan',
          overlayHeadline: 'UNGKAP RAHASIA TERSEMBUNYI',
          overlaySubline: 'Poring klasik, relik & bos MVP berkeliaran',
          clipTitle: 'Ungkap Rahasia Tersembunyi',
        },
        {
          id: 'customize',
          verb: 'Kustomisasi',
          overlayHeadline: 'BANGUN PETUALANGANMU',
          overlaySubline: '100+ kostum, pewarna, transmog senjata & pet',
          clipTitle: 'Bangun Petualanganmu',
        },
        {
          id: 'connect',
          verb: 'Terhubung',
          overlayHeadline: 'BERMAIN BERSAMA',
          overlaySubline: 'Guild, party 5 pemain, teleport pasangan & lelang',
          clipTitle: 'Bermain Bersama',
        },
      ],
    },
    openWorld: {
      title: 'DUNIA YANG DIBUAT UNTUK DIJELAJAHI',
      subtitle: 'Panjat, berenang, dan terbang melintasi Midgard untuk menemukan apa yang ada di balik cakrawala.',
      modes: [
        {
          id: 'climb',
          label: 'Panjat Puncak',
          region: 'Gunung Mjolnir',
          description: 'Daki tebing granit secara manual.',
        },
        {
          id: 'swim',
          label: 'Renangi Lautan',
          region: 'Pantai Byalan',
          description: 'Selami perairan jernih bebas.',
        },
        {
          id: 'fly',
          label: 'Meluncur di Langit',
          region: 'Lembah Prontera',
          description: 'Terbang mulus tanpa loading.',
        },
      ],
    },
    mvpCombat: {
      tab01: '01. Hadapi Legenda',
      tab02: '02. Kalahkan & Tunggangi',
      nextLabel: 'Lanjut: KALAHKAN & TUNGGANGI',
      backLabel: 'Kembali: HADAPI LEGENDA',
      acts: [
        {
          id: 'encounter',
          headline: 'HADAPI LEGENDA MIDGARD',
          subheadline: 'Squad 5 Pemain → Temui → Bertarung → MVP → Menang',
          sequence: ['Bertemu', 'Bertarung', 'Bos MVP', 'Menang'],
          description: 'Bentuk squad 5 pemain dan reset build gratis sebelum berburu bos.',
          clipLabel: 'Aksi Pertarungan & MVP',
        },
        {
          id: 'ride',
          headline: 'KALAHKAN. LALU TUNGGANGI.',
          subheadline: 'Jadikan bos Midgard sebagai mount eksklusifmu',
          sequence: ['Kalahkan MVP', 'Jinakkan Bos', 'Lemari Mount', 'Jelajah Midgard'],
          description: 'Tangkap MVP seperti Mysteltainn dan panggil langsung sebagai tunggangan.',
          clipLabel: 'Showcase Mount MVP',
        },
      ],
      mounts: [
        { name: 'Mysteltainn', source: 'Tangkap MVP Lapangan' },
        { name: 'Gunslinger Cycle', source: 'Kendaraan Job' },
        { name: 'Wolf & Vadon', source: 'Mount Pencapaian' },
        { name: 'Starter Poring', source: 'Mount Pendamping' },
      ],
    },
    customization: {
      kicker: 'Identitas Karakter · 8 Job · 100+ Kostum Lemari',
      title: 'WUJUDKAN PETUALANG VERSIMU',
      footerNote: '100+ tampilan kostum, pewarna & reset skill gratis dalam satu karakter.',
      classes: {
        druid: {
          name: 'Druid',
          role: 'Pengubah Wujud',
          weapon: 'Tongkat & Cakar',
          highlight: 'Berubah menjadi Werewolf, Wereraptor & Arcanist.',
        },
        swordman: {
          name: 'Swordman',
          role: 'Tank Garda Depan',
          weapon: 'Pedang Besar',
          highlight: 'Menahan aggro bos dengan parry & serangan berat.',
        },
        mage: {
          name: 'Mage',
          role: 'Pengendali Elemen',
          weapon: 'Tongkat Sihir',
          highlight: 'Ledakan AoE api, es & petir bertubi-tubi.',
        },
        archer: {
          name: 'Archer',
          role: 'Penembak Jitu',
          weapon: 'Busur Panjang',
          highlight: 'Menyerang MVP dari jauh dengan hujan panah.',
        },
        gunslinger: {
          name: 'Gunslinger',
          role: 'Penembak Bebas',
          weapon: 'Pistol Ganda',
          highlight: 'Kombo tembakan cepat + motor ikonik.',
        },
        acolyte: {
          name: 'Acolyte',
          role: 'Pendukung Tim',
          weapon: 'Gada & Kitab',
          highlight: 'Menjaga squad 5 pemain dengan buff & penyembuhan.',
        },
        thief: {
          name: 'Thief',
          role: 'Pembunuh Bayangan',
          weapon: 'Belati Kembar',
          highlight: 'Serangan kritikal cepat, racun & stealth.',
        },
        merchant: {
          name: 'Merchant',
          role: 'Pengrajin & Pedagang',
          weapon: 'Kapak & Gerobak',
          highlight: 'Tempa alat, hantaman gerobak & dagang lelang.',
        },
      },
    },
    benefits: [
      { id: 'class-freedom', feature: '8 Job + Reset Gratis', playerImpact: 'Bebas eksperimen di 1 hero' },
      { id: 'mvp-mounts', feature: 'Jinakkan Bos MVP', playerImpact: 'Tunggangi legenda yang kamu kalahkan' },
      { id: 'offline-rhythm', feature: 'Hadiah Sumber Daya Offline', playerImpact: 'Tetap progres meski sibuk' },
      { id: 'self-expression', feature: '100+ Kostum, Cat & Pet', playerImpact: 'Tampil beda di setiap squad' },
      { id: 'social-levers', feature: 'Guild, Pasangan & Pasar', playerImpact: 'Ko-op 5 pemain & dagang bebas' },
    ],
    socialProof: {
      period: 'Jul–Nov 2026 · Rasio Steam Resmi',
      ratioText: 'Positif dari 1,216 ulasan Steam',
      fitLabel: 'Cocok untuk:',
      bestFor: 'Penggemar RO, kolektor kostum & squad lintas platform santai.',
      praiseBadge: 'Dipuji Pemain',
      praisedLabels: [
        'Reset skill gratis & ganti job di satu hero',
        '100+ kostum, pewarna & pet',
        'Sinkronisasi lintas platform PC & mobile',
        'Visual 3D Midgard, musik & nostalgia',
        'Job baru Druid & tunggangan MVP',
      ],
    },
    playerReviews: {
      eyebrow: 'Komunitas Steam Terverifikasi · App 4212480',
      title: 'Ulasan Pemain Resmi di Steam',
      recommendedLabel: 'Direkomendasikan',
      hoursSuffix: 'jam bermain',
      reviews: [
        {
          id: 'denss',
          author: 'DensS',
          hours: '1,740.2',
          date: '27 Jul',
          quote:
            'Client PC native running 120 FPS sangat lancar dan stabil. Fitur Offline Idle membantu pemain sibuk, dan Safe Refine bikin progression lebih ramah.',
        },
        {
          id: 'snuke',
          author: 'Snuke',
          hours: '119.3',
          date: '12 Agu',
          quote:
            'Semua job bisa dimainkan di satu karakter—bisa main manual penuh atau aktifkan auto-farm saat sibuk. Game yang solid.',
        },
        {
          id: 'zenin',
          author: 'zeninjojo1999',
          hours: '1,763.2',
          date: '5 Nov',
          quote: 'Sangat seru! Pemain santai atau hemat pun tetap bisa menikmati dan bertahan nyaman.',
        },
        {
          id: 'miexits',
          author: 'MIExits',
          hours: '8.7',
          date: '23 Sep',
          quote: 'Asik nostalgia — nuansa Ragnarok klasik terasa hidup lagi di dunia 3D.',
        },
        {
          id: 'lictertan',
          author: 'lictertan0410',
          hours: '4.6',
          date: '14 Nov',
          quote: 'Gaya visualnya sangat indah dan mudah langsung dimainkan.',
        },
        {
          id: 'jed',
          author: 'Jed',
          hours: '14.3',
          date: '16 Nov',
          quote: 'Suka banget sama game ini, cocok buat mabar santai di PC maupun HP.',
        },
      ],
    },
    objections: {
      eyebrow: 'Fakta Terverifikasi · Jawaban Jujur',
      title: 'Hal Penting Sebelum Kamu Bermain',
      items: [
        {
          id: 'real-ro',
          tag: 'PC Native + Crossplay',
          question: 'Ragnarok asli atau sekadar port mobile?',
          answer:
            'Dibangun oleh Gravity Game Vision Ltd secara native untuk PC Windows (Steam & klien resmi) dan crossplay mobile dengan Prontera, Poring, MVP & Lelang.',
        },
        {
          id: 'autoplay',
          tag: 'Manual + Progres Offline',
          question: 'Apakah semuanya serba auto-play?',
          answer:
            'Panjat tebing, renang, meluncur, dan taktik bos 5 pemain dimainkan manual, berdampingan dengan auto-farm & hadiah offline opsional.',
        },
        {
          id: 'p2w-disclosure',
          tag: 'Gratis + Pembelian Dalam Game',
          question: 'Apakah pay-to-win? Bagaimana progresnya?',
          answer:
            'Gratis dimainkan dengan pembelian opsional. Pemain Steam melaporkan tekanan P2W di tier kompetitif; semua 8 job, reset gratis & progres offline tetap gratis.',
        },
        {
          id: 'regions-latency',
          tag: 'Rilis Resmi SEA · Info Ping',
          question: 'Cocok untuk siapa? Bagaimana ping server?',
          answer:
            'Terbaik untuk penggemar RO, kolektor kostum & squad santai. Resmi rilis di Asia Tenggara (PH, ID, TH, MY/SG); pemain di NA/EU bisa mengalami ping lebih tinggi.',
        },
      ],
    },
    playJourney: {
      eyebrow: 'Cara Mulai · 4 Langkah Mudah',
      title: 'Langkah Dari Sini Menuju Midgard',
      subtitle: 'Dari klik Main Gratis Sekarang hingga menjelajahi Midgard di PC atau HP hanya dalam beberapa menit.',
      stepPrefix: 'Langkah',
      ctaPreviewLabel: 'Main Gratis Sekarang',
      steamCreateTitle: 'Buat Akun Steam Gratis',
      steamEmailLabel: 'Email & Kata Sandi · 100% Gratis',
      steamButtonLabel: 'Buat Akun Steam',
      steamFreeLabel: 'Gratis Dimainkan · Steam App 4212480',
      steamInstallLabel: 'Unduh via Steam',
      pcPlatformLabel: 'PC Windows · 120 FPS',
      mobilePlatformLabel: 'iOS & Android · Crossplay',
      crossplaySyncLabel: 'Satu akun tersinkron di PC & HP',
      steps: [
        {
          id: 'click-cta',
          number: '01',
          title: 'Klik "Main Gratis Sekarang"',
          shortLabel: 'Klik tombol CTA',
          description: 'Tekan tombol Main Gratis Sekarang di halaman ini untuk menuju halaman unduhan resmi.',
          visualCaption: 'Memulai proses instalasi resmi dengan satu klik.',
        },
        {
          id: 'create-steam',
          number: '02',
          title: 'Buat Akun Steam Gratis',
          shortLabel: 'Daftar gratis di Steam',
          description: 'Daftar atau masuk ke akun Steam dengan email kurang dari semenit tanpa biaya langganan.',
          visualCaption: 'Pendaftaran cepat dan gratis di Steam untuk PC Windows.',
        },
        {
          id: 'download-steam',
          number: '03',
          title: 'Unduh Ragnarok via Steam',
          shortLabel: 'Instal via Steam',
          description: 'Klik Mainkan Game pada Ragnarok: The New World di Steam untuk mengunduh klien resminya.',
          visualCaption: 'Klien resmi Gravity Game Vision Ltd melalui Steam.',
        },
        {
          id: 'play-crossplay',
          number: '04',
          title: 'Main Gratis di PC atau HP',
          shortLabel: 'Crossplay PC & HP',
          description: 'Mainkan Midgard di PC Windows atau lanjutkan kapan saja di Android dan iOS.',
          visualCaption: 'Satu hero & progres tersinkron antara PC dan mobile.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Gratis Dimainkan (Pembelian Dalam Aplikasi) · Rilis Resmi SEA · PC & Mobile',
      footerPublisher: 'Gravity Game Vision Ltd (Gravity Co., Ltd.) · Rilis SEA',
      footerPlatforms: 'Gratis Dimainkan · Lintas Platform Windows PC, Steam, iOS & Android',
    },
  },

  'zh-CN': {
    nav: {
      experience: '游戏体验',
      openWorld: '开放世界',
      mvpCombat: 'MVP 战斗',
      reviews: '玩家亮点',
      playerVoices: '玩家评价',
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
      languageLabel: '语言',
    },
    angles: {
      veteran: {
        label: '老玩家回归',
        mobileLabel: '老玩家',
        kicker: '免费游玩 · 开放世界 · PC与手机互通',
        headline: '米德加尔特记得你',
        subheadline: '波利、普隆德拉与MVP狩猎3D重现，技能与属性永久免费重置。',
        ctaContext: '重返米德加尔特',
        ctaAction: '立即免费游玩',
        midHeading: '驯服你的第一只 MVP 坐骑驰骋大陆',
        midContext: '驯服首只 MVP',
        midAction: '立即免费游玩',
        finalHeadline: '熟悉的故乡，3D 全新重现',
        finalContext: '昔日家园重现',
        finalAction: '立即免费游玩',
      },
      explorer: {
        label: '世界探索者',
        mobileLabel: '探索者',
        kicker: '8大职业 · 单角色切换 · 手动+离线收益',
        headline: '一个角色，畅玩八大职业',
        subheadline: '攀爬、游泳、滑翔自由探索米德加尔特，还能化身全新德鲁伊三形态。',
        ctaContext: '选择你的职业',
        ctaAction: '立即免费游玩',
        midHeading: '自由切换 8 大职业，体验德鲁伊三形态变身',
        midContext: '试玩新职业德鲁伊',
        midAction: '立即免费游玩',
        finalHeadline: '一个角色，畅玩八大职业',
        finalContext: '打造专属英雄',
        finalAction: '立即免费游玩',
      },
      collector: {
        label: '社交收藏家',
        mobileLabel: '收藏家',
        kicker: '百款外观 · MVP坐骑 · 五人小队',
        headline: '用你的风格定义米德加尔特',
        subheadline: '自由染色穿搭、驯服首领坐骑，与公会和伴侣并肩同行。',
        ctaContext: '定制你的冒险者',
        ctaAction: '立即免费游玩',
        midHeading: '自由染色穿搭，加入五人冒险小队',
        midContext: '换装与坐骑',
        midAction: '立即免费游玩',
        finalHeadline: '叫上好友一起重聚米德加尔特',
        finalContext: '邀好友同行',
        finalAction: '立即免费游玩',
      },
    },
    experience: {
      eyebrow: '探索 → 战斗 → 发现 → 定制 → 社交',
      title: '实机感受米德加尔特的冒险节奏',
      stages: [
        {
          id: 'explore',
          verb: '探索',
          overlayHeadline: '自由探索米德加尔特',
          overlaySubline: '从普隆德拉到古城，无缝 3D 立体大陆',
          clipTitle: '探索米德加尔特',
        },
        {
          id: 'fight',
          verb: '战斗',
          overlayHeadline: '挑战强力首领与魔物',
          overlaySubline: '八大职业随时切换 · 实时五人小队配合',
          clipTitle: '挑战强力首领',
        },
        {
          id: 'discover',
          verb: '发现',
          overlayHeadline: '发掘隐藏秘宝与传说',
          overlaySubline: '经典波利、遗迹宝藏与野外游荡 MVP',
          clipTitle: '发掘隐藏秘密',
        },
        {
          id: 'customize',
          verb: '定制',
          overlayHeadline: '打造专属冒险造型',
          overlaySubline: '100+ 时装染色、武器幻化与可爱萌宠',
          clipTitle: '打造专属造型',
        },
        {
          id: 'connect',
          verb: '社交',
          overlayHeadline: '与伙伴同屏共战',
          overlaySubline: '公会集结、五人副本、情侣传送与自由交易',
          clipTitle: '与伙伴并肩',
        },
      ],
    },
    openWorld: {
      title: '为自由探索而生的开放世界',
      subtitle: '攀崖、渡水、滑翔，跨越米德加尔特每一处地平线。',
      modes: [
        {
          id: 'climb',
          label: '攀登山峰',
          region: '妙勒尼山脉',
          description: '亲手攀爬陡峭花岗岩壁。',
        },
        {
          id: 'swim',
          label: '畅游海域',
          region: '柏伊亚岚海岸',
          description: '跃入澄澈海湾自由潜泳。',
        },
        {
          id: 'fly',
          label: '滑翔天际',
          region: '普隆德拉山谷',
          description: '零加载无缝御风滑翔。',
        },
      ],
    },
    mvpCombat: {
      tab01: '01. 直面传说',
      tab02: '02. 击败并驯服',
      nextLabel: '下一步：击败它，骑乘它',
      backLabel: '返回：直面传说',
      acts: [
        {
          id: 'encounter',
          headline: '直面米德加尔特的传说首领',
          subheadline: '5人小队 → 遭遇 → 激战 → MVP → 胜利',
          sequence: ['遭遇首领', '小队激战', 'MVP 讨伐', '胜利战利'],
          description: '五人组队配合输出，战前随时免费重置技能与流派。',
          clipLabel: '战斗与 MVP 实机演示',
        },
        {
          id: 'ride',
          headline: '击败它们，骑乘它们',
          subheadline: '将强大 MVP 收入你的专属坐骑库',
          sequence: ['击败 MVP', '驯服首领', '收入衣橱', '纵横大陆'],
          description: '击败魔剑等野外 MVP 即可驯服收藏，随时召唤驰骋大陆。',
          clipLabel: 'MVP 坐骑展示',
        },
      ],
      mounts: [
        { name: '魔剑 Mysteltainn', source: '野外 MVP 驯服' },
        { name: '神枪手重机车', source: '职业专属载具' },
        { name: '战狼 & 蟹王', source: '成就解锁坐骑' },
        { name: '波利坐骑', source: '新手陪伴坐骑' },
      ],
    },
    customization: {
      kicker: '角色个性 · 八大职业 · 百款衣橱搭配',
      title: '让你的冒险者独一无二',
      footerNote: '单角色畅享 100+ 时尚外观、自由染色与免费洗点。',
      classes: {
        druid: {
          name: '德鲁伊',
          role: '三形态变形者',
          weapon: '法杖与利爪',
          highlight: '自由切换狼人、迅猛龙与人形态法师。',
        },
        swordman: {
          name: '剑士',
          role: '前排守护坦克',
          weapon: '双手巨剑',
          highlight: '强力格挡与冲锋，稳稳拉住首领仇恨。',
        },
        mage: {
          name: '魔法师',
          role: '元素爆发输出',
          weapon: '奥术法杖',
          highlight: '释放火、冰、雷全屏元素轰炸。',
        },
        archer: {
          name: '弓箭手',
          role: '远程狙击手',
          weapon: '长弓与猎鹰',
          highlight: '风筝拉扯 MVP，箭雨倾泻持续输出。',
        },
        gunslinger: {
          name: '神枪手',
          role: '自由枪斗士',
          weapon: '双枪',
          highlight: '高速连射火力全开，配有专属重型机车。',
        },
        acolyte: {
          name: '服事',
          role: '团队治疗辅助',
          weapon: '权杖与圣典',
          highlight: '为五人小队提供持久治疗、护盾与增益。',
        },
        thief: {
          name: '盗贼',
          role: '敏捷刺客',
          weapon: '双持短剑',
          highlight: '潜行突进、剧毒刀锋与高频暴击收割。',
        },
        merchant: {
          name: '商人',
          role: '锻造与交易大师',
          weapon: '战斧与手推车',
          highlight: '强化装备、手推车撞击与拍卖行自由致富。',
        },
      },
    },
    benefits: [
      { id: 'class-freedom', feature: '8大职业 + 免费洗点', playerImpact: '单角色零成本随时换职业' },
      { id: 'mvp-mounts', feature: '驯服 MVP 首领坐骑', playerImpact: '击败传奇并将其收为坐骑' },
      { id: 'offline-rhythm', feature: '离线自动资源积累', playerImpact: '忙碌工作也能稳步变强' },
      { id: 'self-expression', feature: '100+ 外观、染色与萌宠', playerImpact: '在每支小队中脱颖而出' },
      { id: 'social-levers', feature: '公会、伴侣与自由市场', playerImpact: '五人协作副本与自由交易' },
    ],
    socialProof: {
      period: '2026 年 7–11 月 · Steam 实时评价比',
      ratioText: '1,216 条 Steam 评价中获 33% 好评',
      fitLabel: '适合人群：',
      bestFor: 'RO 老粉丝、外观收集党与轻松跨平台联机小队。',
      praiseBadge: '玩家好评亮点',
      praisedLabels: [
        '免费洗点与单角色全职业自由切换',
        '百款时尚外观、染色与随行萌宠',
        'PC 与手机跨平台进度实时同步',
        '3D 米德加尔特画风、音乐与情怀还原',
        '全新德鲁伊职业与 MVP 驯服坐骑',
      ],
    },
    playerReviews: {
      eyebrow: 'Steam 官方社区真实评价 · App 4212480',
      title: '来自 Steam 玩家的真实反馈',
      recommendedLabel: '推荐',
      hoursSuffix: '小时游玩记录',
      reviews: [
        {
          id: 'lictertan',
          author: 'lictertan0410',
          hours: '4.6',
          date: '11月14日',
          quote: '画风很美，游戏上手难度简单，非常适合喜欢轻松冒险的 RO 玩家。',
        },
        {
          id: 'zenin',
          author: 'zeninjojo1999',
          hours: '1,763.2',
          date: '11月5日',
          quote: '非常好玩！微氪玩家也能轻松跟上节奏，和朋友一起刷本很开心。',
        },
        {
          id: 'denss',
          author: 'DensS',
          hours: '1,740.2',
          date: '7月27日',
          quote: '原生 PC 端 120 帧非常流畅稳定，离线挂机与精炼不掉级系统对上班族非常友好。',
        },
        {
          id: 'snuke',
          author: 'Snuke',
          hours: '119.3',
          date: '8月12日',
          quote: '单角色能练所有职业这一点太棒了！想手操就手操，忙时也能后台刷材料，整体很扎实。',
        },
        {
          id: 'sojj',
          author: 'Sojj',
          hours: '985.8',
          date: '11月12日',
          quote: '很棒的游戏！每天和固定队一起打 MVP、聊天的氛围非常怀旧。',
        },
        {
          id: 'jed',
          author: 'Jed',
          hours: '14.3',
          date: '11月16日',
          quote: '真的很喜欢这款游戏，熟悉的经典味道又有了全新的开放世界体验。',
        },
      ],
    },
    objections: {
      eyebrow: '真实情报 · 坦诚解答',
      title: '开玩前你最关心的几个问题',
      items: [
        {
          id: 'real-ro',
          tag: '原生 PC + 跨端互通',
          question: '这是正统 RO，还是普通手游移植？',
          answer:
            '由 Gravity Game Vision Ltd 为 Windows PC（Steam 与官方客户端）及手机跨端打造，完整保留普隆德拉、波利、MVP 与拍卖行体验。',
        },
        {
          id: 'autoplay',
          tag: '手动探索 + 离线收益',
          question: '是不是全程自动挂机的换皮手游？',
          answer:
            '攀崖、游泳、滑翔与 5 人副本皆支持手动操作，同时提供可选的自动战斗与离线资源积累，玩法节奏由你决定。',
        },
        {
          id: 'p2w-disclosure',
          tag: '免费游玩 + 内购透明',
          question: '是否氪金（Pay-to-Win）？成长机制如何？',
          answer:
            '本体免费含可选内购。Steam 玩家反馈高分段竞技存在付费压力；全部 8 大职业、永久免费洗点与离线收益均免费开放。',
        },
        {
          id: 'regions-latency',
          tag: '东南亚正式上线 · 延迟说明',
          question: '适合哪类玩家？服务器延迟如何？',
          answer:
            '适合 RO 老粉、外观收集党与轻松联机小队。游戏已在东南亚正式上线（PH/ID/TH/MY/SG），欧美地区游玩可能延迟较高。',
        },
      ],
    },
    playJourney: {
      eyebrow: '快速上手 · 4 步开启冒险',
      title: '从点击到进入米德加尔特的完整流程',
      subtitle: '只需四步，即可免费在 PC 或手机端畅游米德加尔特大陆。',
      stepPrefix: '步骤',
      ctaPreviewLabel: '立即免费游玩',
      steamCreateTitle: '免费注册 Steam 账号',
      steamEmailLabel: '邮箱与密码 · 永久免费',
      steamButtonLabel: '创建 Steam 账号',
      steamFreeLabel: '免费游玩 · Steam App 4212480',
      steamInstallLabel: '通过 Steam 下载',
      pcPlatformLabel: 'Windows PC · 120 帧',
      mobilePlatformLabel: 'iOS 与 Android · 跨端互通',
      crossplaySyncLabel: '同一账号 PC 与手机进度实时互通',
      steps: [
        {
          id: 'click-cta',
          number: '01',
          title: '点击“立即免费游玩”',
          shortLabel: '点击页面 CTA 按钮',
          description: '点击本页任意“立即免费游玩”按钮，即可直达官方商店页面。',
          visualCaption: '一键开启官方下载与游玩流程。',
        },
        {
          id: 'create-steam',
          number: '02',
          title: '免费创建 Steam 账号',
          shortLabel: '一分钟免费注册',
          description: '使用邮箱在一分钟内免费注册或登录 Steam 账号，无需任何月费。',
          visualCaption: '支持 Windows PC 端的快速免费注册。',
        },
        {
          id: 'download-steam',
          number: '03',
          title: '通过 Steam 下载游戏',
          shortLabel: '安装正版客户端',
          description: '在 Steam 中找到《Ragnarok: The New World》，点击开始游戏即可免费下载安装。',
          visualCaption: 'Gravity Game Vision Ltd 官方 Steam 正版客户端。',
        },
        {
          id: 'play-crossplay',
          number: '04',
          title: '在 PC 或手机免费畅玩',
          shortLabel: 'PC 与手机跨端互通',
          description: '既可在 PC 端享受 120 帧大屏，也能随时在 iOS 和 Android 手机同步游玩。',
          visualCaption: '角色、时装与冒险进度跨平台无缝同步。',
        },
      ],
    },
    finalCta: {
      eyebrow: '免费游玩（含应用内购买） · 东南亚正式上线 · PC 与手机跨端互通',
      footerPublisher: 'Gravity Game Vision Ltd (Gravity Co., Ltd.) · 东南亚正式服',
      footerPlatforms: '免费游玩 · 支持 Windows PC、Steam、iOS 与 Android 跨平台互通',
    },
  },

  th: {
    nav: {
      experience: 'ประสบการณ์เล่น',
      openWorld: 'โอเพ่นเวิลด์',
      mvpCombat: 'สู้บอส MVP',
      reviews: 'จุดเด่น',
      playerVoices: 'รีวิวผู้เล่น',
      openMenu: 'เปิดเมนูนำทาง',
      closeMenu: 'ปิดเมนูนำทาง',
      languageLabel: 'ภาษา',
    },
    angles: {
      veteran: {
        label: 'สายคลาสสิก RO',
        mobileLabel: 'สายคลาสสิก',
        kicker: 'เล่นฟรี · โอเพ่นเวิลด์ · ข้ามแพลตฟอร์ม PC & มือถือ',
        headline: 'Midgard ยังรอคุณกลับมา',
        subheadline: 'โปริ่ง พรอนเทรา และการล่าบอส MVP กลับมาในรูปแบบ 3D พร้อมรีเซ็ตสกิลฟรีตลอดชีพ',
        ctaContext: 'กลับสู่ Midgard',
        ctaAction: 'เล่นฟรีตอนนี้',
        midHeading: 'จับบอส MVP ตัวแรกของคุณแล้วขี่ลุยทั่ว Midgard',
        midContext: 'จับบอส MVP ตัวแรก',
        midAction: 'เล่นฟรีตอนนี้',
        finalHeadline: 'บ้านหลังเดิมของคุณ สร้างใหม่เต็มตาในแบบ 3D',
        finalContext: 'บ้านหลังเดิมของคุณ',
        finalAction: 'เล่นฟรีตอนนี้',
      },
      explorer: {
        label: 'นักสำรวจโลกกว้าง',
        mobileLabel: 'นักสำรวจ',
        kicker: '8 อาชีพ · 1 ตัวละคร · เล่นมือ + ฟาร์มออฟไลน์',
        headline: 'ตัวเดียว เล่นได้ครบ 8 อาชีพ',
        subheadline: 'ปีนเขา ว่ายน้ำ ร่อนเวหาทั่ว Midgard พร้อมแปลงร่าง 3 แบบกับอาชีพใหม่ Druid',
        ctaContext: 'เลือกอาชีพของคุณ',
        ctaAction: 'เล่นฟรีตอนนี้',
        midHeading: 'ลองเล่นครบ 8 อาชีพ พร้อมแปลงร่างกับอาชีพใหม่ Druid',
        midContext: 'ลองเล่น Druid',
        midAction: 'เล่นฟรีตอนนี้',
        finalHeadline: 'ตัวเดียว เล่นได้ครบ 8 อาชีพ',
        finalContext: 'สร้างฮีโร่ของคุณ',
        finalAction: 'เล่นฟรีตอนนี้',
      },
      collector: {
        label: 'สายแฟชั่น & สังคม',
        mobileLabel: 'สายแฟชั่น',
        kicker: 'ชุดแฟชั่น 100+ แบบ · สัตว์ขี่ MVP · ปาร์ตี้ 5 คน',
        headline: 'แต่งเติม Midgard ในสไตล์คุณ',
        subheadline: 'ย้อมสีชุด จับบอส MVP มาเป็นสัตว์ขี่ และผจญภัยไปกับกิลด์และคู่รัก',
        ctaContext: 'สร้างตัวละครของคุณ',
        ctaAction: 'เล่นฟรีตอนนี้',
        midHeading: 'ย้อมสีชุดสุดเท่ แล้วร่วมปาร์ตี้ 5 คนลุยดันเจี้ยน',
        midContext: 'แต่งตัว & ขี่บอส',
        midAction: 'เล่นฟรีตอนนี้',
        finalHeadline: 'ชวนเพื่อนซี้ของคุณมาลุย Midgard ด้วยกัน',
        finalContext: 'ชวนเพื่อนมาลุย',
        finalAction: 'เล่นฟรีตอนนี้',
      },
    },
    experience: {
      eyebrow: 'สำรวจ → ต่อสู้ → ค้นพบ → ปรับแต่ง → เชื่อมต่อ',
      title: 'ชมเกมเพลย์จริงในโลก Midgard',
      stages: [
        {
          id: 'explore',
          verb: 'สำรวจ',
          overlayHeadline: 'สำรวจโลก MIDGARD',
          overlaySubline: 'ทวีป 3D ไร้รอยต่อจากพรอนเทราถึงกลาสต์เฮล์ม',
          clipTitle: 'สำรวจ Midgard',
        },
        {
          id: 'fight',
          verb: 'ต่อสู้',
          overlayHeadline: 'ปะทะศัตรูสุดแกร่ง',
          overlaySubline: 'สลับ 8 อาชีพได้อิสระ · ต่อสู้เป็นทีมแบบเรียลไทม์',
          clipTitle: 'ปะทะศัตรูสุดแกร่ง',
        },
        {
          id: 'discover',
          verb: 'ค้นพบ',
          overlayHeadline: 'ค้นหาความลับที่ซ่อนอยู่',
          overlaySubline: 'โปริ่งสุดคลาสสิก โบราณสถาน และบอส MVP',
          clipTitle: 'ค้นหาความลับ',
        },
        {
          id: 'customize',
          verb: 'ปรับแต่ง',
          overlayHeadline: 'สร้างสไตล์การผจญภัยของคุณ',
          overlaySubline: 'แฟชั่น 100+ ชุด ย้อมสี อาวุธ และสัตว์เลี้ยง',
          clipTitle: 'ปรับแต่งตัวละคร',
        },
        {
          id: 'connect',
          verb: 'เชื่อมต่อ',
          overlayHeadline: 'เล่นสนุกไปกับเพื่อน',
          overlaySubline: 'กิลด์ ปาร์ตี้ 5 คน วาร์ปหาคู่รัก และตลาดซื้อขายเสรี',
          clipTitle: 'เล่นกับเพื่อน',
        },
      ],
    },
    openWorld: {
      title: 'โลกกว้างที่สร้างมาเพื่อการออกสำรวจ',
      subtitle: 'ปีนผา ว่ายน้ำ และร่อนเวหาข้าม Midgard เพื่อค้นพบสิ่งที่อยู่เหนือขอบฟ้าถัดไป',
      modes: [
        {
          id: 'climb',
          label: 'ปีนยอดผา',
          region: 'เทือกเขา Mjolnir',
          description: 'ปีนหน้าผาหินด้วยมือของคุณเอง',
        },
        {
          id: 'swim',
          label: 'ว่ายข้ามทะเล',
          region: 'ชายฝั่ง Byalan',
          description: 'ดำดิ่งข้ามผืนน้ำใสไร้ขีดจำกัด',
        },
        {
          id: 'fly',
          label: 'ร่อนเวหา',
          region: 'หุบเขา Prontera',
          description: 'โผบินลื่นไหลไร้หน้าจอโหลด',
        },
      ],
    },
    mvpCombat: {
      tab01: '01. เผชิญหน้าตำนาน',
      tab02: '02. ล้มบอสแล้วขี่เลย',
      nextLabel: 'ถัดไป: ล้มบอสแล้วขี่เลย',
      backLabel: 'กลับ: เผชิญหน้าตำนาน',
      acts: [
        {
          id: 'encounter',
          headline: 'เผชิญหน้าเหล่าตำนานแห่ง MIDGARD',
          subheadline: 'ทีม 5 คน → เผชิญหน้า → ต่อสู้ → บอส MVP → ชัยชนะ',
          sequence: ['เผชิญหน้า', 'ต่อสู้', 'บอส MVP', 'คว้าชัย'],
          description: 'รวมทีมปาร์ตี้ 5 คนและรีเซ็ตสายสกิลได้ฟรีก่อนล่าบอสทุกครั้ง',
          clipLabel: 'โชว์การต่อสู้และล่าบอส MVP',
        },
        {
          id: 'ride',
          headline: 'โค่นบอสลง แล้วขี่เป็นพาหนะ',
          subheadline: 'เปลี่ยนบอสใหญ่แห่ง Midgard ให้เป็นสัตว์ขี่คู่ใจ',
          sequence: ['ปราบบอส MVP', 'จับเป็นสัตว์ขี่', 'เก็บในตู้เสื้อผ้า', 'ขี่ทั่ว Midgard'],
          description: 'จับบอส MVP อย่าง Mysteltainn มาเป็นสัตว์ขี่และเรียกใช้งานได้ทันที',
          clipLabel: 'โชว์สัตว์ขี่บอส MVP',
        },
      ],
      mounts: [
        { name: 'Mysteltainn', source: 'จับจากบอส MVP ภาคสนาม' },
        { name: 'Gunslinger Cycle', source: 'พาหนะประจำอาชีพ' },
        { name: 'Wolf & Vadon', source: 'สัตว์ขี่ปลดล็อกความสำเร็จ' },
        { name: 'Starter Poring', source: 'สัตว์ขี่คู่หูเริ่มต้น' },
      ],
    },
    customization: {
      kicker: 'ตัวตนนักผจญภัย · 8 อาชีพ · ตู้เสื้อผ้า 100+ สไตล์',
      title: 'ปั้นนักผจญภัยในแบบของคุณเอง',
      footerNote: 'ชุดแฟชั่น 100+ แบบ ย้อมสีอิสระ และรีเซ็ตสกิลฟรีในตัวละครเดียว',
      classes: {
        druid: {
          name: 'Druid',
          role: 'ผู้แปลงร่าง 3 ฟอร์ม',
          weapon: 'คทาและกรงเล็บ',
          highlight: 'สลับร่างมนุษย์ หมาป่า และแรปเตอร์ได้ตลอดเวลา',
        },
        swordman: {
          name: 'Swordman',
          role: 'แทงก์แนวหน้า',
          weapon: 'ดาบใหญ่',
          highlight: 'ดึงบอสอยู่หมัดด้วยโล่ปัดป้องและท่าพุ่งชนหนักหน่วง',
        },
        mage: {
          name: 'Mage',
          role: 'จอมเวทสายธาตุ',
          weapon: 'คทาเวทมนตร์',
          highlight: 'ปล่อยเวท AoE ไฟ น้ำแข็ง และสายฟ้าทำลายล้างเป็นวงกว้าง',
        },
        archer: {
          name: 'Archer',
          role: 'นักธนูแม่นยำ',
          weapon: 'ธนูยาว',
          highlight: 'ยิงสกิลฝนธนูและปล่อยเหยี่ยวโจมตีบอสจากระยะไกล',
        },
        gunslinger: {
          name: 'Gunslinger',
          role: 'มือปืนจอมลุย',
          weapon: 'ปืนคู่',
          highlight: 'คอมโบยิงรัวสุดมันส์ พร้อมมอเตอร์ไซค์คู่ใจสุดเท่',
        },
        acolyte: {
          name: 'Acolyte',
          role: 'สายซัพพอร์ตทีม',
          weapon: 'กระบองและคัมภีร์',
          highlight: 'ฮีล บัฟ และปกป้องปาร์ตี้ 5 คนให้ยืนหยัดสู้บอส',
        },
        thief: {
          name: 'Thief',
          role: 'นักฆ่าเงา',
          weapon: 'มีดคู่',
          highlight: 'หายตัวเข้าจู่โจม อาบพิษ และคริติคอลรุนแรง',
        },
        merchant: {
          name: 'Merchant',
          role: 'ช่างตีเหล็ก & พ่อค้า',
          weapon: 'ขวานศึก & รถเข็น',
          highlight: 'ตีบวกสุดคุ้ม ชนรถเข็น และตั้งร้านประมูลสร้างรายได้',
        },
      },
    },
    benefits: [
      { id: 'class-freedom', feature: '8 อาชีพ + รีเซ็ตฟรี', playerImpact: 'ทดลองสายได้อิสระใน 1 ตัวละคร' },
      { id: 'mvp-mounts', feature: 'จับบอส MVP เป็นสัตว์ขี่', playerImpact: 'ขี่ตำนานที่คุณเป็นผู้พิชิต' },
      { id: 'offline-rhythm', feature: 'สะสมทรัพยากรออฟไลน์', playerImpact: 'ตัวละครเก่งขึ้นแม้ช่วงยุ่ง' },
      { id: 'self-expression', feature: 'ชุด 100+ แบบ ย้อมสี & สัตว์เลี้ยง', playerImpact: 'โดดเด่นไม่ซ้ำใครในทุกปาร์ตี้' },
      { id: 'social-levers', feature: 'กิลด์ คู่รัก & ตลาดกลาง', playerImpact: 'ลุย Co-op 5 คนและเทรดเสรี' },
    ],
    socialProof: {
      period: 'ก.ค.–พ.ย. 2026 · สัดส่วนรีวิว Steam จริง',
      ratioText: 'รีวิวแง่บวก 33% จาก 1,216 รีวิวบน Steam',
      fitLabel: 'เหมาะสำหรับ:',
      bestFor: 'แฟนเกม RO สายสะสมแฟชั่น และปาร์ตี้ข้ามแพลตฟอร์มสายชิล',
      praiseBadge: 'สิ่งที่ผู้เล่นชื่นชอบ',
      praisedLabels: [
        'รีเซ็ตสกิลฟรีและสลับได้ครบทุกอาชีพในตัวเดียว',
        'ชุดแฟชั่น 100+ สไตล์ ย้อมสี และสัตว์เลี้ยง',
        'เล่นข้ามแพลตฟอร์มระหว่าง PC และมือถือได้ลื่นไหล',
        'ภาพ Midgard 3D เพลงประกอบ และกลิ่นอายความทรงจำ',
        'อาชีพใหม่ Druid และสัตว์ขี่บอส MVP',
      ],
    },
    playerReviews: {
      eyebrow: 'รีวิวผู้เล่นจริงบน Steam Community · App 4212480',
      title: 'เสียงจากผู้เล่นจริงบน Steam',
      recommendedLabel: 'แนะนำเกมนี้',
      hoursSuffix: 'ชั่วโมงที่เล่น',
      reviews: [
        {
          id: 'zenin',
          author: 'zeninjojo1999',
          hours: '1,763.2',
          date: '5 พ.ย.',
          quote: 'สนุกมากครับ สายเติมน้อยก็อยู่ได้ เล่นยาวๆ เพลินมากครับ',
        },
        {
          id: 'denss',
          author: 'DensS',
          hours: '1,740.2',
          date: '27 ก.ค.',
          quote:
            'ไคลเอนต์ PC รัน 120 FPS ลื่นมาก ระบบฟาร์มออฟไลน์ช่วยคนทำงานได้เยอะ แถมตีบวกปลอดภัยไม่ลดระดับ',
        },
        {
          id: 'snuke',
          author: 'Snuke',
          hours: '119.3',
          date: '12 ส.ค.',
          quote:
            'ชอบมากที่ตัวเดียวเล่นได้ครบทุกสาย จะเล่นบังคับเองหรือเปิดช่วยฟาร์มระหว่างทำงานก็ทำได้ เกมทำออกมาดีเลย',
        },
        {
          id: 'lictertan',
          author: 'lictertan0410',
          hours: '4.6',
          date: '14 พ.ย.',
          quote: 'ภาพสวยมาก เล่นเข้าใจง่าย เริ่มต้นผจญภัยได้ทันที',
        },
        {
          id: 'sojj',
          author: 'Sojj',
          hours: '985.8',
          date: '12 พ.ย.',
          quote: 'เกมสนุกมาก เล่นล่า MVP กับเพื่อนได้ทุกวันแบบเพลินๆ',
        },
        {
          id: 'jed',
          author: 'Jed',
          hours: '14.3',
          date: '16 พ.ย.',
          quote: 'ชอบเกมนี้มากๆ ได้ฟีล RO สุดคลาสสิกในโลกโอเพ่นเวิลด์',
        },
      ],
    },
    objections: {
      eyebrow: 'ข้อมูลจริง · ตอบตรงไปตรงมา',
      title: 'คำถามสำคัญก่อนเริ่มผจญภัยใน Midgard',
      items: [
        {
          id: 'real-ro',
          tag: 'PC เนทีฟ + ข้ามแพลตฟอร์ม',
          question: 'นี่คือ Ragnarok แท้ หรือแค่เกมมือถือพอร์ตมา?',
          answer:
            'พัฒนาโดย Gravity Game Vision Ltd สำหรับ Windows PC (Steam และไคลเอนต์ทางการ) เล่นข้ามแพลตฟอร์มกับมือถือ พร้อมพรอนเทรา โปริ่ง บอส MVP และตลาดกลาง',
        },
        {
          id: 'autoplay',
          tag: 'เล่นมือ + ฟาร์มออฟไลน์',
          question: 'เป็นเกมปล่อยบอท Auto-play ล้วนหรือเปล่า?',
          answer:
            'ทั้งการปีนเขา ว่ายน้ำ ร่อนเวหา และปาร์ตี้สู้บอส 5 คนควบคุมด้วยมือได้เต็มที่ ควบคู่กับระบบออโต้และสะสมทรัพยากรออฟไลน์ที่คุณเลือกใช้เองได้',
        },
        {
          id: 'p2w-disclosure',
          tag: 'เล่นฟรี + ซื้อภายในเกม',
          question: 'เกมนี้ Pay-to-Win ไหม? ระบบพัฒนาตัวละครเป็นอย่างไร?',
          answer:
            'เปิดให้เล่นฟรีพร้อมตัวเลือกการเติมเงิน ผู้เล่น Steam รายงานถึงความได้เปรียบสายเติมในระดับแข่งขัน แต่ทั้ง 8 อาชีพ รีเซ็ตสกิลฟรี และฟาร์มออฟไลน์ใช้งานได้ฟรีทั้งหมด',
        },
        {
          id: 'regions-latency',
          tag: 'เปิดให้บริการใน SEA · ข้อมูลปิง',
          question: 'เหมาะกับใครบ้าง และค่าปิงเซิร์ฟเวอร์เป็นอย่างไร?',
          answer:
            'เหมาะมากสำหรับแฟน RO สายแฟชั่น และปาร์ตี้ข้ามแพลตฟอร์มสายชิล เปิดบริการทางการใน SEA (PH, ID, TH, MY/SG) ผู้เล่นนอกโซนอาจพบค่าปิงสูงขึ้น',
        },
      ],
    },
    playJourney: {
      eyebrow: 'วิธีเริ่มต้นเล่น · 4 ขั้นตอนง่ายๆ',
      title: 'เส้นทางสู่โลก Midgard ใน 4 ขั้นตอน',
      subtitle: 'จากคลิกปุ่มเล่นฟรีตอนนี้ จนเข้าผจญภัยใน Midgard บน PC หรือมือถือภายในไม่กี่นาที',
      stepPrefix: 'ขั้นตอน',
      ctaPreviewLabel: 'เล่นฟรีตอนนี้',
      steamCreateTitle: 'สร้างบัญชี Steam ฟรี',
      steamEmailLabel: 'อีเมลและรหัสผ่าน · ฟรี 100%',
      steamButtonLabel: 'สร้างบัญชี Steam',
      steamFreeLabel: 'เล่นฟรี · Steam App 4212480',
      steamInstallLabel: 'ดาวน์โหลดผ่าน Steam',
      pcPlatformLabel: 'Windows PC · 120 FPS',
      mobilePlatformLabel: 'iOS & Android · ข้ามแพลตฟอร์ม',
      crossplaySyncLabel: 'บัญชีเดียวซิงค์ข้อมูลทั้ง PC และมือถือ',
      steps: [
        {
          id: 'click-cta',
          number: '01',
          title: 'คลิกปุ่ม "เล่นฟรีตอนนี้"',
          shortLabel: 'คลิกปุ่ม CTA บนหน้านี้',
          description: 'กดปุ่มเล่นฟรีตอนนี้ปุ่มใดก็ได้บนหน้านี้เพื่อไปยังหน้าร้านค้าทางการ',
          visualCaption: 'เริ่มต้นขั้นตอนดาวน์โหลดอย่างเป็นทางการในคลิกเดียว',
        },
        {
          id: 'create-steam',
          number: '02',
          title: 'สมัครบัญชี Steam ฟรี',
          shortLabel: 'สร้างบัญชีฟรีบน Steam',
          description: 'สมัครหรือเข้าสู่ระบบ Steam ด้วยอีเมลของคุณภายในไม่ถึง 1 นาที ไม่มีค่าใช้จ่าย',
          visualCaption: 'สมัครใช้งานฟรีสำหรับเล่นบน Windows PC',
        },
        {
          id: 'download-steam',
          number: '03',
          title: 'ดาวน์โหลด Ragnarok ผ่าน Steam',
          shortLabel: 'ติดตั้งผ่าน Steam',
          description: 'กดเล่นเกมบนหน้า Ragnarok: The New World ใน Steam เพื่อดาวน์โหลดตัวเกมเต็ม',
          visualCaption: 'ไคลเอนต์แท้จาก Gravity Game Vision Ltd บน Steam',
        },
        {
          id: 'play-crossplay',
          number: '04',
          title: 'เล่นฟรีได้ทั้งบน PC และมือถือ',
          shortLabel: 'เล่นข้ามแพลตฟอร์ม',
          description: 'ลุย Midgard แบบ 120 FPS บน PC หรือเล่นต่อบน Android และ iOS ได้ทุกที่',
          visualCaption: 'ตัวละคร แฟชั่น และความคืบหน้าเดียวกันทั้ง PC และมือถือ',
        },
      ],
    },
    finalCta: {
      eyebrow: 'เล่นฟรี (มีการซื้อภายในเกม) · เปิดให้บริการทางการใน SEA · เล่นข้ามเครื่อง PC & มือถือ',
      footerPublisher: 'Gravity Game Vision Ltd (Gravity Co., Ltd.) · เซิร์ฟเวอร์ SEA',
      footerPlatforms: 'เล่นฟรี · รองรับ Windows PC, Steam, iOS และ Android ข้ามแพลตฟอร์ม',
    },
  },

  fil: {
    nav: {
      experience: 'Karanasan',
      openWorld: 'Open World',
      mvpCombat: 'Laban sa MVP',
      reviews: 'Mga Tampok',
      playerVoices: 'Mga Review',
      openMenu: 'Buksan ang menu ng nabigasyon',
      closeMenu: 'Isara ang menu ng nabigasyon',
      languageLabel: 'Wika',
    },
    angles: {
      veteran: {
        label: 'Nagbabalik na Beterano',
        mobileLabel: 'Beterano',
        kicker: 'Libreng Laruin · Open World · PC at Mobile',
        headline: 'Naaalala Ka ng Midgard',
        subheadline: 'Nagbabalik sa 3D ang mga Poring, Prontera at MVP hunt na may libreng skill reset.',
        ctaContext: 'Magbalik sa Midgard',
        ctaAction: 'Maglaro Nang Libre Ngayon',
        midHeading: 'Paamuhin ang Unang MVP at Libutin ang Midgard',
        midContext: 'Paamuhin ang MVP Mo',
        midAction: 'Maglaro Nang Libre Ngayon',
        finalHeadline: 'Ang Dating Tahanan Mo, Binuhay sa 3D',
        finalContext: 'Balikan ang Midgard',
        finalAction: 'Maglaro Nang Libre Ngayon',
      },
      explorer: {
        label: 'Manlalakbay ng Mundo',
        mobileLabel: 'Explorer',
        kicker: '8 Class · 1 Hero · Manual + Offline',
        headline: 'Isang Hero. Lahat ng 8 Class.',
        subheadline: 'Umakyat, lumangoy, at lumipad sa Midgard—magpalit-anyo gamit ang bagong Druid.',
        ctaContext: 'Piliin ang Class Mo',
        ctaAction: 'Maglaro Nang Libre Ngayon',
        midHeading: 'Subukan ang 8 Class at Mag-Shapeshift Gamit ang Druid',
        midContext: 'Subukan ang Druid',
        midAction: 'Maglaro Nang Libre Ngayon',
        finalHeadline: 'Isang Hero. Lahat ng 8 Class.',
        finalContext: 'Buuin ang Hero Mo',
        finalAction: 'Maglaro Nang Libre Ngayon',
      },
      collector: {
        label: 'Social Collector',
        mobileLabel: 'Collector',
        kicker: '100+ Hitsura · MVP Mounts · 5-Player Squad',
        headline: 'Bigyan ng Estilo ang Midgard',
        subheadline: 'Magkulay ng damit, magpaamo ng boss mount, at maglakbay kasama ang guild at partner.',
        ctaContext: 'Likhain ang Hero Mo',
        ctaAction: 'Maglaro Nang Libre Ngayon',
        midHeading: 'Magporma at Sumali sa 5-Player Squad',
        midContext: 'Magporma at Sumakay',
        midAction: 'Maglaro Nang Libre Ngayon',
        finalHeadline: 'Isama ang Mga Kaibigan sa Midgard',
        finalContext: 'Isama ang Barkada',
        finalAction: 'Maglaro Nang Libre Ngayon',
      },
    },
    experience: {
      eyebrow: 'Maglakbay → Lumaban → Tuklasin → Mag-customize → Makisama',
      title: 'Tingnan Kung Paano Laruin ang Midgard',
      stages: [
        {
          id: 'explore',
          verb: 'Maglakbay',
          overlayHeadline: 'LIBUTIN ANG MIDGARD',
          overlaySubline: 'Tuloy-tuloy na 3D na kontinente mula Prontera hanggang Glast Heim',
          clipTitle: 'Libutin ang Midgard',
        },
        {
          id: 'fight',
          verb: 'Lumaban',
          overlayHeadline: 'HARAPIN ANG MALALAKAS NA KALABAN',
          overlaySubline: 'Malayang pagpalit sa 8 class · Real-time na laban ng squad',
          clipTitle: 'Harapin ang Malalakas na Kalaban',
        },
        {
          id: 'discover',
          verb: 'Tuklasin',
          overlayHeadline: 'TUKLASIN ANG MGA LIHIM',
          overlaySubline: 'Mga klasikong Poring, relikya at gumagalang field MVP',
          clipTitle: 'Tuklasin ang Mga Lihim',
        },
        {
          id: 'customize',
          verb: 'Mag-customize',
          overlayHeadline: 'BUUIN ANG SARILING PAKIKIPAGSAPALARAN',
          overlaySubline: '100+ kasuotan, pangkulay, weapon transmog at mga pet',
          clipTitle: 'Buuin ang Sariling Estilo',
        },
        {
          id: 'connect',
          verb: 'Makisama',
          overlayHeadline: 'MAGLARO KASAMA ANG IBA',
          overlaySubline: 'Mga guild, 5-player party, couple teleport at pamilihan',
          clipTitle: 'Maglaro Kasama ang Barkada',
        },
      ],
    },
    openWorld: {
      title: 'MUNDONG GINAWA PARA TUKLASIN',
      subtitle: 'Umakyat, lumangoy at lumipad sa Midgard upang tuklasin ang naghihintay sa kabilang dako.',
      modes: [
        {
          id: 'climb',
          label: 'Umakyat sa Tuktok',
          region: 'Mount Mjolnir',
          description: 'Akyatin ang matatarik na bangin nang mano-mano.',
        },
        {
          id: 'swim',
          label: 'Lumangoy sa Dagat',
          region: 'Byalan Coast',
          description: 'Sumisid sa malilinaw na katubigan.',
        },
        {
          id: 'fly',
          label: 'Lumipad sa Langit',
          region: 'Prontera Valley',
          description: 'Lumipad nang tuloy-tuloy nang walang loading.',
        },
      ],
    },
    mvpCombat: {
      tab01: '01. Harapin ang Alamat',
      tab02: '02. Talunin at Sakyan',
      nextLabel: 'Susunod: TALUNIN SILA. SAKYAN SILA.',
      backLabel: 'Bumalik: HARAPIN ANG ALAMAT',
      acts: [
        {
          id: 'encounter',
          headline: 'HARAPIN ANG MGA ALAMAT NG MIDGARD',
          subheadline: '5-Player Squad → Enkwentro → Laban → MVP → Tagumpay',
          sequence: ['Enkwentro', 'Laban', 'MVP Boss', 'Tagumpay'],
          description: 'Magtulungan sa 5-player squad at mag-reset ng build nang libre bago ang boss hunt.',
          clipLabel: 'Showcase ng Laban at MVP',
        },
        {
          id: 'ride',
          headline: 'TALUNIN SILA. SAKYAN SILA.',
          subheadline: 'Gawing sariling mount ang mga boss ng Midgard',
          sequence: ['Talunin ang MVP', 'Paamuhin ang Boss', 'Wardrobe Mount', 'Libutin ang Midgard'],
          description: 'Hulihin ang mga natalong MVP tulad ni Mysteltainn at tawagin direkta mula sa Wardrobe.',
          clipLabel: 'Showcase ng MVP Mount',
        },
      ],
      mounts: [
        { name: 'Mysteltainn', source: 'Field MVP Capture' },
        { name: 'Gunslinger Cycle', source: 'Job Vehicle' },
        { name: 'Wolf & Vadon', source: 'Achievement Mount' },
        { name: 'Starter Poring', source: 'Companion Mount' },
      ],
    },
    customization: {
      kicker: 'Pagkakakilanlan · 8 Class · 100+ Hitsura sa Wardrobe',
      title: 'GAWING NATATANGI ANG MANLALAKBAY MO',
      footerNote: '100+ kasuotan, pangkulay at libreng skill reset sa iisang karakter.',
      classes: {
        druid: {
          name: 'Druid',
          role: 'Shapeshifter',
          weapon: 'Staff at Kuko',
          highlight: 'Nagpapalit-anyo bilang Werewolf, Wereraptor at Arcanist.',
        },
        swordman: {
          name: 'Swordman',
          role: 'Vanguard Tank',
          weapon: 'Greatsword',
          highlight: 'Hawak ang aggro ng boss gamit ang malalakas na parry at charge.',
        },
        mage: {
          name: 'Mage',
          role: 'Elementalist',
          weapon: 'Arcane Rod',
          highlight: 'Nagpapakawala ng AoE na apoy, yelo at kidlat.',
        },
        archer: {
          name: 'Archer',
          role: 'Marksman',
          weapon: 'Longbow',
          highlight: 'Inaatake ang MVP mula sa malayo gamit ang ulan ng palaso at falcon.',
        },
        gunslinger: {
          name: 'Gunslinger',
          role: 'Outlaw',
          weapon: 'Dual Pistols',
          highlight: 'Mabilisang sunud-sunod na putok at sariling motorsiklo.',
        },
        acolyte: {
          name: 'Acolyte',
          role: 'Support',
          weapon: 'Mace at Tome',
          highlight: 'Pinananatiling buhay ang 5-player squad gamit ang buff at heal.',
        },
        thief: {
          name: 'Thief',
          role: 'Assassin',
          weapon: 'Twin Daggers',
          highlight: 'Stealth dash, may lasong talim at malalakas na critical hit.',
        },
        merchant: {
          name: 'Merchant',
          role: 'Artisan',
          weapon: 'War Axe at Cart',
          highlight: 'Pagpapanday, cart smash at pakikipagkalakalan sa Auction House.',
        },
      },
    },
    benefits: [
      { id: 'class-freedom', feature: '8 Class + Libreng Reset', playerImpact: 'Mag-eksperimento sa 1 hero lang' },
      { id: 'mvp-mounts', feature: 'Pagpaamo ng MVP Boss', playerImpact: 'Sakyan ang mga alamat na tinalo mo' },
      { id: 'offline-rhythm', feature: 'Offline Resource Gains', playerImpact: 'Umusad kahit abala sa trabaho' },
      { id: 'self-expression', feature: '100+ Hitsura, Pangkulay at Pet', playerImpact: 'Mamukod-tangi sa bawat squad' },
      { id: 'social-levers', feature: 'Mga Guild, Partner at Market', playerImpact: '5-player co-op at malayang kalakalan' },
    ],
    socialProof: {
      period: 'Hul–Nob 2026 · Live na Ratio sa Steam',
      ratioText: 'Positibo sa 1,216 na review sa Steam',
      fitLabel: 'Bagay sa:',
      bestFor: 'Mga fan ng RO, mahilig sa kasuotan at kaswal na cross-play squad.',
      praiseBadge: 'Pinuri ng Mga Manlalaro',
      praisedLabels: [
        'Libreng skill reset at pagpalit ng class sa isang hero',
        '100+ kasuotan sa wardrobe, pangkulay at mga pet',
        'Crossplay sync sa PC at mobile',
        '3D na tanawin ng Midgard, musika at nostalgia',
        'Bagong Druid class at mga MVP mount',
      ],
    },
    playerReviews: {
      eyebrow: 'Beripikadong Komunidad sa Steam · App 4212480',
      title: 'Sabi ng Mga Manlalaro sa Steam',
      recommendedLabel: 'Inirerekomenda',
      hoursSuffix: 'oras na nilaro',
      reviews: [
        {
          id: 'snuke',
          author: 'Snuke',
          hours: '119.3',
          date: 'Ago 12',
          quote:
            'Ang nagustuhan ko ay puwede mong laruin lahat ng class sa iisang karakter, maglaro nang manual kung gusto mo, o mag-auto-farm sa background. Solid na laro.',
        },
        {
          id: 'denss',
          author: 'DensS',
          hours: '1,740.2',
          date: 'Hul 27',
          quote:
            'Napakakinis ng native PC client sa 120 FPS. Malaking tulong ang Offline Idle sa mga abala, at mas friendly ang Safe Refine sa pagpapalakas ng gamit.',
        },
        {
          id: 'zenin',
          author: 'zeninjojo1999',
          hours: '1,763.2',
          date: 'Nob 5',
          quote: 'Sobrang saya! Kahit hindi malakas gumastos o kaswal lang na player ay mag-eenjoy nang kumportable.',
        },
        {
          id: 'lictertan',
          author: 'lictertan0410',
          hours: '4.6',
          date: 'Nob 14',
          quote: 'Napakaganda ng art style at napakadaling matutunan at simulan kaagad.',
        },
        {
          id: 'sojj',
          author: 'Sojj',
          hours: '985.8',
          date: 'Nob 12',
          quote: 'Ang ganda ng laro! Madaling sumabak sa araw-araw na MVP hunt at party run kasama ang barkada.',
        },
        {
          id: 'jed',
          author: 'Jed',
          hours: '14.3',
          date: 'Nob 16',
          quote: 'Gustong-gusto ko ang larong ito—klasikong Midgard vibes na maayos na ginawang moderno sa Steam.',
        },
      ],
    },
    objections: {
      eyebrow: 'Beripikadong Impormasyon · Tapat na Sagot',
      title: 'Mahahalagang Tanong Bago Ka Maglaro',
      items: [
        {
          id: 'real-ro',
          tag: 'Native PC + Crossplay',
          question: 'Totoong Ragnarok ba ito, o mobile port lang?',
          answer:
            'Binuo ng Gravity Game Vision Ltd nang native para sa Windows PC (Steam at opisyal na client) at mobile crossplay na may Prontera, Poring, mga MVP at Auction House.',
        },
        {
          id: 'autoplay',
          tag: 'Manual + Offline Gains',
          question: 'Isa na namang purong auto-play mobile game ba ito?',
          answer:
            'Ang pag-akyat, paglangoy, paglipad at mga taktika sa 5-player boss ay manual na nilalaro kasama ng opsyonal na auto-combat at offline resource gains.',
        },
        {
          id: 'p2w-disclosure',
          tag: 'Free-to-Play + IAP',
          question: 'Pay-to-win ba ito? Paano ang pag-usad sa laro?',
          answer:
            'Libreng laruin na may opsyonal na pagbili. May mga ulat sa Steam tungkol sa P2W pressure sa mataas na kompetisyon; nananatiling libre ang 8 class, skill reset at offline gains.',
        },
        {
          id: 'regions-latency',
          tag: 'Opisyal na Paglabas sa SEA · Ping Info',
          question: 'Sulit ba? Mga beterano, baguhan at ping?',
          answer:
            'Pinakabagay sa mga fan ng RO, mahilig sa kosmetiko at kaswal na crossplay squad. Opisyal na inilunsad sa SEA (PH, ID, TH, MY/SG); mas mataas ang latency sa NA at EU.',
        },
      ],
    },
    playJourney: {
      eyebrow: 'Paano Magsimula · 4 Simpleng Hakbang',
      title: 'Ang Daan Mula Dito Patungong Midgard',
      subtitle: 'Mula sa pag-click ng Maglaro Nang Libre Ngayon hanggang sa paglalaro sa PC o cellphone sa ilang minuto lang.',
      stepPrefix: 'Hakbang',
      ctaPreviewLabel: 'Maglaro Nang Libre Ngayon',
      steamCreateTitle: 'Gumawa ng Libreng Steam Account',
      steamEmailLabel: 'Email at Password · 100% Libre',
      steamButtonLabel: 'Gumawa ng Steam Account',
      steamFreeLabel: 'Libreng Laruin · Steam App 4212480',
      steamInstallLabel: 'I-download sa Steam',
      pcPlatformLabel: 'Windows PC · 120 FPS',
      mobilePlatformLabel: 'iOS at Android · Crossplay',
      crossplaySyncLabel: 'Isang account na naka-sync sa PC at phone',
      steps: [
        {
          id: 'click-cta',
          number: '01',
          title: 'I-click ang "Maglaro Nang Libre Ngayon"',
          shortLabel: 'Pindutin ang CTA button',
          description: 'I-click ang anumang Maglaro Nang Libre Ngayon button sa pahinang ito papunta sa opisyal na store.',
          visualCaption: 'Sinisimulan ang opisyal na pag-install sa isang pindot.',
        },
        {
          id: 'create-steam',
          number: '02',
          title: 'Gumawa ng Libreng Steam Account',
          shortLabel: 'Mag-sign up nang libre',
          description: 'Magrehistro o mag-log in sa Steam gamit ang iyong email sa wala pang isang minuto—walang bayad.',
          visualCaption: 'Mabilis at libreng rehistro sa Steam para sa Windows PC.',
        },
        {
          id: 'download-steam',
          number: '03',
          title: 'I-download ang Ragnarok gamit ang Steam',
          shortLabel: 'I-install sa Steam',
          description: 'Pindutin ang Play Game sa Ragnarok: The New World sa Steam upang ma-download ang opisyal na laro.',
          visualCaption: 'Opisyal na bersyon ng Gravity Game Vision Ltd sa Steam.',
        },
        {
          id: 'play-crossplay',
          number: '04',
          title: 'Maglaro Nang Libre sa PC o Phone',
          shortLabel: 'Crossplay sa PC at Phone',
          description: 'Laruin ang Midgard sa Windows PC o ituloy kahit saan gamit ang Android at iOS.',
          visualCaption: 'Parehong hero, kasuotan at progreso sa PC at mobile.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Libreng Laruin (May In-App Purchases) · Opisyal sa SEA · PC at Mobile Crossplay',
      footerPublisher: 'Gravity Game Vision Ltd (Gravity Co., Ltd.) · Paglabas sa SEA',
      footerPlatforms: 'Libreng Laruin · Crossplay sa Windows PC, Steam, iOS at Android',
    },
  },
};
