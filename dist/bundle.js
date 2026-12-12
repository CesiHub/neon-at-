// src/main.ts
import * as THREE5 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// src/i18n.ts
var TRANSLATIONS = {
  tr: {
    docTitle: "Neon \xC7at\u0131 Ko\u015Fusu",
    kicker: "GECE G\xD6KDELENLER\u0130 \u2022 PARKUR",
    titleMain: "NEON \xC7ATI KO\u015EUSU",
    monologue: "\u201C\u015Eehir uyurken, ger\xE7ek \xF6zg\xFCrl\xFCk \xE7at\u0131lar\u0131n ucunda ba\u015Flar... Ya\u011Fmurun ve ay \u0131\u015F\u0131\u011F\u0131n\u0131n alt\u0131nda, tek s\u0131n\u0131r g\xF6ky\xFCz\xFC.\u201D",
    startBtn: "KO\u015EUYA BA\u015ELA",
    outfitLabel: "KIYAFET",
    outfitNames: {
      classic: "Klasik Gece Kap\xFC\u015Fonu",
      crimson: "Siber K\u0131z\u0131l Ceket",
      moonlight: "Ay I\u015F\u0131\u011F\u0131 R\xFCzgarl\u0131k",
      volt: "Neon Volt Yelek"
    },
    outfitShort: {
      classic: "Klasik",
      crimson: "Siber K\u0131z\u0131l",
      moonlight: "Ay I\u015F\u0131\u011F\u0131",
      volt: "Neon Volt"
    },
    districtZonePrefix: (zoneNum) => `B\xD6LGE 0${zoneNum}`,
    districtNames: {
      downtown: "NEON MERKEZ",
      industrial: "SANAY\u0130 \xC7ATILARI",
      atriums: "CAM TERASLAR",
      spire: "G\xD6KDELEN Z\u0130RVES\u0130"
    },
    titleControlsDesktop: "A / D Y\xF6n & Viraj \u2022 SPACE Z\u0131pla & At\u0131l \u2022 S Kay \u2022 Q Odak (A\xE7/Kapat) \u2022 E M\u0131knat\u0131s",
    titleControlsTouch: "Kayd\u0131r: \u015Eerit & Viraj \u2022 Dokun/Yukar\u0131: Z\u0131pla & At\u0131l \u2022 Bas\u0131l\u0131 Tut: S\xFCz\xFCl \u2022 A\u015Fa\u011F\u0131: Kay",
    hudControlsDesktop: "A / D: \u015Eerit & 90\xB0 Viraj \u2022 SPACE: Z\u0131pla / At\u0131l \u2022 S: Kay \u2022 Q: Odak (A\xE7/Kapat) \u2022 E: M\u0131knat\u0131s",
    hudControlsTouch: "\u25C4\u25BA Kayd\u0131r: \u015Eerit & Viraj \u2022 \u25B2/Dokun: Z\u0131pla \u2022 Bas\u0131l\u0131 Tut: S\xFCz\xFCl \u2022 \u25BC Kay",
    hudDistance: "MESAFE",
    hudBest: "EN \u0130Y\u0130",
    hudCombo: "KOMBO",
    hudFlight: "KANAT U\xC7U\u015EU",
    hudShards: "YILDIZ",
    muteAria: "Sesi A\xE7 veya Kapat",
    muteTitle: "Ses",
    langAria: "Dili De\u011Fi\u015Ftir (T\xFCrk\xE7e / \u0130ngilizce)",
    langTitle: "Dil: TR / EN",
    turnLeft: "\u25C4 A \u2022 SOLA D\xD6N",
    turnRight: "SA\u011EA D\xD6N \u2022 D \u25BA",
    turnBoth: "\u25C4 A \u2022 SOL / SA\u011E \u2022 D \u25BA",
    turnLeftTouch: "\u25C4 SOLA KAYDIR",
    turnRightTouch: "SA\u011EA KAYDIR \u25BA",
    turnBothTouch: "\u25C4 SOLA / SA\u011EA KAYDIR \u25BA",
    pauseAria: "Oyunu Duraklat",
    pauseTitle: "Duraklat (P)",
    pauseOverlayTitle: "DURAKLATILDI",
    resumeBtn: "DEVAM ET",
    restartBtn: "YEN\u0130DEN BA\u015ELAT",
    skillFocusName: "ODAK MODU",
    skillFocusTitle: "Odak Modu (Q - A\xE7/Kapat)",
    skillFocusOn: "A\xC7IK \u2022 Q: KAPAT",
    skillFocusOnTouch: "A\xC7IK \u2022 DOKUN: KAPAT",
    skillFocusReady: "A\xC7/KAPAT \u2022 HAZIR",
    skillFocusLocked: "ENERJ\u0130 GEREKL\u0130",
    skillMagnetName: "MIKNATIS",
    skillMagnetTitle: "Y\u0131ld\u0131z M\u0131knat\u0131s\u0131 (E)",
    skillMagnetActive: (sec) => `AKT\u0130F \u2022 ${sec}s`,
    skillMagnetCooldown: (sec) => `BEKLEME \u2022 ${sec}s`,
    skillMagnetReady: (cost) => `${cost} ENERJ\u0130 \u2022 HAZIR`,
    skillMagnetLocked: (cost) => `${cost} ENERJ\u0130 GEREKL\u0130`,
    energyTitle: "YILDIZ ENERJ\u0130S\u0130",
    dashGlide: "S\xDCZ\xDCLME: SPACE BASILI TUT",
    dashGlideTouch: "S\xDCZ\xDCLME: EKRANA BASILI TUT",
    dashWingReady: (charges) => `KANAT ATILIMI HAZIR (\xD7${charges})`,
    dashReady: "\xC7\u0130FT ATILIM HAZIR!",
    dashCollect: "ATILIM: YILDIZ TOPLA",
    gameoverTitle: "KO\u015EU SONA ERD\u0130",
    newRecordBadge: "\u2605 YEN\u0130 REKOR! \u2605",
    goDistance: "MESAFE",
    goPersonalBest: "K\u0130\u015E\u0130SEL REKOR",
    goShards: "YILDIZ",
    goBestShards: (bestShards) => `En \u0130yi Y\u0131ld\u0131z: \u2605 ${bestShards}`,
    goBeatBy: (delta) => `\xD6nceki rekoru +${delta} m ge\xE7tin!`,
    goToBeat: (delta) => `Rekora ${delta} m kald\u0131`,
    retryBtn: "TEKRAR KO\u015E",
    recordGateLabel: (meters) => `K\u0130\u015E\u0130SEL REKOR \u2022 ${meters} m`,
    challengesTitle: "GECE YARISI MEYDAN OKUMALARI",
    challengesShortBtn: "G\xD6REVLER",
    challengesRefreshTitle: "Yeni G\xF6rev Seti",
    challengesToastTag: "MEYDAN OKUMA TAMAMLANDI!",
    challengesReward: (shards) => `+${shards} \u2605 \xD6D\xDCL`,
    challengesCompletedTag: "TAMAMLANDI",
    challengesFocusUsedTag: "ODAK KULLANILDI",
    challengesHudHeader: "GECE G\xD6REVLER\u0130",
    leaderboardBtn: "L\u0130DERL\u0130K",
    leaderboardTitle: "L\u0130DERL\u0130K TABLOSU",
    leaderboardSubtitle: "GECE \xC7ATILARININ EN HIZLI KO\u015EUCULARI",
    leaderboardColRank: "#",
    leaderboardColRunner: "KO\u015EUCU",
    leaderboardColDist: "MESAFE",
    leaderboardColShards: "YILDIZ",
    leaderboardColCombo: "KOMBO",
    leaderboardYouTag: "SEN",
    leaderboardCloseBtn: "KAPAT",
    leaderboardDefaultName: "Ko\u015Fucu",
    leaderboardNamePrompt: (rank) => `TOP 10! #${rank} SIRAYA G\u0130RD\u0130N \u2014 TAKMA ADIN:`,
    leaderboardNamePlaceholder: "Ko\u015Fucu",
    leaderboardSaveBtn: "KAYDET",
    leaderboardSavedMsg: (rank) => `\u2713 #${rank} s\u0131raya kaydedildi!`,
    failReasons: {
      facade: "G\xF6kdelen cephesine \xE7arpt\u0131n!",
      fell: "I\u015F\u0131kl\u0131 \u015Fehir sokaklar\u0131na d\xFC\u015Ft\xFCn.",
      billboard: "Neon tabelaya \xE7arpt\u0131n! Alt\u0131ndan kay veya \xFCst\xFCnden atla.",
      pillar: "Tabela dire\u011Fine \xE7arpt\u0131n!",
      ac: "Havaland\u0131rma \xFCnitesine \xE7arpt\u0131n!"
    },
    callouts: {
      wing_orb: "KANAT K\xDCRES\u0130! +U\xC7U\u015E S\xDCRES\u0130",
      focus_off: "ODAK KAPALI",
      focus_on: "ODAK MODU A\xC7IK!",
      magnet_on: "YILDIZ MIKNATISI!",
      turn_left: "SOLA V\u0130RAJ!",
      turn_right: "SA\u011EA V\u0130RAJ!",
      long_wing_dash: "UZUN KANAT ATILIMI!",
      star_dash: "YILDIZ ATILIMI!",
      wing_boost: "KANAT ATILIMI!",
      wall_run: "DUVAR KO\u015EUSU!",
      wet_boost: "ISLAK HIZLANMA!",
      vault: "ATLAYI\u015E!",
      billboard_vault: "TABELA ATLAYI\u015EI!",
      billboard_slide: "TABELA KAYI\u015EI!",
      near_miss: "KIL PAYI!",
      new_record: "\u2605 YEN\u0130 REKOR! \u2605"
    }
  },
  en: {
    docTitle: "Neon Rooftop Runner",
    kicker: "NIGHT SKYSCRAPERS \u2022 PARKOUR",
    titleMain: "NEON ROOFTOP RUNNER",
    monologue: "\u201CWhile the city sleeps, true freedom begins at the edge of the rooftops... Beneath the rain and moonlight, the sky is the only limit.\u201D",
    startBtn: "START RUN",
    outfitLabel: "OUTFIT",
    outfitNames: {
      classic: "Classic Night Hoodie",
      crimson: "Cyber Crimson Jacket",
      moonlight: "Moonlight White Windbreaker",
      volt: "Neon Volt Vest"
    },
    outfitShort: {
      classic: "Classic",
      crimson: "Cyber Crimson",
      moonlight: "Moonlight",
      volt: "Neon Volt"
    },
    districtZonePrefix: (zoneNum) => `ZONE 0${zoneNum}`,
    districtNames: {
      downtown: "NEON DOWNTOWN",
      industrial: "INDUSTRIAL SECTOR",
      atriums: "SKY ATRIUMS",
      spire: "SPIRE HEIGHTS"
    },
    titleControlsDesktop: "A / D Steer & Turn \u2022 SPACE Jump & Dash \u2022 S Slide \u2022 Q Focus (Toggle) \u2022 E Magnet",
    titleControlsTouch: "Swipe: Lane & Turn \u2022 Tap/Up: Jump & Dash \u2022 Hold: Glide \u2022 Down: Slide",
    hudControlsDesktop: "A / D: Lane & 90\xB0 Turn \u2022 SPACE: Jump / Dash \u2022 S: Slide \u2022 Q: Focus (Toggle) \u2022 E: Magnet",
    hudControlsTouch: "\u25C4\u25BA Swipe: Lane & Turn \u2022 \u25B2/Tap: Jump \u2022 Hold: Glide \u2022 \u25BC Slide",
    hudDistance: "DISTANCE",
    hudBest: "BEST",
    hudCombo: "COMBO",
    hudFlight: "WING FLIGHT",
    hudShards: "SHARDS",
    muteAria: "Toggle Sound",
    muteTitle: "Sound",
    langAria: "Switch Language (Turkish / English)",
    langTitle: "Language: TR / EN",
    turnLeft: "\u25C4 A \u2022 TURN LEFT",
    turnRight: "TURN RIGHT \u2022 D \u25BA",
    turnBoth: "\u25C4 A \u2022 LEFT / RIGHT \u2022 D \u25BA",
    turnLeftTouch: "\u25C4 SWIPE LEFT",
    turnRightTouch: "SWIPE RIGHT \u25BA",
    turnBothTouch: "\u25C4 SWIPE LEFT / RIGHT \u25BA",
    pauseAria: "Pause Game",
    pauseTitle: "Pause (P)",
    pauseOverlayTitle: "PAUSED",
    resumeBtn: "RESUME",
    restartBtn: "RESTART",
    skillFocusName: "FOCUS MODE",
    skillFocusTitle: "Focus Mode (Q - Toggle)",
    skillFocusOn: "ON \u2022 Q: OFF",
    skillFocusOnTouch: "ON \u2022 TAP: OFF",
    skillFocusReady: "TOGGLE \u2022 READY",
    skillFocusLocked: "ENERGY NEEDED",
    skillMagnetName: "MAGNET",
    skillMagnetTitle: "Star Magnet (E)",
    skillMagnetActive: (sec) => `ACTIVE \u2022 ${sec}s`,
    skillMagnetCooldown: (sec) => `COOLDOWN \u2022 ${sec}s`,
    skillMagnetReady: (cost) => `${cost} ENERGY \u2022 READY`,
    skillMagnetLocked: (cost) => `${cost} ENERGY NEEDED`,
    energyTitle: "STAR ENERGY",
    dashGlide: "GLIDE: HOLD SPACE",
    dashGlideTouch: "GLIDE: HOLD SCREEN",
    dashWingReady: (charges) => `WING BOOST READY (\xD7${charges})`,
    dashReady: "DOUBLE DASH READY!",
    dashCollect: "DASH: COLLECT SHARDS",
    gameoverTitle: "RUN ENDED",
    newRecordBadge: "\u2605 NEW RECORD! \u2605",
    goDistance: "DISTANCE",
    goPersonalBest: "PERSONAL BEST",
    goShards: "SHARDS",
    goBestShards: (bestShards) => `Best Shards: \u2605 ${bestShards}`,
    goBeatBy: (delta) => `New personal best by +${delta} m!`,
    goToBeat: (delta) => `${delta} m from personal best`,
    retryBtn: "RUN AGAIN",
    recordGateLabel: (meters) => `PERSONAL BEST \u2022 ${meters} m`,
    challengesTitle: "MIDNIGHT CHALLENGES",
    challengesShortBtn: "CHALLENGES",
    challengesRefreshTitle: "Rotate Challenge Set",
    challengesToastTag: "CHALLENGE COMPLETE!",
    challengesReward: (shards) => `+${shards} \u2605 BONUS`,
    challengesCompletedTag: "DONE",
    challengesFocusUsedTag: "FOCUS USED",
    challengesHudHeader: "MIDNIGHT GOALS",
    leaderboardBtn: "LEADERBOARD",
    leaderboardTitle: "LEADERBOARD",
    leaderboardSubtitle: "FASTEST MIDNIGHT ROOFTOP RUNNERS",
    leaderboardColRank: "#",
    leaderboardColRunner: "RUNNER",
    leaderboardColDist: "DIST",
    leaderboardColShards: "SHARDS",
    leaderboardColCombo: "COMBO",
    leaderboardYouTag: "YOU",
    leaderboardCloseBtn: "CLOSE",
    leaderboardDefaultName: "Runner",
    leaderboardNamePrompt: (rank) => `TOP 10! RANK #${rank} \u2014 ARCADE TAG:`,
    leaderboardNamePlaceholder: "Runner",
    leaderboardSaveBtn: "SAVE",
    leaderboardSavedMsg: (rank) => `\u2713 Saved at rank #${rank}!`,
    failReasons: {
      facade: "You slammed into a skyscraper facade!",
      fell: "You fell into the neon city streets below.",
      billboard: "You hit a neon billboard! Slide under or vault over it.",
      pillar: "You hit a billboard support pillar!",
      ac: "You collided with a ventilation unit!"
    },
    callouts: {
      wing_orb: "WING ORB! +FLIGHT TIME",
      focus_off: "FOCUS OFF",
      focus_on: "FOCUS MODE ON!",
      magnet_on: "STAR MAGNET!",
      turn_left: "LEFT CARVE!",
      turn_right: "RIGHT CARVE!",
      long_wing_dash: "LONG WING DASH!",
      star_dash: "STAR DASH!",
      wing_boost: "WING BOOST!",
      wall_run: "WALL RUN!",
      wet_boost: "WET BOOST!",
      vault: "VAULT!",
      billboard_vault: "BILLBOARD VAULT!",
      billboard_slide: "BILLBOARD SLIDE!",
      near_miss: "NEAR MISS!",
      new_record: "\u2605 NEW RECORD! \u2605"
    }
  }
};

// src/world/outfits.ts
var OUTFITS = {
  classic: {
    id: "classic",
    swatchPrimary: "#151a26",
    swatchAccent: "#52e8ff",
    torsoColor: 1119520,
    torsoRoughness: 0.72,
    torsoMetalness: 0.08,
    sleeveColor: 1119520,
    sleeveRoughness: 0.72,
    sleeveMetalness: 0.08,
    trimColor: 13954303,
    trimEmissive: 5425407,
    trimEmissiveIntensity: 0.45,
    pantsColor: 856088,
    shoeColor: 1382948,
    soleColor: 14349567,
    soleEmissive: 4777471,
    emblemBg: "#11141c",
    emblemStroke: "#d4eeff",
    emblemGlow: "#66d9ff",
    emblemText: "#b4d6f0",
    emblemSub: "#6da8d6",
    auraColor: 5430527,
    trailStops: [
      "rgba(130, 240, 255, 0.92)",
      "rgba(95, 160, 255, 0.45)",
      "rgba(165, 90, 255, 0.0)"
    ]
  },
  crimson: {
    id: "crimson",
    swatchPrimary: "#8c1628",
    swatchAccent: "#38f2ff",
    torsoColor: 8196644,
    torsoRoughness: 0.48,
    torsoMetalness: 0.22,
    sleeveColor: 1645864,
    sleeveRoughness: 0.56,
    sleeveMetalness: 0.18,
    trimColor: 6223871,
    trimEmissive: 2549247,
    trimEmissiveIntensity: 0.9,
    pantsColor: 1184796,
    shoeColor: 2626074,
    soleColor: 10288383,
    soleEmissive: 3732223,
    emblemBg: "#4c0b17",
    emblemStroke: "#5ef7ff",
    emblemGlow: "#26e5ff",
    emblemText: "#ffe2e8",
    emblemSub: "#6ef7ff",
    auraColor: 16729704,
    trailStops: [
      "rgba(255, 76, 112, 0.92)",
      "rgba(72, 232, 255, 0.5)",
      "rgba(56, 242, 255, 0.0)"
    ]
  },
  moonlight: {
    id: "moonlight",
    swatchPrimary: "#dce8f8",
    swatchAccent: "#9072ff",
    torsoColor: 14214389,
    torsoRoughness: 0.26,
    torsoMetalness: 0.32,
    sleeveColor: 13162734,
    sleeveRoughness: 0.28,
    sleeveMetalness: 0.3,
    trimColor: 10257151,
    trimEmissive: 8019199,
    trimEmissiveIntensity: 0.85,
    pantsColor: 1711668,
    shoeColor: 13424876,
    soleColor: 14076159,
    soleEmissive: 9466623,
    emblemBg: "#c8d6ec",
    emblemStroke: "#4c32b8",
    emblemGlow: "#8b6eff",
    emblemText: "#231b52",
    emblemSub: "#5a42c8",
    auraColor: 11969791,
    trailStops: [
      "rgba(230, 240, 255, 0.94)",
      "rgba(156, 124, 255, 0.5)",
      "rgba(105, 72, 240, 0.0)"
    ]
  },
  volt: {
    id: "volt",
    swatchPrimary: "#222d3a",
    swatchAccent: "#c8ff2e",
    torsoColor: 1778736,
    torsoRoughness: 0.58,
    torsoMetalness: 0.28,
    sleeveColor: 2503970,
    sleeveRoughness: 0.5,
    sleeveMetalness: 0.14,
    trimColor: 14221130,
    trimEmissive: 12123930,
    trimEmissiveIntensity: 0.95,
    pantsColor: 1251102,
    shoeColor: 1844268,
    soleColor: 15400824,
    soleEmissive: 13172526,
    emblemBg: "#16202b",
    emblemStroke: "#d4ff3e",
    emblemGlow: "#b2ff1a",
    emblemText: "#f4ff9c",
    emblemSub: "#ffd84d",
    auraColor: 13172526,
    trailStops: [
      "rgba(208, 255, 58, 0.92)",
      "rgba(255, 216, 77, 0.48)",
      "rgba(120, 255, 90, 0.0)"
    ]
  }
};
function isValidOutfitId(val) {
  return val === "classic" || val === "crimson" || val === "moonlight" || val === "volt";
}

// src/systems/challenges.ts
var CHALLENGE_POOL = [
  {
    id: "wallruns_run",
    target: 3,
    rewardShards: 15,
    title: {
      tr: "Tek ko\u015Fuda 3 duvar ko\u015Fusu yap",
      en: "Perform 3 wall-runs in one run"
    },
    short: {
      tr: "3 Duvar Ko\u015Fusu",
      en: "3 Wall-Runs"
    }
  },
  {
    id: "combo_x4",
    target: 4,
    rewardShards: 15,
    title: {
      tr: "\xD74 kombo \xE7arpan\u0131na ula\u015F",
      en: "Reach \xD74 combo multiplier"
    },
    short: {
      tr: "\xD74 Kombo",
      en: "\xD74 Combo"
    }
  },
  {
    id: "shards_no_focus",
    target: 20,
    rewardShards: 20,
    title: {
      tr: "Odak Modu olmadan 20 y\u0131ld\u0131z topla",
      en: "Collect 20 star shards without Focus Mode"
    },
    short: {
      tr: "Odaks\u0131z 20 \u2605",
      en: "20 \u2605 No Focus"
    }
  },
  {
    id: "vaults_run",
    target: 3,
    rewardShards: 15,
    title: {
      tr: "3 engelin \xFCst\xFCnden atla",
      en: "Vault over 3 obstacles"
    },
    short: {
      tr: "3 Atlay\u0131\u015F",
      en: "3 Vaults"
    }
  },
  {
    id: "billboard_slides",
    target: 3,
    rewardShards: 15,
    title: {
      tr: "3 neon tabelan\u0131n alt\u0131ndan kay",
      en: "Slide under 3 neon billboards"
    },
    short: {
      tr: "3 Tabela Kay\u0131\u015F\u0131",
      en: "3 Billboard Slides"
    }
  },
  {
    id: "carve_turns",
    target: 3,
    rewardShards: 15,
    title: {
      tr: "3 keskin 90\xB0 viraj al",
      en: "Carve 3 sharp 90\xB0 turns"
    },
    short: {
      tr: "3 Keskin Viraj",
      en: "3 Carve Turns"
    }
  },
  {
    id: "near_misses",
    target: 3,
    rewardShards: 20,
    title: {
      tr: "3 k\u0131l pay\u0131 ge\xE7i\u015F yap",
      en: "Pull off 3 near-misses"
    },
    short: {
      tr: "3 K\u0131l Pay\u0131",
      en: "3 Near-Misses"
    }
  },
  {
    id: "distance_450",
    target: 450,
    rewardShards: 20,
    title: {
      tr: "Tek ko\u015Fuda 450 m mesafeye ula\u015F",
      en: "Reach 450 m in a single run"
    },
    short: {
      tr: "450 m Ko\u015F",
      en: "Run 450 m"
    }
  },
  {
    id: "reach_industrial",
    target: 1,
    rewardShards: 20,
    title: {
      tr: "Sanayi \xC7at\u0131lar\u0131na ula\u015F (420 m+)",
      en: "Reach Industrial Sector (420 m+)"
    },
    short: {
      tr: "Sanayi B\xF6lgesi",
      en: "Industrial Zone"
    }
  },
  {
    id: "double_dashes",
    target: 3,
    rewardShards: 15,
    title: {
      tr: "Tek ko\u015Fuda 3 y\u0131ld\u0131z at\u0131l\u0131m\u0131 yap",
      en: "Execute 3 star dashes in one run"
    },
    short: {
      tr: "3 Y\u0131ld\u0131z At\u0131l\u0131m\u0131",
      en: "3 Star Dashes"
    }
  }
];
var CHALLENGE_BY_ID = new Map(
  CHALLENGE_POOL.map((c) => [c.id, c])
);
function getTodayDateKey() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function pickMidnightSet(dateKey, rotationIndex) {
  const seed = hashString(`${dateKey}#midnight#${rotationIndex}`);
  const pool = [...CHALLENGE_POOL];
  const chosen = [];
  let s = seed;
  for (let i = 0; i < 3 && pool.length > 0; i++) {
    s = Math.imul(s, 1664525) + 1013904223 >>> 0;
    const idx = s % pool.length;
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return chosen;
}
function createEmptyRunStats() {
  return {
    wallRuns: 0,
    maxComboMultiplier: 1,
    shardsWithoutFocus: 0,
    usedFocus: false,
    vaults: 0,
    billboardSlides: 0,
    turns: 0,
    nearMisses: 0,
    dashes: 0,
    distance: 0,
    reachedIndustrial: false
  };
}
var MidnightChallengeManager = class {
  dateKey;
  rotationIndex = 0;
  completedIds = /* @__PURE__ */ new Set();
  activeSet = [];
  runStats = createEmptyRunStats();
  completedThisRun = /* @__PURE__ */ new Set();
  constructor(initial) {
    this.dateKey = getTodayDateKey();
    if (initial && initial.dateKey === this.dateKey) {
      this.rotationIndex = Number.isFinite(initial.rotationIndex) ? Math.max(0, Math.floor(initial.rotationIndex)) : 0;
      if (Array.isArray(initial.completedIds)) {
        for (const id of initial.completedIds) {
          if (CHALLENGE_BY_ID.has(id)) {
            this.completedIds.add(id);
          }
        }
      }
    }
    this.activeSet = pickMidnightSet(this.dateKey, this.rotationIndex);
  }
  hydrate(saved) {
    const today = getTodayDateKey();
    this.dateKey = today;
    if (saved && saved.dateKey === today) {
      this.rotationIndex = Number.isFinite(saved.rotationIndex) ? Math.max(0, Math.floor(saved.rotationIndex)) : 0;
      this.completedIds.clear();
      if (Array.isArray(saved.completedIds)) {
        for (const id of saved.completedIds) {
          if (CHALLENGE_BY_ID.has(id)) {
            this.completedIds.add(id);
          }
        }
      }
    } else {
      this.rotationIndex = 0;
      this.completedIds.clear();
    }
    this.activeSet = pickMidnightSet(this.dateKey, this.rotationIndex);
  }
  serialize() {
    return {
      dateKey: this.dateKey,
      rotationIndex: this.rotationIndex,
      completedIds: Array.from(this.completedIds)
    };
  }
  rotateSet() {
    this.dateKey = getTodayDateKey();
    this.rotationIndex = (this.rotationIndex + 1) % 100;
    this.completedIds.clear();
    this.completedThisRun.clear();
    this.activeSet = pickMidnightSet(this.dateKey, this.rotationIndex);
  }
  resetRun() {
    this.runStats = createEmptyRunStats();
    this.completedThisRun.clear();
    if (this.activeSet.every((c) => this.completedIds.has(c.id))) {
      this.rotateSet();
    }
  }
  getRunStats() {
    return this.runStats;
  }
  getCompletedCount() {
    return this.activeSet.filter((c) => this.completedIds.has(c.id)).length;
  }
  getCompletedThisRunCount() {
    return this.completedThisRun.size;
  }
  recordWallRun() {
    this.runStats.wallRuns++;
    return this.evaluate();
  }
  recordComboMultiplier(mult) {
    if (mult > this.runStats.maxComboMultiplier) {
      this.runStats.maxComboMultiplier = mult;
      return this.evaluate();
    }
    return [];
  }
  recordFocusUsed() {
    this.runStats.usedFocus = true;
  }
  recordShardsCollected(amount) {
    if (!this.runStats.usedFocus) {
      this.runStats.shardsWithoutFocus += amount;
      return this.evaluate();
    }
    return [];
  }
  recordVault() {
    this.runStats.vaults++;
    return this.evaluate();
  }
  recordBillboardSlide() {
    this.runStats.billboardSlides++;
    return this.evaluate();
  }
  recordTurn() {
    this.runStats.turns++;
    return this.evaluate();
  }
  recordNearMiss() {
    this.runStats.nearMisses++;
    return this.evaluate();
  }
  recordDash() {
    this.runStats.dashes++;
    return this.evaluate();
  }
  recordDistance(distance, district) {
    let changed = false;
    if (distance > this.runStats.distance) {
      this.runStats.distance = distance;
      changed = true;
    }
    if (!this.runStats.reachedIndustrial && (district === "industrial" || distance >= 420)) {
      this.runStats.reachedIndustrial = true;
      changed = true;
    }
    return changed ? this.evaluate() : [];
  }
  getCurrentValue(id) {
    switch (id) {
      case "wallruns_run":
        return this.runStats.wallRuns;
      case "combo_x4":
        return this.runStats.maxComboMultiplier;
      case "shards_no_focus":
        return this.runStats.shardsWithoutFocus;
      case "vaults_run":
        return this.runStats.vaults;
      case "billboard_slides":
        return this.runStats.billboardSlides;
      case "carve_turns":
        return this.runStats.turns;
      case "near_misses":
        return this.runStats.nearMisses;
      case "distance_450":
        return this.runStats.distance;
      case "reach_industrial":
        return this.runStats.reachedIndustrial ? 1 : 0;
      case "double_dashes":
        return this.runStats.dashes;
    }
  }
  evaluate() {
    const newlyCompleted = [];
    for (const ch of this.activeSet) {
      if (this.completedIds.has(ch.id)) continue;
      if (ch.id === "shards_no_focus" && this.runStats.usedFocus) continue;
      if (this.getCurrentValue(ch.id) >= ch.target) {
        this.completedIds.add(ch.id);
        this.completedThisRun.add(ch.id);
        newlyCompleted.push(ch);
      }
    }
    return newlyCompleted;
  }
  getViews(lang) {
    return this.activeSet.map((ch) => {
      const done = this.completedIds.has(ch.id);
      const raw = done ? ch.target : this.getCurrentValue(ch.id);
      return {
        id: ch.id,
        title: ch.title[lang],
        short: ch.short[lang],
        current: Math.min(ch.target, raw),
        target: ch.target,
        rewardShards: ch.rewardShards,
        completed: done,
        failedForRun: !done && ch.id === "shards_no_focus" && this.runStats.usedFocus
      };
    });
  }
};

// src/systems/leaderboard.ts
var MAX_LEADERBOARD_ENTRIES = 10;
var DEFAULT_RIVALS = [
  {
    id: "rival_kurogane",
    name: "Kurogane",
    distance: 1420,
    shards: 94,
    maxCombo: 5,
    outfit: "crimson",
    date: "2026-12-01",
    isPlayer: false
  },
  {
    id: "rival_nova",
    name: "Nova",
    distance: 1080,
    shards: 72,
    maxCombo: 4,
    outfit: "moonlight",
    date: "2026-12-03",
    isPlayer: false
  },
  {
    id: "rival_vex",
    name: "Vex",
    distance: 760,
    shards: 51,
    maxCombo: 4,
    outfit: "volt",
    date: "2026-12-05",
    isPlayer: false
  },
  {
    id: "rival_sora",
    name: "Sora",
    distance: 520,
    shards: 34,
    maxCombo: 3,
    outfit: "classic",
    date: "2026-12-07",
    isPlayer: false
  },
  {
    id: "rival_kira09",
    name: "Kira-09",
    distance: 310,
    shards: 20,
    maxCombo: 2,
    outfit: "crimson",
    date: "2026-12-09",
    isPlayer: false
  },
  {
    id: "rival_ren",
    name: "Ren",
    distance: 160,
    shards: 11,
    maxCombo: 2,
    outfit: "classic",
    date: "2026-12-10",
    isPlayer: false
  }
];
function sanitizeArcadeHandle(raw, fallback) {
  const cleaned = raw.replace(/[^\p{L}\p{N}\s._-]/gu, "").trim().slice(0, 14);
  return cleaned.length > 0 ? cleaned : fallback;
}
function sortLeaderboard(entries) {
  return [...entries].sort((a, b) => {
    if (b.distance !== a.distance) return b.distance - a.distance;
    if (b.shards !== a.shards) return b.shards - a.shards;
    return b.maxCombo - a.maxCombo;
  }).slice(0, MAX_LEADERBOARD_ENTRIES);
}
function normalizeLeaderboard(raw) {
  if (!Array.isArray(raw) || raw.length === 0) {
    return sortLeaderboard(DEFAULT_RIVALS.map((e) => ({ ...e })));
  }
  const valid = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const obj = item;
    const distance = Number.isFinite(obj.distance) ? Math.max(0, Math.floor(obj.distance)) : 0;
    const shards = Number.isFinite(obj.shards) ? Math.max(0, Math.floor(obj.shards)) : 0;
    const maxCombo = Number.isFinite(obj.maxCombo) ? Math.max(1, Math.min(5, Math.floor(obj.maxCombo))) : 1;
    const outfit = isValidOutfitId(obj.outfit) ? obj.outfit : "classic";
    const name = typeof obj.name === "string" && obj.name.trim() ? obj.name.trim().slice(0, 14) : "Runner";
    const date = typeof obj.date === "string" && obj.date.length >= 4 ? obj.date.slice(0, 10) : getTodayDateKey();
    const id = typeof obj.id === "string" && obj.id ? obj.id : `entry_${valid.length}`;
    valid.push({
      id,
      name,
      distance,
      shards,
      maxCombo,
      outfit,
      date,
      isPlayer: Boolean(obj.isPlayer)
    });
  }
  if (valid.length === 0) {
    return sortLeaderboard(DEFAULT_RIVALS.map((e) => ({ ...e })));
  }
  return sortLeaderboard(valid);
}
function qualifiesForLeaderboard(entries, distance) {
  if (distance <= 0) return false;
  if (entries.length < MAX_LEADERBOARD_ENTRIES) return true;
  const lowest = entries[entries.length - 1];
  return distance > lowest.distance;
}
function upsertLeaderboardRun(entries, run) {
  const withoutSameId = entries.filter((e) => e.id !== run.id);
  const nextEntry = { ...run, isPlayer: true };
  const sorted = sortLeaderboard([...withoutSameId, nextEntry]);
  const idx = sorted.findIndex((e) => e.id === run.id);
  return { entries: sorted, rank: idx >= 0 ? idx + 1 : -1 };
}

// src/platform.ts
var memoryFallback = /* @__PURE__ */ new Map();
function safeLocalGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`neon_cati_${key}`);
    if (raw !== null) {
      return JSON.parse(raw);
    }
  } catch {
  }
  return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
}
function safeLocalSet(key, value) {
  memoryFallback.set(key, value);
  try {
    window.localStorage.setItem(`neon_cati_${key}`, JSON.stringify(value));
  } catch {
  }
}
var DEFAULT_RECORDS = {
  bestDistance: 0,
  bestShards: 0,
  totalShards: 0,
  muted: false,
  lang: "tr",
  outfit: "classic",
  playerName: "",
  challenges: null,
  leaderboard: normalizeLeaderboard(null)
};
function loadSavedLangSync() {
  const saved = safeLocalGet("lang", "tr");
  return saved === "en" ? "en" : "tr";
}
function saveLangSync(lang) {
  safeLocalSet("lang", lang);
}
function loadSavedOutfitSync() {
  const saved = safeLocalGet("outfit", "classic");
  return isValidOutfitId(saved) ? saved : "classic";
}
function saveOutfitSync(outfit) {
  safeLocalSet("outfit", outfit);
}
function loadSavedPlayerNameSync() {
  const saved = safeLocalGet("player_name", "");
  return typeof saved === "string" ? saved.slice(0, 14) : "";
}
function savePlayerNameSync(name) {
  safeLocalSet("player_name", name.slice(0, 14));
}
function loadLeaderboardSync() {
  const saved = safeLocalGet("leaderboard_v1", null);
  return normalizeLeaderboard(saved);
}
function saveLeaderboardSync(entries) {
  safeLocalSet("leaderboard_v1", entries);
}
function loadChallengesSync() {
  const saved = safeLocalGet("challenges_v1", null);
  return saved && typeof saved === "object" ? saved : null;
}
function saveChallengesSync(state) {
  safeLocalSet("challenges_v1", state);
}
async function loadRecords() {
  const storage = window.pillowfort?.storage;
  const localLang = loadSavedLangSync();
  const localOutfit = loadSavedOutfitSync();
  const localName = loadSavedPlayerNameSync();
  const localLeaderboard = loadLeaderboardSync();
  const localChallenges = loadChallengesSync();
  const localRec = safeLocalGet("records_v1", null);
  try {
    const raw = storage ? await Promise.race([
      storage.get("records_v1", null),
      new Promise((resolve) => setTimeout(() => resolve(null), 600))
    ]) : localRec;
    const src = raw && typeof raw === "object" ? raw : localRec;
    if (!src || typeof src !== "object") {
      return {
        ...DEFAULT_RECORDS,
        lang: localLang,
        outfit: localOutfit,
        playerName: localName,
        challenges: localChallenges,
        leaderboard: localLeaderboard
      };
    }
    const resolvedLang = src.lang === "en" || src.lang === "tr" ? src.lang : localLang;
    const resolvedOutfit = isValidOutfitId(src.outfit) ? src.outfit : localOutfit;
    const resolvedName = typeof src.playerName === "string" && src.playerName.trim() ? src.playerName.trim().slice(0, 14) : localName;
    const resolvedLeaderboard = Array.isArray(src.leaderboard) && src.leaderboard.length > 0 ? normalizeLeaderboard(src.leaderboard) : localLeaderboard;
    const resolvedChallenges = src.challenges && typeof src.challenges === "object" ? src.challenges : localChallenges;
    return {
      bestDistance: Number.isFinite(src.bestDistance) && src.bestDistance >= 0 ? Math.floor(src.bestDistance) : 0,
      bestShards: Number.isFinite(src.bestShards) && src.bestShards >= 0 ? Math.floor(src.bestShards) : 0,
      totalShards: Number.isFinite(src.totalShards) && src.totalShards >= 0 ? Math.floor(src.totalShards) : 0,
      muted: Boolean(src.muted),
      lang: resolvedLang,
      outfit: resolvedOutfit,
      playerName: resolvedName,
      challenges: resolvedChallenges,
      leaderboard: resolvedLeaderboard
    };
  } catch {
    return {
      ...DEFAULT_RECORDS,
      lang: localLang,
      outfit: localOutfit,
      playerName: localName,
      challenges: localChallenges,
      leaderboard: localLeaderboard
    };
  }
}
function saveRecords(records) {
  safeLocalSet("records_v1", records);
  safeLocalSet("lang", records.lang);
  safeLocalSet("outfit", records.outfit);
  safeLocalSet("player_name", records.playerName);
  safeLocalSet("leaderboard_v1", records.leaderboard);
  if (records.challenges) {
    safeLocalSet("challenges_v1", records.challenges);
  }
  const storage = window.pillowfort?.storage;
  if (storage) {
    storage.set("records_v1", records).catch(() => {
    });
  }
}
function registerAutoSave(getRecords) {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => ({
        records_v1: getRecords()
      }),
      { intervalMs: 12e3 }
    );
  }
  return () => {
  };
}
function isCoarsePointer() {
  try {
    return window.matchMedia("(pointer: coarse)").matches;
  } catch {
    return false;
  }
}
function pulseHaptic(ms = 14) {
  try {
    navigator.vibrate?.(ms);
  } catch {
  }
}

// src/systems/audio.ts
var AudioManager = class {
  ctx = null;
  masterGain = null;
  bgmEl = null;
  muted = false;
  unlocked = false;
  fallbackTimer = null;
  fallbackStep = 0;
  // Dynamic time-scale (Focus Mode) & rain ambience nodes
  timeScale = 1;
  rainIntensity = 0.45;
  rainGain = null;
  rainFilter = null;
  rainSrc = null;
  constructor(initialMuted = false) {
    this.muted = initialMuted;
  }
  isMuted() {
    return this.muted;
  }
  setMuted(mute) {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.85, this.ctx.currentTime, 0.03);
    }
    if (this.bgmEl) {
      this.bgmEl.muted = mute;
    }
  }
  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }
  getPitchScale() {
    return 0.58 + 0.42 * Math.max(0.35, Math.min(1, this.timeScale));
  }
  getDurScale() {
    return 1 / Math.max(0.55, this.getPitchScale());
  }
  unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      if (this.bgmEl && this.bgmEl.paused && !this.muted) {
        this.bgmEl.play().catch(() => {
        });
      }
      return;
    }
    this.unlocked = true;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.85;
        this.masterGain.connect(this.ctx.destination);
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {
          });
        }
        this.startRainAmbience();
      }
    } catch {
    }
    try {
      const audio = new Audio("assets/audio/bgm.mp3");
      audio.loop = true;
      audio.volume = 0.4;
      audio.muted = this.muted;
      this.bgmEl = audio;
      audio.play().catch(() => {
        this.startSynthBgmFallback();
      });
    } catch {
      this.startSynthBgmFallback();
    }
  }
  startRainAmbience() {
    if (!this.ctx || !this.masterGain || this.rainSrc) return;
    try {
      const sr = this.ctx.sampleRate;
      const len = sr * 3;
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.14) * 0.55;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const highpass = this.ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 320;
      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 1500;
      lowpass.Q.value = 0.6;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.05;
      src.connect(highpass).connect(lowpass).connect(gain).connect(this.masterGain);
      src.start();
      this.rainSrc = src;
      this.rainFilter = lowpass;
      this.rainGain = gain;
      this.applyRainAmbienceParams();
    } catch {
    }
  }
  applyRainAmbienceParams() {
    if (!this.ctx || !this.rainGain || !this.rainFilter) return;
    const now = this.ctx.currentTime;
    const r = Math.max(0.1, Math.min(1, this.rainIntensity));
    const ts = Math.max(0.4, Math.min(1, this.timeScale));
    const targetGain = (0.022 + r * r * 0.12) * (0.7 + 0.3 * ts);
    const targetFreq = (850 + r * 1950) * (0.55 + 0.45 * ts);
    this.rainGain.gain.setTargetAtTime(targetGain, now, 0.18);
    this.rainFilter.frequency.setTargetAtTime(targetFreq, now, 0.18);
  }
  setRainIntensity(intensity) {
    const clamped = Math.max(0.1, Math.min(1, intensity));
    if (Math.abs(clamped - this.rainIntensity) > 0.015) {
      this.rainIntensity = clamped;
      this.applyRainAmbienceParams();
    }
  }
  playThunder(delaySec = 0.75, strength = 0.85) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime + Math.max(0.05, delaySec);
    const s = Math.max(0.4, Math.min(1.2, strength));
    const ps = this.getPitchScale();
    const duration = (2.4 + Math.random() * 1.1) * this.getDurScale();
    try {
      const sr = this.ctx.sampleRate;
      const len = Math.max(1, Math.floor(sr * duration));
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let brown = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const white = Math.random() * 2 - 1;
        brown = (brown + 0.045 * white) / 1.045;
        const env = Math.pow(1 - t, 1.35) * (0.65 + 0.35 * Math.sin(t * Math.PI * 5.2 + 0.6)) * Math.min(1, t * 14);
        data[i] = (brown * 2.8 + white * 0.18) * env;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(280 * ps, now);
      filter.frequency.exponentialRampToValueAtTime(78 * ps, now + duration);
      filter.Q.value = 1.2;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(1e-3, now);
      g.gain.linearRampToValueAtTime(0.32 * s, now + 0.12);
      g.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      src.connect(filter).connect(g).connect(this.masterGain);
      src.start(now);
      src.stop(now + duration + 0.05);
      const sub = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(72 * ps, now);
      sub.frequency.exponentialRampToValueAtTime(32 * ps, now + 0.85 * this.getDurScale());
      sg.gain.setValueAtTime(0.18 * s, now);
      sg.gain.exponentialRampToValueAtTime(1e-3, now + 0.9 * this.getDurScale());
      sub.connect(sg).connect(this.masterGain);
      sub.start(now);
      sub.stop(now + 0.95 * this.getDurScale());
    } catch {
    }
  }
  startSynthBgmFallback() {
    if (this.fallbackTimer !== null || !this.ctx) return;
    const bassNotes = [110, 110, 130.81, 146.83, 98, 98, 123.47, 130.81];
    const arpNotes = [440, 523.25, 659.25, 523.25, 392, 493.88, 587.33, 493.88];
    this.fallbackTimer = window.setInterval(() => {
      if (this.muted || !this.ctx || !this.masterGain || this.ctx.state !== "running") return;
      const now = this.ctx.currentTime;
      const idx = this.fallbackStep % bassNotes.length;
      this.fallbackStep++;
      const ps = this.getPitchScale();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(bassNotes[idx] * ps, now);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(340 * ps, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.22);
      osc.connect(filter).connect(gain).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.23);
      const arp = this.ctx.createOscillator();
      const ag = this.ctx.createGain();
      arp.type = "triangle";
      arp.frequency.setValueAtTime(arpNotes[idx] * ps, now);
      ag.gain.setValueAtTime(0.035, now);
      ag.gain.exponentialRampToValueAtTime(1e-3, now + 0.2);
      arp.connect(ag).connect(this.masterGain);
      arp.start(now);
      arp.stop(now + 0.21);
    }, 250);
  }
  playClick() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.06);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.08);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
  }
  playFootstep(wet = false, rainIntensity = this.rainIntensity) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const jitter = 0.92 + Math.random() * 0.16;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime((wet ? 138 : 112) * ps * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(42 * ps, now + 0.055);
    g.gain.setValueAtTime(wet ? 0.12 : 0.085, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.062);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.068);
    const splashVol = wet ? 0.085 : 0.025 + rainIntensity * 0.045;
    this.playNoiseBurst(0.048, (wet ? 2500 : 1900) * ps * jitter, splashVol);
  }
  playWallRunStep() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const jitter = 0.94 + Math.random() * 0.14;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(215 * ps * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(88 * ps, now + 0.048);
    g.gain.setValueAtTime(0.095, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.054);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
    this.playNoiseBurst(0.04, 2800 * ps, 0.048);
  }
  playLand(impactSpeed = 10, wet = false) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const intensity = Math.max(0.35, Math.min(1.25, impactSpeed / 14));
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(34 * ps, now + 0.13);
    g.gain.setValueAtTime(0.22 * intensity, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.15);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
    this.playNoiseBurst(0.11, (wet ? 1850 : 1200) * ps, 0.11 * intensity);
  }
  playJump() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(205 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(560 * ps, now + 0.14 * ds);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.16 * ds);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17 * ds);
    this.playSweptNoise(0.15 * ds, 720 * ps, 2400 * ps, 0.085);
  }
  playVault(isBillboard = false) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    this.playNoiseBurst(0.06, (isBillboard ? 2600 : 1700) * ps, 0.12);
    const freqs = isBillboard ? [320, 640] : [250, 460];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f * ps, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.65 * ps, now + 0.16 * ds);
      g.gain.setValueAtTime(idx === 0 ? 0.14 : 0.09, now);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.19 * ds);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.21 * ds);
    });
  }
  playDoubleDash() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(150 * ps, now);
    sub.frequency.exponentialRampToValueAtTime(48 * ps, now + 0.16 * ds);
    sg.gain.setValueAtTime(0.18, now);
    sg.gain.exponentialRampToValueAtTime(1e-3, now + 0.18 * ds);
    sub.connect(sg).connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.19 * ds);
    [440, 659.25, 880].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq * 0.85 * ps, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.48 * ps, now + 0.22 * ds);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.28 * ds);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.3 * ds);
    });
    this.playSweptNoise(0.22 * ds, 1200 * ps, 3600 * ps, 0.13);
  }
  playSlide(wet = false) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    this.playSweptNoise(0.38 * ds, (wet ? 2200 : 1450) * ps, 480 * ps, wet ? 0.16 : 0.14);
  }
  playWallRun() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(280 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(440 * ps, now + 0.1);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.13);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);
    this.playNoiseBurst(0.08, 2200 * ps, 0.08);
  }
  playShard(combo = 0) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
    const base = scale[combo % scale.length] * ps;
    [base, base * 1.5].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.03);
      g.gain.setValueAtTime(0.15, now + i * 0.03);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.28 + i * 0.05);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.03);
      osc.stop(now + 0.34 + i * 0.05);
    });
  }
  playWetBoost() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    this.playSweptNoise(0.24, 1800 * ps, 3400 * ps, 0.13);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(320 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(760 * ps, now + 0.22);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.24);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }
  playCarveTurn() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    this.playSweptNoise(0.24, 1400 * ps, 2600 * ps, 0.14);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(620 * ps, now + 0.18);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.22);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }
  playDistrictShift() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    [392, 523.25, 659.25].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * ps, now + i * 0.07);
      g.gain.setValueAtTime(0.1, now + i * 0.07);
      g.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.07 + 0.55);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.58);
    });
  }
  setTimeScale(scale) {
    const clamped = Math.max(0.35, Math.min(1, scale));
    if (Math.abs(clamped - this.timeScale) > 0.01) {
      this.timeScale = clamped;
      this.applyRainAmbienceParams();
    }
    if (this.bgmEl) {
      const targetRate = Math.max(0.7, Math.min(1, 0.72 + clamped * 0.28));
      if (Math.abs(this.bgmEl.playbackRate - targetRate) > 0.01) {
        this.bgmEl.playbackRate = targetRate;
      }
    }
  }
  /**
   * Returns a smooth 0..1 synthwave beat pulse synced to the BGM playback position
   * at 120 BPM (2 beats/sec), cleanly falling back to elapsed time when BGM is inactive.
   */
  getBeatPulse(elapsed) {
    const bpm = 120;
    const beatsPerSec = bpm / 60;
    const t = this.bgmEl && !this.bgmEl.paused && Number.isFinite(this.bgmEl.currentTime) && this.bgmEl.currentTime > 0 ? this.bgmEl.currentTime : elapsed;
    const phase = t * beatsPerSec % 1;
    return Math.pow(1 - phase, 2.2);
  }
  playNewRecord() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      g.gain.setValueAtTime(0.14, now + i * 0.055);
      g.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.055 + 0.42);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.45);
    });
  }
  playFocusStart() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.36);
    g.gain.setValueAtTime(0.2, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.42);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.44);
    const shimmer = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    shimmer.type = "triangle";
    shimmer.frequency.setValueAtTime(880, now);
    shimmer.frequency.exponentialRampToValueAtTime(440, now + 0.32);
    sg.gain.setValueAtTime(0.08, now);
    sg.gain.exponentialRampToValueAtTime(1e-3, now + 0.34);
    shimmer.connect(sg).connect(this.masterGain);
    shimmer.start(now);
    shimmer.stop(now + 0.36);
  }
  playFocusEnd() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(460, now + 0.2);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.22);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }
  playMagnetStart() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq * ps, now + i * 0.045);
      g.gain.setValueAtTime(0.13, now + i * 0.045);
      g.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.045 + 0.28);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.3);
    });
  }
  playWingOrb() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    [587.33, 880, 1174.66, 1479.98].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq * ps, now + i * 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.06 * ps, now + i * 0.04 + 0.36);
      g.gain.setValueAtTime(0.13, now + i * 0.04);
      g.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.04 + 0.42);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.44);
    });
    this.playSweptNoise(0.24, 1600 * ps, 3800 * ps, 0.085);
  }
  playWingBoost() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    [523.25, 783.99, 1046.5].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq * 0.9 * ps, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.55 * ps, now + 0.28 * ds);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.34 * ds);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.36 * ds);
    });
    this.playSweptNoise(0.26 * ds, 1200 * ps, 3200 * ps, 0.12);
  }
  playNearMiss() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    this.playSweptNoise(0.18, 2800 * ps, 680 * ps, 0.14);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(740 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(1180 * ps, now + 0.11);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.14);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }
  playChallengeComplete() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      g.gain.setValueAtTime(0.14, now + i * 0.06);
      g.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.06 + 0.44);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.48);
    });
  }
  playFall() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sawtooth";
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + 0.9);
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.95);
    g.gain.setValueAtTime(0.2, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 1);
    osc.connect(filter).connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.05);
    this.playNoiseBurst(0.65, 500, 0.12);
  }
  playNoiseBurst(duration, filterFreq, volume) {
    if (!this.ctx || !this.masterGain) return;
    const sampleRate = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = Math.max(120, filterFreq);
    filter.Q.value = 0.9;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(1e-3, this.ctx.currentTime + duration);
    src.connect(filter).connect(g).connect(this.masterGain);
    src.start();
  }
  playSweptNoise(duration, startFreq, endFreq, volume) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const sampleRate = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      data[i] = (Math.random() * 2 - 1) * Math.sin(Math.min(1, t * 8) * (Math.PI * 0.5)) * (1 - t);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(Math.max(120, startFreq), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(120, endFreq), now + duration);
    filter.Q.value = 1.1;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + duration);
    src.connect(filter).connect(g).connect(this.masterGain);
    src.start(now);
  }
  dispose() {
    if (this.fallbackTimer !== null) {
      clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.rainSrc) {
      try {
        this.rainSrc.stop();
      } catch {
      }
      this.rainSrc = null;
    }
    if (this.bgmEl) {
      this.bgmEl.pause();
      this.bgmEl = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {
      });
      this.ctx = null;
    }
  }
};

// src/systems/input.ts
var SWIPE_VERTICAL_THRESHOLD = 20;
var SWIPE_HORIZONTAL_THRESHOLD = 18;
var SWIPE_TURN_THRESHOLD = 26;
var TAP_MAX_DURATION_MS = 260;
var InputController = class {
  constructor(canvas, onAnyAction, onInputModeChange) {
    this.canvas = canvas;
    this.onAnyAction = onAnyAction;
    this.onInputModeChange = onInputModeChange;
    this.handleWindowTouchDetect = () => {
      this.setTouchMode(true);
    };
    this.handleKeyDown = (e) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(e.code)) {
        e.preventDefault();
      }
      if ([
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "KeyA",
        "KeyD",
        "KeyW",
        "KeyS",
        "Space",
        "KeyQ",
        "KeyE"
      ].includes(e.code)) {
        this.setTouchMode(false);
      }
      if (!this.keys.has(e.code)) {
        if (e.code === "ArrowLeft" || e.code === "KeyA") {
          this.turnLeftQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === "ArrowRight" || e.code === "KeyD") {
          this.turnRightQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
          this.jumpQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === "ArrowDown" || e.code === "KeyS" || e.code === "ShiftLeft" || e.code === "KeyC") {
          this.slideQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === "KeyQ") {
          this.focusQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === "KeyE") {
          this.magnetQueued = true;
          this.onAnyAction?.();
        }
      }
      this.keys.add(e.code);
    };
    this.handleKeyUp = (e) => {
      this.keys.delete(e.code);
    };
    this.handleTouchStart = (e) => {
      if (e.cancelable) e.preventDefault();
      this.setTouchMode(true);
      this.onAnyAction?.();
      if (this.activeTouchId !== null || e.changedTouches.length === 0) return;
      const t = e.changedTouches[0];
      this.activeTouchId = t.identifier;
      this.touchStartX = t.clientX;
      this.touchStartY = t.clientY;
      this.touchStartTime = performance.now();
      this.touchActive = true;
      this.touchMoved = false;
      this.touchVerticalFired = false;
      this.touchHoldingJump = false;
      this.touchHoldingSlide = false;
      this.touchSwipeTurnDir = 0;
    };
    this.handleTouchMove = (e) => {
      if (e.cancelable) e.preventDefault();
      if (!this.touchActive || this.activeTouchId === null) return;
      const t = this.findTouchById(e.touches, this.activeTouchId);
      if (!t) return;
      const dx = t.clientX - this.touchStartX;
      const dy = t.clientY - this.touchStartY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      if (!this.touchVerticalFired && absDy >= SWIPE_VERTICAL_THRESHOLD && absDy > absDx * 1.05) {
        this.touchMoved = true;
        this.touchVerticalFired = true;
        if (dy < 0) {
          this.jumpQueued = true;
          this.touchHoldingJump = true;
          this.touchHoldingSlide = false;
        } else {
          this.slideQueued = true;
          this.touchHoldingSlide = true;
          this.touchHoldingJump = false;
        }
        return;
      }
      if (absDx >= SWIPE_HORIZONTAL_THRESHOLD && absDx >= absDy * 0.85) {
        this.touchMoved = true;
        this.touchSteer = Math.max(-1, Math.min(1, dx / 58));
        this.touchSteerTimer = 0.24;
        if (absDx >= SWIPE_TURN_THRESHOLD) {
          const dir = dx < 0 ? -1 : 1;
          if (this.touchSwipeTurnDir !== dir) {
            this.touchSwipeTurnDir = dir;
            if (dir < 0) this.turnLeftQueued = true;
            else this.turnRightQueued = true;
            this.touchStartX = t.clientX;
          }
        }
      }
    };
    this.handleTouchEnd = (e) => {
      if (this.activeTouchId === null) return;
      const ended = this.findTouchById(e.changedTouches, this.activeTouchId);
      if (!ended) return;
      const elapsedMs = performance.now() - this.touchStartTime;
      if (this.touchActive && !this.touchMoved && elapsedMs < TAP_MAX_DURATION_MS) {
        this.jumpQueued = true;
      }
      this.resetTouchState();
    };
    this.handleTouchCancel = (e) => {
      if (this.activeTouchId === null) return;
      if (this.findTouchById(e.changedTouches, this.activeTouchId)) {
        this.resetTouchState();
      }
    };
    window.addEventListener("keydown", this.handleKeyDown, { passive: false });
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("touchstart", this.handleWindowTouchDetect, { passive: true });
    this.canvas.addEventListener("touchstart", this.handleTouchStart, { passive: false });
    this.canvas.addEventListener("touchmove", this.handleTouchMove, { passive: false });
    this.canvas.addEventListener("touchend", this.handleTouchEnd, { passive: true });
    this.canvas.addEventListener("touchcancel", this.handleTouchCancel, { passive: true });
  }
  canvas;
  keys = /* @__PURE__ */ new Set();
  jumpQueued = false;
  slideQueued = false;
  focusQueued = false;
  magnetQueued = false;
  turnLeftQueued = false;
  turnRightQueued = false;
  // Touch gesture state (tracked per active finger ID for multi-touch safety)
  activeTouchId = null;
  touchStartX = 0;
  touchStartY = 0;
  touchStartTime = 0;
  touchActive = false;
  touchMoved = false;
  touchVerticalFired = false;
  touchHoldingJump = false;
  touchHoldingSlide = false;
  touchSwipeTurnDir = 0;
  touchSteer = 0;
  touchSteerTimer = 0;
  touchMode = isCoarsePointer();
  prevGpJump = false;
  prevGpSlide = false;
  prevGpFocus = false;
  prevGpMagnet = false;
  prevGpLeft = false;
  prevGpRight = false;
  onAnyAction;
  onInputModeChange;
  handleKeyDown;
  handleKeyUp;
  handleTouchStart;
  handleTouchMove;
  handleTouchEnd;
  handleTouchCancel;
  handleWindowTouchDetect;
  findTouchById(list, id) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].identifier === id) return list[i];
    }
    return null;
  }
  resetTouchState() {
    this.activeTouchId = null;
    this.touchActive = false;
    this.touchMoved = false;
    this.touchVerticalFired = false;
    this.touchHoldingJump = false;
    this.touchHoldingSlide = false;
    this.touchSwipeTurnDir = 0;
  }
  setTouchMode(isTouch) {
    if (this.touchMode === isTouch) return;
    this.touchMode = isTouch;
    this.onInputModeChange?.(isTouch);
  }
  isTouchMode() {
    return this.touchMode;
  }
  triggerFocus() {
    this.focusQueued = true;
    this.onAnyAction?.();
  }
  triggerMagnet() {
    this.magnetQueued = true;
    this.onAnyAction?.();
  }
  poll(dt) {
    let steer = 0;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) steer -= 1;
    if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) steer += 1;
    if (this.touchSteerTimer > 0) {
      this.touchSteerTimer = Math.max(0, this.touchSteerTimer - dt);
      if (steer === 0) steer = this.touchSteer;
    }
    let jumpHeld = this.keys.has("Space") || this.keys.has("ArrowUp") || this.keys.has("KeyW") || this.touchActive && (!this.touchMoved || this.touchHoldingJump);
    let slideHeld = this.keys.has("ArrowDown") || this.keys.has("KeyS") || this.keys.has("ShiftLeft") || this.keys.has("KeyC") || this.touchActive && this.touchHoldingSlide;
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        const axisX = pad.axes[0] ?? 0;
        if (Math.abs(axisX) > 0.2) {
          steer = Math.max(-1, Math.min(1, axisX));
        }
        if (pad.buttons[14]?.pressed) steer = -1;
        if (pad.buttons[15]?.pressed) steer = 1;
        const gpLeft = Boolean(pad.buttons[14]?.pressed || axisX < -0.55);
        const gpRight = Boolean(pad.buttons[15]?.pressed || axisX > 0.55);
        const gpJump = Boolean(pad.buttons[0]?.pressed || pad.buttons[12]?.pressed);
        const gpSlide = Boolean(pad.buttons[1]?.pressed || pad.buttons[13]?.pressed);
        const gpFocus = Boolean(pad.buttons[4]?.pressed || pad.buttons[2]?.pressed);
        const gpMagnet = Boolean(pad.buttons[5]?.pressed || pad.buttons[3]?.pressed);
        if (gpLeft && !this.prevGpLeft) this.turnLeftQueued = true;
        if (gpRight && !this.prevGpRight) this.turnRightQueued = true;
        if (gpJump && !this.prevGpJump) this.jumpQueued = true;
        if (gpSlide && !this.prevGpSlide) this.slideQueued = true;
        if (gpFocus && !this.prevGpFocus) this.focusQueued = true;
        if (gpMagnet && !this.prevGpMagnet) this.magnetQueued = true;
        if (gpJump) jumpHeld = true;
        if (gpSlide) slideHeld = true;
        this.prevGpLeft = gpLeft;
        this.prevGpRight = gpRight;
        this.prevGpJump = gpJump;
        this.prevGpSlide = gpSlide;
        this.prevGpFocus = gpFocus;
        this.prevGpMagnet = gpMagnet;
        break;
      }
    } catch {
    }
    const state = {
      steer,
      turnLeftPressed: this.turnLeftQueued,
      turnRightPressed: this.turnRightQueued,
      jumpPressed: this.jumpQueued,
      jumpHeld,
      slidePressed: this.slideQueued,
      slideHeld,
      focusPressed: this.focusQueued,
      magnetPressed: this.magnetQueued
    };
    this.jumpQueued = false;
    this.slideQueued = false;
    this.focusQueued = false;
    this.magnetQueued = false;
    this.turnLeftQueued = false;
    this.turnRightQueued = false;
    return state;
  }
  clearQueued() {
    this.jumpQueued = false;
    this.slideQueued = false;
    this.focusQueued = false;
    this.magnetQueued = false;
    this.turnLeftQueued = false;
    this.turnRightQueued = false;
    this.touchSteer = 0;
    this.touchSteerTimer = 0;
    this.resetTouchState();
  }
  dispose() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("touchstart", this.handleWindowTouchDetect);
    this.canvas.removeEventListener("touchstart", this.handleTouchStart);
    this.canvas.removeEventListener("touchmove", this.handleTouchMove);
    this.canvas.removeEventListener("touchend", this.handleTouchEnd);
    this.canvas.removeEventListener("touchcancel", this.handleTouchCancel);
  }
};

// src/world/atmosphere.ts
import * as THREE from "three";

// src/world/districts.ts
var DISTRICT_LENGTH_METERS = 420;
var DISTRICT_ORDER = ["downtown", "industrial", "atriums", "spire"];
var DISTRICTS = {
  downtown: {
    id: "downtown",
    index: 0,
    bgColor: 462110,
    fogColor: 594730,
    fogDensity: 64e-4,
    skyTop: 263956,
    skyMid: 859197,
    skyHorizon: 1452884,
    neonFillColor: 16732856,
    neonFillIntensity: 0.75,
    trimPrimaryBase: 3856117,
    trimPrimaryPeak: 9894911,
    trimSecondaryBase: 15089333,
    trimSecondaryPeak: 16749284,
    wallEmissive: 1264248,
    facadeEmissive: 2046566,
    rooftopTint: 10270936,
    hudAccent: "#48e5ff"
  },
  industrial: {
    id: "industrial",
    index: 1,
    bgColor: 1183002,
    fogColor: 1905700,
    fogDensity: 72e-4,
    skyTop: 591375,
    skyMid: 1971494,
    skyHorizon: 3547692,
    neonFillColor: 16747576,
    neonFillIntensity: 0.92,
    trimPrimaryBase: 16749108,
    trimPrimaryPeak: 16764792,
    trimSecondaryBase: 2545844,
    trimSecondaryPeak: 9371624,
    wallEmissive: 6041108,
    facadeEmissive: 3942436,
    rooftopTint: 11708060,
    hudAccent: "#ff9c38"
  },
  atriums: {
    id: "atriums",
    index: 2,
    bgColor: 463654,
    fogColor: 859707,
    fogDensity: 58e-4,
    skyTop: 264730,
    skyMid: 1057864,
    skyHorizon: 1980518,
    neonFillColor: 11824895,
    neonFillIntensity: 0.86,
    trimPrimaryBase: 6484735,
    trimPrimaryPeak: 12778751,
    trimSecondaryBase: 11035903,
    trimSecondaryPeak: 14465279,
    wallEmissive: 2374264,
    facadeEmissive: 2507898,
    rooftopTint: 11192554,
    hudAccent: "#b87aff"
  },
  spire: {
    id: "spire",
    index: 3,
    bgColor: 395028,
    fogColor: 1183524,
    fogDensity: 56e-4,
    skyTop: 131850,
    skyMid: 1184299,
    skyHorizon: 2758710,
    neonFillColor: 16729704,
    neonFillIntensity: 0.9,
    trimPrimaryBase: 16764744,
    trimPrimaryPeak: 16773286,
    trimSecondaryBase: 16726891,
    trimSecondaryPeak: 16750770,
    wallEmissive: 4987702,
    facadeEmissive: 2761288,
    rooftopTint: 10266822,
    hudAccent: "#ffd866"
  }
};
function getDistrictForDistance(meters) {
  const idx = Math.floor(Math.max(0, meters) / DISTRICT_LENGTH_METERS) % DISTRICT_ORDER.length;
  return DISTRICTS[DISTRICT_ORDER[idx]];
}

// src/world/atmosphere.ts
var WEATHER_SEQUENCE = [
  { phase: "drizzle", intensity: 0.28, duration: 20 },
  { phase: "steady", intensity: 0.62, duration: 24 },
  { phase: "downpour", intensity: 1, duration: 26 },
  { phase: "clearing", intensity: 0.18, duration: 18 }
];
var NightAtmosphere = class {
  skyGroup = new THREE.Group();
  scene;
  skyMat;
  rainLines;
  rainMat;
  rainPositions;
  maxRainCount = 1100;
  skylineGroup = new THREE.Group();
  moonMesh;
  moonHalo;
  starPoints;
  // Dynamic weather state
  weatherTime = 14;
  // Start mid-way into drizzle transitioning into steady rain
  weatherPhase = "drizzle";
  rainIntensity = 0.42;
  rainOverride = null;
  // Lightning bolt & flash state
  lightningBolt;
  lightningMat;
  lightningPositions;
  lightningMaxSegments = 28;
  lightningCooldown = 9;
  lightningAge = 99;
  lightningDuration = 0.36;
  lightningFlash = 0;
  // District theme blending targets
  targetTheme = DISTRICTS.downtown;
  baseBgColor = new THREE.Color(DISTRICTS.downtown.bgColor);
  baseFogColor = new THREE.Color(DISTRICTS.downtown.fogColor);
  flashTintColor = new THREE.Color(10406655);
  tmpColor = new THREE.Color();
  constructor(scene, windowTexture) {
    this.scene = scene;
    scene.background = new THREE.Color(DISTRICTS.downtown.bgColor);
    scene.fog = new THREE.FogExp2(DISTRICTS.downtown.fogColor, DISTRICTS.downtown.fogDensity);
    const skyGeo = new THREE.SphereGeometry(280, 24, 16);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(DISTRICTS.downtown.skyTop) },
        midColor: { value: new THREE.Color(DISTRICTS.downtown.skyMid) },
        horizonColor: { value: new THREE.Color(DISTRICTS.downtown.skyHorizon) },
        flashAmount: { value: 0 }
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform float flashAmount;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(vWorldPos.y, -0.2, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.05, 0.32, h));
          col = mix(col, topColor, smoothstep(0.28, 0.85, h));
          vec3 flashCol = vec3(0.76, 0.89, 1.0);
          col = mix(col, flashCol, clamp(flashAmount * (0.35 + 0.45 * smoothstep(0.0, 0.7, h)), 0.0, 0.78));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const skyDome = new THREE.Mesh(skyGeo, this.skyMat);
    this.skyGroup.add(skyDome);
    const starCount = 480;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.44;
      const r = 215 + Math.random() * 25;
      starPos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      starPos[i * 3 + 1] = Math.cos(phi) * r;
      starPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 14216447,
      size: 1.45,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.88,
      fog: false
    });
    this.starPoints = new THREE.Points(starGeo, starMat);
    this.skyGroup.add(this.starPoints);
    const moonCanvas = document.createElement("canvas");
    moonCanvas.width = 256;
    moonCanvas.height = 256;
    const mctx = moonCanvas.getContext("2d");
    const grad = mctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.75, "#dceeff");
    grad.addColorStop(1, "#9fc8f0");
    mctx.fillStyle = grad;
    mctx.fillRect(0, 0, 256, 256);
    mctx.fillStyle = "rgba(130, 165, 205, 0.25)";
    const craters = [
      [96, 86, 26],
      [154, 118, 32],
      [112, 162, 22],
      [166, 74, 16],
      [82, 138, 18]
    ];
    for (const [cx, cy, cr] of craters) {
      mctx.beginPath();
      mctx.arc(cx, cy, cr, 0, Math.PI * 2);
      mctx.fill();
    }
    const moonTex = new THREE.CanvasTexture(moonCanvas);
    moonTex.colorSpace = THREE.SRGBColorSpace;
    this.moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(14.5, 24, 24),
      new THREE.MeshBasicMaterial({ map: moonTex, fog: false })
    );
    this.moonMesh.position.set(44, 72, -165);
    this.skyGroup.add(this.moonMesh);
    const haloCanvas = document.createElement("canvas");
    haloCanvas.width = 256;
    haloCanvas.height = 256;
    const hctx = haloCanvas.getContext("2d");
    const hgrad = hctx.createRadialGradient(128, 128, 18, 128, 128, 126);
    hgrad.addColorStop(0, "rgba(210, 238, 255, 0.65)");
    hgrad.addColorStop(0.35, "rgba(110, 185, 255, 0.24)");
    hgrad.addColorStop(1, "rgba(40, 100, 200, 0.0)");
    hctx.fillStyle = hgrad;
    hctx.fillRect(0, 0, 256, 256);
    const haloTex = new THREE.CanvasTexture(haloCanvas);
    this.moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    this.moonHalo.position.copy(this.moonMesh.position);
    this.moonHalo.scale.set(86, 86, 1);
    this.skyGroup.add(this.moonHalo);
    this.lightningPositions = new Float32Array(this.lightningMaxSegments * 6);
    const boltGeo = new THREE.BufferGeometry();
    boltGeo.setAttribute("position", new THREE.BufferAttribute(this.lightningPositions, 3));
    this.lightningMat = new THREE.LineBasicMaterial({
      color: 15399167,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    this.lightningBolt = new THREE.LineSegments(boltGeo, this.lightningMat);
    this.lightningBolt.frustumCulled = false;
    this.lightningBolt.visible = false;
    this.skyGroup.add(this.lightningBolt);
    this.buildDistantSkyline(windowTexture);
    this.skyGroup.add(this.skylineGroup);
    scene.add(this.skyGroup);
    this.rainPositions = new Float32Array(this.maxRainCount * 6);
    for (let i = 0; i < this.maxRainCount; i++) {
      this.resetDrop(i, 0, 0, true);
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(this.rainPositions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 11196671,
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    });
    this.rainLines = new THREE.LineSegments(rainGeo, this.rainMat);
    this.rainLines.frustumCulled = false;
    scene.add(this.rainLines);
  }
  buildDistantSkyline(windowTexture) {
    const facadeTex = windowTexture.clone();
    facadeTex.needsUpdate = true;
    facadeTex.wrapS = THREE.RepeatWrapping;
    facadeTex.wrapT = THREE.RepeatWrapping;
    facadeTex.repeat.set(2, 5);
    facadeTex.colorSpace = THREE.SRGBColorSpace;
    const towerMat = new THREE.MeshStandardMaterial({
      color: 2504796,
      map: facadeTex,
      emissive: new THREE.Color(1784422),
      emissiveMap: facadeTex,
      emissiveIntensity: 0.85,
      roughness: 0.65,
      metalness: 0.25
    });
    const spireLightCyan = new THREE.MeshBasicMaterial({ color: 5433599 });
    const spireLightPink = new THREE.MeshBasicMaterial({ color: 16732856 });
    const spireLightWarm = new THREE.MeshBasicMaterial({ color: 16764784 });
    const towerCount = 44;
    for (let i = 0; i < towerCount; i++) {
      const angle = i / towerCount * Math.PI * 2 + i % 3 * 0.04;
      const radius = 108 + i % 4 * 18 + Math.random() * 14;
      const distX = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const w = 12 + Math.random() * 14;
      const d = 12 + Math.random() * 14;
      const nearMoon = distX > 15 && z < -60;
      const maxH = nearMoon ? 46 : 68;
      const h = 38 + Math.random() * maxH;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), towerMat);
      mesh.position.set(distX, h * 0.5 - 44, z);
      this.skylineGroup.add(mesh);
      if (i % 3 === 0) {
        const beacon = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.88, 0.75, d * 0.88),
          i % 6 === 0 ? spireLightPink : spireLightCyan
        );
        beacon.position.set(distX, h - 43.6, z);
        this.skylineGroup.add(beacon);
      }
    }
    const spireGroup = new THREE.Group();
    const baseCone = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 5.2, 76, 8),
      new THREE.MeshStandardMaterial({
        color: 2372690,
        emissive: 1719144,
        emissiveIntensity: 0.75,
        roughness: 0.4,
        metalness: 0.6
      })
    );
    baseCone.position.y = 14;
    spireGroup.add(baseCone);
    const deck1 = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 3.8, 3.2, 12), spireLightCyan);
    deck1.position.y = 34;
    spireGroup.add(deck1);
    const deck2 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.2, 2.4, 12), spireLightWarm);
    deck2.position.y = 48;
    spireGroup.add(deck2);
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.9, 26, 8), spireLightCyan);
    antenna.position.y = 63;
    spireGroup.add(antenna);
    spireGroup.position.set(24, -22, -162);
    this.skylineGroup.add(spireGroup);
  }
  setDistrictTheme(theme) {
    this.targetTheme = theme;
  }
  setRainIntensityOverride(intensity) {
    this.rainOverride = intensity === null ? null : Math.max(0.1, Math.min(1, intensity));
  }
  getRainIntensity() {
    return this.rainIntensity;
  }
  getWeatherPhase() {
    return this.weatherPhase;
  }
  getLightningFlash() {
    return this.lightningFlash;
  }
  triggerLightning(yaw = 0) {
    this.lightningAge = 0;
    this.lightningDuration = 0.34 + Math.random() * 0.14;
    this.buildJaggedBolt(yaw);
    this.lightningBolt.visible = true;
    this.lightningCooldown = this.rainIntensity > 0.75 ? 5.5 + Math.random() * 5.5 : 11 + Math.random() * 9;
    return {
      thunderDelay: 0.55 + Math.random() * 0.75,
      thunderStrength: 0.65 + this.rainIntensity * 0.5
    };
  }
  buildJaggedBolt(yaw) {
    const fwdX = -Math.sin(yaw);
    const fwdZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const sideOffset = (Math.random() - 0.5) * 150;
    const dist = 165 + Math.random() * 35;
    let cx = fwdX * dist + rightX * sideOffset;
    let cy = 128 + Math.random() * 24;
    let cz = fwdZ * dist + rightZ * sideOffset;
    let segIdx = 0;
    const writeSeg = (x1, y1, z1, x2, y2, z2) => {
      if (segIdx >= this.lightningMaxSegments) return;
      const o = segIdx * 6;
      this.lightningPositions[o] = x1;
      this.lightningPositions[o + 1] = y1;
      this.lightningPositions[o + 2] = z1;
      this.lightningPositions[o + 3] = x2;
      this.lightningPositions[o + 4] = y2;
      this.lightningPositions[o + 5] = z2;
      segIdx++;
    };
    const mainSteps = 16;
    for (let i = 0; i < mainSteps; i++) {
      const nx = cx + rightX * (Math.random() - 0.5) * 16 + fwdX * (Math.random() - 0.5) * 6;
      const ny = cy - (6.8 + Math.random() * 3.4);
      const nz = cz + rightZ * (Math.random() - 0.5) * 16 + fwdZ * (Math.random() - 0.5) * 6;
      writeSeg(cx, cy, cz, nx, ny, nz);
      if ((i === 4 || i === 8 || i === 11) && segIdx + 3 < this.lightningMaxSegments) {
        let bx = nx;
        let by = ny;
        let bz = nz;
        const forkDir = Math.random() < 0.5 ? -1 : 1;
        for (let b = 0; b < 3; b++) {
          const bnx = bx + rightX * forkDir * (4.5 + Math.random() * 6);
          const bny = by - (5.2 + Math.random() * 3.2);
          const bnz = bz + rightZ * forkDir * (4.5 + Math.random() * 6);
          writeSeg(bx, by, bz, bnx, bny, bnz);
          bx = bnx;
          by = bny;
          bz = bnz;
        }
      }
      cx = nx;
      cy = ny;
      cz = nz;
    }
    this.lightningBolt.geometry.setDrawRange(0, segIdx * 2);
    this.lightningBolt.geometry.attributes.position.needsUpdate = true;
  }
  resetDrop(i, centerX, centerZ, randomY) {
    const x = centerX + (Math.random() - 0.5) * 44;
    const y = randomY ? Math.random() * 22 - 2 : 18 + Math.random() * 6;
    const z = centerZ + (Math.random() - 0.5) * 44;
    const idx = i * 6;
    this.rainPositions[idx] = x;
    this.rainPositions[idx + 1] = y;
    this.rainPositions[idx + 2] = z;
    this.rainPositions[idx + 3] = x - 0.14;
    this.rainPositions[idx + 4] = y - 1.15;
    this.rainPositions[idx + 5] = z + 0.18;
  }
  update(dt, focusX, focusY, focusZ, speed, yaw = 0, distanceMeters = 0) {
    this.weatherTime += dt;
    const totalCycle = WEATHER_SEQUENCE.reduce((acc, s) => acc + s.duration, 0);
    const cyclePos = (this.weatherTime + distanceMeters * 0.045) % totalCycle;
    let accum = 0;
    let targetIntensity = 0.5;
    let phase = "steady";
    for (const step of WEATHER_SEQUENCE) {
      if (cyclePos < accum + step.duration) {
        phase = step.phase;
        targetIntensity = step.intensity;
        break;
      }
      accum += step.duration;
    }
    if (this.rainOverride !== null) {
      targetIntensity = this.rainOverride;
      phase = targetIntensity > 0.8 ? "downpour" : targetIntensity > 0.45 ? "steady" : targetIntensity > 0.24 ? "drizzle" : "clearing";
    }
    this.weatherPhase = phase;
    this.rainIntensity = THREE.MathUtils.lerp(
      this.rainIntensity,
      targetIntensity,
      Math.min(1, dt * 0.45)
    );
    let thunderDelay = null;
    let thunderStrength = 0;
    this.lightningCooldown -= dt * (0.45 + this.rainIntensity * 1.15);
    if (this.lightningCooldown <= 0 && this.rainIntensity >= 0.35) {
      const res = this.triggerLightning(yaw);
      thunderDelay = res.thunderDelay;
      thunderStrength = res.thunderStrength;
    }
    if (this.lightningAge < this.lightningDuration) {
      this.lightningAge += dt;
      const t2 = this.lightningAge / this.lightningDuration;
      if (t2 < 0.16) {
        this.lightningFlash = Math.sin(t2 / 0.16 * Math.PI * 0.5);
      } else if (t2 < 0.34) {
        this.lightningFlash = THREE.MathUtils.lerp(1, 0.28, (t2 - 0.16) / 0.18);
      } else if (t2 < 0.52) {
        this.lightningFlash = THREE.MathUtils.lerp(0.28, 0.92, (t2 - 0.34) / 0.18);
      } else {
        this.lightningFlash = Math.max(0, 0.92 * Math.pow(1 - (t2 - 0.52) / 0.48, 1.8));
      }
      this.lightningMat.opacity = Math.min(1, this.lightningFlash * 1.15);
      this.lightningBolt.visible = this.lightningFlash > 0.03;
    } else {
      this.lightningFlash = 0;
      this.lightningBolt.visible = false;
    }
    const blend = Math.min(1, dt * 1.4);
    const t = this.targetTheme;
    this.baseBgColor.lerp(this.tmpColor.setHex(t.bgColor), blend);
    this.baseFogColor.lerp(this.tmpColor.setHex(t.fogColor), blend);
    this.skyMat.uniforms.topColor.value.lerp(this.tmpColor.setHex(t.skyTop), blend);
    this.skyMat.uniforms.midColor.value.lerp(this.tmpColor.setHex(t.skyMid), blend);
    this.skyMat.uniforms.horizonColor.value.lerp(
      this.tmpColor.setHex(t.skyHorizon),
      blend
    );
    this.skyMat.uniforms.flashAmount.value = this.lightningFlash;
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.copy(this.baseBgColor).lerp(this.flashTintColor, this.lightningFlash * 0.55);
    }
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(this.baseFogColor).lerp(this.flashTintColor, this.lightningFlash * 0.48);
      const rainFogBoost = this.rainIntensity * 14e-4;
      this.scene.fog.density = THREE.MathUtils.lerp(
        this.scene.fog.density,
        t.fogDensity + rainFogBoost,
        blend
      );
    }
    const starMat = this.starPoints.material;
    starMat.opacity = THREE.MathUtils.lerp(0.92, 0.35, this.rainIntensity);
    this.skyGroup.position.set(focusX, 0, focusZ);
    const activeDrops = Math.floor(220 + this.rainIntensity * (this.maxRainCount - 220));
    this.rainLines.geometry.setDrawRange(0, activeDrops * 2);
    this.rainMat.opacity = Math.min(0.82, 0.16 + this.rainIntensity * 0.38 + this.lightningFlash * 0.25);
    const fallSpeed = 22 + this.rainIntensity * 22 + speed * 0.48;
    const windX = 1.6 + this.rainIntensity * 3.8;
    const windZ = 1.4 + this.rainIntensity * 2.8;
    const streakLen = 0.85 + this.rainIntensity * 0.95;
    const streakDx = -0.09 - this.rainIntensity * 0.14;
    const streakDz = 0.12 + this.rainIntensity * 0.16;
    const pos = this.rainPositions;
    for (let i = 0; i < activeDrops; i++) {
      const idx = i * 6;
      pos[idx] -= windX * dt;
      pos[idx + 1] -= fallSpeed * dt;
      pos[idx + 2] += windZ * dt;
      pos[idx + 3] = pos[idx] + streakDx;
      pos[idx + 4] = pos[idx + 1] - streakLen;
      pos[idx + 5] = pos[idx + 2] + streakDz;
      if (pos[idx + 1] < focusY - 5 || Math.abs(pos[idx] - focusX) > 25 || Math.abs(pos[idx + 2] - focusZ) > 25) {
        this.resetDrop(i, focusX, focusZ, false);
      }
    }
    this.rainLines.geometry.attributes.position.needsUpdate = true;
    return {
      rainIntensity: this.rainIntensity,
      weatherPhase: this.weatherPhase,
      lightningFlash: this.lightningFlash,
      thunderDelay,
      thunderStrength
    };
  }
};

// src/world/cityStreet.ts
import * as THREE2 from "three";
var STREET_Y = -44;
var TILE_SIZE = 48;
var ROAD_HALF_W = 6.2;
var SIDEWALK_EDGE = 7.4;
var LivingCityStreet = class {
  root = new THREE2.Group();
  snappedGroup = new THREE2.Group();
  // Instanced traffic meshes
  carCount = 48;
  cars = [];
  carBodyInst;
  carCabinInst;
  headlightInst;
  headlightBeamInst;
  taillightInst;
  // Instanced pedestrian meshes
  pedCount = 64;
  peds = [];
  pedBodyInst;
  pedHeadInst;
  dummy = new THREE2.Object3D();
  lastSnapX = Number.NaN;
  lastSnapZ = Number.NaN;
  animTime = 0;
  constructor(scene) {
    this.root.position.y = STREET_Y;
    this.root.add(this.snappedGroup);
    const streetTex = this.createCityBlockTexture();
    streetTex.wrapS = THREE2.RepeatWrapping;
    streetTex.wrapT = THREE2.RepeatWrapping;
    const tilesAcross = 7;
    streetTex.repeat.set(tilesAcross, tilesAcross);
    streetTex.colorSpace = THREE2.SRGBColorSpace;
    const planeSize = TILE_SIZE * tilesAcross;
    const groundMat = new THREE2.MeshStandardMaterial({
      map: streetTex,
      roughness: 0.42,
      metalness: 0.18,
      emissive: new THREE2.Color(1055796),
      emissiveMap: streetTex,
      emissiveIntensity: 0.55
    });
    const ground = new THREE2.Mesh(new THREE2.PlaneGeometry(planeSize, planeSize), groundMat);
    ground.rotation.x = -Math.PI / 2;
    this.snappedGroup.add(ground);
    this.buildStreetLamps();
    const bodyGeo = new THREE2.BoxGeometry(1.9, 0.72, 4.1);
    const bodyMat = new THREE2.MeshStandardMaterial({
      color: 16777215,
      roughness: 0.3,
      metalness: 0.65
    });
    this.carBodyInst = new THREE2.InstancedMesh(bodyGeo, bodyMat, this.carCount);
    this.carBodyInst.frustumCulled = false;
    const cabinGeo = new THREE2.BoxGeometry(1.62, 0.54, 2.05);
    const cabinMat = new THREE2.MeshStandardMaterial({
      color: 792104,
      roughness: 0.15,
      metalness: 0.8
    });
    this.carCabinInst = new THREE2.InstancedMesh(cabinGeo, cabinMat, this.carCount);
    this.carCabinInst.frustumCulled = false;
    const lightGeo = new THREE2.BoxGeometry(0.42, 0.24, 0.18);
    const headMat = new THREE2.MeshBasicMaterial({ color: 16774092 });
    const tailMat = new THREE2.MeshBasicMaterial({ color: 16720452 });
    this.headlightInst = new THREE2.InstancedMesh(lightGeo, headMat, this.carCount * 2);
    this.headlightInst.frustumCulled = false;
    this.taillightInst = new THREE2.InstancedMesh(lightGeo, tailMat, this.carCount * 2);
    this.taillightInst.frustumCulled = false;
    const beamTex = this.createHeadlightBeamTexture();
    const beamGeo = new THREE2.PlaneGeometry(3.2, 7.5);
    beamGeo.rotateX(-Math.PI / 2);
    const beamMat = new THREE2.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: 0.52,
      blending: THREE2.AdditiveBlending,
      depthWrite: false
    });
    this.headlightBeamInst = new THREE2.InstancedMesh(beamGeo, beamMat, this.carCount);
    this.headlightBeamInst.frustumCulled = false;
    this.root.add(
      this.carBodyInst,
      this.carCabinInst,
      this.headlightInst,
      this.headlightBeamInst,
      this.taillightInst
    );
    this.initTraffic();
    const pedBodyGeo = new THREE2.CapsuleGeometry(0.24, 0.72, 4, 6);
    const pedBodyMat = new THREE2.MeshStandardMaterial({
      color: 16777215,
      emissive: new THREE2.Color(1583684),
      emissiveIntensity: 0.45,
      roughness: 0.6
    });
    this.pedBodyInst = new THREE2.InstancedMesh(pedBodyGeo, pedBodyMat, this.pedCount);
    this.pedBodyInst.frustumCulled = false;
    const pedHeadGeo = new THREE2.SphereGeometry(0.2, 6, 6);
    const pedHeadMat = new THREE2.MeshBasicMaterial({ color: 15128264 });
    this.pedHeadInst = new THREE2.InstancedMesh(pedHeadGeo, pedHeadMat, this.pedCount);
    this.pedHeadInst.frustumCulled = false;
    this.root.add(this.pedBodyInst, this.pedHeadInst);
    this.initPedestrians();
    scene.add(this.root);
    this.update(0.016, 0, 0);
  }
  createCityBlockTexture() {
    const size = 1024;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#090e1c";
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = "rgba(70, 110, 165, 0.12)";
    ctx.lineWidth = 2;
    for (let i = 0; i < size; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
    const cx = size * 0.5;
    const roadHalfPx = ROAD_HALF_W / TILE_SIZE * size;
    const walkHalfPx = (SIDEWALK_EDGE + 1.8) / TILE_SIZE * size;
    ctx.fillStyle = "#1b273e";
    ctx.fillRect(cx - walkHalfPx, 0, walkHalfPx * 2, size);
    ctx.fillRect(0, cx - walkHalfPx, size, walkHalfPx * 2);
    ctx.strokeStyle = "rgba(110, 175, 235, 0.28)";
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - roadHalfPx - 2, 0, roadHalfPx * 2 + 4, size);
    ctx.strokeRect(0, cx - roadHalfPx - 2, size, roadHalfPx * 2 + 4);
    ctx.fillStyle = "#0b101b";
    ctx.fillRect(cx - roadHalfPx, 0, roadHalfPx * 2, size);
    ctx.fillRect(0, cx - roadHalfPx, size, roadHalfPx * 2);
    ctx.fillStyle = "rgba(65, 130, 210, 0.08)";
    ctx.fillRect(cx - roadHalfPx + 14, 0, 26, size);
    ctx.fillRect(cx + roadHalfPx - 40, 0, 26, size);
    ctx.fillRect(0, cx - roadHalfPx + 14, size, 26);
    ctx.fillRect(0, cx + roadHalfPx - 40, size, 26);
    const interMargin = roadHalfPx + 32;
    ctx.fillStyle = "#e5b84b";
    const drawCenterLines = (vertical) => {
      for (const off of [-4, 4]) {
        if (vertical) {
          ctx.fillRect(cx + off - 1.5, 0, 3, cx - interMargin);
          ctx.fillRect(cx + off - 1.5, cx + interMargin, 3, size - (cx + interMargin));
        } else {
          ctx.fillRect(0, cx + off - 1.5, cx - interMargin, 3);
          ctx.fillRect(cx + interMargin, cx + off - 1.5, size - (cx + interMargin), 3);
        }
      }
    };
    drawCenterLines(true);
    drawCenterLines(false);
    ctx.fillStyle = "rgba(205, 230, 255, 0.55)";
    const laneOff = roadHalfPx * 0.52;
    for (let pos = 12; pos < size; pos += 44) {
      if (Math.abs(pos - cx) < interMargin) continue;
      ctx.fillRect(cx - laneOff - 1.5, pos, 3, 22);
      ctx.fillRect(cx + laneOff - 1.5, pos, 3, 22);
      ctx.fillRect(pos, cx - laneOff - 1.5, 22, 3);
      ctx.fillRect(pos, cx + laneOff - 1.5, 22, 3);
    }
    ctx.fillStyle = "rgba(220, 240, 255, 0.72)";
    const stripeCount = 7;
    const span = roadHalfPx * 1.72;
    for (let i = 0; i < stripeCount; i++) {
      const t = -span * 0.5 + i / (stripeCount - 1) * span;
      ctx.fillRect(cx + t - 7, cx - roadHalfPx - 24, 14, 22);
      ctx.fillRect(cx + t - 7, cx + roadHalfPx + 2, 14, 22);
      ctx.fillRect(cx - roadHalfPx - 24, cx + t - 7, 22, 14);
      ctx.fillRect(cx + roadHalfPx + 2, cx + t - 7, 22, 14);
    }
    return new THREE2.CanvasTexture(c);
  }
  createLightPoolTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, "rgba(255, 215, 140, 0.85)");
    g.addColorStop(0.45, "rgba(130, 200, 255, 0.32)");
    g.addColorStop(1, "rgba(30, 80, 160, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE2.CanvasTexture(c);
  }
  createHeadlightBeamTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(64, 128, 64, 0);
    g.addColorStop(0, "rgba(255, 244, 200, 0.85)");
    g.addColorStop(0.55, "rgba(200, 232, 255, 0.25)");
    g.addColorStop(1, "rgba(120, 190, 255, 0.0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(42, 128);
    ctx.lineTo(86, 128);
    ctx.lineTo(124, 0);
    ctx.lineTo(4, 0);
    ctx.closePath();
    ctx.fill();
    return new THREE2.CanvasTexture(c);
  }
  buildStreetLamps() {
    const positions = [];
    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        const cx = gx * TILE_SIZE;
        const cz = gz * TILE_SIZE;
        const offsets = [
          { x: cx - SIDEWALK_EDGE, z: cz - 14, armDx: 1.1, armDz: 0, warm: true },
          { x: cx + SIDEWALK_EDGE, z: cz + 14, armDx: -1.1, armDz: 0, warm: false },
          { x: cx - 16, z: cz + SIDEWALK_EDGE, armDx: 0, armDz: -1.1, warm: true },
          { x: cx + 16, z: cz - SIDEWALK_EDGE, armDx: 0, armDz: 1.1, warm: false }
        ];
        for (const o of offsets) {
          positions.push(o);
        }
      }
    }
    const count = positions.length;
    const poleGeo = new THREE2.CylinderGeometry(0.12, 0.16, 6.2, 6);
    const poleMat = new THREE2.MeshStandardMaterial({
      color: 2504016,
      roughness: 0.4,
      metalness: 0.7
    });
    const poleInst = new THREE2.InstancedMesh(poleGeo, poleMat, count);
    const bulbGeo = new THREE2.SphereGeometry(0.36, 8, 6);
    const bulbMat = new THREE2.MeshBasicMaterial({ color: 16777215 });
    const bulbInst = new THREE2.InstancedMesh(bulbGeo, bulbMat, count);
    const poolTex = this.createLightPoolTexture();
    const poolGeo = new THREE2.PlaneGeometry(11.5, 11.5);
    poolGeo.rotateX(-Math.PI / 2);
    const poolMat = new THREE2.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0.58,
      blending: THREE2.AdditiveBlending,
      depthWrite: false
    });
    const poolInst = new THREE2.InstancedMesh(poolGeo, poolMat, count);
    const warmCol = new THREE2.Color(16766090);
    const cyanCol = new THREE2.Color(8122111);
    for (let i = 0; i < count; i++) {
      const p = positions[i];
      this.dummy.position.set(p.x, 3.1, p.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      poleInst.setMatrixAt(i, this.dummy.matrix);
      this.dummy.position.set(p.x + p.armDx, 6.1, p.z + p.armDz);
      this.dummy.updateMatrix();
      bulbInst.setMatrixAt(i, this.dummy.matrix);
      bulbInst.setColorAt(i, p.warm ? warmCol : cyanCol);
      this.dummy.position.set(p.x + p.armDx * 1.4, 0.08, p.z + p.armDz * 1.4);
      this.dummy.updateMatrix();
      poolInst.setMatrixAt(i, this.dummy.matrix);
    }
    poleInst.instanceMatrix.needsUpdate = true;
    bulbInst.instanceMatrix.needsUpdate = true;
    if (bulbInst.instanceColor) bulbInst.instanceColor.needsUpdate = true;
    poolInst.instanceMatrix.needsUpdate = true;
    this.snappedGroup.add(poleInst, bulbInst, poolInst);
  }
  initTraffic() {
    const carPalette = [
      new THREE2.Color(2636380),
      new THREE2.Color(2042690),
      new THREE2.Color(4858948),
      new THREE2.Color(1918296),
      new THREE2.Color(3819620),
      new THREE2.Color(5386562)
    ];
    for (let i = 0; i < this.carCount; i++) {
      const axis = i % 2 === 0 ? "z" : "x";
      const dir = (i >> 1) % 2 === 0 ? 1 : -1;
      const gridIndex = i % 5 - 2;
      const outerLane = i % 3 === 0 ? 1.85 : 4.2;
      const laneCoord = dir * outerLane;
      const posAlong = (Math.random() - 0.5) * 220;
      const speed = 11 + Math.random() * 11;
      this.cars.push({
        axis,
        dir,
        laneCoord,
        gridIndex,
        posAlong,
        speed,
        length: 3.8 + Math.random() * 0.9,
        width: 1.8 + Math.random() * 0.25,
        height: 0.7 + Math.random() * 0.22
      });
      this.carBodyInst.setColorAt(i, carPalette[i % carPalette.length]);
    }
    if (this.carBodyInst.instanceColor) {
      this.carBodyInst.instanceColor.needsUpdate = true;
    }
  }
  initPedestrians() {
    const coatPalette = [
      new THREE2.Color(4765951),
      new THREE2.Color(16738488),
      new THREE2.Color(10270936),
      new THREE2.Color(16763256),
      new THREE2.Color(8161023),
      new THREE2.Color(14214904)
    ];
    for (let i = 0; i < this.pedCount; i++) {
      const axis = i % 2 === 0 ? "z" : "x";
      const dir = (i >> 1) % 2 === 0 ? 1 : -1;
      const gridIndex = i % 5 - 2;
      const side = i % 4 < 2 ? 1 : -1;
      const sidewalkOffset = side * (SIDEWALK_EDGE + 0.5 + Math.random() * 1.1);
      this.peds.push({
        axis,
        dir,
        sidewalkOffset,
        gridIndex,
        posAlong: (Math.random() - 0.5) * 190,
        speed: 1.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      });
      this.pedBodyInst.setColorAt(i, coatPalette[i % coatPalette.length]);
    }
    if (this.pedBodyInst.instanceColor) {
      this.pedBodyInst.instanceColor.needsUpdate = true;
    }
  }
  update(dt, focusX, focusZ) {
    this.animTime += dt;
    const snapX = Math.round(focusX / TILE_SIZE) * TILE_SIZE;
    const snapZ = Math.round(focusZ / TILE_SIZE) * TILE_SIZE;
    if (snapX !== this.lastSnapX || snapZ !== this.lastSnapZ) {
      this.snappedGroup.position.set(snapX, 0, snapZ);
      this.lastSnapX = snapX;
      this.lastSnapZ = snapZ;
    }
    const wrapHalf = 115;
    for (let i = 0; i < this.carCount; i++) {
      const car = this.cars[i];
      car.posAlong += car.dir * car.speed * dt;
      const focusAlong = car.axis === "z" ? focusZ : focusX;
      while (car.posAlong > focusAlong + wrapHalf) car.posAlong -= wrapHalf * 2;
      while (car.posAlong < focusAlong - wrapHalf) car.posAlong += wrapHalf * 2;
      const roadCenter = (car.axis === "z" ? snapX : snapZ) + car.gridIndex * TILE_SIZE;
      let wx;
      let wz;
      let rotY;
      if (car.axis === "z") {
        wx = roadCenter - car.laneCoord;
        wz = car.posAlong;
        rotY = car.dir > 0 ? 0 : Math.PI;
      } else {
        wx = car.posAlong;
        wz = roadCenter + car.laneCoord;
        rotY = car.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      const fwdX = Math.sin(rotY);
      const fwdZ = Math.cos(rotY);
      const rightX = Math.cos(rotY);
      const rightZ = -Math.sin(rotY);
      this.dummy.position.set(wx, 0.55, wz);
      this.dummy.rotation.set(0, rotY, 0);
      this.dummy.scale.set(car.width / 1.9, car.height / 0.72, car.length / 4.1);
      this.dummy.updateMatrix();
      this.carBodyInst.setMatrixAt(i, this.dummy.matrix);
      this.dummy.position.set(wx - fwdX * 0.2, 0.55 + car.height * 0.68, wz - fwdZ * 0.2);
      this.dummy.scale.set(car.width / 1.9, 1, car.length / 4.1);
      this.dummy.updateMatrix();
      this.carCabinInst.setMatrixAt(i, this.dummy.matrix);
      const halfL = car.length * 0.5;
      const halfW = car.width * 0.34;
      this.dummy.scale.set(1, 1, 1);
      for (let s = 0; s < 2; s++) {
        const side = s === 0 ? -1 : 1;
        this.dummy.position.set(
          wx + fwdX * halfL + rightX * side * halfW,
          0.56,
          wz + fwdZ * halfL + rightZ * side * halfW
        );
        this.dummy.updateMatrix();
        this.headlightInst.setMatrixAt(i * 2 + s, this.dummy.matrix);
        this.dummy.position.set(
          wx - fwdX * halfL + rightX * side * halfW,
          0.58,
          wz - fwdZ * halfL + rightZ * side * halfW
        );
        this.dummy.updateMatrix();
        this.taillightInst.setMatrixAt(i * 2 + s, this.dummy.matrix);
      }
      this.dummy.position.set(wx + fwdX * (halfL + 3.4), 0.1, wz + fwdZ * (halfL + 3.4));
      this.dummy.rotation.set(0, rotY + Math.PI, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      this.headlightBeamInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.carBodyInst.instanceMatrix.needsUpdate = true;
    this.carCabinInst.instanceMatrix.needsUpdate = true;
    this.headlightInst.instanceMatrix.needsUpdate = true;
    this.taillightInst.instanceMatrix.needsUpdate = true;
    this.headlightBeamInst.instanceMatrix.needsUpdate = true;
    const pedWrap = 95;
    for (let i = 0; i < this.pedCount; i++) {
      const p = this.peds[i];
      p.posAlong += p.dir * p.speed * dt;
      const focusAlong = p.axis === "z" ? focusZ : focusX;
      while (p.posAlong > focusAlong + pedWrap) p.posAlong -= pedWrap * 2;
      while (p.posAlong < focusAlong - pedWrap) p.posAlong += pedWrap * 2;
      const roadCenter = (p.axis === "z" ? snapX : snapZ) + p.gridIndex * TILE_SIZE;
      const wx = p.axis === "z" ? roadCenter + p.sidewalkOffset : p.posAlong;
      const wz = p.axis === "z" ? p.posAlong : roadCenter + p.sidewalkOffset;
      const bob = Math.abs(Math.sin(this.animTime * 6.5 + p.phase)) * 0.14;
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.position.set(wx, 0.72 + bob, wz);
      this.dummy.updateMatrix();
      this.pedBodyInst.setMatrixAt(i, this.dummy.matrix);
      this.dummy.position.set(wx, 1.48 + bob, wz);
      this.dummy.updateMatrix();
      this.pedHeadInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.pedBodyInst.instanceMatrix.needsUpdate = true;
    this.pedHeadInst.instanceMatrix.needsUpdate = true;
  }
};

// src/world/rooftops.ts
import * as THREE3 from "three";
function getDirBasis(dirIndex) {
  const d = (dirIndex % 4 + 4) % 4;
  if (d === 0) return { dirIndex: 0, fx: 0, fz: -1, rx: 1, rz: 0, yaw: 0 };
  if (d === 1) return { dirIndex: 1, fx: 1, fz: 0, rx: 0, rz: 1, yaw: -Math.PI / 2 };
  if (d === 2) return { dirIndex: 2, fx: 0, fz: 1, rx: -1, rz: 0, yaw: Math.PI };
  return { dirIndex: 3, fx: -1, fz: 0, rx: 0, rz: -1, yaw: Math.PI / 2 };
}
var TURKISH_NEON_SIGNS = [
  { text: "YILDIZ", sub: "GECE KO\u015EUSU", accent: "#3be8ff", accent2: "#ff4ec4" },
  { text: "\xD6ZG\xDCRL\xDCK", sub: "\xC7ATI HATTI 04", accent: "#ff52b8", accent2: "#48e5ff" },
  { text: "NEON \u015EEH\u0130R", sub: "Y\xDCKSEK VOLTAJ", accent: "#52e8ff", accent2: "#a87bff" },
  { text: "GECE", sub: "DURMA \u2022 DEVAM ET", accent: "#a87bff", accent2: "#48e5ff" }
];
var RooftopManager = class {
  constructor(assets) {
    this.assets = assets;
    this.root.add(this.shardsRoot);
    const acBox = new THREE3.Box3().setFromObject(assets.acTemplate);
    const acSize = new THREE3.Vector3();
    acBox.getSize(acSize);
    this.acHalfW = Math.max(0.85, acSize.x * 0.5);
    this.acHalfD = Math.max(0.5, acSize.z * 0.5);
    this.acHeight = Math.max(0.95, acSize.y);
    const bbBox = new THREE3.Box3().setFromObject(assets.billboardTemplate);
    const bbSize = new THREE3.Vector3();
    bbBox.getSize(bbSize);
    this.bbHalfW = Math.max(1.35, bbSize.x * 0.5);
    this.bbHalfD = Math.max(0.28, bbSize.z * 0.5);
    this.bbHeight = Math.max(2.6, bbSize.y);
    const col = assets.rooftopColor;
    col.wrapS = THREE3.RepeatWrapping;
    col.wrapT = THREE3.RepeatWrapping;
    col.repeat.set(2, 6);
    col.colorSpace = THREE3.SRGBColorSpace;
    const norm = assets.rooftopNormal;
    norm.wrapS = THREE3.RepeatWrapping;
    norm.wrapT = THREE3.RepeatWrapping;
    norm.repeat.set(2, 6);
    const rough = assets.rooftopRoughness;
    rough.wrapS = THREE3.RepeatWrapping;
    rough.wrapT = THREE3.RepeatWrapping;
    rough.repeat.set(2, 6);
    this.rooftopMat = new THREE3.MeshStandardMaterial({
      color: 10270936,
      map: col,
      normalMap: norm,
      normalScale: new THREE3.Vector2(0.8, 0.8),
      roughnessMap: rough,
      roughness: 0.28,
      metalness: 0.22
    });
    const win = assets.windowTex.clone();
    win.needsUpdate = true;
    win.wrapS = THREE3.RepeatWrapping;
    win.wrapT = THREE3.RepeatWrapping;
    win.repeat.set(2, 9);
    win.colorSpace = THREE3.SRGBColorSpace;
    this.facadeMat = new THREE3.MeshStandardMaterial({
      color: 3886704,
      map: win,
      emissive: new THREE3.Color(2046566),
      emissiveMap: win,
      emissiveIntensity: 0.72,
      roughness: 0.55,
      metalness: 0.3
    });
    this.parapetMat = new THREE3.MeshStandardMaterial({
      color: 1712694,
      roughness: 0.45,
      metalness: 0.45
    });
    this.trimCyanMat = new THREE3.MeshBasicMaterial({ color: 4777471 });
    this.trimPinkMat = new THREE3.MeshBasicMaterial({ color: 16731844 });
    this.trimWarnMat = new THREE3.MeshBasicMaterial({ color: 16734842 });
    this.puddleMat = new THREE3.MeshStandardMaterial({
      color: 3721471,
      emissive: new THREE3.Color(1667240),
      emissiveIntensity: 0.7,
      roughness: 0.06,
      metalness: 0.88,
      transparent: true,
      opacity: 0.72
    });
    this.wallPanelMat = new THREE3.MeshStandardMaterial({
      color: 1714246,
      emissive: new THREE3.Color(1264248),
      emissiveIntensity: 0.58,
      roughness: 0.3,
      metalness: 0.55
    });
    this.industrialPipeMat = new THREE3.MeshStandardMaterial({
      color: 3880242,
      roughness: 0.52,
      metalness: 0.68
    });
    this.skylightGlassMat = new THREE3.MeshStandardMaterial({
      color: 6482175,
      emissive: new THREE3.Color(2660568),
      emissiveIntensity: 0.65,
      roughness: 0.12,
      metalness: 0.72,
      transparent: true,
      opacity: 0.76
    });
    this.holoArchMat = new THREE3.MeshBasicMaterial({
      color: 9369599,
      transparent: true,
      opacity: 0.42,
      blending: THREE3.AdditiveBlending,
      depthWrite: false,
      side: THREE3.DoubleSide
    });
    this.spireMetalMat = new THREE3.MeshStandardMaterial({
      color: 2106940,
      emissive: new THREE3.Color(1840184),
      emissiveIntensity: 0.5,
      roughness: 0.32,
      metalness: 0.78
    });
    for (const spec of TURKISH_NEON_SIGNS) {
      this.signTextures.push(this.createNeonSignTexture(spec.text, spec.sub, spec.accent, spec.accent2));
    }
    this.chevronTexLeft = this.createTurnChevronTexture("left");
    this.chevronTexRight = this.createTurnChevronTexture("right");
    this.chevronTexBoth = this.createTurnChevronTexture("both");
  }
  assets;
  root = new THREE3.Group();
  shardsRoot = new THREE3.Group();
  segments = [];
  nextId = 1;
  patternIndex = 0;
  turnCount = 0;
  straightsSinceTurn = 0;
  currentDistrict = "downtown";
  targetTheme = DISTRICTS.downtown;
  tmpColor = new THREE3.Color();
  // Active generation cursor (world space)
  cursorX = 0;
  cursorY = 0;
  cursorZ = 8;
  cursorDir = 0;
  // 0: -Z, 1: +X, 3: -X
  netTurns = 0;
  // -1 (West), 0 (North), +1 (East)
  pendingJunction = null;
  signTextures = [];
  chevronTexLeft;
  chevronTexRight;
  chevronTexBoth;
  acHalfW;
  acHalfD;
  acHeight;
  bbHalfW;
  bbHalfD;
  bbHeight;
  rooftopMat;
  facadeMat;
  parapetMat;
  trimCyanMat;
  trimPinkMat;
  trimWarnMat;
  puddleMat;
  wallPanelMat;
  // Shared district prop materials
  industrialPipeMat;
  skylightGlassMat;
  holoArchMat;
  spireMetalMat;
  steamPuffGeo = new THREE3.SphereGeometry(0.36, 7, 6);
  baseCyan = new THREE3.Color(3856117);
  peakCyan = new THREE3.Color(9894911);
  basePink = new THREE3.Color(15089333);
  peakPink = new THREE3.Color(16749284);
  baseWarn = new THREE3.Color(15091816);
  peakWarn = new THREE3.Color(16749224);
  // In-world glowing holographic Personal Best Gate
  recordGateGroup = null;
  recordGateCanvas = null;
  recordGateTex = null;
  recordGateRibbonMat = null;
  recordGatePassed = false;
  createNeonSignTexture(title, sub, accent, accent2) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#090e20";
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    for (let y = 0; y < 256; y += 6) {
      ctx.fillRect(0, y, 512, 2);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, 492, 236);
    ctx.strokeStyle = accent2;
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, 468, 212);
    ctx.font = '700 66px "Chakra Petch", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#f2fcff";
    ctx.fillText(title, 256, 110);
    ctx.shadowColor = accent2;
    ctx.shadowBlur = 12;
    ctx.font = '700 24px "Chakra Petch", sans-serif';
    ctx.fillStyle = accent2;
    ctx.fillText(sub, 256, 176);
    const tex = new THREE3.CanvasTexture(c);
    tex.colorSpace = THREE3.SRGBColorSpace;
    return tex;
  }
  createTurnChevronTexture(mode) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 512, 512);
    ctx.strokeStyle = mode === "both" ? "rgba(180, 130, 255, 0.7)" : "rgba(72, 229, 255, 0.75)";
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 476, 476);
    const drawChevrons = (dir, yCenter, color) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = color;
      ctx.shadowBlur = 24;
      const xs = dir < 0 ? [330, 240, 150] : [182, 272, 362];
      for (const cx of xs) {
        ctx.beginPath();
        ctx.moveTo(cx - dir * 48, yCenter - 78);
        ctx.lineTo(cx + dir * 32, yCenter);
        ctx.lineTo(cx - dir * 48, yCenter + 78);
        ctx.stroke();
      }
      ctx.restore();
    };
    if (mode === "left") {
      drawChevrons(-1, 256, "#48e5ff");
    } else if (mode === "right") {
      drawChevrons(1, 256, "#ff52c8");
    } else {
      drawChevrons(-1, 165, "#48e5ff");
      drawChevrons(1, 345, "#ff52c8");
    }
    const tex = new THREE3.CanvasTexture(c);
    tex.colorSpace = THREE3.SRGBColorSpace;
    return tex;
  }
  worldToLocal(seg, wx, wz) {
    const dx = wx - seg.originX;
    const dz = wz - seg.originZ;
    const lx = dx * seg.rx + dz * seg.rz;
    const fwd = dx * seg.fx + dz * seg.fz;
    return { lx, lz: -fwd, fwd };
  }
  localToWorld(seg, lx, lz) {
    const fwd = -lz;
    return {
      x: seg.originX + seg.rx * lx + seg.fx * fwd,
      z: seg.originZ + seg.rz * lx + seg.fz * fwd
    };
  }
  setDistrict(districtId) {
    this.currentDistrict = districtId;
    this.targetTheme = DISTRICTS[districtId] ?? DISTRICTS.downtown;
  }
  setRainWetness(rainIntensity) {
    const r = Math.max(0.1, Math.min(1, rainIntensity));
    this.rooftopMat.roughness = THREE3.MathUtils.lerp(0.36, 0.13, r);
    this.rooftopMat.metalness = THREE3.MathUtils.lerp(0.18, 0.36, r);
    this.puddleMat.emissiveIntensity = THREE3.MathUtils.lerp(0.5, 0.95, r);
    this.puddleMat.opacity = THREE3.MathUtils.lerp(0.58, 0.84, r);
  }
  reset() {
    for (const seg of this.segments) {
      this.root.remove(seg.group);
      for (const s of seg.shards) {
        this.shardsRoot.remove(s.mesh);
      }
      for (const w of seg.wingOrbs) {
        this.shardsRoot.remove(w.mesh);
      }
    }
    this.segments = [];
    this.nextId = 1;
    this.patternIndex = 0;
    this.turnCount = 0;
    this.straightsSinceTurn = 0;
    this.currentDistrict = "downtown";
    this.targetTheme = DISTRICTS.downtown;
    this.baseCyan.setHex(this.targetTheme.trimPrimaryBase);
    this.peakCyan.setHex(this.targetTheme.trimPrimaryPeak);
    this.basePink.setHex(this.targetTheme.trimSecondaryBase);
    this.peakPink.setHex(this.targetTheme.trimSecondaryPeak);
    this.cursorX = 0;
    this.cursorY = 0;
    this.cursorZ = 8;
    this.cursorDir = 0;
    this.netTurns = 0;
    this.pendingJunction = null;
    this.clearRecordGate();
    this.spawnStraightSegment({
      width: 9.2,
      length: 38,
      yTop: 0,
      originX: this.cursorX,
      originZ: this.cursorZ,
      dirIndex: 0,
      isStarter: true,
      advanceCursor: true
    });
    this.straightsSinceTurn = 1;
    this.ensureAhead(0, 0);
  }
  commitTurn(junctionSeg, turnDir) {
    const tz = junctionSeg.turnZone;
    if (!tz || tz.turned) return null;
    tz.turned = true;
    tz.chosenDir = turnDir;
    const chosenSeg = turnDir === "left" ? tz.leftBranchSeg : tz.rightBranchSeg;
    if (!chosenSeg) return null;
    if (tz.allowed === "both") {
      const basis = getDirBasis(chosenSeg.dirIndex);
      this.cursorDir = chosenSeg.dirIndex;
      this.cursorX = chosenSeg.originX + basis.fx * chosenSeg.length;
      this.cursorZ = chosenSeg.originZ + basis.fz * chosenSeg.length;
      this.cursorY = chosenSeg.yTop;
      this.netTurns += turnDir === "right" ? 1 : -1;
      this.straightsSinceTurn = 1;
      this.pendingJunction = null;
      this.ensureAhead(chosenSeg.originX, chosenSeg.originZ);
    }
    return chosenSeg;
  }
  ensureAhead(playerX, playerZ) {
    if (!this.pendingJunction) {
      let guard = 0;
      while (guard < 8) {
        guard++;
        const distToCursor = Math.hypot(this.cursorX - playerX, this.cursorZ - playerZ);
        if (distToCursor > 145) break;
        if (this.straightsSinceTurn >= 2) {
          const junction = this.spawnTurnJunction();
          if (junction.turnZone?.allowed === "both") {
            this.pendingJunction = junction;
            break;
          }
          continue;
        }
        const basis = getDirBasis(this.cursorDir);
        const gap = 5.4 + Math.random() * 2.2;
        this.cursorX += basis.fx * gap;
        this.cursorZ += basis.fz * gap;
        const deltaY = (Math.random() - 0.52) * 1.45;
        this.cursorY = Math.max(-4, Math.min(4.5, this.cursorY + deltaY));
        const width = 8.6 + this.nextId % 2 * 0.6;
        const length = 34 + this.patternIndex % 3 * 5;
        this.spawnStraightSegment({
          width,
          length,
          yTop: this.cursorY,
          originX: this.cursorX,
          originZ: this.cursorZ,
          dirIndex: this.cursorDir,
          isStarter: false,
          advanceCursor: true
        });
        this.straightsSinceTurn++;
      }
    }
    while (this.segments.length > 10) {
      const oldest = this.segments[0];
      if (oldest === this.pendingJunction) break;
      const mid = this.localToWorld(oldest, 0, -oldest.length * 0.5);
      const distSq = (mid.x - playerX) ** 2 + (mid.z - playerZ) ** 2;
      if (distSq > 95 * 95) {
        this.segments.shift();
        this.root.remove(oldest.group);
        for (const s of oldest.shards) {
          this.shardsRoot.remove(s.mesh);
        }
        for (const w of oldest.wingOrbs) {
          this.shardsRoot.remove(w.mesh);
        }
      } else {
        break;
      }
    }
  }
  spawnTurnJunction() {
    const basis = getDirBasis(this.cursorDir);
    const width = 12.6;
    const length = 12.6;
    const yTop = this.cursorY;
    const originX = this.cursorX;
    const originZ = this.cursorZ;
    let allowed;
    if (this.netTurns === 0) {
      const cycle = ["right", "both", "left", "both"];
      allowed = cycle[this.turnCount % cycle.length];
    } else if (this.netTurns > 0) {
      allowed = "left";
    } else {
      allowed = "right";
    }
    this.turnCount++;
    const group = new THREE3.Group();
    group.position.set(originX, yTop, originZ);
    group.rotation.y = basis.yaw;
    const buildingHeight = 52;
    const bodyGeo = new THREE3.BoxGeometry(width, buildingHeight, length);
    const bodyMesh = new THREE3.Mesh(bodyGeo, [
      this.facadeMat,
      this.facadeMat,
      this.rooftopMat,
      this.parapetMat,
      this.facadeMat,
      this.facadeMat
    ]);
    bodyMesh.position.set(0, -buildingHeight * 0.5, -length * 0.5);
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);
    const farBarrier = new THREE3.Mesh(new THREE3.BoxGeometry(width - 0.2, 0.55, 0.34), this.parapetMat);
    farBarrier.position.set(0, 0.275, -length + 0.17);
    group.add(farBarrier);
    const farGlow = new THREE3.Mesh(new THREE3.BoxGeometry(width - 0.3, 0.14, 0.38), this.trimWarnMat);
    farGlow.position.set(0, 0.58, -length + 0.17);
    group.add(farGlow);
    if (allowed === "right") {
      const leftWall = new THREE3.Mesh(new THREE3.BoxGeometry(0.32, 0.52, length), this.parapetMat);
      leftWall.position.set(-width * 0.5 + 0.16, 0.26, -length * 0.5);
      group.add(leftWall);
      const leftGlow = new THREE3.Mesh(new THREE3.BoxGeometry(0.36, 0.12, length - 0.2), this.trimWarnMat);
      leftGlow.position.set(-width * 0.5 + 0.16, 0.54, -length * 0.5);
      group.add(leftGlow);
    } else if (allowed === "left") {
      const rightWall = new THREE3.Mesh(new THREE3.BoxGeometry(0.32, 0.52, length), this.parapetMat);
      rightWall.position.set(width * 0.5 - 0.16, 0.26, -length * 0.5);
      group.add(rightWall);
      const rightGlow = new THREE3.Mesh(new THREE3.BoxGeometry(0.36, 0.12, length - 0.2), this.trimWarnMat);
      rightGlow.position.set(width * 0.5 - 0.16, 0.54, -length * 0.5);
      group.add(rightGlow);
    }
    const chevronTex = allowed === "left" ? this.chevronTexLeft : allowed === "right" ? this.chevronTexRight : this.chevronTexBoth;
    const chevronMat = new THREE3.MeshBasicMaterial({
      map: chevronTex,
      transparent: true,
      opacity: 0.92,
      blending: THREE3.AdditiveBlending,
      depthWrite: false
    });
    const chevronMesh = new THREE3.Mesh(new THREE3.PlaneGeometry(8.8, 8.8), chevronMat);
    chevronMesh.rotation.x = -Math.PI / 2;
    chevronMesh.position.set(0, 0.05, -length * 0.5);
    group.add(chevronMesh);
    const holoMat = new THREE3.MeshBasicMaterial({
      map: chevronTex,
      transparent: true,
      opacity: 0.88,
      side: THREE3.DoubleSide,
      blending: THREE3.AdditiveBlending,
      depthWrite: false
    });
    const holoSign = new THREE3.Mesh(new THREE3.PlaneGeometry(5.6, 3), holoMat);
    holoSign.position.set(0, 2.35, -length + 0.45);
    group.add(holoSign);
    const centerX = originX + basis.fx * (length * 0.5);
    const centerZ = originZ + basis.fz * (length * 0.5);
    const shards = [];
    const seg = {
      id: this.nextId++,
      district: this.currentDistrict,
      group,
      originX,
      originZ,
      dirIndex: this.cursorDir,
      fx: basis.fx,
      fz: basis.fz,
      rx: basis.rx,
      rz: basis.rz,
      yaw: basis.yaw,
      width,
      length,
      yTop,
      isJunction: true,
      turnZone: {
        allowed,
        turned: false,
        chosenDir: null,
        centerX,
        centerZ,
        leftBranchSeg: null,
        rightBranchSeg: null,
        chevronMeshes: [chevronMesh, holoSign]
      },
      obstacles: [],
      billboardMats: [],
      wetZones: [],
      wallRuns: [],
      shards,
      wingOrbs: [],
      steamPuffs: []
    };
    this.addShard(seg, 0, 0.9, -2.5);
    if (allowed === "left" || allowed === "both") {
      this.addShard(seg, -3.5, 0.9, -length * 0.5);
    }
    if (allowed === "right" || allowed === "both") {
      this.addShard(seg, 3.5, 0.9, -length * 0.5);
    }
    this.segments.push(seg);
    this.root.add(group);
    if (allowed === "left" || allowed === "both") {
      const leftDir = (this.cursorDir + 3) % 4;
      const leftOriginX = centerX - basis.rx * (width * 0.5);
      const leftOriginZ = centerZ - basis.rz * (width * 0.5);
      const leftSeg = this.spawnStraightSegment({
        width: 9,
        length: 36,
        yTop,
        originX: leftOriginX,
        originZ: leftOriginZ,
        dirIndex: leftDir,
        isStarter: false,
        advanceCursor: allowed === "left",
        noEntryGapShard: true
      });
      seg.turnZone.leftBranchSeg = leftSeg;
      if (allowed === "left") {
        this.cursorDir = leftDir;
        this.netTurns -= 1;
        this.straightsSinceTurn = 1;
      }
    }
    if (allowed === "right" || allowed === "both") {
      const rightDir = (this.cursorDir + 1) % 4;
      const rightOriginX = centerX + basis.rx * (width * 0.5);
      const rightOriginZ = centerZ + basis.rz * (width * 0.5);
      const rightSeg = this.spawnStraightSegment({
        width: 9,
        length: 36,
        yTop,
        originX: rightOriginX,
        originZ: rightOriginZ,
        dirIndex: rightDir,
        isStarter: false,
        advanceCursor: allowed === "right",
        noEntryGapShard: true
      });
      seg.turnZone.rightBranchSeg = rightSeg;
      if (allowed === "right") {
        this.cursorDir = rightDir;
        this.netTurns += 1;
        this.straightsSinceTurn = 1;
      }
    }
    return seg;
  }
  spawnStraightSegment(opts) {
    const { width, length, yTop, originX, originZ, dirIndex, isStarter, advanceCursor, noEntryGapShard } = opts;
    const basis = getDirBasis(dirIndex);
    const buildingHeight = 52;
    const group = new THREE3.Group();
    group.position.set(originX, yTop, originZ);
    group.rotation.y = basis.yaw;
    const bodyGeo = new THREE3.BoxGeometry(width, buildingHeight, length);
    const bodyMesh = new THREE3.Mesh(bodyGeo, [
      this.facadeMat,
      this.facadeMat,
      this.rooftopMat,
      this.parapetMat,
      this.facadeMat,
      this.facadeMat
    ]);
    bodyMesh.position.set(0, -buildingHeight * 0.5, -length * 0.5);
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);
    const edgeMat = this.nextId % 2 === 0 ? this.trimCyanMat : this.trimPinkMat;
    for (const side of [-1, 1]) {
      const edgeX = side * (width * 0.5 - 0.14);
      const curb = new THREE3.Mesh(new THREE3.BoxGeometry(0.28, 0.24, length), this.parapetMat);
      curb.position.set(edgeX, 0.12, -length * 0.5);
      group.add(curb);
      const neonStrip = new THREE3.Mesh(new THREE3.BoxGeometry(0.08, 0.08, length), edgeMat);
      neonStrip.position.set(edgeX - side * 0.12, 0.24, -length * 0.5);
      group.add(neonStrip);
    }
    const takeoffBar = new THREE3.Mesh(
      new THREE3.BoxGeometry(width - 0.4, 0.08, 0.26),
      this.trimCyanMat
    );
    takeoffBar.position.set(0, 0.05, -length + 0.22);
    group.add(takeoffBar);
    const seg = {
      id: this.nextId++,
      district: this.currentDistrict,
      group,
      originX,
      originZ,
      dirIndex: basis.dirIndex,
      fx: basis.fx,
      fz: basis.fz,
      rx: basis.rx,
      rz: basis.rz,
      yaw: basis.yaw,
      width,
      length,
      yTop,
      isJunction: false,
      turnZone: null,
      obstacles: [],
      billboardMats: [],
      wetZones: [],
      wallRuns: [],
      shards: [],
      wingOrbs: [],
      steamPuffs: []
    };
    if (!isStarter) {
      this.addDistrictProps(seg);
    }
    if (isStarter) {
      for (let i = 0; i < 4; i++) {
        this.addShard(seg, 0, 0.88, -14 - i * 3.4);
      }
      this.addWingOrb(seg, 0, 1.55, -28.5);
      this.addWetZone(seg, 0, -length + 6.5, 2.3, 3);
    } else {
      const laneOffset = Math.min(2.45, width * 0.28);
      const leftLx = -laneOffset;
      const rightLx = laneOffset;
      const pattern = this.patternIndex % 5;
      this.patternIndex++;
      if (!noEntryGapShard) {
        if (this.patternIndex % 2 === 0) {
          this.addWingOrb(seg, 0, 2.55, 2.4);
        } else {
          this.addShard(seg, 0, 2.15, 2.4);
        }
      }
      const lzRow1 = -10;
      const lzRow2 = -22.5;
      const lzRow3 = -34.5;
      const hasRow3 = -lzRow3 < length - 7;
      if (pattern === 0) {
        this.addBillboard(seg, 0, lzRow1);
        this.addWingOrb(seg, 0, this.bbHeight + 0.72, lzRow1);
        this.addACUnit(seg, 0, lzRow2, true);
        if (hasRow3) {
          this.addACUnit(seg, leftLx, lzRow3, false);
          this.addACUnit(seg, rightLx, lzRow3, false);
          this.addShard(seg, 0, 0.88, lzRow3);
        }
      } else if (pattern === 1) {
        const side = this.patternIndex % 2 === 0 ? "right" : "left";
        const oppLx = side === "right" ? leftLx : rightLx;
        this.addWallRunPanel(seg, -length * 0.5, 14, side);
        this.addWetZone(seg, 0, -6.5, 2, 2.6);
        this.addWingOrb(seg, 0, 2.1, -length + 5.5);
        if (hasRow3) {
          this.addACUnit(seg, oppLx, -length + 8, true);
        }
      } else if (pattern === 2) {
        this.addACUnit(seg, leftLx, lzRow1, false);
        this.addShard(seg, 0, 0.88, lzRow1);
        this.addShard(seg, rightLx, 0.88, (lzRow1 + lzRow2) * 0.5);
        this.addACUnit(seg, 0, lzRow2, false);
        this.addWingOrb(seg, 0, this.acHeight + 1.35, lzRow2);
        if (hasRow3) {
          this.addACUnit(seg, rightLx, lzRow3, false);
          this.addShard(seg, 0, 0.88, lzRow3);
        }
      } else if (pattern === 3) {
        this.addWetZone(seg, 0, lzRow1, 2.3, 3.2);
        this.addShard(seg, 0, 0.88, lzRow1 + 1.8);
        this.addShard(seg, 0, 0.88, lzRow1 - 1.8);
        this.addBillboard(seg, 0, lzRow2);
        if (hasRow3) {
          this.addWetZone(seg, 0, lzRow3, 2.2, 2.6);
          this.addShard(seg, 0, 0.88, lzRow3);
        }
      } else {
        this.addACUnit(seg, leftLx, lzRow1, false);
        this.addACUnit(seg, rightLx, lzRow1, false);
        this.addShard(seg, 0, 0.88, lzRow1);
        this.addBillboard(seg, 0, lzRow2);
        this.addWingOrb(seg, 0, this.bbHeight + 0.72, lzRow2);
        if (hasRow3) {
          const side = this.nextId % 2 === 0 ? "left" : "right";
          this.addWallRunPanel(seg, lzRow3, 11.5, side);
        }
      }
    }
    this.segments.push(seg);
    this.root.add(group);
    if (advanceCursor) {
      this.cursorX = originX + basis.fx * length;
      this.cursorZ = originZ + basis.fz * length;
    }
    return seg;
  }
  addDistrictProps(seg) {
    const outerX = seg.width * 0.5 + 0.28;
    const g = seg.group;
    if (seg.district === "downtown") {
      for (const side of [-1, 1]) {
        const pole = new THREE3.Mesh(new THREE3.CylinderGeometry(0.06, 0.08, 3.4, 6), this.parapetMat);
        pole.position.set(side * outerX, 1.7, -4.5);
        g.add(pole);
        const tip = new THREE3.Mesh(new THREE3.BoxGeometry(0.18, 0.5, 0.18), this.trimCyanMat);
        tip.position.set(side * outerX, 3.35, -4.5);
        g.add(tip);
      }
    } else if (seg.district === "industrial") {
      for (const side of [-1, 1]) {
        const pipe = new THREE3.Mesh(
          new THREE3.CylinderGeometry(0.22, 0.22, seg.length - 3, 8),
          this.industrialPipeMat
        );
        pipe.rotation.x = Math.PI / 2;
        pipe.position.set(side * (outerX + 0.12), 0.36, -seg.length * 0.5);
        g.add(pipe);
        for (const zPos of [-8, -seg.length + 8]) {
          const stack = new THREE3.Mesh(
            new THREE3.CylinderGeometry(0.32, 0.42, 2.8, 8),
            this.industrialPipeMat
          );
          stack.position.set(side * (outerX + 0.45), 1, zPos);
          g.add(stack);
          const ring = new THREE3.Mesh(
            new THREE3.CylinderGeometry(0.36, 0.36, 0.14, 8),
            this.trimCyanMat
          );
          ring.position.set(side * (outerX + 0.45), 2.32, zPos);
          g.add(ring);
          for (let p = 0; p < 2; p++) {
            const puffMat = new THREE3.MeshBasicMaterial({
              color: 14209252,
              transparent: true,
              opacity: 0.22,
              depthWrite: false
            });
            const puff = new THREE3.Mesh(this.steamPuffGeo, puffMat);
            puff.position.set(side * (outerX + 0.45), 2.55, zPos);
            g.add(puff);
            seg.steamPuffs.push({
              mesh: puff,
              baseY: 2.55,
              phase: p * Math.PI + Math.random() * 2,
              speed: 0.65 + Math.random() * 0.25
            });
          }
        }
      }
    } else if (seg.district === "atriums") {
      const stripLen = Math.max(8, seg.length - 8);
      for (const side of [-1, 1]) {
        const skylight = new THREE3.Mesh(
          new THREE3.PlaneGeometry(1.15, stripLen),
          this.skylightGlassMat
        );
        skylight.rotation.x = -Math.PI / 2;
        skylight.position.set(side * (seg.width * 0.5 - 0.95), 0.025, -seg.length * 0.5);
        g.add(skylight);
      }
      for (const zPos of [-seg.length * 0.33, -seg.length * 0.68]) {
        const archH = 5.4;
        for (const side of [-1, 1]) {
          const leg = new THREE3.Mesh(new THREE3.BoxGeometry(0.18, archH, 0.22), this.parapetMat);
          leg.position.set(side * (outerX + 0.05), archH * 0.5, zPos);
          g.add(leg);
        }
        const beam = new THREE3.Mesh(
          new THREE3.BoxGeometry(seg.width + 0.85, 0.22, 0.32),
          this.holoArchMat
        );
        beam.position.set(0, archH, zPos);
        g.add(beam);
        const trim = new THREE3.Mesh(
          new THREE3.BoxGeometry(seg.width + 0.9, 0.08, 0.36),
          this.trimPinkMat
        );
        trim.position.set(0, archH + 0.14, zPos);
        g.add(trim);
      }
    } else if (seg.district === "spire") {
      for (const side of [-1, 1]) {
        for (const zPos of [-5.5, -seg.length * 0.5, -seg.length + 5.5]) {
          const mastH = zPos === -seg.length * 0.5 ? 7.8 : 5.4;
          const mast = new THREE3.Mesh(
            new THREE3.CylinderGeometry(0.06, 0.22, mastH, 6),
            this.spireMetalMat
          );
          mast.position.set(side * (outerX + 0.24), mastH * 0.5, zPos);
          g.add(mast);
          const beacon = new THREE3.Mesh(
            new THREE3.SphereGeometry(0.18, 8, 6),
            zPos === -seg.length * 0.5 ? this.trimCyanMat : this.trimPinkMat
          );
          beacon.position.set(side * (outerX + 0.24), mastH + 0.12, zPos);
          g.add(beacon);
          const cross = new THREE3.Mesh(
            new THREE3.BoxGeometry(0.9, 0.06, 0.06),
            this.trimCyanMat
          );
          cross.position.set(side * (outerX + 0.24), mastH * 0.72, zPos);
          g.add(cross);
        }
      }
    }
  }
  addACUnit(seg, lx, lz, withTopShard) {
    const ac = this.assets.acTemplate.clone(true);
    ac.position.set(lx, 0, lz);
    seg.group.add(ac);
    seg.obstacles.push({
      type: "ac",
      mesh: ac,
      lx,
      y: seg.yTop,
      lz,
      halfWidth: Math.max(0.7, this.acHalfW - 0.08),
      halfDepth: Math.max(0.4, this.acHalfD - 0.08),
      minY: seg.yTop,
      maxY: seg.yTop + this.acHeight - 0.04
    });
    if (withTopShard) {
      this.addShard(seg, lx, this.acHeight + 1.05, lz);
    }
  }
  addBillboard(seg, lx, lz) {
    const bb = this.assets.billboardTemplate.clone(true);
    bb.position.set(lx, 0, lz);
    const tex = this.signTextures[(this.nextId + seg.obstacles.length) % this.signTextures.length];
    bb.traverse((child) => {
      if (child.isMesh && child.name === "SignFace") {
        const m = child;
        const signMat = new THREE3.MeshStandardMaterial({
          map: tex,
          emissiveMap: tex,
          emissive: new THREE3.Color(16777215),
          emissiveIntensity: 0.88,
          roughness: 0.25
        });
        m.material = signMat;
        seg.billboardMats.push(signMat);
      }
    });
    seg.group.add(bb);
    seg.obstacles.push({
      type: "billboard",
      mesh: bb,
      lx,
      y: seg.yTop,
      lz,
      halfWidth: Math.max(1.2, this.bbHalfW - 0.16),
      halfDepth: Math.max(0.2, this.bbHalfD - 0.04),
      minY: seg.yTop + 1.22,
      maxY: seg.yTop + this.bbHeight - 0.12
    });
    const pillarOffset = Math.max(1.25, this.bbHalfW - 0.14);
    for (const side of [-1, 1]) {
      seg.obstacles.push({
        type: "pillar",
        mesh: bb,
        lx: lx + side * pillarOffset,
        y: seg.yTop,
        lz,
        halfWidth: 0.12,
        halfDepth: 0.16,
        minY: seg.yTop,
        maxY: seg.yTop + this.bbHeight - 0.12
      });
    }
    this.addShard(seg, lx, 0.56, lz + 1.6);
    this.addShard(seg, lx, 0.56, lz);
    this.addShard(seg, lx, 0.56, lz - 1.6);
  }
  addWallRunPanel(seg, lzMid, wallLen, side) {
    const sSign = side === "left" ? -1 : 1;
    const thickness = 0.52;
    const halfThickness = thickness * 0.5;
    const wallHeight = 3.7;
    const wallLx = sSign * (seg.width * 0.5 - halfThickness - 0.08);
    const wallMesh = new THREE3.Mesh(
      new THREE3.BoxGeometry(thickness, wallHeight, wallLen),
      this.wallPanelMat
    );
    wallMesh.position.set(wallLx, wallHeight * 0.5, lzMid);
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    seg.group.add(wallMesh);
    for (const hOff of [1.1, 2, 2.9]) {
      const stripe = new THREE3.Mesh(
        new THREE3.BoxGeometry(thickness + 0.06, 0.1, wallLen - 0.35),
        this.trimCyanMat
      );
      stripe.position.set(wallLx, hOff, lzMid);
      seg.group.add(stripe);
    }
    const entryEdge = new THREE3.Mesh(
      new THREE3.BoxGeometry(thickness + 0.08, wallHeight, 0.18),
      this.trimPinkMat
    );
    entryEdge.position.set(wallLx, wallHeight * 0.5, lzMid + wallLen * 0.5);
    seg.group.add(entryEdge);
    const lxFace = wallLx - sSign * halfThickness;
    seg.wallRuns.push({
      side,
      wallLx,
      halfThickness,
      lxFace,
      yMin: seg.yTop + 0.18,
      yMax: seg.yTop + wallHeight + 0.25,
      lzStart: lzMid + wallLen * 0.5 + 0.4,
      lzEnd: lzMid - wallLen * 0.5 - 0.3
    });
    for (let k = 0; k < 4; k++) {
      const t = (k / 3 - 0.5) * (wallLen - 2.6);
      this.addShard(seg, lxFace - sSign * 0.55, 1.9, lzMid - t);
    }
  }
  addWetZone(seg, lx, lz, halfWidth, halfLength) {
    const puddle = new THREE3.Mesh(
      new THREE3.PlaneGeometry(halfWidth * 2, halfLength * 2),
      this.puddleMat
    );
    puddle.rotation.x = -Math.PI / 2;
    puddle.position.set(lx, 0.03, lz);
    seg.group.add(puddle);
    seg.wetZones.push({
      lx,
      y: seg.yTop,
      lz,
      halfWidth,
      halfLength,
      triggered: false
    });
  }
  addShard(seg, lx, localY, lz) {
    const w = this.localToWorld(seg, lx, lz);
    const wy = seg.yTop + localY;
    const shard = this.assets.shardTemplate.clone(true);
    shard.position.set(w.x, wy, w.z);
    shard.scale.setScalar(0.84);
    this.shardsRoot.add(shard);
    seg.shards.push({
      mesh: shard,
      x: w.x,
      y: wy,
      z: w.z,
      baseY: wy,
      phase: Math.random() * Math.PI * 2,
      collected: false
    });
  }
  addWingOrb(seg, lx, localY, lz) {
    const w = this.localToWorld(seg, lx, lz);
    const wy = seg.yTop + localY;
    const orb = this.assets.wingOrbTemplate.clone(true);
    orb.position.set(w.x, wy, w.z);
    orb.scale.setScalar(0.95);
    this.shardsRoot.add(orb);
    seg.wingOrbs.push({
      mesh: orb,
      x: w.x,
      y: wy,
      z: w.z,
      baseY: wy,
      phase: Math.random() * Math.PI * 2,
      collected: false
    });
  }
  updateShards(time, dt = 0.016, magnetTarget, beatPulse = 0) {
    const magnetRangeSq = 17 * 17;
    const clampedBeat = Math.max(0, Math.min(1, beatPulse));
    const blend = Math.min(1, dt * 1.8);
    const theme = this.targetTheme;
    this.baseCyan.lerp(this.tmpColor.setHex(theme.trimPrimaryBase), blend);
    this.peakCyan.lerp(this.tmpColor.setHex(theme.trimPrimaryPeak), blend);
    this.basePink.lerp(this.tmpColor.setHex(theme.trimSecondaryBase), blend);
    this.peakPink.lerp(this.tmpColor.setHex(theme.trimSecondaryPeak), blend);
    this.wallPanelMat.emissive.lerp(this.tmpColor.setHex(theme.wallEmissive), blend);
    this.facadeMat.emissive.lerp(this.tmpColor.setHex(theme.facadeEmissive), blend);
    this.rooftopMat.color.lerp(this.tmpColor.setHex(theme.rooftopTint), blend);
    this.trimCyanMat.color.copy(this.baseCyan).lerp(this.peakCyan, clampedBeat * 0.65);
    this.trimPinkMat.color.copy(this.basePink).lerp(this.peakPink, clampedBeat * 0.65);
    this.trimWarnMat.color.copy(this.baseWarn).lerp(this.peakWarn, clampedBeat * 0.6);
    const arrowOpacity = 0.66 + clampedBeat * 0.32;
    const arrowScale = 1 + clampedBeat * 0.045;
    const bbEmissive = 0.78 + clampedBeat * 0.34;
    if (this.recordGateRibbonMat) {
      this.recordGateRibbonMat.opacity = this.recordGatePassed ? 0.14 : 0.22 + clampedBeat * 0.16;
    }
    for (const seg of this.segments) {
      if (seg.turnZone) {
        for (const m of seg.turnZone.chevronMeshes) {
          m.material.opacity = seg.turnZone.turned ? 0.32 : arrowOpacity;
          m.scale.setScalar(seg.turnZone.turned ? 1 : arrowScale);
        }
      }
      for (const bMat of seg.billboardMats) {
        bMat.emissiveIntensity = bbEmissive;
      }
      for (const puff of seg.steamPuffs) {
        const cycle = (time * puff.speed + puff.phase) % 1;
        puff.mesh.position.y = puff.baseY + cycle * 2.6;
        const sc = 0.65 + cycle * 1.4;
        puff.mesh.scale.setScalar(sc);
        puff.mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.26;
      }
      for (const s of seg.shards) {
        if (s.collected) continue;
        s.mesh.rotation.y = time * 2.8 + s.phase;
        if (magnetTarget) {
          const dx = magnetTarget.x - s.x;
          const dy = magnetTarget.y - s.y;
          const dz = magnetTarget.z - s.z;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < magnetRangeSq && distSq > 1e-4) {
            const dist = Math.sqrt(distSq);
            const pullSpeed = Math.min(34, 18 + (17 - dist) * 1.1);
            const step = Math.min(dist, pullSpeed * dt);
            s.x += dx / dist * step;
            s.y += dy / dist * step;
            s.z += dz / dist * step;
            s.baseY = s.y;
            s.mesh.position.set(s.x, s.y, s.z);
            continue;
          }
        }
        s.mesh.position.set(s.x, s.baseY + Math.sin(time * 3.8 + s.phase) * 0.14, s.z);
      }
      for (const orb of seg.wingOrbs) {
        if (orb.collected) continue;
        orb.mesh.rotation.y = time * 2.2 + orb.phase;
        orb.mesh.rotation.z = Math.sin(time * 3.4 + orb.phase) * 0.14;
        if (magnetTarget) {
          const dx = magnetTarget.x - orb.x;
          const dy = magnetTarget.y - orb.y;
          const dz = magnetTarget.z - orb.z;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < magnetRangeSq && distSq > 1e-4) {
            const dist = Math.sqrt(distSq);
            const pullSpeed = Math.min(30, 16 + (17 - dist) * 0.95);
            const step = Math.min(dist, pullSpeed * dt);
            orb.x += dx / dist * step;
            orb.y += dy / dist * step;
            orb.z += dz / dist * step;
            orb.baseY = orb.y;
            orb.mesh.position.set(orb.x, orb.y, orb.z);
            continue;
          }
        }
        orb.mesh.position.set(orb.x, orb.baseY + Math.sin(time * 3.2 + orb.phase) * 0.18, orb.z);
      }
    }
  }
  drawRecordGateCanvas(label, passed) {
    if (!this.recordGateCanvas) return;
    const ctx = this.recordGateCanvas.getContext("2d");
    const w = this.recordGateCanvas.width;
    const h = this.recordGateCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = passed ? "rgba(18, 38, 22, 0.72)" : "rgba(10, 16, 36, 0.76)";
    ctx.fillRect(10, 10, w - 20, h - 20);
    const accent = passed ? "#7dffb2" : "#ffd866";
    const accent2 = "#48e5ff";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = accent2;
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.font = '700 44px "Chakra Petch", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#fff9e6";
    ctx.fillText(`\u2605 ${label} \u2605`, w / 2, h / 2 + 2);
    if (this.recordGateTex) {
      this.recordGateTex.needsUpdate = true;
    }
  }
  spawnRecordGate(wx, wy, wz, dirIndex, label) {
    this.clearRecordGate();
    const basis = getDirBasis(dirIndex);
    const seg = this.findGroundAt(wx, wz);
    const gateY = seg ? seg.yTop : wy;
    const gateW = seg ? Math.min(8.6, seg.width - 0.6) : 8;
    const group = new THREE3.Group();
    group.position.set(wx, gateY, wz);
    group.rotation.y = basis.yaw;
    const pillarMat = new THREE3.MeshBasicMaterial({
      color: 16767078,
      transparent: true,
      opacity: 0.88
    });
    const pillarGeo = new THREE3.BoxGeometry(0.18, 4.4, 0.18);
    for (const side of [-1, 1]) {
      const pillar = new THREE3.Mesh(pillarGeo, pillarMat);
      pillar.position.set(side * (gateW * 0.5), 2.2, 0);
      group.add(pillar);
    }
    const ribbonMat = new THREE3.MeshBasicMaterial({
      color: 16767078,
      transparent: true,
      opacity: 0.28,
      side: THREE3.DoubleSide,
      blending: THREE3.AdditiveBlending,
      depthWrite: false
    });
    const ribbon = new THREE3.Mesh(new THREE3.PlaneGeometry(gateW, 3.6), ribbonMat);
    ribbon.position.set(0, 1.85, 0);
    group.add(ribbon);
    this.recordGateRibbonMat = ribbonMat;
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 144;
    this.recordGateCanvas = canvas;
    const tex = new THREE3.CanvasTexture(canvas);
    tex.colorSpace = THREE3.SRGBColorSpace;
    this.recordGateTex = tex;
    this.recordGatePassed = false;
    this.drawRecordGateCanvas(label, false);
    const bannerMat = new THREE3.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.96,
      side: THREE3.DoubleSide,
      depthWrite: false
    });
    const banner = new THREE3.Mesh(new THREE3.PlaneGeometry(gateW + 0.4, 1.35), bannerMat);
    banner.position.set(0, 4.25, 0);
    group.add(banner);
    this.recordGateGroup = group;
    this.root.add(group);
  }
  updateRecordGateLabel(label) {
    if (!this.recordGateGroup) return;
    this.drawRecordGateCanvas(label, this.recordGatePassed);
  }
  markRecordGatePassed(label) {
    if (!this.recordGateGroup) return;
    this.recordGatePassed = true;
    this.drawRecordGateCanvas(label, true);
    if (this.recordGateRibbonMat) {
      this.recordGateRibbonMat.color.setHex(6750130);
      this.recordGateRibbonMat.opacity = 0.14;
    }
  }
  clearRecordGate() {
    if (this.recordGateGroup) {
      this.root.remove(this.recordGateGroup);
      this.recordGateGroup = null;
    }
    if (this.recordGateTex) {
      this.recordGateTex.dispose();
      this.recordGateTex = null;
    }
    this.recordGateCanvas = null;
    this.recordGateRibbonMat = null;
    this.recordGatePassed = false;
  }
  findGroundAt(wx, wz) {
    for (const seg of this.segments) {
      const { lx, fwd } = this.worldToLocal(seg, wx, wz);
      if (fwd >= -0.3 && fwd <= seg.length + 0.3) {
        if (Math.abs(lx) <= seg.width * 0.5 + 0.22) {
          return seg;
        }
      }
    }
    return null;
  }
  /**
   * Finds an active unturned junction that the player is currently approaching or inside.
   */
  findActiveTurnZone(wx, wz, activeDirIndex) {
    for (const seg of this.segments) {
      if (!seg.turnZone || seg.turnZone.turned) continue;
      if (seg.dirIndex !== activeDirIndex) continue;
      const { lx, fwd } = this.worldToLocal(seg, wx, wz);
      if (Math.abs(lx) <= seg.width * 0.65 && fwd >= -16 && fwd <= seg.length + 1) {
        const distToCenter = seg.length * 0.5 - fwd;
        const inWindow = fwd >= -4.5 && fwd <= seg.length + 0.6;
        return { seg, distToCenter, inWindow };
      }
    }
    return null;
  }
};

// src/world/runner.ts
import * as THREE4 from "three";
var TORSO_MESHES = /* @__PURE__ */ new Set(["HoodieBody", "HoodCollar", "HoodieHem"]);
var SLEEVE_MESHES = /* @__PURE__ */ new Set(["UpperArm_L", "UpperArm_R", "ForearmMesh_L", "ForearmMesh_R"]);
var TRIM_MESHES = /* @__PURE__ */ new Set([
  "SleeveStripe_L",
  "SleeveStripe_R",
  "Drawstring_-1",
  "Drawstring_1",
  "BackStarH",
  "BackStarV"
]);
var PANTS_MESHES = /* @__PURE__ */ new Set(["Pelvis", "Thigh_L", "Thigh_R", "ShinMesh_L", "ShinMesh_R"]);
var SHOE_MESHES = /* @__PURE__ */ new Set(["Shoe_L", "Shoe_R"]);
var SOLE_MESHES = /* @__PURE__ */ new Set(["ShoeSole_L", "ShoeSole_R"]);
var AnimeRunner = class {
  group = new THREE4.Group();
  modelRoot;
  rig;
  runPhase = 0;
  // Dynamic outfit materials (keeps hair, skin, and blue eyes untouched!)
  currentOutfit = "classic";
  torsoMat;
  sleeveMat;
  trimMat;
  pantsMat;
  shoeMat;
  soleMat;
  emblemMesh = null;
  emblemTex = null;
  previewSpinOffset = 0;
  // Dynamic speed trail ribbon behind the runner
  trailMesh;
  trailPoints = [];
  trailCount = 18;
  trailMat;
  trailTex;
  // Dash burst shockwave ring
  dashRing;
  dashRingTimer = 0;
  // Star Magnet active aura ring
  magnetRing;
  prevAction = "idle";
  // Holographic neon energy wings (visible while Wing Orb flight/glide buff is active)
  wingsGroup;
  wingLeft;
  wingRight;
  wingMats = [];
  // Rim light mounted on runner so silhouette always reads crisply in dark night scenes
  auraLight;
  constructor(model, scene, initialOutfit = "classic") {
    this.modelRoot = model;
    this.group.add(this.modelRoot);
    this.torsoMat = new THREE4.MeshStandardMaterial({ roughness: 0.7, metalness: 0.1 });
    this.sleeveMat = new THREE4.MeshStandardMaterial({ roughness: 0.7, metalness: 0.1 });
    this.trimMat = new THREE4.MeshStandardMaterial({ roughness: 0.35, metalness: 0.3 });
    this.pantsMat = new THREE4.MeshStandardMaterial({ roughness: 0.78, metalness: 0.08 });
    this.shoeMat = new THREE4.MeshStandardMaterial({ roughness: 0.55, metalness: 0.18 });
    this.soleMat = new THREE4.MeshStandardMaterial({
      roughness: 0.25,
      metalness: 0.2,
      emissiveIntensity: 0.85
    });
    this.modelRoot.traverse((obj) => {
      if (obj.isMesh) {
        const m = obj;
        m.castShadow = true;
        m.receiveShadow = true;
        if (m.name === "BackStarEmblem") {
          this.emblemMesh = m;
        } else if (TORSO_MESHES.has(m.name)) {
          m.material = this.torsoMat;
        } else if (SLEEVE_MESHES.has(m.name)) {
          m.material = this.sleeveMat;
        } else if (TRIM_MESHES.has(m.name)) {
          m.material = this.trimMat;
        } else if (PANTS_MESHES.has(m.name)) {
          m.material = this.pantsMat;
        } else if (SHOE_MESHES.has(m.name)) {
          m.material = this.shoeMat;
        } else if (SOLE_MESHES.has(m.name)) {
          m.material = this.soleMat;
        }
      }
    });
    this.rig = {
      hips: this.modelRoot.getObjectByName("Hips") ?? null,
      torso: this.modelRoot.getObjectByName("Torso") ?? null,
      head: this.modelRoot.getObjectByName("Head") ?? null,
      armL: this.modelRoot.getObjectByName("ArmL") ?? null,
      armR: this.modelRoot.getObjectByName("ArmR") ?? null,
      forearmL: this.modelRoot.getObjectByName("ForearmL") ?? null,
      forearmR: this.modelRoot.getObjectByName("ForearmR") ?? null,
      legL: this.modelRoot.getObjectByName("LegL") ?? null,
      legR: this.modelRoot.getObjectByName("LegR") ?? null,
      shinL: this.modelRoot.getObjectByName("ShinL") ?? null,
      shinR: this.modelRoot.getObjectByName("ShinR") ?? null
    };
    this.auraLight = new THREE4.PointLight(5430527, 2.2, 8, 1.5);
    this.auraLight.position.set(0, 1.25, 0.8);
    this.group.add(this.auraLight);
    this.dashRing = new THREE4.Mesh(
      new THREE4.RingGeometry(0.45, 0.72, 24),
      new THREE4.MeshBasicMaterial({
        color: 7926015,
        side: THREE4.DoubleSide,
        transparent: true,
        opacity: 0,
        blending: THREE4.AdditiveBlending,
        depthWrite: false
      })
    );
    this.dashRing.position.set(0, 1, 0.25);
    this.group.add(this.dashRing);
    this.magnetRing = new THREE4.Mesh(
      new THREE4.TorusGeometry(0.95, 0.045, 10, 32),
      new THREE4.MeshBasicMaterial({
        color: 13667327,
        transparent: true,
        opacity: 0,
        blending: THREE4.AdditiveBlending,
        depthWrite: false
      })
    );
    this.magnetRing.rotation.x = Math.PI / 2;
    this.magnetRing.position.set(0, 1, 0);
    this.group.add(this.magnetRing);
    this.wingsGroup = new THREE4.Group();
    this.wingLeft = new THREE4.Group();
    this.wingRight = new THREE4.Group();
    this.wingsGroup.add(this.wingLeft, this.wingRight);
    const buildWingSide = (parent, sign) => {
      const specs = [
        { len: 0.92, h: 0.14, y: 0.18, rz: sign * 0.28, ry: -sign * 0.22, color: 16767078 },
        { len: 1.05, h: 0.12, y: 0.02, rz: sign * 0.1, ry: -sign * 0.26, color: 6222591 },
        { len: 0.76, h: 0.1, y: -0.14, rz: -sign * 0.12, ry: -sign * 0.22, color: 6477055 }
      ];
      for (const sp of specs) {
        const mat = new THREE4.MeshBasicMaterial({
          color: sp.color,
          transparent: true,
          opacity: 0,
          side: THREE4.DoubleSide,
          blending: THREE4.AdditiveBlending,
          depthWrite: false
        });
        this.wingMats.push(mat);
        const blade = new THREE4.Mesh(new THREE4.BoxGeometry(sp.len, sp.h, 0.025), mat);
        blade.position.set(sign * (sp.len * 0.5 + 0.14), sp.y, 0.06);
        blade.rotation.z = sp.rz;
        blade.rotation.y = sp.ry;
        parent.add(blade);
      }
    };
    buildWingSide(this.wingLeft, -1);
    buildWingSide(this.wingRight, 1);
    this.wingsGroup.position.set(0, 0.32, 0.16);
    if (this.rig.torso) {
      this.rig.torso.add(this.wingsGroup);
    } else {
      this.wingsGroup.position.set(0, 1.24, 0.16);
      this.group.add(this.wingsGroup);
    }
    for (let i = 0; i < this.trailCount; i++) {
      this.trailPoints.push(new THREE4.Vector3(0, 1, 0));
    }
    const trailGeo = new THREE4.BufferGeometry();
    const verts = new Float32Array(this.trailCount * 2 * 3);
    const uvs = new Float32Array(this.trailCount * 2 * 2);
    const indices = [];
    for (let i = 0; i < this.trailCount; i++) {
      const t = i / (this.trailCount - 1);
      uvs[i * 4] = t;
      uvs[i * 4 + 1] = 0;
      uvs[i * 4 + 2] = t;
      uvs[i * 4 + 3] = 1;
      if (i < this.trailCount - 1) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }
    trailGeo.setAttribute("position", new THREE4.BufferAttribute(verts, 3));
    trailGeo.setAttribute("uv", new THREE4.BufferAttribute(uvs, 2));
    trailGeo.setIndex(indices);
    this.trailTex = this.createTrailTexture(OUTFITS[initialOutfit]);
    this.trailMat = new THREE4.MeshBasicMaterial({
      map: this.trailTex,
      transparent: true,
      opacity: 0,
      side: THREE4.DoubleSide,
      blending: THREE4.AdditiveBlending,
      depthWrite: false
    });
    this.trailMesh = new THREE4.Mesh(trailGeo, this.trailMat);
    this.trailMesh.frustumCulled = false;
    scene.add(this.trailMesh);
    this.setOutfit(initialOutfit, false);
  }
  getOutfit() {
    return this.currentOutfit;
  }
  setOutfit(outfitId, triggerSpin = true) {
    const cfg = OUTFITS[outfitId] ?? OUTFITS.classic;
    this.currentOutfit = cfg.id;
    this.torsoMat.color.setHex(cfg.torsoColor);
    this.torsoMat.roughness = cfg.torsoRoughness;
    this.torsoMat.metalness = cfg.torsoMetalness;
    this.sleeveMat.color.setHex(cfg.sleeveColor);
    this.sleeveMat.roughness = cfg.sleeveRoughness;
    this.sleeveMat.metalness = cfg.sleeveMetalness;
    this.trimMat.color.setHex(cfg.trimColor);
    this.trimMat.emissive.setHex(cfg.trimEmissive);
    this.trimMat.emissiveIntensity = cfg.trimEmissiveIntensity;
    this.pantsMat.color.setHex(cfg.pantsColor);
    this.shoeMat.color.setHex(cfg.shoeColor);
    this.soleMat.color.setHex(cfg.soleColor);
    this.soleMat.emissive.setHex(cfg.soleEmissive);
    if (this.emblemMesh) {
      if (this.emblemTex) this.emblemTex.dispose();
      this.emblemTex = this.createHoodieEmblemTexture(cfg);
      this.emblemMesh.material = new THREE4.MeshStandardMaterial({
        map: this.emblemTex,
        emissiveMap: this.emblemTex,
        emissive: new THREE4.Color(cfg.trimEmissive),
        emissiveIntensity: 0.55,
        roughness: cfg.torsoRoughness * 0.85
      });
    }
    const nextTrailTex = this.createTrailTexture(cfg);
    this.trailMat.map = nextTrailTex;
    this.trailMat.needsUpdate = true;
    this.trailTex.dispose();
    this.trailTex = nextTrailTex;
    if (triggerSpin) {
      this.previewSpinOffset = Math.PI * 2;
    }
  }
  createTrailTexture(cfg) {
    const trailCanvas = document.createElement("canvas");
    trailCanvas.width = 128;
    trailCanvas.height = 32;
    const tctx = trailCanvas.getContext("2d");
    const tg = tctx.createLinearGradient(0, 0, 128, 0);
    tg.addColorStop(0, cfg.trailStops[0]);
    tg.addColorStop(0.45, cfg.trailStops[1]);
    tg.addColorStop(1, cfg.trailStops[2]);
    tctx.fillStyle = tg;
    tctx.fillRect(0, 0, 128, 32);
    return new THREE4.CanvasTexture(trailCanvas);
  }
  createHoodieEmblemTexture(cfg) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = cfg.emblemBg;
    ctx.fillRect(0, 0, 256, 256);
    ctx.save();
    ctx.translate(128, 108);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 54 : 22;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = cfg.emblemStroke;
    ctx.lineWidth = 6;
    ctx.shadowColor = cfg.emblemGlow;
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = cfg.emblemText;
    ctx.font = '700 16px "Chakra Petch", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("DEVAM ET", 128, 194);
    ctx.fillStyle = cfg.emblemSub;
    ctx.font = '400 12px "Chakra Petch", sans-serif';
    ctx.fillText("YILDIZLARA ULA\u015E", 128, 214);
    const tex = new THREE4.CanvasTexture(c);
    tex.colorSpace = THREE4.SRGBColorSpace;
    return tex;
  }
  triggerDashBurst() {
    this.dashRingTimer = 0.42;
    this.dashRing.scale.setScalar(0.5);
  }
  resetTrail(pos) {
    for (let i = 0; i < this.trailCount; i++) {
      this.trailPoints[i].set(pos.x, pos.y + 1, pos.z);
    }
    this.updateTrailGeometry(0);
  }
  updateAnimation(dt, time, action, speed, steer, momentum, vy = 0, magnetActive = false, focusActive = false, carveLean = 0, yaw = 0, glideActive = false) {
    const prevCycle = Math.floor(this.runPhase / Math.PI);
    const strideFreq = 8.8 + speed * 0.28;
    if (action === "run" || action === "wallrun_left" || action === "wallrun_right") {
      this.runPhase += dt * strideFreq;
    }
    const newCycle = Math.floor(this.runPhase / Math.PI);
    const stepTriggered = (action === "run" || action === "wallrun_left" || action === "wallrun_right") && newCycle !== prevCycle;
    if (action === "idle" && this.previewSpinOffset > 1e-3) {
      this.previewSpinOffset = THREE4.MathUtils.lerp(this.previewSpinOffset, 0, Math.min(1, dt * 6.5));
      this.modelRoot.rotation.y = this.previewSpinOffset;
    } else if (this.modelRoot.rotation.y !== 0) {
      this.previewSpinOffset = 0;
      this.modelRoot.rotation.y = 0;
    }
    const r = this.rig;
    const enteringSlide = action === "slide" && this.prevAction !== "slide";
    const lerpRate = enteringSlide ? 1 : action === "slide" ? Math.min(1, dt * 36) : Math.min(1, dt * 18);
    const lerp = THREE4.MathUtils.lerp;
    const combinedCarve = THREE4.MathUtils.clamp(steer * 0.55 + carveLean, -1.35, 1.35);
    const absCarve = Math.abs(combinedCarve);
    let hipsY = 0.9;
    let hipsRotX = 0;
    let hipsRotZ = -combinedCarve * 0.34;
    let torsoRotX = 0;
    let torsoRotY = 0;
    let headRotX = 0;
    let headRotY = 0;
    let legLX = 0;
    let legRX = 0;
    let shinLX = 0;
    let shinRX = 0;
    let armLX = 0;
    let armRX = 0;
    let armLZ = 0;
    let armRZ = 0;
    let forearmLX = 0;
    let forearmRX = 0;
    if (action === "idle") {
      hipsY = 0.9 + Math.sin(time * 2.1) * 0.015;
      hipsRotZ = 0;
      torsoRotX = -0.04;
      headRotY = Math.sin(time * 0.85) * 0.18;
      headRotX = 0.06;
      armLX = -0.08;
      armRX = -0.08;
      forearmLX = 0.22;
      forearmRX = 0.22;
    } else if (action === "run") {
      const s = Math.sin(this.runPhase);
      const c = Math.cos(this.runPhase);
      const speedNorm = Math.min(1, Math.max(0, (speed - 14) / 14));
      hipsY = 0.85 + Math.abs(c) * 0.11 - absCarve * 0.09;
      hipsRotX = -0.22 - speedNorm * 0.12 - absCarve * 0.08;
      hipsRotZ = -combinedCarve * 0.42 + s * 0.045;
      torsoRotX = -0.16 - speedNorm * 0.06;
      torsoRotY = s * 0.17 - combinedCarve * 0.26;
      headRotX = 0.32 + speedNorm * 0.12;
      headRotY = -s * 0.08 - combinedCarve * 0.22;
      legLX = s * 1.06;
      legRX = -s * 1.06;
      shinLX = s < 0 ? -1.18 * Math.abs(s) : -0.24 - s * 0.18;
      shinRX = s > 0 ? -1.18 * Math.abs(s) : -0.24 + s * 0.18;
      armLX = -s * 0.98 * (1 - absCarve * 0.35);
      armRX = s * 0.98 * (1 - absCarve * 0.35);
      armLZ = 0.08 + absCarve * 0.48;
      armRZ = -0.08 - absCarve * 0.48;
      forearmLX = 1.1 + Math.max(0, -s) * 0.52 - absCarve * 0.45;
      forearmRX = 1.1 + Math.max(0, s) * 0.52 - absCarve * 0.45;
    } else if (action === "jump") {
      const vyNorm = THREE4.MathUtils.clamp(vy / 12, -1, 1);
      const windFlutter = Math.sin(time * 16) * 0.05;
      hipsY = 0.96;
      hipsRotX = -0.82 + vyNorm * 0.12;
      hipsRotZ = -combinedCarve * 0.36;
      torsoRotX = -0.26;
      headRotX = 0.88 - vyNorm * 0.08;
      legLX = -0.44 + windFlutter;
      legRX = -0.74 - windFlutter;
      shinLX = -0.26;
      shinRX = -0.46;
      armLX = -0.96 - windFlutter;
      armRX = -0.96 + windFlutter;
      armLZ = 0.22 + absCarve * 0.22;
      armRZ = -0.22 - absCarve * 0.22;
      forearmLX = 0.26;
      forearmRX = 0.26;
    } else if (action === "glide") {
      const hoverBob = Math.sin(time * 9) * 0.04;
      hipsY = 0.98 + hoverBob;
      hipsRotX = -0.68;
      hipsRotZ = -combinedCarve * 0.44;
      torsoRotX = -0.2;
      headRotX = 0.72;
      legLX = -0.32 + hoverBob;
      legRX = -0.58 - hoverBob;
      shinLX = -0.22;
      shinRX = -0.38;
      armLX = -0.35;
      armRX = -0.35;
      armLZ = 0.95;
      armRZ = -0.95;
      forearmLX = 0.16;
      forearmRX = 0.16;
    } else if (action === "double_dash") {
      const flutter = Math.sin(time * 22) * 0.04;
      hipsY = 0.98;
      hipsRotX = -1.12;
      hipsRotZ = -combinedCarve * 0.38;
      torsoRotX = -0.26;
      headRotX = 1.04;
      legLX = -0.58 + flutter;
      legRX = -0.82 - flutter;
      shinLX = -0.18;
      shinRX = -0.3;
      armLX = -1.32;
      armRX = -1.32;
      armLZ = 0.18;
      armRZ = -0.18;
      forearmLX = 0.14;
      forearmRX = 0.14;
    } else if (action === "slide") {
      hipsY = 0.33;
      hipsRotX = 0.82;
      hipsRotZ = -combinedCarve * 0.2;
      torsoRotX = 0.24;
      headRotX = -0.68;
      legLX = 1.08;
      shinLX = -0.12;
      legRX = 0.25;
      shinRX = -1.48;
      armLX = -0.72;
      armRX = 0.5;
      armLZ = 0.18;
      armRZ = -0.18;
      forearmLX = 0.35;
      forearmRX = 0.6;
    } else if (action === "wallrun_left" || action === "wallrun_right") {
      const s = Math.sin(this.runPhase * 1.25);
      const isLeft = action === "wallrun_left";
      const tilt = isLeft ? -0.68 : 0.68;
      hipsY = 0.92 + Math.abs(Math.cos(this.runPhase * 1.25)) * 0.07;
      hipsRotZ = tilt;
      hipsRotX = -0.28;
      torsoRotX = -0.14;
      torsoRotY = s * 0.14;
      headRotX = 0.32;
      legLX = s * 0.96;
      legRX = -s * 0.96;
      shinLX = s < 0 ? -1.05 * Math.abs(s) : -0.35;
      shinRX = s > 0 ? -1.05 * Math.abs(s) : -0.35;
      armLX = isLeft ? -0.45 : -s * 0.85;
      armRX = isLeft ? s * 0.85 : -0.45;
      armLZ = isLeft ? 0.55 : 0.12;
      armRZ = isLeft ? -0.12 : -0.55;
      forearmLX = 0.95;
      forearmRX = 0.95;
    } else if (action === "fall") {
      hipsY = 0.92;
      hipsRotX = 0.35 + Math.sin(time * 5) * 0.18;
      hipsRotZ = Math.cos(time * 4.2) * 0.28;
      armLX = 2.1 + Math.sin(time * 8) * 0.35;
      armRX = 2.1 - Math.sin(time * 8) * 0.35;
      armLZ = 0.35;
      armRZ = -0.35;
      forearmLX = 0.3;
      forearmRX = 0.3;
      legLX = 0.35 + Math.sin(time * 7) * 0.3;
      legRX = -0.35 - Math.sin(time * 7) * 0.3;
      shinLX = -0.7;
      shinRX = -0.7;
    }
    if (r.hips) {
      r.hips.position.y = lerp(r.hips.position.y, hipsY, lerpRate);
      r.hips.rotation.x = lerp(r.hips.rotation.x, hipsRotX, lerpRate);
      r.hips.rotation.z = lerp(r.hips.rotation.z, hipsRotZ, lerpRate);
    }
    if (r.torso) {
      r.torso.rotation.x = lerp(r.torso.rotation.x, torsoRotX, lerpRate);
      r.torso.rotation.y = lerp(r.torso.rotation.y, torsoRotY, lerpRate);
    }
    if (r.head) {
      r.head.rotation.x = lerp(r.head.rotation.x, headRotX, lerpRate);
      r.head.rotation.y = lerp(r.head.rotation.y, headRotY, lerpRate);
    }
    if (r.legL) r.legL.rotation.x = lerp(r.legL.rotation.x, legLX, lerpRate);
    if (r.legR) r.legR.rotation.x = lerp(r.legR.rotation.x, legRX, lerpRate);
    if (r.shinL) r.shinL.rotation.x = lerp(r.shinL.rotation.x, shinLX, lerpRate);
    if (r.shinR) r.shinR.rotation.x = lerp(r.shinR.rotation.x, shinRX, lerpRate);
    if (r.armL) {
      r.armL.rotation.x = lerp(r.armL.rotation.x, armLX, lerpRate);
      r.armL.rotation.z = lerp(r.armL.rotation.z, armLZ, lerpRate);
    }
    if (r.armR) {
      r.armR.rotation.x = lerp(r.armR.rotation.x, armRX, lerpRate);
      r.armR.rotation.z = lerp(r.armR.rotation.z, armRZ, lerpRate);
    }
    if (r.forearmL) r.forearmL.rotation.x = lerp(r.forearmL.rotation.x, forearmLX, lerpRate);
    if (r.forearmR) r.forearmR.rotation.x = lerp(r.forearmR.rotation.x, forearmRX, lerpRate);
    this.prevAction = action;
    if (this.dashRingTimer > 0) {
      this.dashRingTimer = Math.max(0, this.dashRingTimer - dt);
      const t = 1 - this.dashRingTimer / 0.42;
      this.dashRing.scale.setScalar(0.6 + t * 2.6);
      this.dashRing.material.opacity = (1 - t) * 0.85;
    } else {
      this.dashRing.material.opacity = 0;
    }
    const magnetMat = this.magnetRing.material;
    if (magnetActive) {
      magnetMat.opacity = lerp(magnetMat.opacity, 0.72, Math.min(1, dt * 10));
      this.magnetRing.rotation.z = time * 4.2;
      const pulse = 0.95 + Math.sin(time * 9) * 0.12;
      this.magnetRing.scale.setScalar(pulse);
      this.magnetRing.position.y = action === "slide" ? 0.45 : 1.02;
    } else {
      magnetMat.opacity = lerp(magnetMat.opacity, 0, Math.min(1, dt * 10));
    }
    const targetWingOpacity = glideActive ? action === "glide" || action === "double_dash" || action === "jump" ? 0.88 : 0.56 : 0;
    const flapSpeed = action === "glide" ? 7.5 : action === "double_dash" ? 14 : 4.8;
    const flapAmp = action === "glide" ? 0.24 : action === "jump" ? 0.18 : 0.1;
    const flap = Math.sin(time * flapSpeed) * flapAmp;
    this.wingLeft.rotation.y = 0.22 + flap;
    this.wingRight.rotation.y = -0.22 - flap;
    const targetWingScale = glideActive ? action === "glide" ? 1.18 : 0.96 : 0.35;
    const nextScale = lerp(this.wingsGroup.scale.x, targetWingScale, Math.min(1, dt * 10));
    this.wingsGroup.scale.setScalar(nextScale);
    for (const mat of this.wingMats) {
      mat.opacity = lerp(mat.opacity, targetWingOpacity, Math.min(1, dt * 10));
    }
    this.wingsGroup.visible = this.wingMats.length > 0 && this.wingMats[0].opacity > 0.02;
    const outfitAura = OUTFITS[this.currentOutfit]?.auraColor ?? 5430527;
    const targetColor = glideActive ? 16767078 : magnetActive ? 13667327 : focusActive ? 8582911 : outfitAura;
    this.auraLight.color.setHex(targetColor);
    const targetIntensity = action === "double_dash" || action === "glide" ? 6 : glideActive || magnetActive || focusActive ? 4.6 : 2 + momentum / 100 * 2.5;
    this.auraLight.intensity = lerp(this.auraLight.intensity, targetIntensity, Math.min(1, dt * 12));
    const anchorY = action === "slide" ? 0.48 : 1.02;
    const backX = Math.sin(yaw) * 0.35;
    const backZ = Math.cos(yaw) * 0.35;
    for (let i = this.trailCount - 1; i > 0; i--) {
      this.trailPoints[i].copy(this.trailPoints[i - 1]);
    }
    this.trailPoints[0].set(
      this.group.position.x + backX,
      this.group.position.y + anchorY,
      this.group.position.z + backZ
    );
    const trailStrength = action === "idle" ? 0 : action === "double_dash" || action === "glide" ? 0.86 : glideActive ? 0.62 : Math.abs(carveLean) > 0.35 ? Math.max(0.5, momentum / 100 * 0.65) : action === "jump" ? Math.max(0.32, momentum / 100 * 0.55) : Math.max(0, (momentum - 30) / 70) * 0.42;
    this.updateTrailGeometry(trailStrength, yaw);
    return { stepTriggered };
  }
  updateTrailGeometry(strength, yaw = 0) {
    this.trailMat.opacity = strength;
    if (strength <= 0.01) return;
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const attr = this.trailMesh.geometry.attributes.position;
    const arr = attr.array;
    for (let i = 0; i < this.trailCount; i++) {
      const p = this.trailPoints[i];
      const halfW = (1 - i / (this.trailCount - 1)) * (0.16 + strength * 0.16);
      const idx = i * 6;
      arr[idx] = p.x - rightX * halfW;
      arr[idx + 1] = p.y;
      arr[idx + 2] = p.z - rightZ * halfW;
      arr[idx + 3] = p.x + rightX * halfW;
      arr[idx + 4] = p.y;
      arr[idx + 5] = p.z + rightZ * halfW;
    }
    attr.needsUpdate = true;
  }
};

// src/main.ts
var BASE_SPEED = 15.5;
var MAX_SPEED = 27.5;
var GRAVITY = -30.5;
var JUMP_VELOCITY = 12.6;
var DOUBLE_DASH_VY = 10.6;
var DOUBLE_DASH_BOOST = 7.5;
var DASH_COST_MOMENTUM = 22;
var COMBO_WINDOW = 4.2;
var FOCUS_MIN_ACTIVATE = 2;
var FOCUS_DRAIN_PER_SEC = 15;
var FOCUS_TIME_SCALE = 0.42;
var MAGNET_COST = 20;
var MAGNET_DURATION = 5.5;
var MAGNET_COOLDOWN = 6;
var GLIDE_ORB_DURATION = 8.5;
var GLIDE_MAX_DURATION = 14;
var AIR_BOOST_MAX_CHARGES = 3;
var NeonRooftopGame = class {
  canvas;
  renderer;
  scene;
  camera;
  composer;
  bloomPass;
  hemiLight;
  moonLight;
  neonFill;
  tmpColor = new THREE5.Color();
  timer = new THREE5.Timer();
  audio;
  input;
  atmosphere;
  cityStreet;
  rooftops;
  runner;
  // Spark particle pool for shard pickups, corner carves & wet splashes
  sparkPool = [];
  // Localization, outfit & district state
  lang = loadSavedLangSync();
  outfit = loadSavedOutfitSync();
  currentDistrict = "downtown";
  districtManualOverride = false;
  districtBannerTimer = 0;
  rainIntensity = 0.42;
  weatherPhase = "drizzle";
  lightningFlash = 0;
  lastCalloutKey = null;
  lastCalloutSuffix = "";
  failReasonKey = null;
  // Simulation state
  screen = "title";
  paused = false;
  elapsed = 0;
  simTime = 0;
  runTime = 0;
  px = 0;
  py = 0;
  pz = 0;
  vx = 0;
  // lateral velocity along current heading's right axis
  vy = 0;
  speed = BASE_SPEED;
  grounded = true;
  currentSeg = null;
  action = "idle";
  // Dynamic 90-degree heading & skate-style carving state
  dirIndex = 0;
  // 0: -Z, 1: +X, 2: +Z, 3: -X
  targetYaw = 0;
  currentYaw = 0;
  carveLean = 0;
  cameraRoll = 0;
  activeTurnOptions = "none";
  activeTurnSeg = null;
  distanceFloat = 0;
  slideTimer = 0;
  slideBufferTimer = 0;
  dashTimer = 0;
  wetBoostTimer = 0;
  wetDriftDir = 0;
  coyoteTimer = 0;
  usedDoubleDash = false;
  wallRunSide = null;
  wallDetachCooldown = 0;
  // Wing Orb flight-extension state
  glideTimer = 0;
  airBoostCharges = 0;
  wingOrbsCollected = 0;
  isGliding = false;
  // Parkour skills (Q: Toggleable Odak Modu, E: Yıldız Mıknatısı)
  focusActive = false;
  magnetTimer = 0;
  magnetCooldown = 0;
  timeScale = 1;
  // Parkour style combo multiplier
  parkourCombo = 0;
  comboMultiplier = 1;
  comboTimer = 0;
  // Personal Best milestone tracking
  runStartBestDistance = 0;
  runStartBestShards = 0;
  recordGateSpawned = false;
  recordBeatenThisRun = false;
  distance = 0;
  shards = 0;
  shardCombo = 0;
  shardComboTimer = 0;
  momentum = 50;
  // Start with enough star energy to try dash/focus/magnet early
  failReason = "";
  fallSlowMoTimer = 0;
  fallFromImpact = false;
  cameraShake = 0;
  cameraFovPunch = 0;
  cameraDipY = 0;
  speedLinesIntensity = 0;
  chromaPulse = 0;
  nearMissObstacles = /* @__PURE__ */ new WeakSet();
  nearMissCount = 0;
  maxComboThisRun = 1;
  // Midnight Challenges & Arcade Leaderboard state
  challenges = new MidnightChallengeManager(loadChallengesSync());
  challengeToastTimer = 0;
  challengeToastQueue = [];
  lastChallengesSignature = "";
  leaderboard = loadLeaderboardSync();
  playerName = loadSavedPlayerNameSync();
  leaderboardOpen = false;
  lastRunEntryId = null;
  pendingRunRank = -1;
  records = {
    bestDistance: 0,
    bestShards: 0,
    totalShards: 0,
    muted: false,
    lang: this.lang,
    outfit: this.outfit,
    playerName: this.playerName,
    challenges: this.challenges.serialize(),
    leaderboard: this.leaderboard
  };
  calloutTimer = 0;
  rafId = 0;
  assetsReady = false;
  // DOM references
  lightningOverlayEl = document.getElementById("lightning-overlay");
  speedLinesOverlayEl = document.getElementById("speed-lines-overlay");
  chromaEdgeOverlayEl = document.getElementById("chroma-edge-overlay");
  focusVignetteEl = document.getElementById("focus-vignette");
  titleOverlay = document.getElementById("title-overlay");
  titleKickerEl = document.getElementById("title-kicker");
  titleMainEl = document.getElementById("title-main");
  titleLbBtn = document.getElementById("title-leaderboard-btn");
  titleLbLabelEl = document.getElementById("title-lb-label");
  titleChallengesCardEl = document.getElementById("title-challenges-card");
  titleChallengesTitleEl = document.getElementById("title-challenges-title");
  challengesRefreshBtn = document.getElementById("challenges-refresh-btn");
  titleChallengesListEl = document.getElementById("title-challenges-list");
  monologueTextEl = document.getElementById("monologue-text");
  outfitLabelEl = document.getElementById("outfit-label");
  outfitChips = Array.from(
    document.querySelectorAll(".outfit-chip")
  );
  startBtn = document.getElementById("start-btn");
  titleControlsNote = document.getElementById("title-controls-note");
  langBtnTitle = document.getElementById("lang-btn-title");
  langBtnHud = document.getElementById("lang-btn-hud");
  langBtnGo = document.getElementById("lang-btn-go");
  hudEl = document.getElementById("hud");
  hudDistLabelEl = document.getElementById("hud-distance-label");
  hudDistEl = document.getElementById("hud-distance");
  hudBestLabelEl = document.getElementById("hud-best-label");
  hudBestEl = document.getElementById("hud-best");
  hudComboPillEl = document.getElementById("hud-combo-pill");
  hudComboLabelEl = document.getElementById("hud-combo-label");
  hudComboValEl = document.getElementById("hud-combo-value");
  hudComboBarEl = document.getElementById("hud-combo-bar");
  hudFlightPillEl = document.getElementById("hud-flight-pill");
  hudFlightLabelEl = document.getElementById("hud-flight-label");
  hudFlightValEl = document.getElementById("hud-flight-value");
  hudFlightBarEl = document.getElementById("hud-flight-bar");
  hudShardsLabelEl = document.getElementById("hud-shards-label");
  hudShardsEl = document.getElementById("hud-shards");
  hudChallengesHeaderEl = document.getElementById("hud-challenges-header");
  hudChallengesRowsEl = document.getElementById("hud-challenges-rows");
  challengeToastEl = document.getElementById("challenge-toast");
  challengeToastTagEl = document.getElementById("challenge-toast-tag");
  challengeToastNameEl = document.getElementById("challenge-toast-name");
  challengeToastRewardEl = document.getElementById("challenge-toast-reward");
  pauseBtn = document.getElementById("pause-btn");
  muteBtn = document.getElementById("mute-btn");
  pauseOverlay = document.getElementById("pause-overlay");
  pauseTitleEl = document.getElementById("pause-title");
  pauseChallengesTitleEl = document.getElementById("pause-challenges-title");
  pauseChallengesListEl = document.getElementById("pause-challenges-list");
  resumeBtn = document.getElementById("resume-btn");
  pauseRestartBtn = document.getElementById("pause-restart-btn");
  districtBannerEl = document.getElementById("district-banner");
  districtZoneTagEl = document.getElementById("district-zone-tag");
  districtZoneNameEl = document.getElementById("district-zone-name");
  calloutEl = document.getElementById("callout-banner");
  turnIndicatorEl = document.getElementById("turn-indicator");
  controlsHintEl = document.getElementById("controls-hint");
  momentumTitleEl = document.getElementById("momentum-title");
  momentumFillEl = document.getElementById("momentum-fill");
  dashStatusEl = document.getElementById("dash-status");
  skillFocusBtn = document.getElementById("skill-focus-btn");
  skillFocusName = document.getElementById("skill-focus-name");
  skillFocusMeta = document.getElementById("skill-focus-meta");
  skillFocusBar = document.getElementById("skill-focus-bar");
  skillMagnetBtn = document.getElementById("skill-magnet-btn");
  skillMagnetName = document.getElementById("skill-magnet-name");
  skillMagnetMeta = document.getElementById("skill-magnet-meta");
  skillMagnetBar = document.getElementById("skill-magnet-bar");
  gameoverOverlay = document.getElementById("gameover-overlay");
  goNewRecordEl = document.getElementById("go-new-record");
  goTitleEl = document.getElementById("gameover-title");
  goReasonEl = document.getElementById("gameover-reason");
  goDistLabelEl = document.getElementById("go-distance-label");
  goDistEl = document.getElementById("go-distance");
  goBestLabelEl = document.getElementById("go-best-label");
  goBestEl = document.getElementById("go-best");
  goShardsLabelEl = document.getElementById("go-shards-label");
  goShardsEl = document.getElementById("go-shards");
  goComparisonEl = document.getElementById("go-comparison");
  goLbEntryEl = document.getElementById("go-lb-entry");
  goLbPromptEl = document.getElementById("go-lb-prompt");
  goLbNameInput = document.getElementById("go-lb-name");
  goLbSaveBtn = document.getElementById("go-lb-save-btn");
  goLbSavedEl = document.getElementById("go-lb-saved");
  goLbBtn = document.getElementById("go-leaderboard-btn");
  goLbLabelEl = document.getElementById("go-lb-label");
  retryBtn = document.getElementById("retry-btn");
  leaderboardOverlay = document.getElementById("leaderboard-overlay");
  lbModalTitleEl = document.getElementById("lb-modal-title");
  lbModalSubtitleEl = document.getElementById("lb-modal-subtitle");
  lbColRankEl = document.getElementById("lb-col-rank");
  lbColRunnerEl = document.getElementById("lb-col-runner");
  lbColDistEl = document.getElementById("lb-col-dist");
  lbColShardsEl = document.getElementById("lb-col-shards");
  lbColComboEl = document.getElementById("lb-col-combo");
  lbTbodyEl = document.getElementById("lb-tbody");
  lbCloseXBtn = document.getElementById("lb-close-x");
  lbCloseBtn = document.getElementById("lb-close-btn");
  stateSnapshot;
  constructor() {
    this.canvas = document.getElementById("game-canvas");
    this.renderer = new THREE5.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE5.SRGBColorSpace;
    this.renderer.toneMapping = THREE5.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE5.PCFShadowMap;
    this.scene = new THREE5.Scene();
    this.camera = new THREE5.PerspectiveCamera(
      62,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      440
    );
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE5.Vector2(window.innerWidth, window.innerHeight),
      0.48,
      0.42,
      0.72
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
    this.hemiLight = new THREE5.HemisphereLight(8961279, 1451079, 1.55);
    this.scene.add(this.hemiLight);
    this.moonLight = new THREE5.DirectionalLight(13625599, 2.8);
    this.moonLight.position.set(16, 26, -14);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(1024, 1024);
    this.moonLight.shadow.camera.near = 2;
    this.moonLight.shadow.camera.far = 70;
    const d = 22;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -5e-4;
    this.scene.add(this.moonLight);
    this.scene.add(this.moonLight.target);
    this.neonFill = new THREE5.DirectionalLight(16732856, 0.75);
    this.neonFill.position.set(-18, 6, 10);
    this.scene.add(this.neonFill);
    this.audio = new AudioManager(false);
    this.input = new InputController(
      this.canvas,
      () => this.audio.unlock(),
      (isTouch) => {
        document.body.classList.toggle("touch-mode", isTouch);
        this.applyLanguage();
      }
    );
    document.body.classList.toggle("touch-mode", this.input.isTouchMode());
    this.stateSnapshot = {
      screen: "title",
      lang: this.lang,
      outfit: this.outfit,
      district: this.currentDistrict,
      weatherPhase: this.weatherPhase,
      rainIntensity: this.rainIntensity,
      lightningFlash: 0,
      score: 0,
      bestDistance: 0,
      bestShards: 0,
      newRecord: false,
      shards: 0,
      combo: 0,
      comboMultiplier: 1,
      wingOrbs: 0,
      glideTimer: 0,
      airBoostCharges: 0,
      momentum: this.momentum,
      dashReady: true,
      focusActive: false,
      focusTimer: 0,
      focusCooldown: 0,
      magnetActive: false,
      magnetTimer: 0,
      magnetCooldown: 0,
      timeScale: 1,
      heading: 0,
      yaw: 0,
      turnOptions: "none",
      cameraFov: 62,
      cameraRoll: 0,
      cameraShake: 0,
      speedLinesIntensity: 0,
      chromaPulse: 0,
      nearMisses: 0,
      challengesCompleted: this.challenges.getCompletedCount(),
      leaderboardCount: this.leaderboard.length,
      leaderboardOpen: false,
      lives: 1,
      failReason: "",
      player: {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        speed: BASE_SPEED,
        action: "idle",
        grounded: true,
        gliding: false,
        dashReady: true,
        onWetZone: false
      }
    };
    this.applyLanguage();
    this.updateOutfitChipsUi();
    this.renderChallengesUi(true);
    this.renderLeaderboardUi();
    this.initSparkPool();
    this.bindEvents();
    this.handleResize();
    this.registerWindowHandle();
    this.boot();
  }
  addCameraPunch(shake, fovPunch, chroma = 0, dipY = 0) {
    const scale = this.focusActive ? 0.65 : 1;
    this.cameraShake = Math.min(0.45, Math.max(this.cameraShake, shake * scale));
    this.cameraFovPunch = THREE5.MathUtils.clamp(
      this.cameraFovPunch + fovPunch * scale,
      -4.5,
      10.5
    );
    this.chromaPulse = Math.min(1, Math.max(this.chromaPulse, chroma * scale));
    if (dipY !== 0) {
      this.cameraDipY = THREE5.MathUtils.clamp(this.cameraDipY + dipY * scale, -0.55, 0.3);
    }
  }
  resetCameraFx() {
    this.cameraShake = 0;
    this.cameraFovPunch = 0;
    this.cameraDipY = 0;
    this.speedLinesIntensity = 0;
    this.chromaPulse = 0;
    this.speedLinesOverlayEl.style.opacity = "0";
    this.chromaEdgeOverlayEl.style.opacity = "0";
  }
  triggerNearMiss() {
    if (this.screen !== "playing") return;
    this.nearMissCount++;
    this.momentum = Math.min(100, this.momentum + 6);
    this.audio.playNearMiss();
    this.addCameraPunch(0.12, 4.4, 0.44);
    this.spawnSparks(this.px, this.py + 0.9, this.pz, 10, 16736982);
    this.registerParkourMove("near_miss");
    this.handleChallengeProgress(this.challenges.recordNearMiss());
    pulseHaptic(14);
  }
  rotateChallenges() {
    this.challenges.rotateSet();
    this.records.challenges = this.challenges.serialize();
    saveChallengesSync(this.records.challenges);
    saveRecords(this.records);
    this.renderChallengesUi(true);
    this.syncStateSnapshot();
  }
  handleChallengeProgress(completed) {
    if (completed.length > 0) {
      for (const ch of completed) {
        this.shards += ch.rewardShards;
        this.momentum = Math.min(100, this.momentum + 12);
        this.challengeToastQueue.push(ch);
      }
      this.audio.playChallengeComplete();
      this.addCameraPunch(0.1, 3.6, 0.48);
      this.spawnSparks(this.px, this.py + 1.2, this.pz, 16, 16767078);
      pulseHaptic(24);
      this.records.challenges = this.challenges.serialize();
      saveChallengesSync(this.records.challenges);
      saveRecords(this.records);
      if (this.challengeToastTimer <= 0) {
        this.showNextChallengeToast();
      }
    }
    this.renderChallengesUi(false);
  }
  showNextChallengeToast() {
    const next = this.challengeToastQueue.shift();
    if (!next) {
      this.challengeToastEl.classList.remove("show");
      return;
    }
    const tr = TRANSLATIONS[this.lang];
    this.challengeToastTagEl.textContent = tr.challengesToastTag;
    this.challengeToastNameEl.textContent = next.title[this.lang];
    this.challengeToastRewardEl.textContent = tr.challengesReward(next.rewardShards);
    this.challengeToastEl.classList.add("show");
    this.challengeToastTimer = 3.2;
  }
  renderChallengesUi(force = false) {
    const views = this.challenges.getViews(this.lang);
    const sig = `${this.lang}|${views.map((v) => `${v.id}:${v.current}:${v.completed}:${v.failedForRun}`).join(",")}`;
    if (!force && sig === this.lastChallengesSignature) return;
    this.lastChallengesSignature = sig;
    const tr = TRANSLATIONS[this.lang];
    const cardHtml = views.map((v) => {
      const pct = Math.min(100, Math.round(v.current / Math.max(1, v.target) * 100));
      const cls = v.completed ? "challenge-item done" : v.failedForRun ? "challenge-item failed" : "challenge-item";
      const statusText = v.completed ? `\u2713 ${tr.challengesCompletedTag}` : v.failedForRun ? tr.challengesFocusUsedTag : `${v.current}/${v.target}`;
      return `<div class="${cls}">
          <div class="challenge-item-top">
            <span class="challenge-item-title">${v.title}</span>
            <span class="challenge-item-reward">+${v.rewardShards} \u2605</span>
          </div>
          <div class="challenge-item-meta">
            <div class="challenge-bar-track"><div class="challenge-bar-fill" style="width:${pct}%"></div></div>
            <span class="challenge-count">${statusText}</span>
          </div>
        </div>`;
    }).join("");
    this.titleChallengesListEl.innerHTML = cardHtml;
    this.pauseChallengesListEl.innerHTML = cardHtml;
    const miniHtml = views.map((v) => {
      const cls = v.completed ? "hud-ch-row done" : v.failedForRun ? "hud-ch-row failed" : "hud-ch-row";
      const val = v.completed ? "\u2713" : v.failedForRun ? "\u2715" : `${v.current}/${v.target}`;
      return `<div class="${cls}"><span>${v.short}</span><span class="hud-ch-val">${val}</span></div>`;
    }).join("");
    this.hudChallengesRowsEl.innerHTML = miniHtml;
  }
  openLeaderboard() {
    this.leaderboardOpen = true;
    this.renderLeaderboardUi();
    this.leaderboardOverlay.classList.add("visible");
    this.syncStateSnapshot();
  }
  closeLeaderboard() {
    if (!this.leaderboardOpen) return;
    this.leaderboardOpen = false;
    this.leaderboardOverlay.classList.remove("visible");
    this.syncStateSnapshot();
  }
  savePendingLeaderboardName() {
    if (!this.lastRunEntryId) return;
    const tr = TRANSLATIONS[this.lang];
    const cleanName = sanitizeArcadeHandle(this.goLbNameInput.value, tr.leaderboardDefaultName);
    this.playerName = cleanName;
    this.goLbNameInput.value = cleanName;
    const res = upsertLeaderboardRun(this.leaderboard, {
      id: this.lastRunEntryId,
      name: cleanName,
      distance: this.distance,
      shards: this.shards,
      maxCombo: this.maxComboThisRun,
      outfit: this.outfit,
      date: getTodayDateKey()
    });
    this.leaderboard = res.entries;
    this.pendingRunRank = res.rank;
    this.records.playerName = cleanName;
    this.records.leaderboard = this.leaderboard;
    savePlayerNameSync(cleanName);
    saveLeaderboardSync(this.leaderboard);
    saveRecords(this.records);
    if (res.rank > 0) {
      this.goLbSavedEl.textContent = tr.leaderboardSavedMsg(res.rank);
    }
    this.renderLeaderboardUi();
    this.syncStateSnapshot();
  }
  renderLeaderboardUi() {
    const tr = TRANSLATIONS[this.lang];
    const rows = this.leaderboard.map((entry, idx) => {
      const rank = idx + 1;
      const rankCls = rank === 1 ? "lb-rank top1" : rank === 2 ? "lb-rank top2" : rank === 3 ? "lb-rank top3" : "lb-rank";
      const isRecent = this.lastRunEntryId !== null && entry.id === this.lastRunEntryId;
      const rowCls = isRecent ? "is-recent" : entry.isPlayer ? "is-player" : "";
      const outfitCfg = OUTFITS[entry.outfit] ?? OUTFITS.classic;
      const youTag = entry.isPlayer ? `<span class="lb-you-tag">${tr.leaderboardYouTag}</span>` : "";
      const safeName = entry.name.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return `<tr class="${rowCls}">
          <td class="${rankCls}">#${rank}</td>
          <td>
            <div class="lb-runner-cell">
              <span class="lb-outfit-dot" style="--swatch-primary:${outfitCfg.swatchPrimary};--swatch-accent:${outfitCfg.swatchAccent};"></span>
              <span>${safeName}</span>
              ${youTag}
            </div>
          </td>
          <td class="num lb-dist">${entry.distance} m</td>
          <td class="num lb-shards">\u2605 ${entry.shards}</td>
          <td class="num lb-combo">\xD7${entry.maxCombo}</td>
        </tr>`;
    }).join("");
    this.lbTbodyEl.innerHTML = rows;
  }
  setOutfit(nextOutfit) {
    if (!isValidOutfitId(nextOutfit)) return;
    this.outfit = nextOutfit;
    this.records.outfit = nextOutfit;
    saveOutfitSync(nextOutfit);
    saveRecords(this.records);
    if (this.runner) {
      this.runner.setOutfit(nextOutfit, this.screen === "title");
    }
    this.updateOutfitChipsUi();
    this.syncStateSnapshot();
  }
  updateOutfitChipsUi() {
    for (const chip of this.outfitChips) {
      const id = chip.dataset.outfit;
      chip.classList.toggle("selected", id === this.outfit);
      chip.setAttribute("aria-pressed", id === this.outfit ? "true" : "false");
    }
  }
  setDistrict(nextDistrict, showBanner = true, manual = false) {
    const theme = DISTRICTS[nextDistrict];
    if (!theme) return;
    this.districtManualOverride = manual;
    if (this.currentDistrict === nextDistrict && !showBanner) return;
    this.currentDistrict = nextDistrict;
    if (this.rooftops) {
      this.rooftops.setDistrict(nextDistrict);
    }
    if (this.atmosphere) {
      this.atmosphere.setDistrictTheme(theme);
    }
    if (showBanner && this.screen === "playing") {
      this.showDistrictBanner(nextDistrict);
      this.audio.playDistrictShift();
    }
    this.syncStateSnapshot();
  }
  showDistrictBanner(districtId) {
    const theme = DISTRICTS[districtId];
    const tr = TRANSLATIONS[this.lang];
    this.districtBannerEl.style.setProperty("--zone-accent", theme.hudAccent);
    this.districtZoneTagEl.textContent = tr.districtZonePrefix(theme.index + 1);
    this.districtZoneNameEl.textContent = tr.districtNames[districtId];
    this.districtBannerEl.classList.add("show");
    this.districtBannerTimer = 3.2;
  }
  applyAtmosphereFeedback(atmo, dt) {
    this.rainIntensity = atmo.rainIntensity;
    this.weatherPhase = atmo.weatherPhase;
    this.lightningFlash = atmo.lightningFlash;
    this.rooftops.setRainWetness(atmo.rainIntensity);
    this.audio.setRainIntensity(atmo.rainIntensity);
    if (atmo.thunderDelay !== null) {
      this.audio.playThunder(atmo.thunderDelay, atmo.thunderStrength);
      if (this.screen === "playing") {
        this.addCameraPunch(0.11 * atmo.thunderStrength, 1.5, 0.28);
      }
    }
    const flash = atmo.lightningFlash;
    this.hemiLight.intensity = 1.55 + flash * 2.4;
    this.moonLight.intensity = 2.8 + flash * 3.8;
    this.lightningOverlayEl.style.opacity = flash > 0.02 ? (flash * 0.36).toFixed(3) : "0";
    const theme = DISTRICTS[this.currentDistrict];
    this.neonFill.color.lerp(this.tmpColor.setHex(theme.neonFillColor), Math.min(1, dt * 1.6));
    this.neonFill.intensity = THREE5.MathUtils.lerp(
      this.neonFill.intensity,
      theme.neonFillIntensity,
      Math.min(1, dt * 1.6)
    );
  }
  setLanguage(nextLang) {
    const normalized = nextLang === "en" ? "en" : "tr";
    if (this.lang === normalized) return;
    this.lang = normalized;
    this.records.lang = normalized;
    saveLangSync(normalized);
    saveRecords(this.records);
    this.applyLanguage();
    this.syncStateSnapshot();
  }
  toggleLanguage() {
    this.setLanguage(this.lang === "tr" ? "en" : "tr");
  }
  isTouchUi() {
    return this.input.isTouchMode() || isCoarsePointer();
  }
  getPortraitFactor() {
    const aspect = this.camera.aspect || 1;
    if (aspect >= 1) return 0;
    return THREE5.MathUtils.clamp((1 - aspect) / 0.56, 0, 1);
  }
  setPaused(nextPaused) {
    if (this.screen !== "playing") {
      this.paused = false;
      this.pauseOverlay.classList.remove("visible");
      return;
    }
    this.paused = nextPaused;
    this.pauseOverlay.classList.toggle("visible", nextPaused);
    this.pauseBtn.textContent = nextPaused ? "\u25B6" : "\u23F8";
    if (nextPaused) {
      this.renderChallengesUi(true);
    } else {
      this.timer.reset();
      this.input.clearQueued();
    }
  }
  applyLanguage() {
    const tr = TRANSLATIONS[this.lang];
    document.documentElement.lang = this.lang;
    document.title = tr.docTitle;
    const btnMarkup = this.lang === "tr" ? '<span class="lang-active">TR</span><span class="lang-dim">/</span><span class="lang-dim">EN</span>' : '<span class="lang-dim">TR</span><span class="lang-dim">/</span><span class="lang-active">EN</span>';
    for (const btn of [this.langBtnTitle, this.langBtnHud, this.langBtnGo]) {
      btn.innerHTML = btnMarkup;
      btn.setAttribute("aria-label", tr.langAria);
      btn.title = tr.langTitle;
    }
    this.titleKickerEl.textContent = tr.kicker;
    this.titleMainEl.textContent = tr.titleMain;
    this.monologueTextEl.textContent = tr.monologue;
    this.outfitLabelEl.textContent = tr.outfitLabel;
    for (const chip of this.outfitChips) {
      const id = chip.dataset.outfit;
      if (isValidOutfitId(id)) {
        const nameEl = chip.querySelector(".outfit-chip-name");
        if (nameEl) nameEl.textContent = tr.outfitShort[id];
        chip.title = tr.outfitNames[id];
        chip.setAttribute("aria-label", tr.outfitNames[id]);
      }
    }
    this.startBtn.textContent = tr.startBtn;
    const touchUi = this.isTouchUi();
    document.body.classList.toggle("touch-mode", touchUi);
    this.titleControlsNote.textContent = touchUi ? tr.titleControlsTouch : tr.titleControlsDesktop;
    this.controlsHintEl.textContent = touchUi ? tr.hudControlsTouch : tr.hudControlsDesktop;
    if (this.districtBannerTimer > 0) {
      const theme = DISTRICTS[this.currentDistrict];
      this.districtZoneTagEl.textContent = tr.districtZonePrefix(theme.index + 1);
      this.districtZoneNameEl.textContent = tr.districtNames[this.currentDistrict];
    }
    this.hudDistLabelEl.textContent = tr.hudDistance;
    this.hudBestLabelEl.textContent = tr.hudBest;
    this.hudComboLabelEl.textContent = tr.hudCombo;
    this.hudFlightLabelEl.textContent = tr.hudFlight;
    this.hudShardsLabelEl.textContent = tr.hudShards;
    this.pauseBtn.setAttribute("aria-label", tr.pauseAria);
    this.pauseBtn.title = tr.pauseTitle;
    this.pauseTitleEl.textContent = tr.pauseOverlayTitle;
    this.resumeBtn.textContent = tr.resumeBtn;
    this.pauseRestartBtn.textContent = tr.restartBtn;
    this.muteBtn.setAttribute("aria-label", tr.muteAria);
    this.muteBtn.title = tr.muteTitle;
    this.skillFocusName.textContent = tr.skillFocusName;
    this.skillFocusBtn.title = tr.skillFocusTitle;
    this.skillMagnetName.textContent = tr.skillMagnetName;
    this.skillMagnetBtn.title = tr.skillMagnetTitle;
    this.momentumTitleEl.textContent = tr.energyTitle;
    if (this.activeTurnOptions === "left") {
      this.turnIndicatorEl.textContent = touchUi ? tr.turnLeftTouch : tr.turnLeft;
    } else if (this.activeTurnOptions === "right") {
      this.turnIndicatorEl.textContent = touchUi ? tr.turnRightTouch : tr.turnRight;
    } else if (this.activeTurnOptions === "both") {
      this.turnIndicatorEl.textContent = touchUi ? tr.turnBothTouch : tr.turnBoth;
    }
    if (this.calloutTimer > 0 && this.lastCalloutKey) {
      this.calloutEl.textContent = `${tr.callouts[this.lastCalloutKey]}${this.lastCalloutSuffix}`;
    }
    if (this.rooftops && this.recordGateSpawned && this.runStartBestDistance > 0) {
      const label = this.recordBeatenThisRun ? tr.newRecordBadge.replace(/★/g, "").trim() : tr.recordGateLabel(this.runStartBestDistance);
      this.rooftops.updateRecordGateLabel(label);
    }
    this.goNewRecordEl.textContent = tr.newRecordBadge;
    this.goTitleEl.textContent = tr.gameoverTitle;
    this.goDistLabelEl.textContent = tr.goDistance;
    this.goBestLabelEl.textContent = tr.goPersonalBest;
    this.goShardsLabelEl.textContent = tr.goShards;
    this.retryBtn.textContent = tr.retryBtn;
    if (this.failReasonKey) {
      this.failReason = tr.failReasons[this.failReasonKey];
      this.goReasonEl.textContent = this.failReason;
    }
    this.titleLbLabelEl.textContent = tr.leaderboardBtn;
    this.goLbLabelEl.textContent = tr.leaderboardBtn;
    this.titleChallengesTitleEl.textContent = `\u263D ${tr.challengesTitle}`;
    this.pauseChallengesTitleEl.textContent = `\u263D ${tr.challengesTitle}`;
    this.challengesRefreshBtn.title = tr.challengesRefreshTitle;
    this.challengesRefreshBtn.setAttribute("aria-label", tr.challengesRefreshTitle);
    this.hudChallengesHeaderEl.textContent = `\u263D ${tr.challengesHudHeader}`;
    this.challengeToastTagEl.textContent = tr.challengesToastTag;
    this.lbModalTitleEl.textContent = `\u{1F3C6} ${tr.leaderboardTitle}`;
    this.lbModalSubtitleEl.textContent = tr.leaderboardSubtitle;
    this.lbColRankEl.textContent = tr.leaderboardColRank;
    this.lbColRunnerEl.textContent = tr.leaderboardColRunner;
    this.lbColDistEl.textContent = tr.leaderboardColDist;
    this.lbColShardsEl.textContent = tr.leaderboardColShards;
    this.lbColComboEl.textContent = tr.leaderboardColCombo;
    this.lbCloseBtn.textContent = tr.leaderboardCloseBtn;
    this.lbCloseXBtn.setAttribute("aria-label", tr.leaderboardCloseBtn);
    this.goLbNameInput.placeholder = tr.leaderboardNamePlaceholder;
    this.goLbSaveBtn.textContent = tr.leaderboardSaveBtn;
    if (this.pendingRunRank > 0) {
      this.goLbPromptEl.textContent = tr.leaderboardNamePrompt(this.pendingRunRank);
      if (this.goLbSavedEl.textContent) {
        this.goLbSavedEl.textContent = tr.leaderboardSavedMsg(this.pendingRunRank);
      }
    }
    this.renderChallengesUi(true);
    this.renderLeaderboardUi();
    this.updateGameOverComparison();
    this.updateHud();
  }
  initSparkPool() {
    const geo = new THREE5.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 42; i++) {
      const mat = new THREE5.MeshBasicMaterial({
        color: i % 2 === 0 ? 8319743 : 16777215,
        transparent: true,
        opacity: 0
      });
      const mesh = new THREE5.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.sparkPool.push({
        mesh,
        vel: new THREE5.Vector3(),
        life: 0,
        maxLife: 0.45
      });
    }
  }
  spawnSparks(x, y, z, count, colorHex) {
    let spawned = 0;
    for (const sp of this.sparkPool) {
      if (sp.life <= 0) {
        sp.mesh.position.set(x, y, z);
        sp.vel.set(
          (Math.random() - 0.5) * 6.5,
          1.5 + Math.random() * 5,
          (Math.random() - 0.5) * 6.5
        );
        sp.life = 0.35 + Math.random() * 0.25;
        sp.maxLife = sp.life;
        sp.mesh.material.color.setHex(colorHex);
        sp.mesh.material.opacity = 1;
        sp.mesh.visible = true;
        spawned++;
        if (spawned >= count) break;
      }
    }
  }
  bindEvents() {
    window.addEventListener("resize", () => this.handleResize());
    window.addEventListener("orientationchange", () => {
      setTimeout(() => this.handleResize(), 80);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && this.screen === "playing" && !this.paused) {
        this.setPaused(true);
      }
    });
    window.addEventListener("pointerdown", () => this.audio.unlock(), { once: true, passive: true });
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.paused = true;
    });
    this.canvas.addEventListener("webglcontextrestored", () => {
      this.paused = false;
    });
    const onLangClick = (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.toggleLanguage();
    };
    this.langBtnTitle.addEventListener("click", onLangClick);
    this.langBtnHud.addEventListener("click", onLangClick);
    this.langBtnGo.addEventListener("click", onLangClick);
    for (const chip of this.outfitChips) {
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = chip.dataset.outfit;
        if (isValidOutfitId(id)) {
          this.audio.unlock();
          this.audio.playClick();
          this.setOutfit(id);
        }
      });
    }
    this.titleChallengesCardEl.addEventListener("click", (e) => {
      e.stopPropagation();
    });
    this.challengesRefreshBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.rotateChallenges();
    });
    this.titleLbBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.openLeaderboard();
    });
    this.goLbBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.openLeaderboard();
    });
    this.goLbSaveBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.savePendingLeaderboardName();
    });
    this.goLbNameInput.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.code === "Enter") {
        e.preventDefault();
        this.audio.unlock();
        this.audio.playClick();
        this.savePendingLeaderboardName();
        this.goLbNameInput.blur();
      }
    });
    const onCloseLb = (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.closeLeaderboard();
    };
    this.lbCloseXBtn.addEventListener("click", onCloseLb);
    this.lbCloseBtn.addEventListener("click", onCloseLb);
    this.leaderboardOverlay.addEventListener("click", (e) => {
      if (e.target === this.leaderboardOverlay) {
        this.audio.unlock();
        this.audio.playClick();
        this.closeLeaderboard();
      }
    });
    this.startBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.startRun();
    });
    this.titleOverlay.addEventListener("click", () => {
      if (this.screen === "title" && this.assetsReady && !this.leaderboardOpen) {
        this.audio.unlock();
        this.audio.playClick();
        this.startRun();
      }
    });
    this.retryBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.startRun();
    });
    this.pauseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (this.screen !== "playing") return;
      this.audio.unlock();
      this.audio.playClick();
      this.setPaused(!this.paused);
    });
    this.resumeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.setPaused(false);
    });
    this.pauseRestartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.setPaused(false);
      this.startRun();
    });
    this.muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.muteBtn.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      this.records.muted = muted;
      saveRecords(this.records);
    });
    let focusPointerTriggered = false;
    this.skillFocusBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      focusPointerTriggered = true;
      if (this.screen === "playing" && !this.paused) {
        this.audio.unlock();
        this.input.triggerFocus();
      }
    });
    this.skillFocusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (focusPointerTriggered) {
        focusPointerTriggered = false;
        return;
      }
      if (this.screen === "playing" && !this.paused) {
        this.audio.unlock();
        this.input.triggerFocus();
      }
    });
    let magnetPointerTriggered = false;
    this.skillMagnetBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      magnetPointerTriggered = true;
      if (this.screen === "playing" && !this.paused) {
        this.audio.unlock();
        this.input.triggerMagnet();
      }
    });
    this.skillMagnetBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (magnetPointerTriggered) {
        magnetPointerTriggered = false;
        return;
      }
      if (this.screen === "playing" && !this.paused) {
        this.audio.unlock();
        this.input.triggerMagnet();
      }
    });
    window.addEventListener("keydown", (e) => {
      if (document.activeElement === this.goLbNameInput) {
        if (e.code === "Escape") {
          this.goLbNameInput.blur();
        }
        return;
      }
      if (this.leaderboardOpen) {
        if (e.code === "Escape") {
          e.preventDefault();
          this.closeLeaderboard();
        }
        return;
      }
      if (e.code === "Escape" || e.code === "KeyP") {
        if (this.screen === "playing") {
          e.preventDefault();
          this.setPaused(!this.paused);
        }
        return;
      }
      if (e.code === "Space" || e.code === "Enter") {
        if (this.screen === "title" && this.assetsReady) {
          e.preventDefault();
          this.audio.unlock();
          this.audio.playClick();
          this.startRun();
        } else if (this.screen === "gameover") {
          e.preventDefault();
          this.audio.unlock();
          this.audio.playClick();
          this.startRun();
        } else if (this.screen === "playing" && this.paused) {
          e.preventDefault();
          this.setPaused(false);
        }
      }
    });
  }
  handleResize() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    const portrait = this.getPortraitFactor();
    if (this.screen !== "playing") {
      this.camera.fov = 62 + portrait * 16;
    }
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }
  async boot() {
    this.startBtn.disabled = true;
    loadRecords().then((rec) => {
      this.records = rec;
      this.audio.setMuted(rec.muted);
      this.muteBtn.textContent = rec.muted ? "\u{1F507}" : "\u{1F50A}";
      this.hudBestEl.textContent = `${rec.bestDistance} m`;
      if (rec.playerName) {
        this.playerName = rec.playerName;
      }
      if (rec.challenges) {
        this.challenges.hydrate(rec.challenges);
        this.renderChallengesUi(true);
      }
      if (rec.leaderboard && rec.leaderboard.length > 0) {
        this.leaderboard = rec.leaderboard;
        this.renderLeaderboardUi();
      }
      if (rec.lang !== this.lang) {
        this.lang = rec.lang;
        this.applyLanguage();
      }
      if (rec.outfit !== this.outfit && isValidOutfitId(rec.outfit)) {
        this.outfit = rec.outfit;
        this.updateOutfitChipsUi();
        if (this.runner) {
          this.runner.setOutfit(this.outfit, false);
        }
      }
      this.syncStateSnapshot();
    });
    registerAutoSave(() => this.records);
    const texLoader = new THREE5.TextureLoader();
    const gltfLoader = new GLTFLoader();
    const loadTex = (url) => new Promise((resolve, reject) => {
      texLoader.load(url, resolve, void 0, reject);
    });
    const loadGlb = (url) => new Promise((resolve, reject) => {
      gltfLoader.load(url, (gltf) => resolve(gltf.scene), void 0, reject);
    });
    const [
      rooftopColor,
      rooftopNormal,
      rooftopRoughness,
      windowTex,
      runnerModel,
      acModel,
      billboardModel,
      shardModel,
      wingOrbModel
    ] = await Promise.all([
      loadTex("assets/textures/rooftop_wet.png"),
      loadTex("assets/textures/rooftop_wet_normal.png"),
      loadTex("assets/textures/rooftop_wet_roughness.png"),
      loadTex("assets/textures/skyscraper_windows.png"),
      loadGlb("assets/models/runner.glb"),
      loadGlb("assets/models/ac_unit.glb"),
      loadGlb("assets/models/neon_billboard.glb"),
      loadGlb("assets/models/star_shard.glb"),
      loadGlb("assets/models/wing_orb.glb")
    ]);
    this.atmosphere = new NightAtmosphere(this.scene, windowTex);
    this.cityStreet = new LivingCityStreet(this.scene);
    this.rooftops = new RooftopManager({
      rooftopColor,
      rooftopNormal,
      rooftopRoughness,
      windowTex,
      acTemplate: acModel,
      billboardTemplate: billboardModel,
      shardTemplate: shardModel,
      wingOrbTemplate: wingOrbModel
    });
    this.scene.add(this.rooftops.root);
    this.rooftops.reset();
    this.runner = new AnimeRunner(runnerModel, this.scene, this.outfit);
    this.scene.add(this.runner.group);
    this.resetPlayerToStart();
    this.assetsReady = true;
    this.startBtn.disabled = false;
    this.timer.reset();
    const loop = (now) => {
      this.rafId = requestAnimationFrame(loop);
      this.timer.update(now);
      const dt = Math.min(this.timer.getDelta(), 0.05);
      if (!this.paused) {
        this.step(dt);
      }
      this.composer.render();
    };
    this.rafId = requestAnimationFrame(loop);
  }
  resetPlayerToStart() {
    this.px = 0;
    this.py = 0;
    this.pz = 0;
    this.vx = 0;
    this.vy = 0;
    this.speed = BASE_SPEED;
    this.grounded = true;
    this.currentSeg = this.rooftops.findGroundAt(0, 0);
    this.action = "idle";
    this.dirIndex = 0;
    this.targetYaw = 0;
    this.currentYaw = 0;
    this.carveLean = 0;
    this.cameraRoll = 0;
    this.activeTurnOptions = "none";
    this.activeTurnSeg = null;
    this.distanceFloat = 0;
    this.camera.up.set(0, 1, 0);
    this.currentDistrict = "downtown";
    this.districtManualOverride = false;
    this.districtBannerTimer = 0;
    this.districtBannerEl.classList.remove("show");
    if (this.atmosphere) {
      this.atmosphere.setDistrictTheme(DISTRICTS.downtown);
    }
    this.slideTimer = 0;
    this.slideBufferTimer = 0;
    this.dashTimer = 0;
    this.wetBoostTimer = 0;
    this.wetDriftDir = 0;
    this.coyoteTimer = 0;
    this.usedDoubleDash = false;
    this.wallRunSide = null;
    this.wallDetachCooldown = 0;
    this.glideTimer = 0;
    this.airBoostCharges = 0;
    this.wingOrbsCollected = 0;
    this.isGliding = false;
    this.hudFlightPillEl.classList.remove("active");
    this.focusActive = false;
    this.magnetTimer = 0;
    this.magnetCooldown = 0;
    this.timeScale = 1;
    this.focusVignetteEl.classList.remove("active");
    this.turnIndicatorEl.classList.remove("visible", "right", "both");
    this.audio.setTimeScale(1);
    this.parkourCombo = 0;
    this.comboMultiplier = 1;
    this.comboTimer = 0;
    this.maxComboThisRun = 1;
    this.hudComboPillEl.classList.remove("active");
    this.nearMissObstacles = /* @__PURE__ */ new WeakSet();
    this.nearMissCount = 0;
    this.resetCameraFx();
    this.challengeToastTimer = 0;
    this.challengeToastQueue = [];
    this.challengeToastEl.classList.remove("show");
    this.challenges.resetRun();
    this.renderChallengesUi(true);
    this.runStartBestDistance = this.records.bestDistance;
    this.runStartBestShards = this.records.bestShards;
    this.recordGateSpawned = false;
    this.recordBeatenThisRun = false;
    this.distance = 0;
    this.shards = 0;
    this.shardCombo = 0;
    this.shardComboTimer = 0;
    this.momentum = 50;
    this.failReason = "";
    this.failReasonKey = null;
    this.lastCalloutKey = null;
    this.lastCalloutSuffix = "";
    this.fallSlowMoTimer = 0;
    this.fallFromImpact = false;
    this.runTime = 0;
    this.runner.group.position.set(0, 0, 0);
    this.runner.group.rotation.set(0, 0, 0);
    this.runner.resetTrail(this.runner.group.position);
    this.syncStateSnapshot();
  }
  startRun() {
    if (!this.assetsReady) return;
    this.closeLeaderboard();
    this.paused = false;
    this.pauseOverlay.classList.remove("visible");
    this.pauseBtn.textContent = "\u23F8";
    this.rooftops.reset();
    this.resetPlayerToStart();
    this.screen = "playing";
    this.action = "run";
    this.input.clearQueued();
    this.titleOverlay.classList.add("hidden");
    this.gameoverOverlay.classList.remove("visible");
    this.hudEl.classList.add("visible");
    this.controlsHintEl.classList.remove("faded");
    this.showDistrictBanner("downtown");
    this.updateHud();
    this.syncStateSnapshot();
  }
  registerParkourMove(calloutKey) {
    this.parkourCombo++;
    this.comboTimer = COMBO_WINDOW;
    this.comboMultiplier = Math.min(5, 1 + Math.floor(this.parkourCombo / 2));
    if (this.comboMultiplier > this.maxComboThisRun) {
      this.maxComboThisRun = this.comboMultiplier;
    }
    this.momentum = Math.min(100, this.momentum + 2 * this.comboMultiplier);
    const suffix = this.comboMultiplier >= 2 ? ` \xD7${this.comboMultiplier}` : "";
    this.showCallout(calloutKey, suffix);
    this.handleChallengeProgress(this.challenges.recordComboMultiplier(this.comboMultiplier));
  }
  grantWingOrb(x = this.px, y = this.py + 1.1, z = this.pz) {
    this.wingOrbsCollected++;
    this.glideTimer = Math.min(GLIDE_MAX_DURATION, this.glideTimer + GLIDE_ORB_DURATION);
    this.airBoostCharges = Math.min(AIR_BOOST_MAX_CHARGES, this.airBoostCharges + 1);
    this.momentum = Math.min(100, this.momentum + 12);
    this.audio.playWingOrb();
    this.addCameraPunch(0.08, 4.6, 0.36);
    this.spawnSparks(x, y, z, 14, 16767078);
    this.spawnSparks(x, y, z, 8, 6222591);
    this.registerParkourMove("wing_orb");
    pulseHaptic(18);
    this.updateHud();
    this.syncStateSnapshot();
  }
  /**
   * Toggleable Focus Mode (Q Key):
   * - Pressing Q once activates time-slow (if star energy > 0) and drains energy gradually.
   * - Pressing Q again immediately deactivates Focus Mode, preserving remaining star energy.
   */
  toggleFocus() {
    if (this.screen !== "playing") return false;
    if (this.focusActive) {
      this.focusActive = false;
      this.focusVignetteEl.classList.remove("active");
      this.audio.playFocusEnd();
      this.showCallout("focus_off");
      this.updateHud();
      this.syncStateSnapshot();
      return true;
    }
    if (this.momentum < FOCUS_MIN_ACTIVATE) {
      return false;
    }
    this.focusActive = true;
    this.focusVignetteEl.classList.add("active");
    this.audio.playFocusStart();
    this.addCameraPunch(0.05, -2.5, 0.34);
    this.showCallout("focus_on");
    this.challenges.recordFocusUsed();
    this.renderChallengesUi(false);
    this.spawnSparks(this.px, this.py + 1, this.pz, 12, 7272447);
    pulseHaptic(18);
    this.updateHud();
    this.syncStateSnapshot();
    return true;
  }
  activateFocus() {
    return this.toggleFocus();
  }
  activateMagnet() {
    if (this.screen !== "playing") return false;
    if (this.magnetTimer > 0 || this.magnetCooldown > 0 || this.momentum < MAGNET_COST) {
      return false;
    }
    this.momentum = Math.max(0, this.momentum - MAGNET_COST);
    this.magnetTimer = MAGNET_DURATION;
    this.audio.playMagnetStart();
    this.addCameraPunch(0.06, 2.2, 0.28);
    this.showCallout("magnet_on");
    this.spawnSparks(this.px, this.py + 1, this.pz, 12, 13667327);
    pulseHaptic(18);
    return true;
  }
  triggerTurn(turnDir) {
    if (this.screen !== "playing") return false;
    const check = this.rooftops.findActiveTurnZone(this.px, this.pz, this.dirIndex);
    if (!check || !check.inWindow) return false;
    const allowed = check.seg.turnZone.allowed;
    if (allowed !== "both" && allowed !== turnDir) return false;
    return this.performTurn(check.seg, turnDir);
  }
  performTurn(junctionSeg, turnDir) {
    const newSeg = this.rooftops.commitTurn(junctionSeg, turnDir);
    if (!newSeg) return false;
    const deltaDir = turnDir === "right" ? 1 : 3;
    this.dirIndex = (this.dirIndex + deltaDir) % 4;
    this.targetYaw += turnDir === "right" ? -Math.PI / 2 : Math.PI / 2;
    this.carveLean = turnDir === "right" ? 1.18 : -1.18;
    this.vx = 0;
    this.momentum = Math.min(100, this.momentum + 10);
    const localNew = this.rooftops.worldToLocal(newSeg, this.px, this.pz);
    const maxLat = newSeg.width * 0.5 - 0.9;
    const clampedLx = THREE5.MathUtils.clamp(localNew.lx, -maxLat, maxLat);
    if (Math.abs(clampedLx - localNew.lx) > 0.05) {
      const snapped = this.rooftops.localToWorld(newSeg, clampedLx, localNew.lz);
      this.px = snapped.x;
      this.pz = snapped.z;
    }
    this.activeTurnOptions = "none";
    this.activeTurnSeg = null;
    this.turnIndicatorEl.classList.remove("visible", "right", "both");
    this.audio.playCarveTurn();
    this.spawnSparks(this.px, this.py + 0.25, this.pz, 14, turnDir === "left" ? 4777471 : 16732872);
    this.registerParkourMove(turnDir === "left" ? "turn_left" : "turn_right");
    this.addCameraPunch(0.12, 3.2, 0.34);
    this.handleChallengeProgress(this.challenges.recordTurn());
    pulseHaptic(18);
    return true;
  }
  showCallout(key, suffix = "") {
    this.lastCalloutKey = key;
    this.lastCalloutSuffix = suffix;
    const tr = TRANSLATIONS[this.lang];
    this.calloutEl.textContent = `${tr.callouts[key]}${suffix}`;
    this.calloutEl.classList.add("show");
    this.calloutTimer = 1.2;
  }
  triggerFail(reasonKey, fromImpact = false) {
    if (this.screen !== "playing") return;
    this.screen = "falling";
    this.action = "fall";
    this.failReasonKey = reasonKey;
    this.failReason = TRANSLATIONS[this.lang].failReasons[reasonKey];
    this.fallFromImpact = fromImpact;
    this.fallSlowMoTimer = 1.45;
    this.focusActive = false;
    this.magnetTimer = 0;
    this.glideTimer = 0;
    this.airBoostCharges = 0;
    this.isGliding = false;
    this.timeScale = 1;
    this.camera.up.set(0, 1, 0);
    this.resetCameraFx();
    this.focusVignetteEl.classList.remove("active");
    this.hudFlightPillEl.classList.remove("active");
    this.hudComboPillEl.classList.remove("active");
    this.turnIndicatorEl.classList.remove("visible", "right", "both");
    this.challengeToastEl.classList.remove("show");
    this.audio.setTimeScale(1);
    if (fromImpact) {
      this.speed = 0;
      this.vx *= 0.25;
      this.vy = Math.max(this.vy, 2.2);
    } else {
      this.vy = Math.min(this.vy, -2.5);
    }
    this.cameraShake = 0.45;
    this.audio.playFall();
    pulseHaptic(45);
    if (this.distance > this.records.bestDistance) {
      this.records.bestDistance = this.distance;
    }
    if (this.shards > this.records.bestShards) {
      this.records.bestShards = this.shards;
    }
    this.records.totalShards += this.shards;
    this.records.challenges = this.challenges.serialize();
    saveRecords(this.records);
    this.syncStateSnapshot();
  }
  isNewRecordRun() {
    return this.distance > this.runStartBestDistance && this.distance > 0 || this.shards > this.runStartBestShards && this.shards > 0;
  }
  updateGameOverComparison() {
    const tr = TRANSLATIONS[this.lang];
    const isNew = this.isNewRecordRun();
    this.goNewRecordEl.classList.toggle("visible", isNew);
    const bestShards = Math.max(this.records.bestShards, this.shards);
    if (this.distance > this.runStartBestDistance && this.runStartBestDistance > 0) {
      const delta = this.distance - this.runStartBestDistance;
      this.goComparisonEl.textContent = `${tr.goBeatBy(delta)} \u2022 ${tr.goBestShards(bestShards)}`;
      this.goComparisonEl.classList.add("highlight");
    } else if (this.runStartBestDistance > this.distance) {
      const remaining = this.runStartBestDistance - this.distance;
      this.goComparisonEl.textContent = `${tr.goToBeat(remaining)} \u2022 ${tr.goBestShards(bestShards)}`;
      this.goComparisonEl.classList.remove("highlight");
    } else {
      this.goComparisonEl.textContent = tr.goBestShards(bestShards);
      this.goComparisonEl.classList.toggle("highlight", isNew);
    }
  }
  showGameOver() {
    const tr = TRANSLATIONS[this.lang];
    this.screen = "gameover";
    this.hudEl.classList.remove("visible");
    this.focusVignetteEl.classList.remove("active");
    this.turnIndicatorEl.classList.remove("visible", "right", "both");
    this.challengeToastEl.classList.remove("show");
    this.resetCameraFx();
    this.goReasonEl.textContent = this.failReasonKey ? tr.failReasons[this.failReasonKey] : this.failReason;
    this.goDistEl.textContent = `${this.distance} m`;
    this.goBestEl.textContent = `${this.records.bestDistance} m`;
    this.goShardsEl.textContent = `\u2605 ${this.shards}`;
    this.updateGameOverComparison();
    this.lastRunEntryId = null;
    this.pendingRunRank = -1;
    this.goLbSavedEl.textContent = "";
    if (qualifiesForLeaderboard(this.leaderboard, this.distance)) {
      const runId = `run_${Date.now()}_${Math.floor(Math.random() * 9999)}`;
      const defaultName = this.playerName || tr.leaderboardDefaultName;
      const res = upsertLeaderboardRun(this.leaderboard, {
        id: runId,
        name: sanitizeArcadeHandle(defaultName, tr.leaderboardDefaultName),
        distance: this.distance,
        shards: this.shards,
        maxCombo: this.maxComboThisRun,
        outfit: this.outfit,
        date: getTodayDateKey()
      });
      this.leaderboard = res.entries;
      this.records.leaderboard = this.leaderboard;
      saveLeaderboardSync(this.leaderboard);
      saveRecords(this.records);
      this.lastRunEntryId = runId;
      this.pendingRunRank = res.rank;
      this.goLbPromptEl.textContent = tr.leaderboardNamePrompt(res.rank);
      this.goLbNameInput.value = this.playerName || tr.leaderboardDefaultName;
      this.goLbEntryEl.classList.add("visible");
      this.renderLeaderboardUi();
    } else {
      this.goLbEntryEl.classList.remove("visible");
    }
    this.gameoverOverlay.classList.add("visible");
    this.syncStateSnapshot();
  }
  /**
   * Keeps the runner strictly outside solid skyscraper building volumes below the roof deck
   * in any cardinal orientation.
   */
  resolveBuildingCollisions(prevX, prevZ, isFalling) {
    const r = 0.4;
    for (const seg of this.rooftops.segments) {
      if (this.py >= seg.yTop - 0.35) continue;
      const curr = this.rooftops.worldToLocal(seg, this.px, this.pz);
      const prev = this.rooftops.worldToLocal(seg, prevX, prevZ);
      const halfW = seg.width * 0.5 + r;
      if (curr.lx > -halfW && curr.lx < halfW && curr.fwd > -r && curr.fwd < seg.length + r) {
        if (prev.fwd <= -r + 0.2) {
          const out = this.rooftops.localToWorld(seg, curr.lx, r + 0.06);
          this.px = out.x;
          this.pz = out.z;
          this.speed = 0;
          if (!isFalling) {
            this.triggerFail("facade", true);
            return true;
          }
        } else {
          const pushLeft = prev.lx <= 0;
          const pushedLx = pushLeft ? -halfW - 0.08 : halfW + 0.08;
          const out = this.rooftops.localToWorld(seg, pushedLx, curr.lz);
          this.px = out.x;
          this.pz = out.z;
          if (seg.dirIndex === this.dirIndex) {
            if (pushLeft && this.vx > 0) this.vx = 0;
            if (!pushLeft && this.vx < 0) this.vx = 0;
          }
        }
      }
    }
    return false;
  }
  step(dt) {
    this.elapsed += dt;
    this.simTime += dt;
    const beatPulse = this.audio.getBeatPulse(this.elapsed);
    if (this.calloutTimer > 0) {
      this.calloutTimer -= dt;
      if (this.calloutTimer <= 0) {
        this.calloutEl.classList.remove("show");
      }
    }
    if (this.districtBannerTimer > 0) {
      this.districtBannerTimer -= dt;
      if (this.districtBannerTimer <= 0) {
        this.districtBannerEl.classList.remove("show");
      }
    }
    if (this.challengeToastTimer > 0) {
      this.challengeToastTimer -= dt;
      if (this.challengeToastTimer <= 0) {
        this.showNextChallengeToast();
      }
    }
    for (const sp of this.sparkPool) {
      if (sp.life > 0) {
        sp.life -= dt;
        sp.mesh.position.addScaledVector(sp.vel, dt);
        sp.vel.y -= 14 * dt;
        const alpha = Math.max(0, sp.life / sp.maxLife);
        sp.mesh.material.opacity = alpha;
        sp.mesh.scale.setScalar(0.5 + alpha * 0.7);
        if (sp.life <= 0) sp.mesh.visible = false;
      }
    }
    if (this.screen === "title") {
      this.runner.updateAnimation(dt, this.elapsed, "idle", 0, 0, 25, 0, false, false, 0, 0);
      this.rooftops.updateShards(this.elapsed, dt, null, beatPulse);
      const atmo = this.atmosphere.update(dt, 0, 0, 0, 6, 0, 0);
      this.applyAtmosphereFeedback(atmo, dt);
      this.cityStreet.update(dt, 0, 0);
      const portrait = this.getPortraitFactor();
      const orbitAngle = Math.sin(this.elapsed * 0.28) * 0.24;
      this.camera.up.set(0, 1, 0);
      this.camera.position.set(
        2.1 - portrait * 0.45 + Math.sin(orbitAngle) * (1.1 - portrait * 0.35),
        1.78 + portrait * 0.35 + Math.sin(this.elapsed * 0.6) * 0.08,
        2.55 + portrait * 1.15
      );
      this.camera.lookAt(0.45 - portrait * 0.3, 1.32 - portrait * 0.1, -8);
      this.syncStateSnapshot();
      return;
    }
    if (this.screen === "playing") {
      this.stepPlaying(dt, beatPulse);
    } else if (this.screen === "falling") {
      this.stepFalling(dt);
    } else if (this.screen === "gameover") {
      const atmo = this.atmosphere.update(dt * 0.4, this.px, this.py, this.pz, 4, this.currentYaw, this.distance);
      this.applyAtmosphereFeedback(atmo, dt * 0.4);
      this.cityStreet.update(dt * 0.4, this.px, this.pz);
      this.rooftops.updateShards(this.elapsed, dt * 0.4, null, beatPulse);
    }
    this.syncStateSnapshot();
  }
  stepPlaying(dt, beatPulse) {
    const tr = TRANSLATIONS[this.lang];
    this.runTime += dt;
    if (this.runTime > 6.5) {
      this.controlsHintEl.classList.add("faded");
    }
    const inp = this.input.poll(dt);
    if (inp.focusPressed) {
      this.toggleFocus();
    }
    if (inp.magnetPressed) {
      this.activateMagnet();
    }
    if (this.focusActive) {
      this.momentum = Math.max(0, this.momentum - FOCUS_DRAIN_PER_SEC * dt);
      if (this.momentum <= 0) {
        this.focusActive = false;
        this.focusVignetteEl.classList.remove("active");
        this.audio.playFocusEnd();
      }
    }
    if (this.magnetTimer > 0) {
      this.magnetTimer = Math.max(0, this.magnetTimer - dt);
      if (this.magnetTimer <= 0) {
        this.magnetCooldown = MAGNET_COOLDOWN;
      }
    } else if (this.magnetCooldown > 0) {
      this.magnetCooldown = Math.max(0, this.magnetCooldown - dt);
    }
    const targetScale = this.focusActive ? FOCUS_TIME_SCALE : 1;
    this.timeScale = THREE5.MathUtils.lerp(this.timeScale, targetScale, Math.min(1, dt * 12));
    this.audio.setTimeScale(this.timeScale);
    const worldDt = dt * this.timeScale;
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - worldDt);
      if (this.comboTimer <= 0) {
        this.parkourCombo = 0;
        this.comboMultiplier = 1;
      }
    }
    if (!this.focusActive) {
      this.momentum = Math.max(0, this.momentum - worldDt * 1.4);
    }
    if (this.shardComboTimer > 0) {
      this.shardComboTimer -= dt;
      if (this.shardComboTimer <= 0) this.shardCombo = 0;
    }
    if (this.dashTimer > 0) this.dashTimer = Math.max(0, this.dashTimer - worldDt);
    if (this.glideTimer > 0) this.glideTimer = Math.max(0, this.glideTimer - worldDt);
    if (this.wetBoostTimer > 0) this.wetBoostTimer = Math.max(0, this.wetBoostTimer - worldDt);
    if (this.wallDetachCooldown > 0) this.wallDetachCooldown = Math.max(0, this.wallDetachCooldown - dt);
    if (this.slideBufferTimer > 0) this.slideBufferTimer = Math.max(0, this.slideBufferTimer - dt);
    if (this.slideTimer > 0) {
      this.slideTimer = Math.max(0, this.slideTimer - worldDt);
      if (inp.slideHeld && this.grounded && this.slideTimer < 0.14) {
        this.slideTimer = 0.14;
      }
    }
    const turnCheck = this.rooftops.findActiveTurnZone(this.px, this.pz, this.dirIndex);
    if (turnCheck) {
      const allowed = turnCheck.seg.turnZone.allowed;
      this.activeTurnOptions = allowed;
      this.activeTurnSeg = turnCheck.seg;
      const touchUi = this.isTouchUi();
      this.turnIndicatorEl.classList.add("visible");
      this.turnIndicatorEl.classList.toggle("right", allowed === "right");
      this.turnIndicatorEl.classList.toggle("both", allowed === "both");
      if (allowed === "left") {
        this.turnIndicatorEl.textContent = touchUi ? tr.turnLeftTouch : tr.turnLeft;
      } else if (allowed === "right") {
        this.turnIndicatorEl.textContent = touchUi ? tr.turnRightTouch : tr.turnRight;
      } else {
        this.turnIndicatorEl.textContent = touchUi ? tr.turnBothTouch : tr.turnBoth;
      }
      if (turnCheck.inWindow) {
        const wantLeft = inp.turnLeftPressed || inp.steer < -0.65 && turnCheck.distToCenter <= 2.4;
        const wantRight = inp.turnRightPressed || inp.steer > 0.65 && turnCheck.distToCenter <= 2.4;
        if (wantLeft && (allowed === "left" || allowed === "both")) {
          this.performTurn(turnCheck.seg, "left");
        } else if (wantRight && (allowed === "right" || allowed === "both")) {
          this.performTurn(turnCheck.seg, "right");
        }
      }
    } else {
      this.activeTurnOptions = "none";
      this.activeTurnSeg = null;
      this.turnIndicatorEl.classList.remove("visible", "right", "both");
    }
    const distBonus = Math.min(5, this.distance * 8e-3);
    const momentumBonus = this.momentum / 100 * 6.5;
    const dashBonus = this.dashTimer > 0 ? DOUBLE_DASH_BOOST : 0;
    const wetBonus = this.wetBoostTimer > 0 ? 3.8 : 0;
    const glideBonus = this.glideTimer > 0 && !this.grounded ? 1.8 : 0;
    const targetSpeed = Math.min(MAX_SPEED + 4, BASE_SPEED + distBonus + momentumBonus + dashBonus + wetBonus + glideBonus);
    this.speed = THREE5.MathUtils.lerp(this.speed, targetSpeed, Math.min(1, worldDt * 6));
    const lateralSpeed = 9.8;
    const drift = this.wetBoostTimer > 0 ? this.wetDriftDir * 1.35 : 0;
    const targetVx = inp.steer * lateralSpeed + drift;
    const steerSmooth = this.wetBoostTimer > 0 ? 6 : 15;
    this.vx = THREE5.MathUtils.lerp(this.vx, targetVx, Math.min(1, dt * steerSmooth));
    this.carveLean = THREE5.MathUtils.lerp(this.carveLean, 0, Math.min(1, dt * 4.8));
    if (inp.slidePressed) {
      this.slideBufferTimer = 0.24;
      if (this.grounded) {
        this.slideTimer = 0.65;
        this.slideBufferTimer = 0;
        this.audio.playSlide(this.wetBoostTimer > 0 || this.rainIntensity > 0.65);
        pulseHaptic(10);
      } else {
        this.vy = Math.min(this.vy, -19.5);
        this.dashTimer = 0;
        this.isGliding = false;
        if (this.wallRunSide) {
          this.wallRunSide = null;
          this.wallDetachCooldown = 0.22;
        }
      }
    }
    if (this.grounded) {
      this.coyoteTimer = 0.13;
      this.usedDoubleDash = false;
      this.isGliding = false;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - worldDt);
    }
    if (inp.jumpPressed) {
      if (this.wallRunSide) {
        this.vy = JUMP_VELOCITY * 0.98;
        this.vx = this.wallRunSide === "left" ? 7.2 : -7.2;
        this.wallRunSide = null;
        this.wallDetachCooldown = 0.24;
        this.grounded = false;
        this.usedDoubleDash = false;
        this.audio.playJump();
        this.spawnSparks(this.px, this.py + 0.8, this.pz, 10, 5433599);
        pulseHaptic(14);
      } else if (this.coyoteTimer > 0) {
        this.vy = JUMP_VELOCITY;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.slideTimer = 0;
        this.slideBufferTimer = 0;
        this.audio.playJump();
        pulseHaptic(12);
      } else if (!this.usedDoubleDash && this.momentum >= DASH_COST_MOMENTUM) {
        this.usedDoubleDash = true;
        this.momentum = Math.max(0, this.momentum - DASH_COST_MOMENTUM);
        this.vy = DOUBLE_DASH_VY;
        this.dashTimer = this.glideTimer > 0 ? 0.85 : 0.48;
        this.slideTimer = 0;
        this.slideBufferTimer = 0;
        this.runner.triggerDashBurst();
        this.audio.playDoubleDash();
        this.spawnSparks(this.px, this.py + 0.9, this.pz, 14, this.glideTimer > 0 ? 16767078 : 9369599);
        this.registerParkourMove(this.glideTimer > 0 ? "long_wing_dash" : "star_dash");
        this.addCameraPunch(0.16, 6.8, 0.62);
        this.handleChallengeProgress(this.challenges.recordDash());
        pulseHaptic(24);
      } else if (this.airBoostCharges > 0) {
        this.airBoostCharges--;
        this.vy = DOUBLE_DASH_VY * 1.08;
        this.dashTimer = this.glideTimer > 0 ? 0.85 : 0.62;
        this.slideTimer = 0;
        this.slideBufferTimer = 0;
        this.runner.triggerDashBurst();
        this.audio.playWingBoost();
        this.spawnSparks(this.px, this.py + 0.9, this.pz, 16, 16767078);
        this.registerParkourMove("wing_boost");
        this.addCameraPunch(0.14, 7.4, 0.58);
        this.handleChallengeProgress(this.challenges.recordDash());
        pulseHaptic(20);
      }
    }
    const prevX = this.px;
    const prevY = this.py;
    const prevZ = this.pz;
    const wasWallRunning = this.wallRunSide;
    const basis = getDirBasis(this.dirIndex);
    this.px += basis.fx * this.speed * worldDt;
    this.pz += basis.fz * this.speed * worldDt;
    if (!this.wallRunSide) {
      this.px += basis.rx * this.vx * worldDt;
      this.pz += basis.rz * this.vx * worldDt;
    }
    const playerRadius = 0.36;
    const playerHeight = this.slideTimer > 0 ? 0.82 : 1.72;
    let attachedPanel = null;
    for (const seg2 of this.rooftops.segments) {
      if (seg2.wallRuns.length === 0 || seg2.dirIndex !== this.dirIndex) continue;
      const loc = this.rooftops.worldToLocal(seg2, this.px, this.pz);
      if (loc.fwd < -4 || loc.fwd > seg2.length + 4) continue;
      const prevLoc = this.rooftops.worldToLocal(seg2, prevX, prevZ);
      for (const wp of seg2.wallRuns) {
        const withinZ = loc.lz <= wp.lzStart && loc.lz >= wp.lzEnd;
        const withinYBarrier = this.py < wp.yMax + 0.1 && this.py + playerHeight > wp.yMin - 0.25;
        if (withinZ && withinYBarrier) {
          if (wp.side === "left") {
            if (prevLoc.lx >= wp.wallLx - wp.halfThickness && loc.lx < wp.lxFace + playerRadius) {
              const out = this.rooftops.localToWorld(seg2, wp.lxFace + playerRadius, loc.lz);
              this.px = out.x;
              this.pz = out.z;
              loc.lx = wp.lxFace + playerRadius;
              if (this.vx < 0) this.vx = 0;
            }
          } else {
            if (prevLoc.lx <= wp.wallLx + wp.halfThickness && loc.lx > wp.lxFace - playerRadius) {
              const out = this.rooftops.localToWorld(seg2, wp.lxFace - playerRadius, loc.lz);
              this.px = out.x;
              this.pz = out.z;
              loc.lx = wp.lxFace - playerRadius;
              if (this.vx > 0) this.vx = 0;
            }
          }
          if (!this.grounded && this.wallDetachCooldown <= 0 && this.vy > -14.5) {
            const withinWallY = this.py >= wp.yMin && this.py <= wp.yMax;
            const innerDist = wp.side === "left" ? loc.lx - wp.lxFace : wp.lxFace - loc.lx;
            const steeringAwayHard = wp.side === "left" && inp.steer > 0.78 || wp.side === "right" && inp.steer < -0.78;
            if (withinWallY && !steeringAwayHard && (wasWallRunning === wp.side || innerDist >= -0.35 && innerDist <= 1.38)) {
              attachedPanel = { seg: seg2, wp };
              break;
            }
          }
        }
      }
      if (attachedPanel) break;
    }
    if (attachedPanel) {
      const { seg: seg2, wp } = attachedPanel;
      this.wallRunSide = wp.side;
      const loc = this.rooftops.worldToLocal(seg2, this.px, this.pz);
      const snapped = this.rooftops.localToWorld(seg2, wp.lxFace + (wp.side === "left" ? 0.42 : -0.42), loc.lz);
      this.px = snapped.x;
      this.pz = snapped.z;
      this.vx = 0;
      this.vy = 0;
      this.py = THREE5.MathUtils.clamp(this.py, wp.yMin + 0.55, wp.yMax - 0.85);
      this.slideTimer = 0;
      this.usedDoubleDash = false;
      this.isGliding = false;
      this.momentum = Math.min(100, this.momentum + worldDt * 18);
      if (wasWallRunning !== wp.side) {
        this.registerParkourMove("wall_run");
        this.audio.playWallRun();
        this.addCameraPunch(0.08, 2.8, 0.28);
        this.handleChallengeProgress(this.challenges.recordWallRun());
        this.spawnSparks(this.px, this.py + 0.8, this.pz, 8, 4777471);
        pulseHaptic(12);
      }
    } else {
      this.wallRunSide = null;
      if (wasWallRunning !== null && !this.grounded && this.wallDetachCooldown <= 0) {
        this.vy = Math.max(this.vy, 4.4);
        this.coyoteTimer = 0.16;
      }
    }
    if (!this.wallRunSide) {
      let grav = GRAVITY;
      if (this.dashTimer > 0) {
        grav = this.glideTimer > 0 ? GRAVITY * 0.26 : GRAVITY * 0.52;
        this.isGliding = false;
      } else if (this.glideTimer > 0 && !this.grounded && !inp.slideHeld) {
        this.isGliding = inp.jumpHeld && this.vy < 0;
        if (this.isGliding) {
          grav = GRAVITY * 0.22;
        } else if (this.vy < 0) {
          grav = GRAVITY * 0.46;
        } else {
          grav = GRAVITY * 0.78;
        }
      } else {
        this.isGliding = false;
      }
      this.vy += grav * worldDt;
      if (this.isGliding) {
        this.vy = Math.max(this.vy, -2.6);
      }
      this.py += this.vy * worldDt;
    }
    const seg = this.rooftops.findGroundAt(this.px, this.pz);
    this.currentSeg = seg;
    if (seg && !this.wallRunSide) {
      if (this.vy <= 0 && prevY >= seg.yTop - 0.55 && this.py <= seg.yTop) {
        const impactSpeed = Math.abs(this.vy);
        this.py = seg.yTop;
        this.vy = 0;
        const justLanded = !this.grounded;
        this.grounded = true;
        this.isGliding = false;
        if (justLanded && impactSpeed > 3.5) {
          this.audio.playLand(impactSpeed, this.wetBoostTimer > 0 || this.rainIntensity > 0.65);
          if (impactSpeed > 7.5) {
            const landShake = THREE5.MathUtils.clamp((impactSpeed - 6.5) * 0.012, 0.06, 0.18);
            const landDip = -THREE5.MathUtils.clamp((impactSpeed - 6.5) * 0.025, 0.14, 0.42);
            this.addCameraPunch(landShake, -2, 0.14, landDip);
          }
        }
        if (justLanded && (this.slideBufferTimer > 0 || inp.slideHeld)) {
          this.slideTimer = 0.65;
          this.slideBufferTimer = 0;
          this.audio.playSlide(this.wetBoostTimer > 0 || this.rainIntensity > 0.65);
          pulseHaptic(10);
        }
      } else if (this.py > seg.yTop + 0.04) {
        this.grounded = false;
      } else if (this.py < seg.yTop - 0.55) {
        this.grounded = false;
      }
    } else if (!this.wallRunSide) {
      this.grounded = false;
    }
    if (this.resolveBuildingCollisions(prevX, prevZ, false)) {
      return;
    }
    const lowestFloor = seg ? seg.yTop : -5;
    if (this.py < lowestFloor - 6.5) {
      this.triggerFail("fell", false);
      return;
    }
    const magnetTarget = this.magnetTimer > 0 ? { x: this.px, y: this.py + playerHeight * 0.55, z: this.pz } : null;
    this.rooftops.updateShards(this.elapsed, dt, magnetTarget, beatPulse);
    const pickupRadius = this.magnetTimer > 0 ? 1.85 : 1.42;
    const pickupRadiusSq = pickupRadius * pickupRadius;
    const orbPickupRadius = this.magnetTimer > 0 ? 2.15 : 1.72;
    const orbPickupRadiusSq = orbPickupRadius * orbPickupRadius;
    for (const s of this.rooftops.segments) {
      const loc = this.rooftops.worldToLocal(s, this.px, this.pz);
      const nearSeg = loc.fwd >= -6 && loc.fwd <= s.length + 6 && Math.abs(loc.lx) <= s.width * 0.5 + 6;
      if (!nearSeg) continue;
      for (const shard of s.shards) {
        if (shard.collected) continue;
        const dx = this.px - shard.x;
        const dy = this.py + playerHeight * 0.52 - shard.y;
        const dz = this.pz - shard.z;
        if (dx * dx + dy * dy + dz * dz < pickupRadiusSq) {
          shard.collected = true;
          shard.mesh.visible = false;
          const gained = this.comboMultiplier;
          this.shards += gained;
          this.shardCombo++;
          this.shardComboTimer = 2.5;
          this.momentum = Math.min(100, this.momentum + 15);
          this.audio.playShard(this.shardCombo - 1);
          this.spawnSparks(shard.x, shard.y, shard.z, 10, this.magnetTimer > 0 ? 13667327 : 10417407);
          this.handleChallengeProgress(this.challenges.recordShardsCollected(gained));
          pulseHaptic(10);
        }
      }
      for (const orb of s.wingOrbs) {
        if (orb.collected) continue;
        const dx = this.px - orb.x;
        const dy = this.py + playerHeight * 0.52 - orb.y;
        const dz = this.pz - orb.z;
        if (dx * dx + dy * dy + dz * dz < orbPickupRadiusSq) {
          orb.collected = true;
          orb.mesh.visible = false;
          this.grantWingOrb(orb.x, orb.y, orb.z);
        }
      }
      if (this.grounded) {
        for (const wz of s.wetZones) {
          if (Math.abs(loc.lx - wz.lx) <= wz.halfWidth && Math.abs(loc.lz - wz.lz) <= wz.halfLength) {
            if (!wz.triggered) {
              wz.triggered = true;
              this.wetBoostTimer = 1.15;
              this.wetDriftDir = Math.random() < 0.5 ? -1 : 1;
              this.momentum = Math.min(100, this.momentum + 8);
              this.audio.playWetBoost();
              this.addCameraPunch(0.06, 3.4, 0.24);
              this.spawnSparks(this.px, this.py + 0.15, this.pz, 10, 4774143);
              this.registerParkourMove("wet_boost");
            }
          }
        }
      }
      if (s.obstacles.length > 0) {
        const prevLoc = this.rooftops.worldToLocal(s, prevX, prevZ);
        const lzSweepMin = Math.min(prevLoc.lz, loc.lz) - playerRadius;
        const lzSweepMax = Math.max(prevLoc.lz, loc.lz) + playerRadius;
        const footClearance = !this.grounded ? 0.34 : 0.08;
        for (const ob of s.obstacles) {
          const dxAbs = Math.abs(loc.lx - ob.lx);
          const hitX = dxAbs < ob.halfWidth + playerRadius;
          const hitZ = lzSweepMin < ob.lz + ob.halfDepth && lzSweepMax > ob.lz - ob.halfDepth;
          const pMinY = this.py + footClearance;
          const pMaxY = this.py + playerHeight;
          if (hitX && hitZ) {
            if (ob.type === "billboard" && !ob.slidUnder && this.slideTimer > 0 && pMaxY <= ob.minY) {
              ob.slidUnder = true;
              this.nearMissObstacles.add(ob);
              this.addCameraPunch(0.07, 3, 0.28, -0.1);
              this.spawnSparks(this.px, this.py + 0.25, this.pz, 10, 16735954);
              this.registerParkourMove("billboard_slide");
              this.handleChallengeProgress(this.challenges.recordBillboardSlide());
              pulseHaptic(12);
              continue;
            }
            if (pMaxY > ob.minY && pMinY < ob.maxY) {
              const vaultMargin = ob.type === "ac" ? 0.45 : 0.48;
              if (Math.max(prevY, this.py) >= ob.maxY - vaultMargin) {
                if (this.vy <= 1.5) {
                  this.py = ob.maxY;
                  this.vy = JUMP_VELOCITY * (ob.type === "ac" ? 0.76 : 0.78);
                  this.grounded = false;
                  this.usedDoubleDash = false;
                  this.nearMissObstacles.add(ob);
                  this.momentum = Math.min(100, this.momentum + (ob.type === "ac" ? 5 : 8));
                  this.audio.playVault(ob.type !== "ac");
                  this.addCameraPunch(0.11, 3.8, 0.3, -0.08);
                  this.spawnSparks(this.px, ob.maxY + 0.12, this.pz, 8, 6222591);
                  this.registerParkourMove(ob.type === "ac" ? "vault" : "billboard_vault");
                  this.handleChallengeProgress(this.challenges.recordVault());
                }
                continue;
              }
              const clamped = this.rooftops.localToWorld(s, loc.lx, ob.lz + ob.halfDepth + playerRadius + 0.06);
              this.px = clamped.x;
              this.pz = clamped.z;
              this.runner.group.position.set(this.px, this.py, this.pz);
              const reasonKey = ob.type === "billboard" ? "billboard" : ob.type === "pillar" ? "pillar" : "ac";
              this.triggerFail(reasonKey, true);
              return;
            }
          }
          if (hitZ && !hitX && !this.nearMissObstacles.has(ob) && dxAbs < ob.halfWidth + playerRadius + 0.68 && pMaxY > ob.minY - 0.15 && pMinY < ob.maxY + 0.42) {
            this.nearMissObstacles.add(ob);
            this.triggerNearMiss();
          }
        }
      }
    }
    this.distanceFloat += this.speed * worldDt;
    const nextDist = Math.floor(this.distanceFloat);
    const distChanged = nextDist !== this.distance;
    this.distance = nextDist;
    if (!this.districtManualOverride) {
      const nextTheme = getDistrictForDistance(this.distance);
      if (nextTheme.id !== this.currentDistrict) {
        this.setDistrict(nextTheme.id, true, false);
      }
    }
    if (distChanged) {
      this.handleChallengeProgress(this.challenges.recordDistance(this.distance, this.currentDistrict));
    }
    this.rooftops.ensureAhead(this.px, this.pz);
    if (this.runStartBestDistance >= 20) {
      const remainingToRecord = this.runStartBestDistance - this.distanceFloat;
      if (!this.recordGateSpawned && remainingToRecord <= 38 && remainingToRecord > 2) {
        this.recordGateSpawned = true;
        const gateX = this.px + basis.fx * remainingToRecord;
        const gateZ = this.pz + basis.fz * remainingToRecord;
        this.rooftops.spawnRecordGate(
          gateX,
          this.py,
          gateZ,
          this.dirIndex,
          tr.recordGateLabel(this.runStartBestDistance)
        );
      }
      if (!this.recordBeatenThisRun && this.distance >= this.runStartBestDistance) {
        this.recordBeatenThisRun = true;
        this.rooftops.markRecordGatePassed(tr.newRecordBadge.replace(/★/g, "").trim());
        this.audio.playNewRecord();
        this.addCameraPunch(0.1, 4.2, 0.45);
        this.spawnSparks(this.px, this.py + 1.2, this.pz, 18, 16767078);
        this.showCallout("new_record");
        pulseHaptic(28);
      }
    }
    this.currentYaw = THREE5.MathUtils.lerp(this.currentYaw, this.targetYaw, Math.min(1, dt * 10.5));
    if (this.wallRunSide === "left") {
      this.action = "wallrun_left";
    } else if (this.wallRunSide === "right") {
      this.action = "wallrun_right";
    } else if (this.dashTimer > 0) {
      this.action = "double_dash";
    } else if (!this.grounded && this.isGliding) {
      this.action = "glide";
    } else if (!this.grounded) {
      this.action = "jump";
    } else if (this.slideTimer > 0) {
      this.action = "slide";
    } else {
      this.action = "run";
    }
    this.runner.group.position.set(this.px, this.py, this.pz);
    this.runner.group.rotation.y = this.currentYaw;
    const { stepTriggered } = this.runner.updateAnimation(
      worldDt,
      this.elapsed,
      this.action,
      this.speed,
      inp.steer,
      this.momentum,
      this.vy,
      this.magnetTimer > 0,
      this.focusActive,
      this.carveLean,
      this.currentYaw,
      this.glideTimer > 0
    );
    if (stepTriggered) {
      if (this.wallRunSide !== null) {
        this.audio.playWallRunStep();
      } else {
        this.audio.playFootstep(this.wetBoostTimer > 0, this.rainIntensity);
      }
    }
    const atmo = this.atmosphere.update(
      worldDt,
      this.px,
      this.py,
      this.pz,
      this.speed,
      this.currentYaw,
      this.distance
    );
    this.applyAtmosphereFeedback(atmo, dt);
    this.cityStreet.update(worldDt, this.px, this.pz);
    this.moonLight.position.set(this.px + 16, this.py + 26, this.pz - 12);
    this.moonLight.target.position.set(this.px, this.py, this.pz - 10);
    const portrait = this.getPortraitFactor();
    const momNorm = this.momentum / 100;
    const speedNorm = THREE5.MathUtils.clamp((this.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED), 0, 1.35);
    const fxRate = 0.65 + 0.35 * this.timeScale;
    this.cameraFovPunch = THREE5.MathUtils.lerp(this.cameraFovPunch, 0, Math.min(1, dt * 5.2 * fxRate));
    this.cameraDipY = THREE5.MathUtils.lerp(this.cameraDipY, 0, Math.min(1, dt * 8.5 * fxRate));
    this.chromaPulse = Math.max(0, this.chromaPulse - dt * 1.9 * fxRate);
    const focusFovOffset = this.focusActive ? -4.8 : 0;
    const baseFov = 62 + portrait * 18;
    const dashFov = this.dashTimer > 0 ? 5.5 : 0;
    const desiredFov = THREE5.MathUtils.clamp(
      baseFov + speedNorm * 10.5 + momNorm * 5.5 + dashFov + this.cameraFovPunch + focusFovOffset,
      54,
      portrait > 0.2 ? 96 : 86
    );
    this.camera.fov = THREE5.MathUtils.lerp(this.camera.fov, desiredFov, Math.min(1, dt * 6.5));
    this.camera.updateProjectionMatrix();
    const pullBack = 6.2 + portrait * 1.45 + speedNorm * 1.15 + momNorm * 0.95 + (this.dashTimer > 0 ? 1.05 : 0);
    const camHeight = 3.05 + portrait * 0.65 + momNorm * 0.32 + this.cameraDipY;
    let shakeX = 0;
    let shakeY = 0;
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 1.85);
      const mag = this.cameraShake * (this.focusActive ? 0.6 : 1);
      shakeX = (Math.random() - 0.5) * mag;
      shakeY = (Math.random() - 0.5) * mag;
    }
    const camFwdX = -Math.sin(this.currentYaw);
    const camFwdZ = -Math.cos(this.currentYaw);
    const camRightX = Math.cos(this.currentYaw);
    const camRightZ = -Math.sin(this.currentYaw);
    const wallRoll = this.wallRunSide === "left" ? 0.125 : this.wallRunSide === "right" ? -0.125 : 0;
    const strafeRoll = inp.steer * 0.042 + THREE5.MathUtils.clamp(this.vx / 12, -1, 1) * 0.02;
    const targetRoll = THREE5.MathUtils.clamp(
      (this.carveLean * 0.105 + wallRoll + strafeRoll) * (this.focusActive ? 0.65 : 1),
      -0.18,
      0.18
    );
    this.cameraRoll = THREE5.MathUtils.lerp(this.cameraRoll, targetRoll, Math.min(1, dt * 7.8));
    this.camera.up.set(camRightX * this.cameraRoll, 1, camRightZ * this.cameraRoll).normalize();
    const targetCamPos = new THREE5.Vector3(
      this.px - camFwdX * pullBack + shakeX,
      Math.max(this.py + camHeight, -2) + shakeY,
      this.pz - camFwdZ * pullBack
    );
    this.camera.position.lerp(targetCamPos, Math.min(1, dt * 9.5));
    this.camera.lookAt(
      this.px + camFwdX * (11.5 + portrait * 1.5),
      this.py + 1.35 + this.cameraDipY * 0.35 - portrait * 0.15,
      this.pz + camFwdZ * (11.5 + portrait * 1.5)
    );
    const rawSpeedLines = Math.max(0, (speedNorm - 0.38) * 0.65) + (this.dashTimer > 0 ? 0.55 : 0) + (this.wetBoostTimer > 0 ? 0.25 : 0);
    const targetSpeedLines = this.focusActive ? rawSpeedLines * 0.28 : THREE5.MathUtils.clamp(rawSpeedLines, 0, 0.85);
    this.speedLinesIntensity = THREE5.MathUtils.lerp(this.speedLinesIntensity, targetSpeedLines, Math.min(1, dt * 6));
    if (this.speedLinesIntensity > 0.015) {
      const pulse = 1 + Math.sin(this.elapsed * 22 * fxRate) * 0.025;
      this.speedLinesOverlayEl.style.opacity = this.speedLinesIntensity.toFixed(3);
      this.speedLinesOverlayEl.style.transform = `scale(${pulse.toFixed(3)})`;
    } else {
      this.speedLinesOverlayEl.style.opacity = "0";
    }
    const baseChroma = (this.focusActive ? 0.32 : 0) + (this.dashTimer > 0 ? 0.38 : 0) + Math.max(0, (momNorm - 0.72) * 0.42);
    const totalChroma = THREE5.MathUtils.clamp(Math.max(this.chromaPulse, baseChroma), 0, 0.85);
    this.chromaEdgeOverlayEl.style.opacity = totalChroma > 0.015 ? totalChroma.toFixed(3) : "0";
    this.updateHud();
  }
  stepFalling(dt) {
    this.fallSlowMoTimer -= dt;
    const slowDt = dt * 0.36;
    const prevX = this.px;
    const prevZ = this.pz;
    const basis = getDirBasis(this.dirIndex);
    if (this.fallFromImpact) {
      this.px -= basis.fx * 2.2 * slowDt;
      this.pz -= basis.fz * 2.2 * slowDt;
      this.vy += GRAVITY * 0.6 * slowDt;
      this.py += this.vy * slowDt;
      const seg = this.rooftops.findGroundAt(this.px, this.pz);
      if (seg && this.py < seg.yTop) {
        this.py = seg.yTop;
        this.vy = 0;
      }
    } else {
      this.vy += GRAVITY * 0.65 * slowDt;
      this.py += this.vy * slowDt;
      this.px += basis.fx * this.speed * 0.35 * slowDt;
      this.pz += basis.fz * this.speed * 0.35 * slowDt;
    }
    this.resolveBuildingCollisions(prevX, prevZ, true);
    this.runner.group.position.set(this.px, this.py, this.pz);
    this.runner.updateAnimation(slowDt, this.elapsed, "fall", this.speed * 0.4, 0, this.momentum, this.vy, false, false, 0, this.currentYaw);
    const atmo = this.atmosphere.update(slowDt, this.px, this.py, this.pz, this.speed * 0.4, this.currentYaw, this.distance);
    this.applyAtmosphereFeedback(atmo, dt);
    this.cityStreet.update(slowDt, this.px, this.pz);
    this.camera.up.set(0, 1, 0);
    const camFwdX = -Math.sin(this.currentYaw);
    const camFwdZ = -Math.cos(this.currentYaw);
    const camRightX = Math.cos(this.currentYaw);
    const camRightZ = -Math.sin(this.currentYaw);
    const targetCam = new THREE5.Vector3(
      this.px - camFwdX * 5.2 + camRightX * 2.6,
      this.py + 6.8,
      this.pz - camFwdZ * 5.2 + camRightZ * 2.6
    );
    this.camera.position.lerp(targetCam, Math.min(1, dt * 4.5));
    this.camera.lookAt(this.px + camFwdX * 1.5, this.py - 3.2, this.pz + camFwdZ * 1.5);
    if (this.fallSlowMoTimer <= 0) {
      this.showGameOver();
    }
  }
  updateHud() {
    const tr = TRANSLATIONS[this.lang];
    const touchUi = this.isTouchUi();
    this.hudDistEl.textContent = `${this.distance} m`;
    const best = Math.max(this.records.bestDistance, this.distance);
    this.hudBestEl.textContent = `${best} m`;
    this.hudShardsEl.textContent = `\u2605 ${this.shards}`;
    const comboVisible = this.parkourCombo >= 1 && this.comboTimer > 0;
    this.hudComboPillEl.classList.toggle("active", comboVisible);
    if (comboVisible) {
      this.hudComboValEl.textContent = `\xD7${this.comboMultiplier}`;
      this.hudComboBarEl.style.width = `${Math.min(100, this.comboTimer / COMBO_WINDOW * 100)}%`;
    }
    const flightVisible = this.glideTimer > 0 || this.airBoostCharges > 0;
    this.hudFlightPillEl.classList.toggle("active", flightVisible);
    if (flightVisible) {
      const chargeTxt = this.airBoostCharges > 0 ? `\u2726\xD7${this.airBoostCharges}` : "";
      if (this.glideTimer > 0 && chargeTxt) {
        this.hudFlightValEl.textContent = `${this.glideTimer.toFixed(1)}s \u2022 ${chargeTxt}`;
      } else if (this.glideTimer > 0) {
        this.hudFlightValEl.textContent = `${this.glideTimer.toFixed(1)}s`;
      } else {
        this.hudFlightValEl.textContent = chargeTxt;
      }
      this.hudFlightBarEl.style.width = `${Math.min(100, this.glideTimer / GLIDE_MAX_DURATION * 100)}%`;
    }
    const pct = Math.max(0, Math.min(100, Math.round(this.momentum)));
    this.momentumFillEl.style.width = `${pct}%`;
    const dashReady = this.momentum >= DASH_COST_MOMENTUM || this.airBoostCharges > 0;
    this.momentumFillEl.classList.toggle("charged", dashReady);
    this.dashStatusEl.classList.toggle("ready", dashReady);
    if (this.glideTimer > 0) {
      this.dashStatusEl.textContent = touchUi ? tr.dashGlideTouch : tr.dashGlide;
    } else if (this.airBoostCharges > 0) {
      this.dashStatusEl.textContent = tr.dashWingReady(this.airBoostCharges);
    } else {
      this.dashStatusEl.textContent = dashReady ? tr.dashReady : tr.dashCollect;
    }
    if (this.focusActive) {
      this.skillFocusBtn.className = "skill-btn focus active";
      this.skillFocusMeta.textContent = touchUi ? tr.skillFocusOnTouch : tr.skillFocusOn;
      this.skillFocusBar.style.width = `${pct}%`;
    } else if (this.momentum >= FOCUS_MIN_ACTIVATE) {
      this.skillFocusBtn.className = "skill-btn focus ready";
      this.skillFocusMeta.textContent = tr.skillFocusReady;
      this.skillFocusBar.style.width = `${pct}%`;
    } else {
      this.skillFocusBtn.className = "skill-btn focus locked";
      this.skillFocusMeta.textContent = tr.skillFocusLocked;
      this.skillFocusBar.style.width = "0%";
    }
    if (this.magnetTimer > 0) {
      this.skillMagnetBtn.className = "skill-btn magnet active";
      this.skillMagnetMeta.textContent = tr.skillMagnetActive(this.magnetTimer.toFixed(1));
      this.skillMagnetBar.style.width = `${this.magnetTimer / MAGNET_DURATION * 100}%`;
    } else if (this.magnetCooldown > 0) {
      this.skillMagnetBtn.className = "skill-btn magnet locked";
      this.skillMagnetMeta.textContent = tr.skillMagnetCooldown(this.magnetCooldown.toFixed(1));
      this.skillMagnetBar.style.width = `${(1 - this.magnetCooldown / MAGNET_COOLDOWN) * 100}%`;
    } else if (this.momentum >= MAGNET_COST) {
      this.skillMagnetBtn.className = "skill-btn magnet ready";
      this.skillMagnetMeta.textContent = tr.skillMagnetReady(MAGNET_COST);
      this.skillMagnetBar.style.width = "100%";
    } else {
      this.skillMagnetBtn.className = "skill-btn magnet locked";
      this.skillMagnetMeta.textContent = tr.skillMagnetLocked(MAGNET_COST);
      this.skillMagnetBar.style.width = `${Math.min(100, this.momentum / MAGNET_COST * 100)}%`;
    }
  }
  syncStateSnapshot() {
    const s = this.stateSnapshot;
    s.screen = this.screen;
    s.lang = this.lang;
    s.outfit = this.outfit;
    s.district = this.currentDistrict;
    s.weatherPhase = this.weatherPhase;
    s.rainIntensity = Number(this.rainIntensity.toFixed(2));
    s.lightningFlash = Number(this.lightningFlash.toFixed(2));
    s.score = this.distance;
    s.bestDistance = Math.max(this.records.bestDistance, this.distance);
    s.bestShards = Math.max(this.records.bestShards, this.shards);
    s.newRecord = this.isNewRecordRun();
    s.shards = this.shards;
    s.combo = this.parkourCombo;
    s.comboMultiplier = this.comboMultiplier;
    s.wingOrbs = this.wingOrbsCollected;
    s.glideTimer = Number(this.glideTimer.toFixed(2));
    s.airBoostCharges = this.airBoostCharges;
    s.momentum = Math.round(this.momentum);
    s.dashReady = this.momentum >= DASH_COST_MOMENTUM || this.airBoostCharges > 0;
    s.focusActive = this.focusActive;
    s.focusTimer = this.focusActive ? Number((this.momentum / FOCUS_DRAIN_PER_SEC).toFixed(2)) : 0;
    s.focusCooldown = 0;
    s.magnetActive = this.magnetTimer > 0;
    s.magnetTimer = Number(this.magnetTimer.toFixed(2));
    s.magnetCooldown = Number(this.magnetCooldown.toFixed(2));
    s.timeScale = Number(this.timeScale.toFixed(2));
    s.heading = this.dirIndex;
    s.yaw = Number(this.currentYaw.toFixed(3));
    s.turnOptions = this.activeTurnOptions;
    s.cameraFov = Number(this.camera.fov.toFixed(2));
    s.cameraRoll = Number(this.cameraRoll.toFixed(3));
    s.cameraShake = Number(this.cameraShake.toFixed(3));
    s.speedLinesIntensity = Number(this.speedLinesIntensity.toFixed(3));
    s.chromaPulse = Number(this.chromaPulse.toFixed(3));
    s.nearMisses = this.nearMissCount;
    s.challengesCompleted = this.challenges.getCompletedCount();
    s.leaderboardCount = this.leaderboard.length;
    s.leaderboardOpen = this.leaderboardOpen;
    s.lives = this.screen === "playing" || this.screen === "title" ? 1 : 0;
    s.failReason = this.failReason;
    s.player.x = Number(this.px.toFixed(2));
    s.player.y = Number(this.py.toFixed(2));
    s.player.z = Number(this.pz.toFixed(2));
    s.player.vx = Number(this.vx.toFixed(2));
    s.player.vy = Number(this.vy.toFixed(2));
    s.player.speed = Number(this.speed.toFixed(2));
    s.player.action = this.action;
    s.player.grounded = this.grounded;
    s.player.gliding = this.isGliding;
    s.player.dashReady = s.dashReady;
    s.player.onWetZone = this.wetBoostTimer > 0;
  }
  registerWindowHandle() {
    window.game = {
      state: this.stateSnapshot,
      sim: (seconds) => {
        const fixed = 1 / 60;
        const steps = Math.max(1, Math.round(seconds / fixed));
        for (let i = 0; i < steps; i++) {
          this.step(fixed);
        }
      },
      startRun: () => this.startRun(),
      restart: () => this.startRun(),
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      setLanguage: (lang) => this.setLanguage(lang),
      setOutfit: (outfit) => this.setOutfit(outfit),
      setDistrict: (district) => this.setDistrict(district, true, true),
      triggerLightning: () => {
        if (!this.atmosphere) return;
        const res = this.atmosphere.triggerLightning(this.currentYaw);
        this.audio.playThunder(res.thunderDelay, res.thunderStrength);
        if (this.screen === "playing") {
          this.addCameraPunch(0.11 * res.thunderStrength, 1.5, 0.28);
        }
      },
      setRainIntensity: (intensity) => {
        if (!this.atmosphere) return;
        this.atmosphere.setRainIntensityOverride(intensity);
      },
      activateFocus: () => this.toggleFocus(),
      toggleFocus: () => this.toggleFocus(),
      activateMagnet: () => this.activateMagnet(),
      triggerTurn: (dir) => this.triggerTurn(dir),
      grantWingOrb: () => this.grantWingOrb(),
      openLeaderboard: () => this.openLeaderboard(),
      closeLeaderboard: () => this.closeLeaderboard(),
      rotateChallenges: () => this.rotateChallenges(),
      triggerNearMiss: () => this.triggerNearMiss()
    };
  }
};
new NeonRooftopGame();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2kxOG4udHMiLCAiLi4vc3JjL3dvcmxkL291dGZpdHMudHMiLCAiLi4vc3JjL3N5c3RlbXMvY2hhbGxlbmdlcy50cyIsICIuLi9zcmMvc3lzdGVtcy9sZWFkZXJib2FyZC50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvaW5wdXQudHMiLCAiLi4vc3JjL3dvcmxkL2F0bW9zcGhlcmUudHMiLCAiLi4vc3JjL3dvcmxkL2Rpc3RyaWN0cy50cyIsICIuLi9zcmMvd29ybGQvY2l0eVN0cmVldC50cyIsICIuLi9zcmMvd29ybGQvcm9vZnRvcHMudHMiLCAiLi4vc3JjL3dvcmxkL3J1bm5lci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHsgR0xURkxvYWRlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9sb2FkZXJzL0dMVEZMb2FkZXIuanMnO1xuaW1wb3J0IHsgRWZmZWN0Q29tcG9zZXIgfSBmcm9tICd0aHJlZS9hZGRvbnMvcG9zdHByb2Nlc3NpbmcvRWZmZWN0Q29tcG9zZXIuanMnO1xuaW1wb3J0IHsgUmVuZGVyUGFzcyB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9SZW5kZXJQYXNzLmpzJztcbmltcG9ydCB7IFVucmVhbEJsb29tUGFzcyB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9VbnJlYWxCbG9vbVBhc3MuanMnO1xuaW1wb3J0IHsgT3V0cHV0UGFzcyB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9PdXRwdXRQYXNzLmpzJztcblxuaW1wb3J0IHR5cGUgeyBHYW1lU2NyZWVuLCBHYW1lU3RhdGVTbmFwc2hvdCwgUnVubmVyQWN0aW9uLCBUdXJuT3B0aW9ucywgV2VhdGhlclBoYXNlIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBUUkFOU0xBVElPTlMsIHR5cGUgQ2FsbG91dEtleSwgdHlwZSBGYWlsUmVhc29uS2V5LCB0eXBlIExhbmcgfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHtcbiAgaXNDb2Fyc2VQb2ludGVyLFxuICBsb2FkQ2hhbGxlbmdlc1N5bmMsXG4gIGxvYWRMZWFkZXJib2FyZFN5bmMsXG4gIGxvYWRSZWNvcmRzLFxuICBsb2FkU2F2ZWRMYW5nU3luYyxcbiAgbG9hZFNhdmVkT3V0Zml0U3luYyxcbiAgbG9hZFNhdmVkUGxheWVyTmFtZVN5bmMsXG4gIHB1bHNlSGFwdGljLFxuICByZWdpc3RlckF1dG9TYXZlLFxuICBzYXZlQ2hhbGxlbmdlc1N5bmMsXG4gIHNhdmVMYW5nU3luYyxcbiAgc2F2ZUxlYWRlcmJvYXJkU3luYyxcbiAgc2F2ZU91dGZpdFN5bmMsXG4gIHNhdmVQbGF5ZXJOYW1lU3luYyxcbiAgc2F2ZVJlY29yZHMsXG4gIHR5cGUgUGVyc2lzdGVkUmVjb3Jkcyxcbn0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBBdWRpb01hbmFnZXIgfSBmcm9tICcuL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHtcbiAgZ2V0VG9kYXlEYXRlS2V5LFxuICBNaWRuaWdodENoYWxsZW5nZU1hbmFnZXIsXG4gIHR5cGUgQ2hhbGxlbmdlRGVmaW5pdGlvbixcbn0gZnJvbSAnLi9zeXN0ZW1zL2NoYWxsZW5nZXMnO1xuaW1wb3J0IHsgSW5wdXRDb250cm9sbGVyIH0gZnJvbSAnLi9zeXN0ZW1zL2lucHV0JztcbmltcG9ydCB7XG4gIHF1YWxpZmllc0ZvckxlYWRlcmJvYXJkLFxuICBzYW5pdGl6ZUFyY2FkZUhhbmRsZSxcbiAgdXBzZXJ0TGVhZGVyYm9hcmRSdW4sXG4gIHR5cGUgTGVhZGVyYm9hcmRFbnRyeSxcbn0gZnJvbSAnLi9zeXN0ZW1zL2xlYWRlcmJvYXJkJztcbmltcG9ydCB7IE5pZ2h0QXRtb3NwaGVyZSwgdHlwZSBBdG1vc3BoZXJlU3RlcFJlc3VsdCB9IGZyb20gJy4vd29ybGQvYXRtb3NwaGVyZSc7XG5pbXBvcnQgeyBMaXZpbmdDaXR5U3RyZWV0IH0gZnJvbSAnLi93b3JsZC9jaXR5U3RyZWV0JztcbmltcG9ydCB7IERJU1RSSUNUUywgZ2V0RGlzdHJpY3RGb3JEaXN0YW5jZSwgdHlwZSBEaXN0cmljdElkIH0gZnJvbSAnLi93b3JsZC9kaXN0cmljdHMnO1xuaW1wb3J0IHsgaXNWYWxpZE91dGZpdElkLCBPVVRGSVRTLCB0eXBlIE91dGZpdElkIH0gZnJvbSAnLi93b3JsZC9vdXRmaXRzJztcbmltcG9ydCB7IGdldERpckJhc2lzLCBSb29mdG9wTWFuYWdlciwgdHlwZSBSb29mdG9wU2VnbWVudCwgdHlwZSBXYWxsUnVuUGFuZWwgfSBmcm9tICcuL3dvcmxkL3Jvb2Z0b3BzJztcbmltcG9ydCB7IEFuaW1lUnVubmVyIH0gZnJvbSAnLi93b3JsZC9ydW5uZXInO1xuXG5jb25zdCBCQVNFX1NQRUVEID0gMTUuNTtcbmNvbnN0IE1BWF9TUEVFRCA9IDI3LjU7XG5jb25zdCBHUkFWSVRZID0gLTMwLjU7XG5jb25zdCBKVU1QX1ZFTE9DSVRZID0gMTIuNjtcbmNvbnN0IERPVUJMRV9EQVNIX1ZZID0gMTAuNjtcbmNvbnN0IERPVUJMRV9EQVNIX0JPT1NUID0gNy41O1xuY29uc3QgREFTSF9DT1NUX01PTUVOVFVNID0gMjI7XG5jb25zdCBDT01CT19XSU5ET1cgPSA0LjI7XG5cbi8vIFRvZ2dsZWFibGUgRm9jdXMgTW9kZSAoUSBrZXkpOiBkcmFpbnMgc3RhciBlbmVyZ3kgZ3JhZHVhbGx5IHdoaWxlIGFjdGl2ZSwgdG9nZ2xlIG9mZiBhbnl0aW1lIHRvIHNhdmUgcmVtYWluaW5nIGVuZXJneVxuY29uc3QgRk9DVVNfTUlOX0FDVElWQVRFID0gMjtcbmNvbnN0IEZPQ1VTX0RSQUlOX1BFUl9TRUMgPSAxNTtcbmNvbnN0IEZPQ1VTX1RJTUVfU0NBTEUgPSAwLjQyO1xuXG5jb25zdCBNQUdORVRfQ09TVCA9IDIwO1xuY29uc3QgTUFHTkVUX0RVUkFUSU9OID0gNS41O1xuY29uc3QgTUFHTkVUX0NPT0xET1dOID0gNi4wO1xuXG4vLyBDb2xsZWN0aWJsZSBXaW5nIE9yYiAoS2FuYXQgS1x1MDBGQ3Jlc2kpOiBleHRlbmRzIGFpci10aW1lIHZpYSBsb3ctZ3Jhdml0eSBnbGlkaW5nICsgZXh0cmEgYWlyLWJvb3N0IGNoYXJnZXNcbmNvbnN0IEdMSURFX09SQl9EVVJBVElPTiA9IDguNTtcbmNvbnN0IEdMSURFX01BWF9EVVJBVElPTiA9IDE0LjA7XG5jb25zdCBBSVJfQk9PU1RfTUFYX0NIQVJHRVMgPSAzO1xuXG5jbGFzcyBOZW9uUm9vZnRvcEdhbWUge1xuICBwcml2YXRlIHJlYWRvbmx5IGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXI7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2NlbmU6IFRIUkVFLlNjZW5lO1xuICBwcml2YXRlIHJlYWRvbmx5IGNhbWVyYTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmE7XG4gIHByaXZhdGUgcmVhZG9ubHkgY29tcG9zZXI6IEVmZmVjdENvbXBvc2VyO1xuICBwcml2YXRlIHJlYWRvbmx5IGJsb29tUGFzczogVW5yZWFsQmxvb21QYXNzO1xuICBwcml2YXRlIHJlYWRvbmx5IGhlbWlMaWdodDogVEhSRUUuSGVtaXNwaGVyZUxpZ2h0O1xuICBwcml2YXRlIHJlYWRvbmx5IG1vb25MaWdodDogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcbiAgcHJpdmF0ZSByZWFkb25seSBuZW9uRmlsbDogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcbiAgcHJpdmF0ZSByZWFkb25seSB0bXBDb2xvciA9IG5ldyBUSFJFRS5Db2xvcigpO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgdGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcbiAgcHJpdmF0ZSByZWFkb25seSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIHJlYWRvbmx5IGlucHV0OiBJbnB1dENvbnRyb2xsZXI7XG5cbiAgcHJpdmF0ZSBhdG1vc3BoZXJlITogTmlnaHRBdG1vc3BoZXJlO1xuICBwcml2YXRlIGNpdHlTdHJlZXQhOiBMaXZpbmdDaXR5U3RyZWV0O1xuICBwcml2YXRlIHJvb2Z0b3BzITogUm9vZnRvcE1hbmFnZXI7XG4gIHByaXZhdGUgcnVubmVyITogQW5pbWVSdW5uZXI7XG5cbiAgLy8gU3BhcmsgcGFydGljbGUgcG9vbCBmb3Igc2hhcmQgcGlja3VwcywgY29ybmVyIGNhcnZlcyAmIHdldCBzcGxhc2hlc1xuICBwcml2YXRlIHJlYWRvbmx5IHNwYXJrUG9vbDogeyBtZXNoOiBUSFJFRS5NZXNoOyB2ZWw6IFRIUkVFLlZlY3RvcjM7IGxpZmU6IG51bWJlcjsgbWF4TGlmZTogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIC8vIExvY2FsaXphdGlvbiwgb3V0Zml0ICYgZGlzdHJpY3Qgc3RhdGVcbiAgcHJpdmF0ZSBsYW5nOiBMYW5nID0gbG9hZFNhdmVkTGFuZ1N5bmMoKTtcbiAgcHJpdmF0ZSBvdXRmaXQ6IE91dGZpdElkID0gbG9hZFNhdmVkT3V0Zml0U3luYygpO1xuICBwcml2YXRlIGN1cnJlbnREaXN0cmljdDogRGlzdHJpY3RJZCA9ICdkb3dudG93bic7XG4gIHByaXZhdGUgZGlzdHJpY3RNYW51YWxPdmVycmlkZSA9IGZhbHNlO1xuICBwcml2YXRlIGRpc3RyaWN0QmFubmVyVGltZXIgPSAwO1xuICBwcml2YXRlIHJhaW5JbnRlbnNpdHkgPSAwLjQyO1xuICBwcml2YXRlIHdlYXRoZXJQaGFzZTogV2VhdGhlclBoYXNlID0gJ2RyaXp6bGUnO1xuICBwcml2YXRlIGxpZ2h0bmluZ0ZsYXNoID0gMDtcbiAgcHJpdmF0ZSBsYXN0Q2FsbG91dEtleTogQ2FsbG91dEtleSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RDYWxsb3V0U3VmZml4ID0gJyc7XG4gIHByaXZhdGUgZmFpbFJlYXNvbktleTogRmFpbFJlYXNvbktleSB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFNpbXVsYXRpb24gc3RhdGVcbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHNpbVRpbWUgPSAwO1xuICBwcml2YXRlIHJ1blRpbWUgPSAwO1xuXG4gIHByaXZhdGUgcHggPSAwO1xuICBwcml2YXRlIHB5ID0gMDtcbiAgcHJpdmF0ZSBweiA9IDA7XG4gIHByaXZhdGUgdnggPSAwOyAvLyBsYXRlcmFsIHZlbG9jaXR5IGFsb25nIGN1cnJlbnQgaGVhZGluZydzIHJpZ2h0IGF4aXNcbiAgcHJpdmF0ZSB2eSA9IDA7XG4gIHByaXZhdGUgc3BlZWQgPSBCQVNFX1NQRUVEO1xuICBwcml2YXRlIGdyb3VuZGVkID0gdHJ1ZTtcbiAgcHJpdmF0ZSBjdXJyZW50U2VnOiBSb29mdG9wU2VnbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFjdGlvbjogUnVubmVyQWN0aW9uID0gJ2lkbGUnO1xuXG4gIC8vIER5bmFtaWMgOTAtZGVncmVlIGhlYWRpbmcgJiBza2F0ZS1zdHlsZSBjYXJ2aW5nIHN0YXRlXG4gIHByaXZhdGUgZGlySW5kZXggPSAwOyAvLyAwOiAtWiwgMTogK1gsIDI6ICtaLCAzOiAtWFxuICBwcml2YXRlIHRhcmdldFlhdyA9IDA7XG4gIHByaXZhdGUgY3VycmVudFlhdyA9IDA7XG4gIHByaXZhdGUgY2FydmVMZWFuID0gMDtcbiAgcHJpdmF0ZSBjYW1lcmFSb2xsID0gMDtcbiAgcHJpdmF0ZSBhY3RpdmVUdXJuT3B0aW9uczogVHVybk9wdGlvbnMgPSAnbm9uZSc7XG4gIHByaXZhdGUgYWN0aXZlVHVyblNlZzogUm9vZnRvcFNlZ21lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkaXN0YW5jZUZsb2F0ID0gMDtcblxuICBwcml2YXRlIHNsaWRlVGltZXIgPSAwO1xuICBwcml2YXRlIHNsaWRlQnVmZmVyVGltZXIgPSAwO1xuICBwcml2YXRlIGRhc2hUaW1lciA9IDA7XG4gIHByaXZhdGUgd2V0Qm9vc3RUaW1lciA9IDA7XG4gIHByaXZhdGUgd2V0RHJpZnREaXIgPSAwO1xuICBwcml2YXRlIGNveW90ZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSB1c2VkRG91YmxlRGFzaCA9IGZhbHNlO1xuICBwcml2YXRlIHdhbGxSdW5TaWRlOiAnbGVmdCcgfCAncmlnaHQnIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgd2FsbERldGFjaENvb2xkb3duID0gMDtcblxuICAvLyBXaW5nIE9yYiBmbGlnaHQtZXh0ZW5zaW9uIHN0YXRlXG4gIHByaXZhdGUgZ2xpZGVUaW1lciA9IDA7XG4gIHByaXZhdGUgYWlyQm9vc3RDaGFyZ2VzID0gMDtcbiAgcHJpdmF0ZSB3aW5nT3Jic0NvbGxlY3RlZCA9IDA7XG4gIHByaXZhdGUgaXNHbGlkaW5nID0gZmFsc2U7XG5cbiAgLy8gUGFya291ciBza2lsbHMgKFE6IFRvZ2dsZWFibGUgT2RhayBNb2R1LCBFOiBZXHUwMTMxbGRcdTAxMzF6IE1cdTAxMzFrbmF0XHUwMTMxc1x1MDEzMSlcbiAgcHJpdmF0ZSBmb2N1c0FjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIG1hZ25ldFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBtYWduZXRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgdGltZVNjYWxlID0gMS4wO1xuXG4gIC8vIFBhcmtvdXIgc3R5bGUgY29tYm8gbXVsdGlwbGllclxuICBwcml2YXRlIHBhcmtvdXJDb21ibyA9IDA7XG4gIHByaXZhdGUgY29tYm9NdWx0aXBsaWVyID0gMTtcbiAgcHJpdmF0ZSBjb21ib1RpbWVyID0gMDtcblxuICAvLyBQZXJzb25hbCBCZXN0IG1pbGVzdG9uZSB0cmFja2luZ1xuICBwcml2YXRlIHJ1blN0YXJ0QmVzdERpc3RhbmNlID0gMDtcbiAgcHJpdmF0ZSBydW5TdGFydEJlc3RTaGFyZHMgPSAwO1xuICBwcml2YXRlIHJlY29yZEdhdGVTcGF3bmVkID0gZmFsc2U7XG4gIHByaXZhdGUgcmVjb3JkQmVhdGVuVGhpc1J1biA9IGZhbHNlO1xuXG4gIHByaXZhdGUgZGlzdGFuY2UgPSAwO1xuICBwcml2YXRlIHNoYXJkcyA9IDA7XG4gIHByaXZhdGUgc2hhcmRDb21ibyA9IDA7XG4gIHByaXZhdGUgc2hhcmRDb21ib1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBtb21lbnR1bSA9IDUwOyAvLyBTdGFydCB3aXRoIGVub3VnaCBzdGFyIGVuZXJneSB0byB0cnkgZGFzaC9mb2N1cy9tYWduZXQgZWFybHlcbiAgcHJpdmF0ZSBmYWlsUmVhc29uID0gJyc7XG4gIHByaXZhdGUgZmFsbFNsb3dNb1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBmYWxsRnJvbUltcGFjdCA9IGZhbHNlO1xuICBwcml2YXRlIGNhbWVyYVNoYWtlID0gMDtcbiAgcHJpdmF0ZSBjYW1lcmFGb3ZQdW5jaCA9IDA7XG4gIHByaXZhdGUgY2FtZXJhRGlwWSA9IDA7XG4gIHByaXZhdGUgc3BlZWRMaW5lc0ludGVuc2l0eSA9IDA7XG4gIHByaXZhdGUgY2hyb21hUHVsc2UgPSAwO1xuICBwcml2YXRlIG5lYXJNaXNzT2JzdGFjbGVzID0gbmV3IFdlYWtTZXQ8b2JqZWN0PigpO1xuICBwcml2YXRlIG5lYXJNaXNzQ291bnQgPSAwO1xuICBwcml2YXRlIG1heENvbWJvVGhpc1J1biA9IDE7XG5cbiAgLy8gTWlkbmlnaHQgQ2hhbGxlbmdlcyAmIEFyY2FkZSBMZWFkZXJib2FyZCBzdGF0ZVxuICBwcml2YXRlIHJlYWRvbmx5IGNoYWxsZW5nZXMgPSBuZXcgTWlkbmlnaHRDaGFsbGVuZ2VNYW5hZ2VyKGxvYWRDaGFsbGVuZ2VzU3luYygpKTtcbiAgcHJpdmF0ZSBjaGFsbGVuZ2VUb2FzdFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBjaGFsbGVuZ2VUb2FzdFF1ZXVlOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10gPSBbXTtcbiAgcHJpdmF0ZSBsYXN0Q2hhbGxlbmdlc1NpZ25hdHVyZSA9ICcnO1xuXG4gIHByaXZhdGUgbGVhZGVyYm9hcmQ6IExlYWRlcmJvYXJkRW50cnlbXSA9IGxvYWRMZWFkZXJib2FyZFN5bmMoKTtcbiAgcHJpdmF0ZSBwbGF5ZXJOYW1lID0gbG9hZFNhdmVkUGxheWVyTmFtZVN5bmMoKTtcbiAgcHJpdmF0ZSBsZWFkZXJib2FyZE9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0UnVuRW50cnlJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcGVuZGluZ1J1blJhbmsgPSAtMTtcblxuICBwcml2YXRlIHJlY29yZHM6IFBlcnNpc3RlZFJlY29yZHMgPSB7XG4gICAgYmVzdERpc3RhbmNlOiAwLFxuICAgIGJlc3RTaGFyZHM6IDAsXG4gICAgdG90YWxTaGFyZHM6IDAsXG4gICAgbXV0ZWQ6IGZhbHNlLFxuICAgIGxhbmc6IHRoaXMubGFuZyxcbiAgICBvdXRmaXQ6IHRoaXMub3V0Zml0LFxuICAgIHBsYXllck5hbWU6IHRoaXMucGxheWVyTmFtZSxcbiAgICBjaGFsbGVuZ2VzOiB0aGlzLmNoYWxsZW5nZXMuc2VyaWFsaXplKCksXG4gICAgbGVhZGVyYm9hcmQ6IHRoaXMubGVhZGVyYm9hcmQsXG4gIH07XG4gIHByaXZhdGUgY2FsbG91dFRpbWVyID0gMDtcbiAgcHJpdmF0ZSByYWZJZCA9IDA7XG4gIHByaXZhdGUgYXNzZXRzUmVhZHkgPSBmYWxzZTtcblxuICAvLyBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIHJlYWRvbmx5IGxpZ2h0bmluZ092ZXJsYXlFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsaWdodG5pbmctb3ZlcmxheScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBzcGVlZExpbmVzT3ZlcmxheUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NwZWVkLWxpbmVzLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2hyb21hRWRnZU92ZXJsYXlFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaHJvbWEtZWRnZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGZvY3VzVmlnbmV0dGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb2N1cy12aWduZXR0ZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZUtpY2tlckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWtpY2tlcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZU1haW5FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tYWluJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHRpdGxlTGJCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbGVhZGVyYm9hcmQtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgdGl0bGVMYkxhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbGItbGFiZWwnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgdGl0bGVDaGFsbGVuZ2VzQ2FyZEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWNoYWxsZW5nZXMtY2FyZCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZUNoYWxsZW5nZXNUaXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWNoYWxsZW5nZXMtdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2hhbGxlbmdlc1JlZnJlc2hCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhbGxlbmdlcy1yZWZyZXNoLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHRpdGxlQ2hhbGxlbmdlc0xpc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1jaGFsbGVuZ2VzLWxpc3QnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbW9ub2xvZ3VlVGV4dEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vbm9sb2d1ZS10ZXh0JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IG91dGZpdExhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3V0Zml0LWxhYmVsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IG91dGZpdENoaXBzID0gQXJyYXkuZnJvbShcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLm91dGZpdC1jaGlwJylcbiAgKTtcbiAgcHJpdmF0ZSByZWFkb25seSBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGFydC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZUNvbnRyb2xzTm90ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1jb250cm9scy1ub3RlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGxhbmdCdG5UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYW5nLWJ0bi10aXRsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGxhbmdCdG5IdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGFuZy1idG4taHVkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgbGFuZ0J0bkdvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhbmctYnRuLWdvJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZERpc3RMYWJlbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kaXN0YW5jZS1sYWJlbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWREaXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRpc3RhbmNlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEJlc3RMYWJlbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1iZXN0LWxhYmVsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEJlc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYmVzdCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRDb21ib1BpbGxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY29tYm8tcGlsbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRDb21ib0xhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvbWJvLWxhYmVsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZENvbWJvVmFsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvbWJvLXZhbHVlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZENvbWJvQmFyRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvbWJvLWJhcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRGbGlnaHRQaWxsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWZsaWdodC1waWxsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEZsaWdodExhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWZsaWdodC1sYWJlbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRGbGlnaHRWYWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZmxpZ2h0LXZhbHVlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEZsaWdodEJhckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mbGlnaHQtYmFyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFNoYXJkc0xhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNoYXJkcy1sYWJlbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRTaGFyZHNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2hhcmRzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZENoYWxsZW5nZXNIZWFkZXJFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2hhbGxlbmdlcy1oZWFkZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkQ2hhbGxlbmdlc1Jvd3NFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2hhbGxlbmdlcy1yb3dzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGNoYWxsZW5nZVRvYXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhbGxlbmdlLXRvYXN0JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGNoYWxsZW5nZVRvYXN0VGFnRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhbGxlbmdlLXRvYXN0LXRhZycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBjaGFsbGVuZ2VUb2FzdE5hbWVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFsbGVuZ2UtdG9hc3QtbmFtZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBjaGFsbGVuZ2VUb2FzdFJld2FyZEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYWxsZW5nZS10b2FzdC1yZXdhcmQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGF1c2VCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGF1c2UtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgbXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtdXRlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHBhdXNlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYXVzZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHBhdXNlVGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYXVzZS10aXRsZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBwYXVzZUNoYWxsZW5nZXNUaXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhdXNlLWNoYWxsZW5nZXMtdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGF1c2VDaGFsbGVuZ2VzTGlzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhdXNlLWNoYWxsZW5nZXMtbGlzdCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSByZXN1bWVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzdW1lLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHBhdXNlUmVzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYXVzZS1yZXN0YXJ0LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGRpc3RyaWN0QmFubmVyRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzdHJpY3QtYmFubmVyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGRpc3RyaWN0Wm9uZVRhZ0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3RyaWN0LXpvbmUtdGFnJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGRpc3RyaWN0Wm9uZU5hbWVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXN0cmljdC16b25lLW5hbWUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2FsbG91dEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbGxvdXQtYmFubmVyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHR1cm5JbmRpY2F0b3JFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXJuLWluZGljYXRvcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBjb250cm9sc0hpbnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250cm9scy1oaW50JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IG1vbWVudHVtVGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb21lbnR1bS10aXRsZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBtb21lbnR1bUZpbGxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb21lbnR1bS1maWxsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGRhc2hTdGF0dXNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYXNoLXN0YXR1cycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBza2lsbEZvY3VzQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NraWxsLWZvY3VzLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHNraWxsRm9jdXNOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NraWxsLWZvY3VzLW5hbWUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2tpbGxGb2N1c01ldGEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2tpbGwtZm9jdXMtbWV0YScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBza2lsbEZvY3VzQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NraWxsLWZvY3VzLWJhcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBza2lsbE1hZ25ldEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdza2lsbC1tYWduZXQtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2tpbGxNYWduZXROYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NraWxsLW1hZ25ldC1uYW1lJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHNraWxsTWFnbmV0TWV0YSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdza2lsbC1tYWduZXQtbWV0YScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBza2lsbE1hZ25ldEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdza2lsbC1tYWduZXQtYmFyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGdhbWVvdmVyT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGdvTmV3UmVjb3JkRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tbmV3LXJlY29yZCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnb1RpdGxlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29SZWFzb25FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1yZWFzb24nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29EaXN0TGFiZWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1kaXN0YW5jZS1sYWJlbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnb0Rpc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1kaXN0YW5jZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnb0Jlc3RMYWJlbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWJlc3QtbGFiZWwnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29CZXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tYmVzdCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnb1NoYXJkc0xhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc2hhcmRzLWxhYmVsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGdvU2hhcmRzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc2hhcmRzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGdvQ29tcGFyaXNvbkVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWNvbXBhcmlzb24nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29MYkVudHJ5RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tbGItZW50cnknKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29MYlByb21wdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWxiLXByb21wdCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnb0xiTmFtZUlucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWxiLW5hbWUnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGdvTGJTYXZlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWxiLXNhdmUtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29MYlNhdmVkRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tbGItc2F2ZWQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ29MYkJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1sZWFkZXJib2FyZC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBnb0xiTGFiZWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1sYi1sYWJlbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSByZXRyeUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXRyeS1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBsZWFkZXJib2FyZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVhZGVyYm9hcmQtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBsYk1vZGFsVGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYi1tb2RhbC10aXRsZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBsYk1vZGFsU3VidGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYi1tb2RhbC1zdWJ0aXRsZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBsYkNvbFJhbmtFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYi1jb2wtcmFuaycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBsYkNvbFJ1bm5lckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xiLWNvbC1ydW5uZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbGJDb2xEaXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGItY29sLWRpc3QnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbGJDb2xTaGFyZHNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYi1jb2wtc2hhcmRzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGxiQ29sQ29tYm9FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYi1jb2wtY29tYm8nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbGJUYm9keUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xiLXRib2R5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGxiQ2xvc2VYQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xiLWNsb3NlLXgnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBsYkNsb3NlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xiLWNsb3NlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgc3RhdGVTbmFwc2hvdDogR2FtZVN0YXRlU25hcHNob3Q7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5jYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcblxuICAgIHRoaXMucmVuZGVyZXIgPSBuZXcgVEhSRUUuV2ViR0xSZW5kZXJlcih7XG4gICAgICBjYW52YXM6IHRoaXMuY2FudmFzLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgcG93ZXJQcmVmZXJlbmNlOiAnaGlnaC1wZXJmb3JtYW5jZScsXG4gICAgfSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpKTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFNpemUod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCwgZmFsc2UpO1xuICAgIHRoaXMucmVuZGVyZXIub3V0cHV0Q29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4xODtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gICAgdGhpcy5zY2VuZSA9IG5ldyBUSFJFRS5TY2VuZSgpO1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoXG4gICAgICA2MixcbiAgICAgIHdpbmRvdy5pbm5lcldpZHRoIC8gTWF0aC5tYXgoMSwgd2luZG93LmlubmVySGVpZ2h0KSxcbiAgICAgIDAuMSxcbiAgICAgIDQ0MFxuICAgICk7XG5cbiAgICAvLyBQb3N0LXByb2Nlc3NpbmcgcGlwZWxpbmUgKFJlbmRlclBhc3MgLT4gVW5yZWFsQmxvb21QYXNzIC0+IE91dHB1dFBhc3MpXG4gICAgdGhpcy5jb21wb3NlciA9IG5ldyBFZmZlY3RDb21wb3Nlcih0aGlzLnJlbmRlcmVyKTtcbiAgICB0aGlzLmNvbXBvc2VyLmFkZFBhc3MobmV3IFJlbmRlclBhc3ModGhpcy5zY2VuZSwgdGhpcy5jYW1lcmEpKTtcbiAgICB0aGlzLmJsb29tUGFzcyA9IG5ldyBVbnJlYWxCbG9vbVBhc3MoXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMih3aW5kb3cuaW5uZXJXaWR0aCwgd2luZG93LmlubmVySGVpZ2h0KSxcbiAgICAgIDAuNDgsXG4gICAgICAwLjQyLFxuICAgICAgMC43MlxuICAgICk7XG4gICAgdGhpcy5jb21wb3Nlci5hZGRQYXNzKHRoaXMuYmxvb21QYXNzKTtcbiAgICB0aGlzLmNvbXBvc2VyLmFkZFBhc3MobmV3IE91dHB1dFBhc3MoKSk7XG5cbiAgICAvLyBOaWdodC10aW1lIHBoeXNpY2FsIGxpZ2h0aW5nOiBzdHJvbmcgaGVtaXNwaGVyZSBmaWxsICsgY29vbCBtb29ubGlnaHQgc2hhZG93IGNhc3RlclxuICAgIHRoaXMuaGVtaUxpZ2h0ID0gbmV3IFRIUkVFLkhlbWlzcGhlcmVMaWdodCgweDg4YmNmZiwgMHgxNjI0NDcsIDEuNTUpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuaGVtaUxpZ2h0KTtcblxuICAgIHRoaXMubW9vbkxpZ2h0ID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoMHhjZmU4ZmYsIDIuOCk7XG4gICAgdGhpcy5tb29uTGlnaHQucG9zaXRpb24uc2V0KDE2LCAyNiwgLTE0KTtcbiAgICB0aGlzLm1vb25MaWdodC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLm1vb25MaWdodC5zaGFkb3cubWFwU2l6ZS5zZXQoMTAyNCwgMTAyNCk7XG4gICAgdGhpcy5tb29uTGlnaHQuc2hhZG93LmNhbWVyYS5uZWFyID0gMjtcbiAgICB0aGlzLm1vb25MaWdodC5zaGFkb3cuY2FtZXJhLmZhciA9IDcwO1xuICAgIGNvbnN0IGQgPSAyMjtcbiAgICB0aGlzLm1vb25MaWdodC5zaGFkb3cuY2FtZXJhLmxlZnQgPSAtZDtcbiAgICB0aGlzLm1vb25MaWdodC5zaGFkb3cuY2FtZXJhLnJpZ2h0ID0gZDtcbiAgICB0aGlzLm1vb25MaWdodC5zaGFkb3cuY2FtZXJhLnRvcCA9IGQ7XG4gICAgdGhpcy5tb29uTGlnaHQuc2hhZG93LmNhbWVyYS5ib3R0b20gPSAtZDtcbiAgICB0aGlzLm1vb25MaWdodC5zaGFkb3cuYmlhcyA9IC0wLjAwMDU7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5tb29uTGlnaHQpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMubW9vbkxpZ2h0LnRhcmdldCk7XG5cbiAgICAvLyBTdWJ0bGUgY2l0eS1nbG93IHJpbSBsaWdodCAodGludHMgc21vb3RobHkgcGVyIGNpdHkgZGlzdHJpY3QhKVxuICAgIHRoaXMubmVvbkZpbGwgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgweGZmNTJiOCwgMC43NSk7XG4gICAgdGhpcy5uZW9uRmlsbC5wb3NpdGlvbi5zZXQoLTE4LCA2LCAxMCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5uZW9uRmlsbCk7XG5cbiAgICB0aGlzLmF1ZGlvID0gbmV3IEF1ZGlvTWFuYWdlcihmYWxzZSk7XG4gICAgdGhpcy5pbnB1dCA9IG5ldyBJbnB1dENvbnRyb2xsZXIoXG4gICAgICB0aGlzLmNhbnZhcyxcbiAgICAgICgpID0+IHRoaXMuYXVkaW8udW5sb2NrKCksXG4gICAgICAoaXNUb3VjaCkgPT4ge1xuICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC50b2dnbGUoJ3RvdWNoLW1vZGUnLCBpc1RvdWNoKTtcbiAgICAgICAgdGhpcy5hcHBseUxhbmd1YWdlKCk7XG4gICAgICB9XG4gICAgKTtcbiAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC50b2dnbGUoJ3RvdWNoLW1vZGUnLCB0aGlzLmlucHV0LmlzVG91Y2hNb2RlKCkpO1xuXG4gICAgdGhpcy5zdGF0ZVNuYXBzaG90ID0ge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgbGFuZzogdGhpcy5sYW5nLFxuICAgICAgb3V0Zml0OiB0aGlzLm91dGZpdCxcbiAgICAgIGRpc3RyaWN0OiB0aGlzLmN1cnJlbnREaXN0cmljdCxcbiAgICAgIHdlYXRoZXJQaGFzZTogdGhpcy53ZWF0aGVyUGhhc2UsXG4gICAgICByYWluSW50ZW5zaXR5OiB0aGlzLnJhaW5JbnRlbnNpdHksXG4gICAgICBsaWdodG5pbmdGbGFzaDogMCxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgYmVzdERpc3RhbmNlOiAwLFxuICAgICAgYmVzdFNoYXJkczogMCxcbiAgICAgIG5ld1JlY29yZDogZmFsc2UsXG4gICAgICBzaGFyZHM6IDAsXG4gICAgICBjb21ibzogMCxcbiAgICAgIGNvbWJvTXVsdGlwbGllcjogMSxcbiAgICAgIHdpbmdPcmJzOiAwLFxuICAgICAgZ2xpZGVUaW1lcjogMCxcbiAgICAgIGFpckJvb3N0Q2hhcmdlczogMCxcbiAgICAgIG1vbWVudHVtOiB0aGlzLm1vbWVudHVtLFxuICAgICAgZGFzaFJlYWR5OiB0cnVlLFxuICAgICAgZm9jdXNBY3RpdmU6IGZhbHNlLFxuICAgICAgZm9jdXNUaW1lcjogMCxcbiAgICAgIGZvY3VzQ29vbGRvd246IDAsXG4gICAgICBtYWduZXRBY3RpdmU6IGZhbHNlLFxuICAgICAgbWFnbmV0VGltZXI6IDAsXG4gICAgICBtYWduZXRDb29sZG93bjogMCxcbiAgICAgIHRpbWVTY2FsZTogMSxcbiAgICAgIGhlYWRpbmc6IDAsXG4gICAgICB5YXc6IDAsXG4gICAgICB0dXJuT3B0aW9uczogJ25vbmUnLFxuICAgICAgY2FtZXJhRm92OiA2MixcbiAgICAgIGNhbWVyYVJvbGw6IDAsXG4gICAgICBjYW1lcmFTaGFrZTogMCxcbiAgICAgIHNwZWVkTGluZXNJbnRlbnNpdHk6IDAsXG4gICAgICBjaHJvbWFQdWxzZTogMCxcbiAgICAgIG5lYXJNaXNzZXM6IDAsXG4gICAgICBjaGFsbGVuZ2VzQ29tcGxldGVkOiB0aGlzLmNoYWxsZW5nZXMuZ2V0Q29tcGxldGVkQ291bnQoKSxcbiAgICAgIGxlYWRlcmJvYXJkQ291bnQ6IHRoaXMubGVhZGVyYm9hcmQubGVuZ3RoLFxuICAgICAgbGVhZGVyYm9hcmRPcGVuOiBmYWxzZSxcbiAgICAgIGxpdmVzOiAxLFxuICAgICAgZmFpbFJlYXNvbjogJycsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogMCxcbiAgICAgICAgeTogMCxcbiAgICAgICAgejogMCxcbiAgICAgICAgdng6IDAsXG4gICAgICAgIHZ5OiAwLFxuICAgICAgICBzcGVlZDogQkFTRV9TUEVFRCxcbiAgICAgICAgYWN0aW9uOiAnaWRsZScsXG4gICAgICAgIGdyb3VuZGVkOiB0cnVlLFxuICAgICAgICBnbGlkaW5nOiBmYWxzZSxcbiAgICAgICAgZGFzaFJlYWR5OiB0cnVlLFxuICAgICAgICBvbldldFpvbmU6IGZhbHNlLFxuICAgICAgfSxcbiAgICB9O1xuXG4gICAgdGhpcy5hcHBseUxhbmd1YWdlKCk7XG4gICAgdGhpcy51cGRhdGVPdXRmaXRDaGlwc1VpKCk7XG4gICAgdGhpcy5yZW5kZXJDaGFsbGVuZ2VzVWkodHJ1ZSk7XG4gICAgdGhpcy5yZW5kZXJMZWFkZXJib2FyZFVpKCk7XG4gICAgdGhpcy5pbml0U3BhcmtQb29sKCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5oYW5kbGVSZXNpemUoKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG4gICAgdGhpcy5ib290KCk7XG4gIH1cblxuICBwcml2YXRlIGFkZENhbWVyYVB1bmNoKHNoYWtlOiBudW1iZXIsIGZvdlB1bmNoOiBudW1iZXIsIGNocm9tYSA9IDAsIGRpcFkgPSAwKTogdm9pZCB7XG4gICAgY29uc3Qgc2NhbGUgPSB0aGlzLmZvY3VzQWN0aXZlID8gMC42NSA6IDEuMDtcbiAgICB0aGlzLmNhbWVyYVNoYWtlID0gTWF0aC5taW4oMC40NSwgTWF0aC5tYXgodGhpcy5jYW1lcmFTaGFrZSwgc2hha2UgKiBzY2FsZSkpO1xuICAgIHRoaXMuY2FtZXJhRm92UHVuY2ggPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoXG4gICAgICB0aGlzLmNhbWVyYUZvdlB1bmNoICsgZm92UHVuY2ggKiBzY2FsZSxcbiAgICAgIC00LjUsXG4gICAgICAxMC41XG4gICAgKTtcbiAgICB0aGlzLmNocm9tYVB1bHNlID0gTWF0aC5taW4oMS4wLCBNYXRoLm1heCh0aGlzLmNocm9tYVB1bHNlLCBjaHJvbWEgKiBzY2FsZSkpO1xuICAgIGlmIChkaXBZICE9PSAwKSB7XG4gICAgICB0aGlzLmNhbWVyYURpcFkgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAodGhpcy5jYW1lcmFEaXBZICsgZGlwWSAqIHNjYWxlLCAtMC41NSwgMC4zKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlc2V0Q2FtZXJhRngoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFTaGFrZSA9IDA7XG4gICAgdGhpcy5jYW1lcmFGb3ZQdW5jaCA9IDA7XG4gICAgdGhpcy5jYW1lcmFEaXBZID0gMDtcbiAgICB0aGlzLnNwZWVkTGluZXNJbnRlbnNpdHkgPSAwO1xuICAgIHRoaXMuY2hyb21hUHVsc2UgPSAwO1xuICAgIHRoaXMuc3BlZWRMaW5lc092ZXJsYXlFbC5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICAgIHRoaXMuY2hyb21hRWRnZU92ZXJsYXlFbC5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJOZWFyTWlzcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMubmVhck1pc3NDb3VudCsrO1xuICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyA2KTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlOZWFyTWlzcygpO1xuICAgIHRoaXMuYWRkQ2FtZXJhUHVuY2goMC4xMiwgNC40LCAwLjQ0KTtcbiAgICB0aGlzLnNwYXduU3BhcmtzKHRoaXMucHgsIHRoaXMucHkgKyAwLjksIHRoaXMucHosIDEwLCAweGZmNjJkNik7XG4gICAgdGhpcy5yZWdpc3RlclBhcmtvdXJNb3ZlKCduZWFyX21pc3MnKTtcbiAgICB0aGlzLmhhbmRsZUNoYWxsZW5nZVByb2dyZXNzKHRoaXMuY2hhbGxlbmdlcy5yZWNvcmROZWFyTWlzcygpKTtcbiAgICBwdWxzZUhhcHRpYygxNCk7XG4gIH1cblxuICBwdWJsaWMgcm90YXRlQ2hhbGxlbmdlcygpOiB2b2lkIHtcbiAgICB0aGlzLmNoYWxsZW5nZXMucm90YXRlU2V0KCk7XG4gICAgdGhpcy5yZWNvcmRzLmNoYWxsZW5nZXMgPSB0aGlzLmNoYWxsZW5nZXMuc2VyaWFsaXplKCk7XG4gICAgc2F2ZUNoYWxsZW5nZXNTeW5jKHRoaXMucmVjb3Jkcy5jaGFsbGVuZ2VzKTtcbiAgICBzYXZlUmVjb3Jkcyh0aGlzLnJlY29yZHMpO1xuICAgIHRoaXMucmVuZGVyQ2hhbGxlbmdlc1VpKHRydWUpO1xuICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQ2hhbGxlbmdlUHJvZ3Jlc3MoY29tcGxldGVkOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10pOiB2b2lkIHtcbiAgICBpZiAoY29tcGxldGVkLmxlbmd0aCA+IDApIHtcbiAgICAgIGZvciAoY29uc3QgY2ggb2YgY29tcGxldGVkKSB7XG4gICAgICAgIHRoaXMuc2hhcmRzICs9IGNoLnJld2FyZFNoYXJkcztcbiAgICAgICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArIDEyKTtcbiAgICAgICAgdGhpcy5jaGFsbGVuZ2VUb2FzdFF1ZXVlLnB1c2goY2gpO1xuICAgICAgfVxuICAgICAgdGhpcy5hdWRpby5wbGF5Q2hhbGxlbmdlQ29tcGxldGUoKTtcbiAgICAgIHRoaXMuYWRkQ2FtZXJhUHVuY2goMC4xLCAzLjYsIDAuNDgpO1xuICAgICAgdGhpcy5zcGF3blNwYXJrcyh0aGlzLnB4LCB0aGlzLnB5ICsgMS4yLCB0aGlzLnB6LCAxNiwgMHhmZmQ4NjYpO1xuICAgICAgcHVsc2VIYXB0aWMoMjQpO1xuICAgICAgdGhpcy5yZWNvcmRzLmNoYWxsZW5nZXMgPSB0aGlzLmNoYWxsZW5nZXMuc2VyaWFsaXplKCk7XG4gICAgICBzYXZlQ2hhbGxlbmdlc1N5bmModGhpcy5yZWNvcmRzLmNoYWxsZW5nZXMpO1xuICAgICAgc2F2ZVJlY29yZHModGhpcy5yZWNvcmRzKTtcbiAgICAgIGlmICh0aGlzLmNoYWxsZW5nZVRvYXN0VGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnNob3dOZXh0Q2hhbGxlbmdlVG9hc3QoKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5yZW5kZXJDaGFsbGVuZ2VzVWkoZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93TmV4dENoYWxsZW5nZVRvYXN0KCk6IHZvaWQge1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLmNoYWxsZW5nZVRvYXN0UXVldWUuc2hpZnQoKTtcbiAgICBpZiAoIW5leHQpIHtcbiAgICAgIHRoaXMuY2hhbGxlbmdlVG9hc3RFbC5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHRyID0gVFJBTlNMQVRJT05TW3RoaXMubGFuZ107XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdFRhZ0VsLnRleHRDb250ZW50ID0gdHIuY2hhbGxlbmdlc1RvYXN0VGFnO1xuICAgIHRoaXMuY2hhbGxlbmdlVG9hc3ROYW1lRWwudGV4dENvbnRlbnQgPSBuZXh0LnRpdGxlW3RoaXMubGFuZ107XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdFJld2FyZEVsLnRleHRDb250ZW50ID0gdHIuY2hhbGxlbmdlc1Jld2FyZChuZXh0LnJld2FyZFNoYXJkcyk7XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICB0aGlzLmNoYWxsZW5nZVRvYXN0VGltZXIgPSAzLjI7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNoYWxsZW5nZXNVaShmb3JjZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3Qgdmlld3MgPSB0aGlzLmNoYWxsZW5nZXMuZ2V0Vmlld3ModGhpcy5sYW5nKTtcbiAgICBjb25zdCBzaWcgPSBgJHt0aGlzLmxhbmd9fCR7dmlld3MubWFwKCh2KSA9PiBgJHt2LmlkfToke3YuY3VycmVudH06JHt2LmNvbXBsZXRlZH06JHt2LmZhaWxlZEZvclJ1bn1gKS5qb2luKCcsJyl9YDtcbiAgICBpZiAoIWZvcmNlICYmIHNpZyA9PT0gdGhpcy5sYXN0Q2hhbGxlbmdlc1NpZ25hdHVyZSkgcmV0dXJuO1xuICAgIHRoaXMubGFzdENoYWxsZW5nZXNTaWduYXR1cmUgPSBzaWc7XG5cbiAgICBjb25zdCB0ciA9IFRSQU5TTEFUSU9OU1t0aGlzLmxhbmddO1xuICAgIGNvbnN0IGNhcmRIdG1sID0gdmlld3NcbiAgICAgIC5tYXAoKHYpID0+IHtcbiAgICAgICAgY29uc3QgcGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKCh2LmN1cnJlbnQgLyBNYXRoLm1heCgxLCB2LnRhcmdldCkpICogMTAwKSk7XG4gICAgICAgIGNvbnN0IGNscyA9IHYuY29tcGxldGVkID8gJ2NoYWxsZW5nZS1pdGVtIGRvbmUnIDogdi5mYWlsZWRGb3JSdW4gPyAnY2hhbGxlbmdlLWl0ZW0gZmFpbGVkJyA6ICdjaGFsbGVuZ2UtaXRlbSc7XG4gICAgICAgIGNvbnN0IHN0YXR1c1RleHQgPSB2LmNvbXBsZXRlZFxuICAgICAgICAgID8gYFx1MjcxMyAke3RyLmNoYWxsZW5nZXNDb21wbGV0ZWRUYWd9YFxuICAgICAgICAgIDogdi5mYWlsZWRGb3JSdW5cbiAgICAgICAgICAgID8gdHIuY2hhbGxlbmdlc0ZvY3VzVXNlZFRhZ1xuICAgICAgICAgICAgOiBgJHt2LmN1cnJlbnR9LyR7di50YXJnZXR9YDtcbiAgICAgICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwiJHtjbHN9XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNoYWxsZW5nZS1pdGVtLXRvcFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaGFsbGVuZ2UtaXRlbS10aXRsZVwiPiR7di50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNoYWxsZW5nZS1pdGVtLXJld2FyZFwiPiske3YucmV3YXJkU2hhcmRzfSBcdTI2MDU8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNoYWxsZW5nZS1pdGVtLW1ldGFcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaGFsbGVuZ2UtYmFyLXRyYWNrXCI+PGRpdiBjbGFzcz1cImNoYWxsZW5nZS1iYXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtwY3R9JVwiPjwvZGl2PjwvZGl2PlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaGFsbGVuZ2UtY291bnRcIj4ke3N0YXR1c1RleHR9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIHRoaXMudGl0bGVDaGFsbGVuZ2VzTGlzdEVsLmlubmVySFRNTCA9IGNhcmRIdG1sO1xuICAgIHRoaXMucGF1c2VDaGFsbGVuZ2VzTGlzdEVsLmlubmVySFRNTCA9IGNhcmRIdG1sO1xuXG4gICAgY29uc3QgbWluaUh0bWwgPSB2aWV3c1xuICAgICAgLm1hcCgodikgPT4ge1xuICAgICAgICBjb25zdCBjbHMgPSB2LmNvbXBsZXRlZCA/ICdodWQtY2gtcm93IGRvbmUnIDogdi5mYWlsZWRGb3JSdW4gPyAnaHVkLWNoLXJvdyBmYWlsZWQnIDogJ2h1ZC1jaC1yb3cnO1xuICAgICAgICBjb25zdCB2YWwgPSB2LmNvbXBsZXRlZCA/ICdcdTI3MTMnIDogdi5mYWlsZWRGb3JSdW4gPyAnXHUyNzE1JyA6IGAke3YuY3VycmVudH0vJHt2LnRhcmdldH1gO1xuICAgICAgICByZXR1cm4gYDxkaXYgY2xhc3M9XCIke2Nsc31cIj48c3Bhbj4ke3Yuc2hvcnR9PC9zcGFuPjxzcGFuIGNsYXNzPVwiaHVkLWNoLXZhbFwiPiR7dmFsfTwvc3Bhbj48L2Rpdj5gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcbiAgICB0aGlzLmh1ZENoYWxsZW5nZXNSb3dzRWwuaW5uZXJIVE1MID0gbWluaUh0bWw7XG4gIH1cblxuICBwdWJsaWMgb3BlbkxlYWRlcmJvYXJkKCk6IHZvaWQge1xuICAgIHRoaXMubGVhZGVyYm9hcmRPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlckxlYWRlcmJvYXJkVWkoKTtcbiAgICB0aGlzLmxlYWRlcmJvYXJkT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zeW5jU3RhdGVTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHVibGljIGNsb3NlTGVhZGVyYm9hcmQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxlYWRlcmJvYXJkT3BlbikgcmV0dXJuO1xuICAgIHRoaXMubGVhZGVyYm9hcmRPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5sZWFkZXJib2FyZE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2F2ZVBlbmRpbmdMZWFkZXJib2FyZE5hbWUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxhc3RSdW5FbnRyeUlkKSByZXR1cm47XG4gICAgY29uc3QgdHIgPSBUUkFOU0xBVElPTlNbdGhpcy5sYW5nXTtcbiAgICBjb25zdCBjbGVhbk5hbWUgPSBzYW5pdGl6ZUFyY2FkZUhhbmRsZSh0aGlzLmdvTGJOYW1lSW5wdXQudmFsdWUsIHRyLmxlYWRlcmJvYXJkRGVmYXVsdE5hbWUpO1xuICAgIHRoaXMucGxheWVyTmFtZSA9IGNsZWFuTmFtZTtcbiAgICB0aGlzLmdvTGJOYW1lSW5wdXQudmFsdWUgPSBjbGVhbk5hbWU7XG5cbiAgICBjb25zdCByZXMgPSB1cHNlcnRMZWFkZXJib2FyZFJ1bih0aGlzLmxlYWRlcmJvYXJkLCB7XG4gICAgICBpZDogdGhpcy5sYXN0UnVuRW50cnlJZCxcbiAgICAgIG5hbWU6IGNsZWFuTmFtZSxcbiAgICAgIGRpc3RhbmNlOiB0aGlzLmRpc3RhbmNlLFxuICAgICAgc2hhcmRzOiB0aGlzLnNoYXJkcyxcbiAgICAgIG1heENvbWJvOiB0aGlzLm1heENvbWJvVGhpc1J1bixcbiAgICAgIG91dGZpdDogdGhpcy5vdXRmaXQsXG4gICAgICBkYXRlOiBnZXRUb2RheURhdGVLZXkoKSxcbiAgICB9KTtcbiAgICB0aGlzLmxlYWRlcmJvYXJkID0gcmVzLmVudHJpZXM7XG4gICAgdGhpcy5wZW5kaW5nUnVuUmFuayA9IHJlcy5yYW5rO1xuICAgIHRoaXMucmVjb3Jkcy5wbGF5ZXJOYW1lID0gY2xlYW5OYW1lO1xuICAgIHRoaXMucmVjb3Jkcy5sZWFkZXJib2FyZCA9IHRoaXMubGVhZGVyYm9hcmQ7XG4gICAgc2F2ZVBsYXllck5hbWVTeW5jKGNsZWFuTmFtZSk7XG4gICAgc2F2ZUxlYWRlcmJvYXJkU3luYyh0aGlzLmxlYWRlcmJvYXJkKTtcbiAgICBzYXZlUmVjb3Jkcyh0aGlzLnJlY29yZHMpO1xuICAgIGlmIChyZXMucmFuayA+IDApIHtcbiAgICAgIHRoaXMuZ29MYlNhdmVkRWwudGV4dENvbnRlbnQgPSB0ci5sZWFkZXJib2FyZFNhdmVkTXNnKHJlcy5yYW5rKTtcbiAgICB9XG4gICAgdGhpcy5yZW5kZXJMZWFkZXJib2FyZFVpKCk7XG4gICAgdGhpcy5zeW5jU3RhdGVTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJMZWFkZXJib2FyZFVpKCk6IHZvaWQge1xuICAgIGNvbnN0IHRyID0gVFJBTlNMQVRJT05TW3RoaXMubGFuZ107XG4gICAgY29uc3Qgcm93cyA9IHRoaXMubGVhZGVyYm9hcmRcbiAgICAgIC5tYXAoKGVudHJ5LCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgcmFuayA9IGlkeCArIDE7XG4gICAgICAgIGNvbnN0IHJhbmtDbHMgPSByYW5rID09PSAxID8gJ2xiLXJhbmsgdG9wMScgOiByYW5rID09PSAyID8gJ2xiLXJhbmsgdG9wMicgOiByYW5rID09PSAzID8gJ2xiLXJhbmsgdG9wMycgOiAnbGItcmFuayc7XG4gICAgICAgIGNvbnN0IGlzUmVjZW50ID0gdGhpcy5sYXN0UnVuRW50cnlJZCAhPT0gbnVsbCAmJiBlbnRyeS5pZCA9PT0gdGhpcy5sYXN0UnVuRW50cnlJZDtcbiAgICAgICAgY29uc3Qgcm93Q2xzID0gaXNSZWNlbnQgPyAnaXMtcmVjZW50JyA6IGVudHJ5LmlzUGxheWVyID8gJ2lzLXBsYXllcicgOiAnJztcbiAgICAgICAgY29uc3Qgb3V0Zml0Q2ZnID0gT1VURklUU1tlbnRyeS5vdXRmaXRdID8/IE9VVEZJVFMuY2xhc3NpYztcbiAgICAgICAgY29uc3QgeW91VGFnID0gZW50cnkuaXNQbGF5ZXIgPyBgPHNwYW4gY2xhc3M9XCJsYi15b3UtdGFnXCI+JHt0ci5sZWFkZXJib2FyZFlvdVRhZ308L3NwYW4+YCA6ICcnO1xuICAgICAgICBjb25zdCBzYWZlTmFtZSA9IGVudHJ5Lm5hbWUucmVwbGFjZSgvJi9nLCAnJmFtcDsnKS5yZXBsYWNlKC88L2csICcmbHQ7JykucmVwbGFjZSgvPi9nLCAnJmd0OycpO1xuICAgICAgICByZXR1cm4gYDx0ciBjbGFzcz1cIiR7cm93Q2xzfVwiPlxuICAgICAgICAgIDx0ZCBjbGFzcz1cIiR7cmFua0Nsc31cIj4jJHtyYW5rfTwvdGQ+XG4gICAgICAgICAgPHRkPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxiLXJ1bm5lci1jZWxsXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGItb3V0Zml0LWRvdFwiIHN0eWxlPVwiLS1zd2F0Y2gtcHJpbWFyeToke291dGZpdENmZy5zd2F0Y2hQcmltYXJ5fTstLXN3YXRjaC1hY2NlbnQ6JHtvdXRmaXRDZmcuc3dhdGNoQWNjZW50fTtcIj48L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPiR7c2FmZU5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgICAke3lvdVRhZ31cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvdGQ+XG4gICAgICAgICAgPHRkIGNsYXNzPVwibnVtIGxiLWRpc3RcIj4ke2VudHJ5LmRpc3RhbmNlfSBtPC90ZD5cbiAgICAgICAgICA8dGQgY2xhc3M9XCJudW0gbGItc2hhcmRzXCI+XHUyNjA1ICR7ZW50cnkuc2hhcmRzfTwvdGQ+XG4gICAgICAgICAgPHRkIGNsYXNzPVwibnVtIGxiLWNvbWJvXCI+XHUwMEQ3JHtlbnRyeS5tYXhDb21ib308L3RkPlxuICAgICAgICA8L3RyPmA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuICAgIHRoaXMubGJUYm9keUVsLmlubmVySFRNTCA9IHJvd3M7XG4gIH1cblxuICBwdWJsaWMgc2V0T3V0Zml0KG5leHRPdXRmaXQ6IE91dGZpdElkKTogdm9pZCB7XG4gICAgaWYgKCFpc1ZhbGlkT3V0Zml0SWQobmV4dE91dGZpdCkpIHJldHVybjtcbiAgICB0aGlzLm91dGZpdCA9IG5leHRPdXRmaXQ7XG4gICAgdGhpcy5yZWNvcmRzLm91dGZpdCA9IG5leHRPdXRmaXQ7XG4gICAgc2F2ZU91dGZpdFN5bmMobmV4dE91dGZpdCk7XG4gICAgc2F2ZVJlY29yZHModGhpcy5yZWNvcmRzKTtcbiAgICBpZiAodGhpcy5ydW5uZXIpIHtcbiAgICAgIHRoaXMucnVubmVyLnNldE91dGZpdChuZXh0T3V0Zml0LCB0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgfVxuICAgIHRoaXMudXBkYXRlT3V0Zml0Q2hpcHNVaSgpO1xuICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlT3V0Zml0Q2hpcHNVaSgpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGNoaXAgb2YgdGhpcy5vdXRmaXRDaGlwcykge1xuICAgICAgY29uc3QgaWQgPSBjaGlwLmRhdGFzZXQub3V0Zml0O1xuICAgICAgY2hpcC5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGlkID09PSB0aGlzLm91dGZpdCk7XG4gICAgICBjaGlwLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgaWQgPT09IHRoaXMub3V0Zml0ID8gJ3RydWUnIDogJ2ZhbHNlJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldERpc3RyaWN0KG5leHREaXN0cmljdDogRGlzdHJpY3RJZCwgc2hvd0Jhbm5lciA9IHRydWUsIG1hbnVhbCA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgdGhlbWUgPSBESVNUUklDVFNbbmV4dERpc3RyaWN0XTtcbiAgICBpZiAoIXRoZW1lKSByZXR1cm47XG4gICAgdGhpcy5kaXN0cmljdE1hbnVhbE92ZXJyaWRlID0gbWFudWFsO1xuICAgIGlmICh0aGlzLmN1cnJlbnREaXN0cmljdCA9PT0gbmV4dERpc3RyaWN0ICYmICFzaG93QmFubmVyKSByZXR1cm47XG4gICAgdGhpcy5jdXJyZW50RGlzdHJpY3QgPSBuZXh0RGlzdHJpY3Q7XG4gICAgaWYgKHRoaXMucm9vZnRvcHMpIHtcbiAgICAgIHRoaXMucm9vZnRvcHMuc2V0RGlzdHJpY3QobmV4dERpc3RyaWN0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYXRtb3NwaGVyZSkge1xuICAgICAgdGhpcy5hdG1vc3BoZXJlLnNldERpc3RyaWN0VGhlbWUodGhlbWUpO1xuICAgIH1cbiAgICBpZiAoc2hvd0Jhbm5lciAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnNob3dEaXN0cmljdEJhbm5lcihuZXh0RGlzdHJpY3QpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5RGlzdHJpY3RTaGlmdCgpO1xuICAgIH1cbiAgICB0aGlzLnN5bmNTdGF0ZVNuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dEaXN0cmljdEJhbm5lcihkaXN0cmljdElkOiBEaXN0cmljdElkKTogdm9pZCB7XG4gICAgY29uc3QgdGhlbWUgPSBESVNUUklDVFNbZGlzdHJpY3RJZF07XG4gICAgY29uc3QgdHIgPSBUUkFOU0xBVElPTlNbdGhpcy5sYW5nXTtcbiAgICB0aGlzLmRpc3RyaWN0QmFubmVyRWwuc3R5bGUuc2V0UHJvcGVydHkoJy0tem9uZS1hY2NlbnQnLCB0aGVtZS5odWRBY2NlbnQpO1xuICAgIHRoaXMuZGlzdHJpY3Rab25lVGFnRWwudGV4dENvbnRlbnQgPSB0ci5kaXN0cmljdFpvbmVQcmVmaXgodGhlbWUuaW5kZXggKyAxKTtcbiAgICB0aGlzLmRpc3RyaWN0Wm9uZU5hbWVFbC50ZXh0Q29udGVudCA9IHRyLmRpc3RyaWN0TmFtZXNbZGlzdHJpY3RJZF07XG4gICAgdGhpcy5kaXN0cmljdEJhbm5lckVsLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICB0aGlzLmRpc3RyaWN0QmFubmVyVGltZXIgPSAzLjI7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5QXRtb3NwaGVyZUZlZWRiYWNrKGF0bW86IEF0bW9zcGhlcmVTdGVwUmVzdWx0LCBkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5yYWluSW50ZW5zaXR5ID0gYXRtby5yYWluSW50ZW5zaXR5O1xuICAgIHRoaXMud2VhdGhlclBoYXNlID0gYXRtby53ZWF0aGVyUGhhc2U7XG4gICAgdGhpcy5saWdodG5pbmdGbGFzaCA9IGF0bW8ubGlnaHRuaW5nRmxhc2g7XG5cbiAgICB0aGlzLnJvb2Z0b3BzLnNldFJhaW5XZXRuZXNzKGF0bW8ucmFpbkludGVuc2l0eSk7XG4gICAgdGhpcy5hdWRpby5zZXRSYWluSW50ZW5zaXR5KGF0bW8ucmFpbkludGVuc2l0eSk7XG4gICAgaWYgKGF0bW8udGh1bmRlckRlbGF5ICE9PSBudWxsKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlUaHVuZGVyKGF0bW8udGh1bmRlckRlbGF5LCBhdG1vLnRodW5kZXJTdHJlbmd0aCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLmFkZENhbWVyYVB1bmNoKDAuMTEgKiBhdG1vLnRodW5kZXJTdHJlbmd0aCwgMS41LCAwLjI4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBCb29zdCBhbWJpZW50ICYgbW9vbmxpZ2h0IHNoYXJwbHkgZHVyaW5nIGxpZ2h0bmluZyBmbGFzaGVzXG4gICAgY29uc3QgZmxhc2ggPSBhdG1vLmxpZ2h0bmluZ0ZsYXNoO1xuICAgIHRoaXMuaGVtaUxpZ2h0LmludGVuc2l0eSA9IDEuNTUgKyBmbGFzaCAqIDIuNDtcbiAgICB0aGlzLm1vb25MaWdodC5pbnRlbnNpdHkgPSAyLjggKyBmbGFzaCAqIDMuODtcbiAgICB0aGlzLmxpZ2h0bmluZ092ZXJsYXlFbC5zdHlsZS5vcGFjaXR5ID0gZmxhc2ggPiAwLjAyID8gKGZsYXNoICogMC4zNikudG9GaXhlZCgzKSA6ICcwJztcblxuICAgIC8vIFNtb290aGx5IHRpbnQgcmltIG5lb24gZmlsbCBsaWdodCB0b3dhcmQgY3VycmVudCBkaXN0cmljdFxuICAgIGNvbnN0IHRoZW1lID0gRElTVFJJQ1RTW3RoaXMuY3VycmVudERpc3RyaWN0XTtcbiAgICB0aGlzLm5lb25GaWxsLmNvbG9yLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodGhlbWUubmVvbkZpbGxDb2xvciksIE1hdGgubWluKDEsIGR0ICogMS42KSk7XG4gICAgdGhpcy5uZW9uRmlsbC5pbnRlbnNpdHkgPSBUSFJFRS5NYXRoVXRpbHMubGVycChcbiAgICAgIHRoaXMubmVvbkZpbGwuaW50ZW5zaXR5LFxuICAgICAgdGhlbWUubmVvbkZpbGxJbnRlbnNpdHksXG4gICAgICBNYXRoLm1pbigxLCBkdCAqIDEuNilcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHNldExhbmd1YWdlKG5leHRMYW5nOiBMYW5nKTogdm9pZCB7XG4gICAgY29uc3Qgbm9ybWFsaXplZDogTGFuZyA9IG5leHRMYW5nID09PSAnZW4nID8gJ2VuJyA6ICd0cic7XG4gICAgaWYgKHRoaXMubGFuZyA9PT0gbm9ybWFsaXplZCkgcmV0dXJuO1xuICAgIHRoaXMubGFuZyA9IG5vcm1hbGl6ZWQ7XG4gICAgdGhpcy5yZWNvcmRzLmxhbmcgPSBub3JtYWxpemVkO1xuICAgIHNhdmVMYW5nU3luYyhub3JtYWxpemVkKTtcbiAgICBzYXZlUmVjb3Jkcyh0aGlzLnJlY29yZHMpO1xuICAgIHRoaXMuYXBwbHlMYW5ndWFnZSgpO1xuICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVMYW5ndWFnZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNldExhbmd1YWdlKHRoaXMubGFuZyA9PT0gJ3RyJyA/ICdlbicgOiAndHInKTtcbiAgfVxuXG4gIHByaXZhdGUgaXNUb3VjaFVpKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmlucHV0LmlzVG91Y2hNb2RlKCkgfHwgaXNDb2Fyc2VQb2ludGVyKCk7XG4gIH1cblxuICBwcml2YXRlIGdldFBvcnRyYWl0RmFjdG9yKCk6IG51bWJlciB7XG4gICAgY29uc3QgYXNwZWN0ID0gdGhpcy5jYW1lcmEuYXNwZWN0IHx8IDE7XG4gICAgaWYgKGFzcGVjdCA+PSAxKSByZXR1cm4gMDtcbiAgICByZXR1cm4gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKCgxLjAgLSBhc3BlY3QpIC8gMC41NiwgMCwgMSk7XG4gIH1cblxuICBwcml2YXRlIHNldFBhdXNlZChuZXh0UGF1c2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMucGF1c2VkID0gbmV4dFBhdXNlZDtcbiAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgbmV4dFBhdXNlZCk7XG4gICAgdGhpcy5wYXVzZUJ0bi50ZXh0Q29udGVudCA9IG5leHRQYXVzZWQgPyAnXHUyNUI2JyA6ICdcdTIzRjgnO1xuICAgIGlmIChuZXh0UGF1c2VkKSB7XG4gICAgICB0aGlzLnJlbmRlckNoYWxsZW5nZXNVaSh0cnVlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aW1lci5yZXNldCgpO1xuICAgICAgdGhpcy5pbnB1dC5jbGVhclF1ZXVlZCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlMYW5ndWFnZSgpOiB2b2lkIHtcbiAgICBjb25zdCB0ciA9IFRSQU5TTEFUSU9OU1t0aGlzLmxhbmddO1xuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5sYW5nID0gdGhpcy5sYW5nO1xuICAgIGRvY3VtZW50LnRpdGxlID0gdHIuZG9jVGl0bGU7XG5cbiAgICAvLyBVcGRhdGUgYWxsIDMgVFIvRU4gdG9nZ2xlIGJ1dHRvbnMgY2xlYW5seVxuICAgIGNvbnN0IGJ0bk1hcmt1cCA9XG4gICAgICB0aGlzLmxhbmcgPT09ICd0cidcbiAgICAgICAgPyAnPHNwYW4gY2xhc3M9XCJsYW5nLWFjdGl2ZVwiPlRSPC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1kaW1cIj4vPC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1kaW1cIj5FTjwvc3Bhbj4nXG4gICAgICAgIDogJzxzcGFuIGNsYXNzPVwibGFuZy1kaW1cIj5UUjwvc3Bhbj48c3BhbiBjbGFzcz1cImxhbmctZGltXCI+Lzwvc3Bhbj48c3BhbiBjbGFzcz1cImxhbmctYWN0aXZlXCI+RU48L3NwYW4+JztcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiBbdGhpcy5sYW5nQnRuVGl0bGUsIHRoaXMubGFuZ0J0bkh1ZCwgdGhpcy5sYW5nQnRuR29dKSB7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYnRuTWFya3VwO1xuICAgICAgYnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHRyLmxhbmdBcmlhKTtcbiAgICAgIGJ0bi50aXRsZSA9IHRyLmxhbmdUaXRsZTtcbiAgICB9XG5cbiAgICAvLyBUaXRsZSBzY3JlZW5cbiAgICB0aGlzLnRpdGxlS2lja2VyRWwudGV4dENvbnRlbnQgPSB0ci5raWNrZXI7XG4gICAgdGhpcy50aXRsZU1haW5FbC50ZXh0Q29udGVudCA9IHRyLnRpdGxlTWFpbjtcbiAgICB0aGlzLm1vbm9sb2d1ZVRleHRFbC50ZXh0Q29udGVudCA9IHRyLm1vbm9sb2d1ZTtcbiAgICB0aGlzLm91dGZpdExhYmVsRWwudGV4dENvbnRlbnQgPSB0ci5vdXRmaXRMYWJlbDtcbiAgICBmb3IgKGNvbnN0IGNoaXAgb2YgdGhpcy5vdXRmaXRDaGlwcykge1xuICAgICAgY29uc3QgaWQgPSBjaGlwLmRhdGFzZXQub3V0Zml0O1xuICAgICAgaWYgKGlzVmFsaWRPdXRmaXRJZChpZCkpIHtcbiAgICAgICAgY29uc3QgbmFtZUVsID0gY2hpcC5xdWVyeVNlbGVjdG9yKCcub3V0Zml0LWNoaXAtbmFtZScpO1xuICAgICAgICBpZiAobmFtZUVsKSBuYW1lRWwudGV4dENvbnRlbnQgPSB0ci5vdXRmaXRTaG9ydFtpZF07XG4gICAgICAgIGNoaXAudGl0bGUgPSB0ci5vdXRmaXROYW1lc1tpZF07XG4gICAgICAgIGNoaXAuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgdHIub3V0Zml0TmFtZXNbaWRdKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5zdGFydEJ0bi50ZXh0Q29udGVudCA9IHRyLnN0YXJ0QnRuO1xuICAgIGNvbnN0IHRvdWNoVWkgPSB0aGlzLmlzVG91Y2hVaSgpO1xuICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnRvZ2dsZSgndG91Y2gtbW9kZScsIHRvdWNoVWkpO1xuICAgIHRoaXMudGl0bGVDb250cm9sc05vdGUudGV4dENvbnRlbnQgPSB0b3VjaFVpID8gdHIudGl0bGVDb250cm9sc1RvdWNoIDogdHIudGl0bGVDb250cm9sc0Rlc2t0b3A7XG4gICAgdGhpcy5jb250cm9sc0hpbnRFbC50ZXh0Q29udGVudCA9IHRvdWNoVWkgPyB0ci5odWRDb250cm9sc1RvdWNoIDogdHIuaHVkQ29udHJvbHNEZXNrdG9wO1xuXG4gICAgLy8gVXBkYXRlIGFjdGl2ZSBkaXN0cmljdCBiYW5uZXIgdGV4dCBpZiB2aXNpYmxlXG4gICAgaWYgKHRoaXMuZGlzdHJpY3RCYW5uZXJUaW1lciA+IDApIHtcbiAgICAgIGNvbnN0IHRoZW1lID0gRElTVFJJQ1RTW3RoaXMuY3VycmVudERpc3RyaWN0XTtcbiAgICAgIHRoaXMuZGlzdHJpY3Rab25lVGFnRWwudGV4dENvbnRlbnQgPSB0ci5kaXN0cmljdFpvbmVQcmVmaXgodGhlbWUuaW5kZXggKyAxKTtcbiAgICAgIHRoaXMuZGlzdHJpY3Rab25lTmFtZUVsLnRleHRDb250ZW50ID0gdHIuZGlzdHJpY3ROYW1lc1t0aGlzLmN1cnJlbnREaXN0cmljdF07XG4gICAgfVxuXG4gICAgLy8gSFVEIHN0YXRpYyBsYWJlbHNcbiAgICB0aGlzLmh1ZERpc3RMYWJlbEVsLnRleHRDb250ZW50ID0gdHIuaHVkRGlzdGFuY2U7XG4gICAgdGhpcy5odWRCZXN0TGFiZWxFbC50ZXh0Q29udGVudCA9IHRyLmh1ZEJlc3Q7XG4gICAgdGhpcy5odWRDb21ib0xhYmVsRWwudGV4dENvbnRlbnQgPSB0ci5odWRDb21ibztcbiAgICB0aGlzLmh1ZEZsaWdodExhYmVsRWwudGV4dENvbnRlbnQgPSB0ci5odWRGbGlnaHQ7XG4gICAgdGhpcy5odWRTaGFyZHNMYWJlbEVsLnRleHRDb250ZW50ID0gdHIuaHVkU2hhcmRzO1xuICAgIHRoaXMucGF1c2VCdG4uc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgdHIucGF1c2VBcmlhKTtcbiAgICB0aGlzLnBhdXNlQnRuLnRpdGxlID0gdHIucGF1c2VUaXRsZTtcbiAgICB0aGlzLnBhdXNlVGl0bGVFbC50ZXh0Q29udGVudCA9IHRyLnBhdXNlT3ZlcmxheVRpdGxlO1xuICAgIHRoaXMucmVzdW1lQnRuLnRleHRDb250ZW50ID0gdHIucmVzdW1lQnRuO1xuICAgIHRoaXMucGF1c2VSZXN0YXJ0QnRuLnRleHRDb250ZW50ID0gdHIucmVzdGFydEJ0bjtcbiAgICB0aGlzLm11dGVCdG4uc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgdHIubXV0ZUFyaWEpO1xuICAgIHRoaXMubXV0ZUJ0bi50aXRsZSA9IHRyLm11dGVUaXRsZTtcbiAgICB0aGlzLnNraWxsRm9jdXNOYW1lLnRleHRDb250ZW50ID0gdHIuc2tpbGxGb2N1c05hbWU7XG4gICAgdGhpcy5za2lsbEZvY3VzQnRuLnRpdGxlID0gdHIuc2tpbGxGb2N1c1RpdGxlO1xuICAgIHRoaXMuc2tpbGxNYWduZXROYW1lLnRleHRDb250ZW50ID0gdHIuc2tpbGxNYWduZXROYW1lO1xuICAgIHRoaXMuc2tpbGxNYWduZXRCdG4udGl0bGUgPSB0ci5za2lsbE1hZ25ldFRpdGxlO1xuICAgIHRoaXMubW9tZW50dW1UaXRsZUVsLnRleHRDb250ZW50ID0gdHIuZW5lcmd5VGl0bGU7XG5cbiAgICAvLyBBY3RpdmUgdHVybiBwcm9tcHQgaWYgY3VycmVudGx5IHZpc2libGVcbiAgICBpZiAodGhpcy5hY3RpdmVUdXJuT3B0aW9ucyA9PT0gJ2xlZnQnKSB7XG4gICAgICB0aGlzLnR1cm5JbmRpY2F0b3JFbC50ZXh0Q29udGVudCA9IHRvdWNoVWkgPyB0ci50dXJuTGVmdFRvdWNoIDogdHIudHVybkxlZnQ7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVR1cm5PcHRpb25zID09PSAncmlnaHQnKSB7XG4gICAgICB0aGlzLnR1cm5JbmRpY2F0b3JFbC50ZXh0Q29udGVudCA9IHRvdWNoVWkgPyB0ci50dXJuUmlnaHRUb3VjaCA6IHRyLnR1cm5SaWdodDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlVHVybk9wdGlvbnMgPT09ICdib3RoJykge1xuICAgICAgdGhpcy50dXJuSW5kaWNhdG9yRWwudGV4dENvbnRlbnQgPSB0b3VjaFVpID8gdHIudHVybkJvdGhUb3VjaCA6IHRyLnR1cm5Cb3RoO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSBjYWxsb3V0IGlmIGN1cnJlbnRseSB2aXNpYmxlXG4gICAgaWYgKHRoaXMuY2FsbG91dFRpbWVyID4gMCAmJiB0aGlzLmxhc3RDYWxsb3V0S2V5KSB7XG4gICAgICB0aGlzLmNhbGxvdXRFbC50ZXh0Q29udGVudCA9IGAke3RyLmNhbGxvdXRzW3RoaXMubGFzdENhbGxvdXRLZXldfSR7dGhpcy5sYXN0Q2FsbG91dFN1ZmZpeH1gO1xuICAgIH1cblxuICAgIC8vIEluLXdvcmxkIFBlcnNvbmFsIEJlc3QgZ2F0ZSBsYWJlbFxuICAgIGlmICh0aGlzLnJvb2Z0b3BzICYmIHRoaXMucmVjb3JkR2F0ZVNwYXduZWQgJiYgdGhpcy5ydW5TdGFydEJlc3REaXN0YW5jZSA+IDApIHtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5yZWNvcmRCZWF0ZW5UaGlzUnVuXG4gICAgICAgID8gdHIubmV3UmVjb3JkQmFkZ2UucmVwbGFjZSgvXHUyNjA1L2csICcnKS50cmltKClcbiAgICAgICAgOiB0ci5yZWNvcmRHYXRlTGFiZWwodGhpcy5ydW5TdGFydEJlc3REaXN0YW5jZSk7XG4gICAgICB0aGlzLnJvb2Z0b3BzLnVwZGF0ZVJlY29yZEdhdGVMYWJlbChsYWJlbCk7XG4gICAgfVxuXG4gICAgLy8gR2FtZSBvdmVyIGxhYmVscyAmIGFjdGl2ZSByZWFzb24vY29tcGFyaXNvblxuICAgIHRoaXMuZ29OZXdSZWNvcmRFbC50ZXh0Q29udGVudCA9IHRyLm5ld1JlY29yZEJhZGdlO1xuICAgIHRoaXMuZ29UaXRsZUVsLnRleHRDb250ZW50ID0gdHIuZ2FtZW92ZXJUaXRsZTtcbiAgICB0aGlzLmdvRGlzdExhYmVsRWwudGV4dENvbnRlbnQgPSB0ci5nb0Rpc3RhbmNlO1xuICAgIHRoaXMuZ29CZXN0TGFiZWxFbC50ZXh0Q29udGVudCA9IHRyLmdvUGVyc29uYWxCZXN0O1xuICAgIHRoaXMuZ29TaGFyZHNMYWJlbEVsLnRleHRDb250ZW50ID0gdHIuZ29TaGFyZHM7XG4gICAgdGhpcy5yZXRyeUJ0bi50ZXh0Q29udGVudCA9IHRyLnJldHJ5QnRuO1xuICAgIGlmICh0aGlzLmZhaWxSZWFzb25LZXkpIHtcbiAgICAgIHRoaXMuZmFpbFJlYXNvbiA9IHRyLmZhaWxSZWFzb25zW3RoaXMuZmFpbFJlYXNvbktleV07XG4gICAgICB0aGlzLmdvUmVhc29uRWwudGV4dENvbnRlbnQgPSB0aGlzLmZhaWxSZWFzb247XG4gICAgfVxuXG4gICAgLy8gTWlkbmlnaHQgQ2hhbGxlbmdlcyAmIExlYWRlcmJvYXJkIGxvY2FsaXphdGlvblxuICAgIHRoaXMudGl0bGVMYkxhYmVsRWwudGV4dENvbnRlbnQgPSB0ci5sZWFkZXJib2FyZEJ0bjtcbiAgICB0aGlzLmdvTGJMYWJlbEVsLnRleHRDb250ZW50ID0gdHIubGVhZGVyYm9hcmRCdG47XG4gICAgdGhpcy50aXRsZUNoYWxsZW5nZXNUaXRsZUVsLnRleHRDb250ZW50ID0gYFx1MjYzRCAke3RyLmNoYWxsZW5nZXNUaXRsZX1gO1xuICAgIHRoaXMucGF1c2VDaGFsbGVuZ2VzVGl0bGVFbC50ZXh0Q29udGVudCA9IGBcdTI2M0QgJHt0ci5jaGFsbGVuZ2VzVGl0bGV9YDtcbiAgICB0aGlzLmNoYWxsZW5nZXNSZWZyZXNoQnRuLnRpdGxlID0gdHIuY2hhbGxlbmdlc1JlZnJlc2hUaXRsZTtcbiAgICB0aGlzLmNoYWxsZW5nZXNSZWZyZXNoQnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHRyLmNoYWxsZW5nZXNSZWZyZXNoVGl0bGUpO1xuICAgIHRoaXMuaHVkQ2hhbGxlbmdlc0hlYWRlckVsLnRleHRDb250ZW50ID0gYFx1MjYzRCAke3RyLmNoYWxsZW5nZXNIdWRIZWFkZXJ9YDtcbiAgICB0aGlzLmNoYWxsZW5nZVRvYXN0VGFnRWwudGV4dENvbnRlbnQgPSB0ci5jaGFsbGVuZ2VzVG9hc3RUYWc7XG5cbiAgICB0aGlzLmxiTW9kYWxUaXRsZUVsLnRleHRDb250ZW50ID0gYFx1RDgzQ1x1REZDNiAke3RyLmxlYWRlcmJvYXJkVGl0bGV9YDtcbiAgICB0aGlzLmxiTW9kYWxTdWJ0aXRsZUVsLnRleHRDb250ZW50ID0gdHIubGVhZGVyYm9hcmRTdWJ0aXRsZTtcbiAgICB0aGlzLmxiQ29sUmFua0VsLnRleHRDb250ZW50ID0gdHIubGVhZGVyYm9hcmRDb2xSYW5rO1xuICAgIHRoaXMubGJDb2xSdW5uZXJFbC50ZXh0Q29udGVudCA9IHRyLmxlYWRlcmJvYXJkQ29sUnVubmVyO1xuICAgIHRoaXMubGJDb2xEaXN0RWwudGV4dENvbnRlbnQgPSB0ci5sZWFkZXJib2FyZENvbERpc3Q7XG4gICAgdGhpcy5sYkNvbFNoYXJkc0VsLnRleHRDb250ZW50ID0gdHIubGVhZGVyYm9hcmRDb2xTaGFyZHM7XG4gICAgdGhpcy5sYkNvbENvbWJvRWwudGV4dENvbnRlbnQgPSB0ci5sZWFkZXJib2FyZENvbENvbWJvO1xuICAgIHRoaXMubGJDbG9zZUJ0bi50ZXh0Q29udGVudCA9IHRyLmxlYWRlcmJvYXJkQ2xvc2VCdG47XG4gICAgdGhpcy5sYkNsb3NlWEJ0bi5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCB0ci5sZWFkZXJib2FyZENsb3NlQnRuKTtcbiAgICB0aGlzLmdvTGJOYW1lSW5wdXQucGxhY2Vob2xkZXIgPSB0ci5sZWFkZXJib2FyZE5hbWVQbGFjZWhvbGRlcjtcbiAgICB0aGlzLmdvTGJTYXZlQnRuLnRleHRDb250ZW50ID0gdHIubGVhZGVyYm9hcmRTYXZlQnRuO1xuICAgIGlmICh0aGlzLnBlbmRpbmdSdW5SYW5rID4gMCkge1xuICAgICAgdGhpcy5nb0xiUHJvbXB0RWwudGV4dENvbnRlbnQgPSB0ci5sZWFkZXJib2FyZE5hbWVQcm9tcHQodGhpcy5wZW5kaW5nUnVuUmFuayk7XG4gICAgICBpZiAodGhpcy5nb0xiU2F2ZWRFbC50ZXh0Q29udGVudCkge1xuICAgICAgICB0aGlzLmdvTGJTYXZlZEVsLnRleHRDb250ZW50ID0gdHIubGVhZGVyYm9hcmRTYXZlZE1zZyh0aGlzLnBlbmRpbmdSdW5SYW5rKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlckNoYWxsZW5nZXNVaSh0cnVlKTtcbiAgICB0aGlzLnJlbmRlckxlYWRlcmJvYXJkVWkoKTtcbiAgICB0aGlzLnVwZGF0ZUdhbWVPdmVyQ29tcGFyaXNvbigpO1xuICAgIHRoaXMudXBkYXRlSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGluaXRTcGFya1Bvb2woKTogdm9pZCB7XG4gICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLk9jdGFoZWRyb25HZW9tZXRyeSgwLjExLCAwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiBpICUgMiA9PT0gMCA/IDB4N2VmMmZmIDogMHhmZmZmZmYsXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgfSk7XG4gICAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2goZ2VvLCBtYXQpO1xuICAgICAgbWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLnNjZW5lLmFkZChtZXNoKTtcbiAgICAgIHRoaXMuc3BhcmtQb29sLnB1c2goe1xuICAgICAgICBtZXNoLFxuICAgICAgICB2ZWw6IG5ldyBUSFJFRS5WZWN0b3IzKCksXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuNDUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduU3BhcmtzKHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIGNvdW50OiBudW1iZXIsIGNvbG9ySGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBsZXQgc3Bhd25lZCA9IDA7XG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLnNwYXJrUG9vbCkge1xuICAgICAgaWYgKHNwLmxpZmUgPD0gMCkge1xuICAgICAgICBzcC5tZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgICAgICAgc3AudmVsLnNldChcbiAgICAgICAgICAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA2LjUsXG4gICAgICAgICAgMS41ICsgTWF0aC5yYW5kb20oKSAqIDUuMCxcbiAgICAgICAgICAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA2LjVcbiAgICAgICAgKTtcbiAgICAgICAgc3AubGlmZSA9IDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC4yNTtcbiAgICAgICAgc3AubWF4TGlmZSA9IHNwLmxpZmU7XG4gICAgICAgIChzcC5tZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5jb2xvci5zZXRIZXgoY29sb3JIZXgpO1xuICAgICAgICAoc3AubWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9IDE7XG4gICAgICAgIHNwLm1lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHNwYXduZWQrKztcbiAgICAgICAgaWYgKHNwYXduZWQgPj0gY291bnQpIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4gdGhpcy5oYW5kbGVSZXNpemUoKSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ29yaWVudGF0aW9uY2hhbmdlJywgKCkgPT4ge1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB0aGlzLmhhbmRsZVJlc2l6ZSgpLCA4MCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsICgpID0+IHtcbiAgICAgIGlmIChkb2N1bWVudC5oaWRkZW4gJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgLy8gRW5zdXJlIGlPUyBTYWZhcmkgdW5sb2NrcyBXZWJBdWRpbyBvbiBmaXJzdCB0b3VjaCBhbnl3aGVyZVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMuYXVkaW8udW5sb2NrKCksIHsgb25jZTogdHJ1ZSwgcGFzc2l2ZTogdHJ1ZSB9KTtcblxuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgIH0pO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIGNvbnN0IG9uTGFuZ0NsaWNrID0gKGU6IEV2ZW50KSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnRvZ2dsZUxhbmd1YWdlKCk7XG4gICAgfTtcbiAgICB0aGlzLmxhbmdCdG5UaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uTGFuZ0NsaWNrKTtcbiAgICB0aGlzLmxhbmdCdG5IdWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvbkxhbmdDbGljayk7XG4gICAgdGhpcy5sYW5nQnRuR28uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvbkxhbmdDbGljayk7XG5cbiAgICBmb3IgKGNvbnN0IGNoaXAgb2YgdGhpcy5vdXRmaXRDaGlwcykge1xuICAgICAgY2hpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIGNvbnN0IGlkID0gY2hpcC5kYXRhc2V0Lm91dGZpdDtcbiAgICAgICAgaWYgKGlzVmFsaWRPdXRmaXRJZChpZCkpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgICAgdGhpcy5zZXRPdXRmaXQoaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnRpdGxlQ2hhbGxlbmdlc0NhcmRFbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jaGFsbGVuZ2VzUmVmcmVzaEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnJvdGF0ZUNoYWxsZW5nZXMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMudGl0bGVMYkJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLm9wZW5MZWFkZXJib2FyZCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5nb0xiQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMub3BlbkxlYWRlcmJvYXJkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmdvTGJTYXZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2F2ZVBlbmRpbmdMZWFkZXJib2FyZE5hbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZ29MYk5hbWVJbnB1dC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBpZiAoZS5jb2RlID09PSAnRW50ZXInKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgICAgdGhpcy5zYXZlUGVuZGluZ0xlYWRlcmJvYXJkTmFtZSgpO1xuICAgICAgICB0aGlzLmdvTGJOYW1lSW5wdXQuYmx1cigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgY29uc3Qgb25DbG9zZUxiID0gKGU6IEV2ZW50KSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlTGVhZGVyYm9hcmQoKTtcbiAgICB9O1xuICAgIHRoaXMubGJDbG9zZVhCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvbkNsb3NlTGIpO1xuICAgIHRoaXMubGJDbG9zZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uQ2xvc2VMYik7XG4gICAgdGhpcy5sZWFkZXJib2FyZE92ZXJsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLmxlYWRlcmJvYXJkT3ZlcmxheSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLmNsb3NlTGVhZGVyYm9hcmQoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zdGFydFJ1bigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScgJiYgdGhpcy5hc3NldHNSZWFkeSAmJiAhdGhpcy5sZWFkZXJib2FyZE9wZW4pIHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgICAgdGhpcy5zdGFydFJ1bigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yZXRyeUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnN0YXJ0UnVuKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnBhdXNlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNldFBhdXNlZCghdGhpcy5wYXVzZWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZXN1bWVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5wYXVzZVJlc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgdGhpcy5zdGFydFJ1bigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMubXV0ZUJ0bi50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJztcbiAgICAgIHRoaXMucmVjb3Jkcy5tdXRlZCA9IG11dGVkO1xuICAgICAgc2F2ZVJlY29yZHModGhpcy5yZWNvcmRzKTtcbiAgICB9KTtcblxuICAgIC8vIFplcm8tbGF0ZW5jeSB0b3VjaC9wb2ludGVyIHRyaWdnZXIgb24gbW9iaWxlIHNraWxsIGJ1dHRvbnMgKHByZXZlbnRzIGNhbnZhcyB0b3VjaCBibGVlZClcbiAgICBsZXQgZm9jdXNQb2ludGVyVHJpZ2dlcmVkID0gZmFsc2U7XG4gICAgdGhpcy5za2lsbEZvY3VzQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBmb2N1c1BvaW50ZXJUcmlnZ2VyZWQgPSB0cnVlO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgIHRoaXMuaW5wdXQudHJpZ2dlckZvY3VzKCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5za2lsbEZvY3VzQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBpZiAoZm9jdXNQb2ludGVyVHJpZ2dlcmVkKSB7XG4gICAgICAgIGZvY3VzUG9pbnRlclRyaWdnZXJlZCA9IGZhbHNlO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5pbnB1dC50cmlnZ2VyRm9jdXMoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGxldCBtYWduZXRQb2ludGVyVHJpZ2dlcmVkID0gZmFsc2U7XG4gICAgdGhpcy5za2lsbE1hZ25ldEJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgbWFnbmV0UG9pbnRlclRyaWdnZXJlZCA9IHRydWU7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5pbnB1dC50cmlnZ2VyTWFnbmV0KCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5za2lsbE1hZ25ldEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgaWYgKG1hZ25ldFBvaW50ZXJUcmlnZ2VyZWQpIHtcbiAgICAgICAgbWFnbmV0UG9pbnRlclRyaWdnZXJlZCA9IGZhbHNlO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgdGhpcy5pbnB1dC50cmlnZ2VyTWFnbmV0KCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA9PT0gdGhpcy5nb0xiTmFtZUlucHV0KSB7XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgICAgdGhpcy5nb0xiTmFtZUlucHV0LmJsdXIoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5sZWFkZXJib2FyZE9wZW4pIHtcbiAgICAgICAgaWYgKGUuY29kZSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5jbG9zZUxlYWRlcmJvYXJkKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGUuY29kZSA9PT0gJ0VzY2FwZScgfHwgZS5jb2RlID09PSAnS2V5UCcpIHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5zZXRQYXVzZWQoIXRoaXMucGF1c2VkKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScgJiYgdGhpcy5hc3NldHNSZWFkeSkge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgICAgdGhpcy5zdGFydFJ1bigpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgICAgICB0aGlzLnN0YXJ0UnVuKCk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnBhdXNlZCkge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgoMSwgd2luZG93LmlubmVySGVpZ2h0KTtcbiAgICB0aGlzLmNhbWVyYS5hc3BlY3QgPSB3IC8gaDtcbiAgICBjb25zdCBwb3J0cmFpdCA9IHRoaXMuZ2V0UG9ydHJhaXRGYWN0b3IoKTtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5jYW1lcmEuZm92ID0gNjIgKyBwb3J0cmFpdCAqIDE2O1xuICAgIH1cbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpKTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFNpemUodywgaCwgZmFsc2UpO1xuICAgIHRoaXMuY29tcG9zZXIuc2V0U2l6ZSh3LCBoKTtcbiAgICB0aGlzLmJsb29tUGFzcy5zZXRTaXplKHcsIGgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMuc3RhcnRCdG4uZGlzYWJsZWQgPSB0cnVlO1xuXG4gICAgbG9hZFJlY29yZHMoKS50aGVuKChyZWMpID0+IHtcbiAgICAgIHRoaXMucmVjb3JkcyA9IHJlYztcbiAgICAgIHRoaXMuYXVkaW8uc2V0TXV0ZWQocmVjLm11dGVkKTtcbiAgICAgIHRoaXMubXV0ZUJ0bi50ZXh0Q29udGVudCA9IHJlYy5tdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgICB0aGlzLmh1ZEJlc3RFbC50ZXh0Q29udGVudCA9IGAke3JlYy5iZXN0RGlzdGFuY2V9IG1gO1xuICAgICAgaWYgKHJlYy5wbGF5ZXJOYW1lKSB7XG4gICAgICAgIHRoaXMucGxheWVyTmFtZSA9IHJlYy5wbGF5ZXJOYW1lO1xuICAgICAgfVxuICAgICAgaWYgKHJlYy5jaGFsbGVuZ2VzKSB7XG4gICAgICAgIHRoaXMuY2hhbGxlbmdlcy5oeWRyYXRlKHJlYy5jaGFsbGVuZ2VzKTtcbiAgICAgICAgdGhpcy5yZW5kZXJDaGFsbGVuZ2VzVWkodHJ1ZSk7XG4gICAgICB9XG4gICAgICBpZiAocmVjLmxlYWRlcmJvYXJkICYmIHJlYy5sZWFkZXJib2FyZC5sZW5ndGggPiAwKSB7XG4gICAgICAgIHRoaXMubGVhZGVyYm9hcmQgPSByZWMubGVhZGVyYm9hcmQ7XG4gICAgICAgIHRoaXMucmVuZGVyTGVhZGVyYm9hcmRVaSgpO1xuICAgICAgfVxuICAgICAgaWYgKHJlYy5sYW5nICE9PSB0aGlzLmxhbmcpIHtcbiAgICAgICAgdGhpcy5sYW5nID0gcmVjLmxhbmc7XG4gICAgICAgIHRoaXMuYXBwbHlMYW5ndWFnZSgpO1xuICAgICAgfVxuICAgICAgaWYgKHJlYy5vdXRmaXQgIT09IHRoaXMub3V0Zml0ICYmIGlzVmFsaWRPdXRmaXRJZChyZWMub3V0Zml0KSkge1xuICAgICAgICB0aGlzLm91dGZpdCA9IHJlYy5vdXRmaXQ7XG4gICAgICAgIHRoaXMudXBkYXRlT3V0Zml0Q2hpcHNVaSgpO1xuICAgICAgICBpZiAodGhpcy5ydW5uZXIpIHtcbiAgICAgICAgICB0aGlzLnJ1bm5lci5zZXRPdXRmaXQodGhpcy5vdXRmaXQsIGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5zeW5jU3RhdGVTbmFwc2hvdCgpO1xuICAgIH0pO1xuICAgIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gdGhpcy5yZWNvcmRzKTtcblxuICAgIGNvbnN0IHRleExvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG4gICAgY29uc3QgZ2x0ZkxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG5cbiAgICBjb25zdCBsb2FkVGV4ID0gKHVybDogc3RyaW5nKSA9PlxuICAgICAgbmV3IFByb21pc2U8VEhSRUUuVGV4dHVyZT4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICB0ZXhMb2FkZXIubG9hZCh1cmwsIHJlc29sdmUsIHVuZGVmaW5lZCwgcmVqZWN0KTtcbiAgICAgIH0pO1xuICAgIGNvbnN0IGxvYWRHbGIgPSAodXJsOiBzdHJpbmcpID0+XG4gICAgICBuZXcgUHJvbWlzZTxUSFJFRS5Hcm91cD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICBnbHRmTG9hZGVyLmxvYWQodXJsLCAoZ2x0ZikgPT4gcmVzb2x2ZShnbHRmLnNjZW5lKSwgdW5kZWZpbmVkLCByZWplY3QpO1xuICAgICAgfSk7XG5cbiAgICBjb25zdCBbXG4gICAgICByb29mdG9wQ29sb3IsXG4gICAgICByb29mdG9wTm9ybWFsLFxuICAgICAgcm9vZnRvcFJvdWdobmVzcyxcbiAgICAgIHdpbmRvd1RleCxcbiAgICAgIHJ1bm5lck1vZGVsLFxuICAgICAgYWNNb2RlbCxcbiAgICAgIGJpbGxib2FyZE1vZGVsLFxuICAgICAgc2hhcmRNb2RlbCxcbiAgICAgIHdpbmdPcmJNb2RlbCxcbiAgICBdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgbG9hZFRleCgnYXNzZXRzL3RleHR1cmVzL3Jvb2Z0b3Bfd2V0LnBuZycpLFxuICAgICAgbG9hZFRleCgnYXNzZXRzL3RleHR1cmVzL3Jvb2Z0b3Bfd2V0X25vcm1hbC5wbmcnKSxcbiAgICAgIGxvYWRUZXgoJ2Fzc2V0cy90ZXh0dXJlcy9yb29mdG9wX3dldF9yb3VnaG5lc3MucG5nJyksXG4gICAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvc2t5c2NyYXBlcl93aW5kb3dzLnBuZycpLFxuICAgICAgbG9hZEdsYignYXNzZXRzL21vZGVscy9ydW5uZXIuZ2xiJyksXG4gICAgICBsb2FkR2xiKCdhc3NldHMvbW9kZWxzL2FjX3VuaXQuZ2xiJyksXG4gICAgICBsb2FkR2xiKCdhc3NldHMvbW9kZWxzL25lb25fYmlsbGJvYXJkLmdsYicpLFxuICAgICAgbG9hZEdsYignYXNzZXRzL21vZGVscy9zdGFyX3NoYXJkLmdsYicpLFxuICAgICAgbG9hZEdsYignYXNzZXRzL21vZGVscy93aW5nX29yYi5nbGInKSxcbiAgICBdKTtcblxuICAgIHRoaXMuYXRtb3NwaGVyZSA9IG5ldyBOaWdodEF0bW9zcGhlcmUodGhpcy5zY2VuZSwgd2luZG93VGV4KTtcbiAgICB0aGlzLmNpdHlTdHJlZXQgPSBuZXcgTGl2aW5nQ2l0eVN0cmVldCh0aGlzLnNjZW5lKTtcbiAgICB0aGlzLnJvb2Z0b3BzID0gbmV3IFJvb2Z0b3BNYW5hZ2VyKHtcbiAgICAgIHJvb2Z0b3BDb2xvcixcbiAgICAgIHJvb2Z0b3BOb3JtYWwsXG4gICAgICByb29mdG9wUm91Z2huZXNzLFxuICAgICAgd2luZG93VGV4LFxuICAgICAgYWNUZW1wbGF0ZTogYWNNb2RlbCxcbiAgICAgIGJpbGxib2FyZFRlbXBsYXRlOiBiaWxsYm9hcmRNb2RlbCxcbiAgICAgIHNoYXJkVGVtcGxhdGU6IHNoYXJkTW9kZWwsXG4gICAgICB3aW5nT3JiVGVtcGxhdGU6IHdpbmdPcmJNb2RlbCxcbiAgICB9KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLnJvb2Z0b3BzLnJvb3QpO1xuICAgIHRoaXMucm9vZnRvcHMucmVzZXQoKTtcblxuICAgIHRoaXMucnVubmVyID0gbmV3IEFuaW1lUnVubmVyKHJ1bm5lck1vZGVsLCB0aGlzLnNjZW5lLCB0aGlzLm91dGZpdCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5ydW5uZXIuZ3JvdXApO1xuICAgIHRoaXMucmVzZXRQbGF5ZXJUb1N0YXJ0KCk7XG5cbiAgICB0aGlzLmFzc2V0c1JlYWR5ID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXJ0QnRuLmRpc2FibGVkID0gZmFsc2U7XG5cbiAgICB0aGlzLnRpbWVyLnJlc2V0KCk7XG4gICAgY29uc3QgbG9vcCA9IChub3c6IG51bWJlcikgPT4ge1xuICAgICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTtcbiAgICAgIHRoaXMudGltZXIudXBkYXRlKG5vdyk7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKHRoaXMudGltZXIuZ2V0RGVsdGEoKSwgMC4wNSk7XG4gICAgICBpZiAoIXRoaXMucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuc3RlcChkdCk7XG4gICAgICB9XG4gICAgICB0aGlzLmNvbXBvc2VyLnJlbmRlcigpO1xuICAgIH07XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzZXRQbGF5ZXJUb1N0YXJ0KCk6IHZvaWQge1xuICAgIHRoaXMucHggPSAwO1xuICAgIHRoaXMucHkgPSAwO1xuICAgIHRoaXMucHogPSAwO1xuICAgIHRoaXMudnggPSAwO1xuICAgIHRoaXMudnkgPSAwO1xuICAgIHRoaXMuc3BlZWQgPSBCQVNFX1NQRUVEO1xuICAgIHRoaXMuZ3JvdW5kZWQgPSB0cnVlO1xuICAgIHRoaXMuY3VycmVudFNlZyA9IHRoaXMucm9vZnRvcHMuZmluZEdyb3VuZEF0KDAsIDApO1xuICAgIHRoaXMuYWN0aW9uID0gJ2lkbGUnO1xuXG4gICAgdGhpcy5kaXJJbmRleCA9IDA7XG4gICAgdGhpcy50YXJnZXRZYXcgPSAwO1xuICAgIHRoaXMuY3VycmVudFlhdyA9IDA7XG4gICAgdGhpcy5jYXJ2ZUxlYW4gPSAwO1xuICAgIHRoaXMuY2FtZXJhUm9sbCA9IDA7XG4gICAgdGhpcy5hY3RpdmVUdXJuT3B0aW9ucyA9ICdub25lJztcbiAgICB0aGlzLmFjdGl2ZVR1cm5TZWcgPSBudWxsO1xuICAgIHRoaXMuZGlzdGFuY2VGbG9hdCA9IDA7XG4gICAgdGhpcy5jYW1lcmEudXAuc2V0KDAsIDEsIDApO1xuXG4gICAgdGhpcy5jdXJyZW50RGlzdHJpY3QgPSAnZG93bnRvd24nO1xuICAgIHRoaXMuZGlzdHJpY3RNYW51YWxPdmVycmlkZSA9IGZhbHNlO1xuICAgIHRoaXMuZGlzdHJpY3RCYW5uZXJUaW1lciA9IDA7XG4gICAgdGhpcy5kaXN0cmljdEJhbm5lckVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICBpZiAodGhpcy5hdG1vc3BoZXJlKSB7XG4gICAgICB0aGlzLmF0bW9zcGhlcmUuc2V0RGlzdHJpY3RUaGVtZShESVNUUklDVFMuZG93bnRvd24pO1xuICAgIH1cblxuICAgIHRoaXMuc2xpZGVUaW1lciA9IDA7XG4gICAgdGhpcy5zbGlkZUJ1ZmZlclRpbWVyID0gMDtcbiAgICB0aGlzLmRhc2hUaW1lciA9IDA7XG4gICAgdGhpcy53ZXRCb29zdFRpbWVyID0gMDtcbiAgICB0aGlzLndldERyaWZ0RGlyID0gMDtcbiAgICB0aGlzLmNveW90ZVRpbWVyID0gMDtcbiAgICB0aGlzLnVzZWREb3VibGVEYXNoID0gZmFsc2U7XG4gICAgdGhpcy53YWxsUnVuU2lkZSA9IG51bGw7XG4gICAgdGhpcy53YWxsRGV0YWNoQ29vbGRvd24gPSAwO1xuXG4gICAgdGhpcy5nbGlkZVRpbWVyID0gMDtcbiAgICB0aGlzLmFpckJvb3N0Q2hhcmdlcyA9IDA7XG4gICAgdGhpcy53aW5nT3Jic0NvbGxlY3RlZCA9IDA7XG4gICAgdGhpcy5pc0dsaWRpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmh1ZEZsaWdodFBpbGxFbC5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcblxuICAgIHRoaXMuZm9jdXNBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLm1hZ25ldFRpbWVyID0gMDtcbiAgICB0aGlzLm1hZ25ldENvb2xkb3duID0gMDtcbiAgICB0aGlzLnRpbWVTY2FsZSA9IDEuMDtcbiAgICB0aGlzLmZvY3VzVmlnbmV0dGVFbC5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICB0aGlzLnR1cm5JbmRpY2F0b3JFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJywgJ3JpZ2h0JywgJ2JvdGgnKTtcbiAgICB0aGlzLmF1ZGlvLnNldFRpbWVTY2FsZSgxLjApO1xuXG4gICAgdGhpcy5wYXJrb3VyQ29tYm8gPSAwO1xuICAgIHRoaXMuY29tYm9NdWx0aXBsaWVyID0gMTtcbiAgICB0aGlzLmNvbWJvVGltZXIgPSAwO1xuICAgIHRoaXMubWF4Q29tYm9UaGlzUnVuID0gMTtcbiAgICB0aGlzLmh1ZENvbWJvUGlsbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuXG4gICAgdGhpcy5uZWFyTWlzc09ic3RhY2xlcyA9IG5ldyBXZWFrU2V0PG9iamVjdD4oKTtcbiAgICB0aGlzLm5lYXJNaXNzQ291bnQgPSAwO1xuICAgIHRoaXMucmVzZXRDYW1lcmFGeCgpO1xuICAgIHRoaXMuY2hhbGxlbmdlVG9hc3RUaW1lciA9IDA7XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdFF1ZXVlID0gW107XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICB0aGlzLmNoYWxsZW5nZXMucmVzZXRSdW4oKTtcbiAgICB0aGlzLnJlbmRlckNoYWxsZW5nZXNVaSh0cnVlKTtcblxuICAgIHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2UgPSB0aGlzLnJlY29yZHMuYmVzdERpc3RhbmNlO1xuICAgIHRoaXMucnVuU3RhcnRCZXN0U2hhcmRzID0gdGhpcy5yZWNvcmRzLmJlc3RTaGFyZHM7XG4gICAgdGhpcy5yZWNvcmRHYXRlU3Bhd25lZCA9IGZhbHNlO1xuICAgIHRoaXMucmVjb3JkQmVhdGVuVGhpc1J1biA9IGZhbHNlO1xuXG4gICAgdGhpcy5kaXN0YW5jZSA9IDA7XG4gICAgdGhpcy5zaGFyZHMgPSAwO1xuICAgIHRoaXMuc2hhcmRDb21ibyA9IDA7XG4gICAgdGhpcy5zaGFyZENvbWJvVGltZXIgPSAwO1xuICAgIHRoaXMubW9tZW50dW0gPSA1MDtcbiAgICB0aGlzLmZhaWxSZWFzb24gPSAnJztcbiAgICB0aGlzLmZhaWxSZWFzb25LZXkgPSBudWxsO1xuICAgIHRoaXMubGFzdENhbGxvdXRLZXkgPSBudWxsO1xuICAgIHRoaXMubGFzdENhbGxvdXRTdWZmaXggPSAnJztcbiAgICB0aGlzLmZhbGxTbG93TW9UaW1lciA9IDA7XG4gICAgdGhpcy5mYWxsRnJvbUltcGFjdCA9IGZhbHNlO1xuICAgIHRoaXMucnVuVGltZSA9IDA7XG5cbiAgICB0aGlzLnJ1bm5lci5ncm91cC5wb3NpdGlvbi5zZXQoMCwgMCwgMCk7XG4gICAgdGhpcy5ydW5uZXIuZ3JvdXAucm90YXRpb24uc2V0KDAsIDAsIDApO1xuICAgIHRoaXMucnVubmVyLnJlc2V0VHJhaWwodGhpcy5ydW5uZXIuZ3JvdXAucG9zaXRpb24pO1xuICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydFJ1bigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYXNzZXRzUmVhZHkpIHJldHVybjtcbiAgICB0aGlzLmNsb3NlTGVhZGVyYm9hcmQoKTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMucGF1c2VPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnBhdXNlQnRuLnRleHRDb250ZW50ID0gJ1x1MjNGOCc7XG4gICAgdGhpcy5yb29mdG9wcy5yZXNldCgpO1xuICAgIHRoaXMucmVzZXRQbGF5ZXJUb1N0YXJ0KCk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5hY3Rpb24gPSAncnVuJztcbiAgICB0aGlzLmlucHV0LmNsZWFyUXVldWVkKCk7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5odWRFbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5jb250cm9sc0hpbnRFbC5jbGFzc0xpc3QucmVtb3ZlKCdmYWRlZCcpO1xuICAgIHRoaXMuc2hvd0Rpc3RyaWN0QmFubmVyKCdkb3dudG93bicpO1xuICAgIHRoaXMudXBkYXRlSHVkKCk7XG4gICAgdGhpcy5zeW5jU3RhdGVTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlclBhcmtvdXJNb3ZlKGNhbGxvdXRLZXk6IENhbGxvdXRLZXkpOiB2b2lkIHtcbiAgICB0aGlzLnBhcmtvdXJDb21ibysrO1xuICAgIHRoaXMuY29tYm9UaW1lciA9IENPTUJPX1dJTkRPVztcbiAgICB0aGlzLmNvbWJvTXVsdGlwbGllciA9IE1hdGgubWluKDUsIDEgKyBNYXRoLmZsb29yKHRoaXMucGFya291ckNvbWJvIC8gMikpO1xuICAgIGlmICh0aGlzLmNvbWJvTXVsdGlwbGllciA+IHRoaXMubWF4Q29tYm9UaGlzUnVuKSB7XG4gICAgICB0aGlzLm1heENvbWJvVGhpc1J1biA9IHRoaXMuY29tYm9NdWx0aXBsaWVyO1xuICAgIH1cbiAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vbWVudHVtICsgMiAqIHRoaXMuY29tYm9NdWx0aXBsaWVyKTtcbiAgICBjb25zdCBzdWZmaXggPSB0aGlzLmNvbWJvTXVsdGlwbGllciA+PSAyID8gYCBcdTAwRDcke3RoaXMuY29tYm9NdWx0aXBsaWVyfWAgOiAnJztcbiAgICB0aGlzLnNob3dDYWxsb3V0KGNhbGxvdXRLZXksIHN1ZmZpeCk7XG4gICAgdGhpcy5oYW5kbGVDaGFsbGVuZ2VQcm9ncmVzcyh0aGlzLmNoYWxsZW5nZXMucmVjb3JkQ29tYm9NdWx0aXBsaWVyKHRoaXMuY29tYm9NdWx0aXBsaWVyKSk7XG4gIH1cblxuICBwdWJsaWMgZ3JhbnRXaW5nT3JiKHggPSB0aGlzLnB4LCB5ID0gdGhpcy5weSArIDEuMSwgeiA9IHRoaXMucHopOiB2b2lkIHtcbiAgICB0aGlzLndpbmdPcmJzQ29sbGVjdGVkKys7XG4gICAgdGhpcy5nbGlkZVRpbWVyID0gTWF0aC5taW4oR0xJREVfTUFYX0RVUkFUSU9OLCB0aGlzLmdsaWRlVGltZXIgKyBHTElERV9PUkJfRFVSQVRJT04pO1xuICAgIHRoaXMuYWlyQm9vc3RDaGFyZ2VzID0gTWF0aC5taW4oQUlSX0JPT1NUX01BWF9DSEFSR0VTLCB0aGlzLmFpckJvb3N0Q2hhcmdlcyArIDEpO1xuICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyAxMik7XG4gICAgdGhpcy5hdWRpby5wbGF5V2luZ09yYigpO1xuICAgIHRoaXMuYWRkQ2FtZXJhUHVuY2goMC4wOCwgNC42LCAwLjM2KTtcbiAgICB0aGlzLnNwYXduU3BhcmtzKHgsIHksIHosIDE0LCAweGZmZDg2Nik7XG4gICAgdGhpcy5zcGF3blNwYXJrcyh4LCB5LCB6LCA4LCAweDVlZjJmZik7XG4gICAgdGhpcy5yZWdpc3RlclBhcmtvdXJNb3ZlKCd3aW5nX29yYicpO1xuICAgIHB1bHNlSGFwdGljKDE4KTtcbiAgICB0aGlzLnVwZGF0ZUh1ZCgpO1xuICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUb2dnbGVhYmxlIEZvY3VzIE1vZGUgKFEgS2V5KTpcbiAgICogLSBQcmVzc2luZyBRIG9uY2UgYWN0aXZhdGVzIHRpbWUtc2xvdyAoaWYgc3RhciBlbmVyZ3kgPiAwKSBhbmQgZHJhaW5zIGVuZXJneSBncmFkdWFsbHkuXG4gICAqIC0gUHJlc3NpbmcgUSBhZ2FpbiBpbW1lZGlhdGVseSBkZWFjdGl2YXRlcyBGb2N1cyBNb2RlLCBwcmVzZXJ2aW5nIHJlbWFpbmluZyBzdGFyIGVuZXJneS5cbiAgICovXG4gIHB1YmxpYyB0b2dnbGVGb2N1cygpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMuZm9jdXNBY3RpdmUpIHtcbiAgICAgIHRoaXMuZm9jdXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuZm9jdXNWaWduZXR0ZUVsLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Rm9jdXNFbmQoKTtcbiAgICAgIHRoaXMuc2hvd0NhbGxvdXQoJ2ZvY3VzX29mZicpO1xuICAgICAgdGhpcy51cGRhdGVIdWQoKTtcbiAgICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1vbWVudHVtIDwgRk9DVVNfTUlOX0FDVElWQVRFKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5mb2N1c0FjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5mb2N1c1ZpZ25ldHRlRWwuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgdGhpcy5hdWRpby5wbGF5Rm9jdXNTdGFydCgpO1xuICAgIHRoaXMuYWRkQ2FtZXJhUHVuY2goMC4wNSwgLTIuNSwgMC4zNCk7XG4gICAgdGhpcy5zaG93Q2FsbG91dCgnZm9jdXNfb24nKTtcbiAgICB0aGlzLmNoYWxsZW5nZXMucmVjb3JkRm9jdXNVc2VkKCk7XG4gICAgdGhpcy5yZW5kZXJDaGFsbGVuZ2VzVWkoZmFsc2UpO1xuICAgIHRoaXMuc3Bhd25TcGFya3ModGhpcy5weCwgdGhpcy5weSArIDEuMCwgdGhpcy5weiwgMTIsIDB4NmVmN2ZmKTtcbiAgICBwdWxzZUhhcHRpYygxOCk7XG4gICAgdGhpcy51cGRhdGVIdWQoKTtcbiAgICB0aGlzLnN5bmNTdGF0ZVNuYXBzaG90KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYWN0aXZhdGVGb2N1cygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy50b2dnbGVGb2N1cygpO1xuICB9XG5cbiAgcHVibGljIGFjdGl2YXRlTWFnbmV0KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMubWFnbmV0VGltZXIgPiAwIHx8IHRoaXMubWFnbmV0Q29vbGRvd24gPiAwIHx8IHRoaXMubW9tZW50dW0gPCBNQUdORVRfQ09TVCkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5tYXgoMCwgdGhpcy5tb21lbnR1bSAtIE1BR05FVF9DT1NUKTtcbiAgICB0aGlzLm1hZ25ldFRpbWVyID0gTUFHTkVUX0RVUkFUSU9OO1xuICAgIHRoaXMuYXVkaW8ucGxheU1hZ25ldFN0YXJ0KCk7XG4gICAgdGhpcy5hZGRDYW1lcmFQdW5jaCgwLjA2LCAyLjIsIDAuMjgpO1xuICAgIHRoaXMuc2hvd0NhbGxvdXQoJ21hZ25ldF9vbicpO1xuICAgIHRoaXMuc3Bhd25TcGFya3ModGhpcy5weCwgdGhpcy5weSArIDEuMCwgdGhpcy5weiwgMTIsIDB4ZDA4YmZmKTtcbiAgICBwdWxzZUhhcHRpYygxOCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclR1cm4odHVybkRpcjogJ2xlZnQnIHwgJ3JpZ2h0Jyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2hlY2sgPSB0aGlzLnJvb2Z0b3BzLmZpbmRBY3RpdmVUdXJuWm9uZSh0aGlzLnB4LCB0aGlzLnB6LCB0aGlzLmRpckluZGV4KTtcbiAgICBpZiAoIWNoZWNrIHx8ICFjaGVjay5pbldpbmRvdykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGFsbG93ZWQgPSBjaGVjay5zZWcudHVyblpvbmUhLmFsbG93ZWQ7XG4gICAgaWYgKGFsbG93ZWQgIT09ICdib3RoJyAmJiBhbGxvd2VkICE9PSB0dXJuRGlyKSByZXR1cm4gZmFsc2U7XG4gICAgcmV0dXJuIHRoaXMucGVyZm9ybVR1cm4oY2hlY2suc2VnLCB0dXJuRGlyKTtcbiAgfVxuXG4gIHByaXZhdGUgcGVyZm9ybVR1cm4oanVuY3Rpb25TZWc6IFJvb2Z0b3BTZWdtZW50LCB0dXJuRGlyOiAnbGVmdCcgfCAncmlnaHQnKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV3U2VnID0gdGhpcy5yb29mdG9wcy5jb21taXRUdXJuKGp1bmN0aW9uU2VnLCB0dXJuRGlyKTtcbiAgICBpZiAoIW5ld1NlZykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgZGVsdGFEaXIgPSB0dXJuRGlyID09PSAncmlnaHQnID8gMSA6IDM7XG4gICAgdGhpcy5kaXJJbmRleCA9ICh0aGlzLmRpckluZGV4ICsgZGVsdGFEaXIpICUgNDtcbiAgICB0aGlzLnRhcmdldFlhdyArPSB0dXJuRGlyID09PSAncmlnaHQnID8gLU1hdGguUEkgLyAyIDogTWF0aC5QSSAvIDI7XG5cbiAgICAvLyBTa2F0ZS1zdHlsZSBjYXJ2aW5nIGxlYW4gJiBjcmlzcCBtb21lbnR1bSBib251cyFcbiAgICB0aGlzLmNhcnZlTGVhbiA9IHR1cm5EaXIgPT09ICdyaWdodCcgPyAxLjE4IDogLTEuMTg7XG4gICAgdGhpcy52eCA9IDA7XG4gICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArIDEwKTtcblxuICAgIC8vIEdlbnRseSBrZWVwIHJ1bm5lciB3aXRoaW4gdGhlIG5ldyBicmFuY2gncyBsYXRlcmFsIGJvdW5kcyBpZiB0dXJuaW5nIHNsaWdodGx5IGVhcmx5L2xhdGVcbiAgICBjb25zdCBsb2NhbE5ldyA9IHRoaXMucm9vZnRvcHMud29ybGRUb0xvY2FsKG5ld1NlZywgdGhpcy5weCwgdGhpcy5weik7XG4gICAgY29uc3QgbWF4TGF0ID0gbmV3U2VnLndpZHRoICogMC41IC0gMC45O1xuICAgIGNvbnN0IGNsYW1wZWRMeCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChsb2NhbE5ldy5seCwgLW1heExhdCwgbWF4TGF0KTtcbiAgICBpZiAoTWF0aC5hYnMoY2xhbXBlZEx4IC0gbG9jYWxOZXcubHgpID4gMC4wNSkge1xuICAgICAgY29uc3Qgc25hcHBlZCA9IHRoaXMucm9vZnRvcHMubG9jYWxUb1dvcmxkKG5ld1NlZywgY2xhbXBlZEx4LCBsb2NhbE5ldy5seik7XG4gICAgICB0aGlzLnB4ID0gc25hcHBlZC54O1xuICAgICAgdGhpcy5weiA9IHNuYXBwZWQuejtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2ZVR1cm5PcHRpb25zID0gJ25vbmUnO1xuICAgIHRoaXMuYWN0aXZlVHVyblNlZyA9IG51bGw7XG4gICAgdGhpcy50dXJuSW5kaWNhdG9yRWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICdyaWdodCcsICdib3RoJyk7XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXlDYXJ2ZVR1cm4oKTtcbiAgICB0aGlzLnNwYXduU3BhcmtzKHRoaXMucHgsIHRoaXMucHkgKyAwLjI1LCB0aGlzLnB6LCAxNCwgdHVybkRpciA9PT0gJ2xlZnQnID8gMHg0OGU1ZmYgOiAweGZmNTJjOCk7XG4gICAgdGhpcy5yZWdpc3RlclBhcmtvdXJNb3ZlKHR1cm5EaXIgPT09ICdsZWZ0JyA/ICd0dXJuX2xlZnQnIDogJ3R1cm5fcmlnaHQnKTtcbiAgICB0aGlzLmFkZENhbWVyYVB1bmNoKDAuMTIsIDMuMiwgMC4zNCk7XG4gICAgdGhpcy5oYW5kbGVDaGFsbGVuZ2VQcm9ncmVzcyh0aGlzLmNoYWxsZW5nZXMucmVjb3JkVHVybigpKTtcbiAgICBwdWxzZUhhcHRpYygxOCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNob3dDYWxsb3V0KGtleTogQ2FsbG91dEtleSwgc3VmZml4ID0gJycpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RDYWxsb3V0S2V5ID0ga2V5O1xuICAgIHRoaXMubGFzdENhbGxvdXRTdWZmaXggPSBzdWZmaXg7XG4gICAgY29uc3QgdHIgPSBUUkFOU0xBVElPTlNbdGhpcy5sYW5nXTtcbiAgICB0aGlzLmNhbGxvdXRFbC50ZXh0Q29udGVudCA9IGAke3RyLmNhbGxvdXRzW2tleV19JHtzdWZmaXh9YDtcbiAgICB0aGlzLmNhbGxvdXRFbC5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgdGhpcy5jYWxsb3V0VGltZXIgPSAxLjI7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJGYWlsKHJlYXNvbktleTogRmFpbFJlYXNvbktleSwgZnJvbUltcGFjdCA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnNjcmVlbiA9ICdmYWxsaW5nJztcbiAgICB0aGlzLmFjdGlvbiA9ICdmYWxsJztcbiAgICB0aGlzLmZhaWxSZWFzb25LZXkgPSByZWFzb25LZXk7XG4gICAgdGhpcy5mYWlsUmVhc29uID0gVFJBTlNMQVRJT05TW3RoaXMubGFuZ10uZmFpbFJlYXNvbnNbcmVhc29uS2V5XTtcbiAgICB0aGlzLmZhbGxGcm9tSW1wYWN0ID0gZnJvbUltcGFjdDtcbiAgICB0aGlzLmZhbGxTbG93TW9UaW1lciA9IDEuNDU7XG4gICAgdGhpcy5mb2N1c0FjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMubWFnbmV0VGltZXIgPSAwO1xuICAgIHRoaXMuZ2xpZGVUaW1lciA9IDA7XG4gICAgdGhpcy5haXJCb29zdENoYXJnZXMgPSAwO1xuICAgIHRoaXMuaXNHbGlkaW5nID0gZmFsc2U7XG4gICAgdGhpcy50aW1lU2NhbGUgPSAxLjA7XG4gICAgdGhpcy5jYW1lcmEudXAuc2V0KDAsIDEsIDApO1xuICAgIHRoaXMucmVzZXRDYW1lcmFGeCgpO1xuICAgIHRoaXMuZm9jdXNWaWduZXR0ZUVsLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgIHRoaXMuaHVkRmxpZ2h0UGlsbEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgIHRoaXMuaHVkQ29tYm9QaWxsRWwuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgdGhpcy50dXJuSW5kaWNhdG9yRWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICdyaWdodCcsICdib3RoJyk7XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICB0aGlzLmF1ZGlvLnNldFRpbWVTY2FsZSgxLjApO1xuXG4gICAgaWYgKGZyb21JbXBhY3QpIHtcbiAgICAgIHRoaXMuc3BlZWQgPSAwO1xuICAgICAgdGhpcy52eCAqPSAwLjI1O1xuICAgICAgdGhpcy52eSA9IE1hdGgubWF4KHRoaXMudnksIDIuMik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudnkgPSBNYXRoLm1pbih0aGlzLnZ5LCAtMi41KTtcbiAgICB9XG4gICAgdGhpcy5jYW1lcmFTaGFrZSA9IDAuNDU7XG4gICAgdGhpcy5hdWRpby5wbGF5RmFsbCgpO1xuICAgIHB1bHNlSGFwdGljKDQ1KTtcblxuICAgIGlmICh0aGlzLmRpc3RhbmNlID4gdGhpcy5yZWNvcmRzLmJlc3REaXN0YW5jZSkge1xuICAgICAgdGhpcy5yZWNvcmRzLmJlc3REaXN0YW5jZSA9IHRoaXMuZGlzdGFuY2U7XG4gICAgfVxuICAgIGlmICh0aGlzLnNoYXJkcyA+IHRoaXMucmVjb3Jkcy5iZXN0U2hhcmRzKSB7XG4gICAgICB0aGlzLnJlY29yZHMuYmVzdFNoYXJkcyA9IHRoaXMuc2hhcmRzO1xuICAgIH1cbiAgICB0aGlzLnJlY29yZHMudG90YWxTaGFyZHMgKz0gdGhpcy5zaGFyZHM7XG4gICAgdGhpcy5yZWNvcmRzLmNoYWxsZW5nZXMgPSB0aGlzLmNoYWxsZW5nZXMuc2VyaWFsaXplKCk7XG4gICAgc2F2ZVJlY29yZHModGhpcy5yZWNvcmRzKTtcbiAgICB0aGlzLnN5bmNTdGF0ZVNuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIGlzTmV3UmVjb3JkUnVuKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICAodGhpcy5kaXN0YW5jZSA+IHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2UgJiYgdGhpcy5kaXN0YW5jZSA+IDApIHx8XG4gICAgICAodGhpcy5zaGFyZHMgPiB0aGlzLnJ1blN0YXJ0QmVzdFNoYXJkcyAmJiB0aGlzLnNoYXJkcyA+IDApXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlR2FtZU92ZXJDb21wYXJpc29uKCk6IHZvaWQge1xuICAgIGNvbnN0IHRyID0gVFJBTlNMQVRJT05TW3RoaXMubGFuZ107XG4gICAgY29uc3QgaXNOZXcgPSB0aGlzLmlzTmV3UmVjb3JkUnVuKCk7XG4gICAgdGhpcy5nb05ld1JlY29yZEVsLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBpc05ldyk7XG5cbiAgICBjb25zdCBiZXN0U2hhcmRzID0gTWF0aC5tYXgodGhpcy5yZWNvcmRzLmJlc3RTaGFyZHMsIHRoaXMuc2hhcmRzKTtcbiAgICBpZiAodGhpcy5kaXN0YW5jZSA+IHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2UgJiYgdGhpcy5ydW5TdGFydEJlc3REaXN0YW5jZSA+IDApIHtcbiAgICAgIGNvbnN0IGRlbHRhID0gdGhpcy5kaXN0YW5jZSAtIHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2U7XG4gICAgICB0aGlzLmdvQ29tcGFyaXNvbkVsLnRleHRDb250ZW50ID0gYCR7dHIuZ29CZWF0QnkoZGVsdGEpfSBcdTIwMjIgJHt0ci5nb0Jlc3RTaGFyZHMoYmVzdFNoYXJkcyl9YDtcbiAgICAgIHRoaXMuZ29Db21wYXJpc29uRWwuY2xhc3NMaXN0LmFkZCgnaGlnaGxpZ2h0Jyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnJ1blN0YXJ0QmVzdERpc3RhbmNlID4gdGhpcy5kaXN0YW5jZSkge1xuICAgICAgY29uc3QgcmVtYWluaW5nID0gdGhpcy5ydW5TdGFydEJlc3REaXN0YW5jZSAtIHRoaXMuZGlzdGFuY2U7XG4gICAgICB0aGlzLmdvQ29tcGFyaXNvbkVsLnRleHRDb250ZW50ID0gYCR7dHIuZ29Ub0JlYXQocmVtYWluaW5nKX0gXHUyMDIyICR7dHIuZ29CZXN0U2hhcmRzKGJlc3RTaGFyZHMpfWA7XG4gICAgICB0aGlzLmdvQ29tcGFyaXNvbkVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZ2hsaWdodCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmdvQ29tcGFyaXNvbkVsLnRleHRDb250ZW50ID0gdHIuZ29CZXN0U2hhcmRzKGJlc3RTaGFyZHMpO1xuICAgICAgdGhpcy5nb0NvbXBhcmlzb25FbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWdobGlnaHQnLCBpc05ldyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaG93R2FtZU92ZXIoKTogdm9pZCB7XG4gICAgY29uc3QgdHIgPSBUUkFOU0xBVElPTlNbdGhpcy5sYW5nXTtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5odWRFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5mb2N1c1ZpZ25ldHRlRWwuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgdGhpcy50dXJuSW5kaWNhdG9yRWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICdyaWdodCcsICdib3RoJyk7XG4gICAgdGhpcy5jaGFsbGVuZ2VUb2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICB0aGlzLnJlc2V0Q2FtZXJhRngoKTtcbiAgICB0aGlzLmdvUmVhc29uRWwudGV4dENvbnRlbnQgPSB0aGlzLmZhaWxSZWFzb25LZXlcbiAgICAgID8gdHIuZmFpbFJlYXNvbnNbdGhpcy5mYWlsUmVhc29uS2V5XVxuICAgICAgOiB0aGlzLmZhaWxSZWFzb247XG4gICAgdGhpcy5nb0Rpc3RFbC50ZXh0Q29udGVudCA9IGAke3RoaXMuZGlzdGFuY2V9IG1gO1xuICAgIHRoaXMuZ29CZXN0RWwudGV4dENvbnRlbnQgPSBgJHt0aGlzLnJlY29yZHMuYmVzdERpc3RhbmNlfSBtYDtcbiAgICB0aGlzLmdvU2hhcmRzRWwudGV4dENvbnRlbnQgPSBgXHUyNjA1ICR7dGhpcy5zaGFyZHN9YDtcbiAgICB0aGlzLnVwZGF0ZUdhbWVPdmVyQ29tcGFyaXNvbigpO1xuXG4gICAgLy8gQXV0by1yZWNvcmQgcXVhbGlmeWluZyBUb3AgMTAgYXJjYWRlIHJ1biB3aXRoIG9wdGlvbmFsIGhhbmRsZSBjdXN0b21pemF0aW9uXG4gICAgdGhpcy5sYXN0UnVuRW50cnlJZCA9IG51bGw7XG4gICAgdGhpcy5wZW5kaW5nUnVuUmFuayA9IC0xO1xuICAgIHRoaXMuZ29MYlNhdmVkRWwudGV4dENvbnRlbnQgPSAnJztcbiAgICBpZiAocXVhbGlmaWVzRm9yTGVhZGVyYm9hcmQodGhpcy5sZWFkZXJib2FyZCwgdGhpcy5kaXN0YW5jZSkpIHtcbiAgICAgIGNvbnN0IHJ1bklkID0gYHJ1bl8ke0RhdGUubm93KCl9XyR7TWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOTk5OSl9YDtcbiAgICAgIGNvbnN0IGRlZmF1bHROYW1lID0gdGhpcy5wbGF5ZXJOYW1lIHx8IHRyLmxlYWRlcmJvYXJkRGVmYXVsdE5hbWU7XG4gICAgICBjb25zdCByZXMgPSB1cHNlcnRMZWFkZXJib2FyZFJ1bih0aGlzLmxlYWRlcmJvYXJkLCB7XG4gICAgICAgIGlkOiBydW5JZCxcbiAgICAgICAgbmFtZTogc2FuaXRpemVBcmNhZGVIYW5kbGUoZGVmYXVsdE5hbWUsIHRyLmxlYWRlcmJvYXJkRGVmYXVsdE5hbWUpLFxuICAgICAgICBkaXN0YW5jZTogdGhpcy5kaXN0YW5jZSxcbiAgICAgICAgc2hhcmRzOiB0aGlzLnNoYXJkcyxcbiAgICAgICAgbWF4Q29tYm86IHRoaXMubWF4Q29tYm9UaGlzUnVuLFxuICAgICAgICBvdXRmaXQ6IHRoaXMub3V0Zml0LFxuICAgICAgICBkYXRlOiBnZXRUb2RheURhdGVLZXkoKSxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5sZWFkZXJib2FyZCA9IHJlcy5lbnRyaWVzO1xuICAgICAgdGhpcy5yZWNvcmRzLmxlYWRlcmJvYXJkID0gdGhpcy5sZWFkZXJib2FyZDtcbiAgICAgIHNhdmVMZWFkZXJib2FyZFN5bmModGhpcy5sZWFkZXJib2FyZCk7XG4gICAgICBzYXZlUmVjb3Jkcyh0aGlzLnJlY29yZHMpO1xuICAgICAgdGhpcy5sYXN0UnVuRW50cnlJZCA9IHJ1bklkO1xuICAgICAgdGhpcy5wZW5kaW5nUnVuUmFuayA9IHJlcy5yYW5rO1xuICAgICAgdGhpcy5nb0xiUHJvbXB0RWwudGV4dENvbnRlbnQgPSB0ci5sZWFkZXJib2FyZE5hbWVQcm9tcHQocmVzLnJhbmspO1xuICAgICAgdGhpcy5nb0xiTmFtZUlucHV0LnZhbHVlID0gdGhpcy5wbGF5ZXJOYW1lIHx8IHRyLmxlYWRlcmJvYXJkRGVmYXVsdE5hbWU7XG4gICAgICB0aGlzLmdvTGJFbnRyeUVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMucmVuZGVyTGVhZGVyYm9hcmRVaSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmdvTGJFbnRyeUVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9XG5cbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zeW5jU3RhdGVTbmFwc2hvdCgpO1xuICB9XG5cbiAgLyoqXG4gICAqIEtlZXBzIHRoZSBydW5uZXIgc3RyaWN0bHkgb3V0c2lkZSBzb2xpZCBza3lzY3JhcGVyIGJ1aWxkaW5nIHZvbHVtZXMgYmVsb3cgdGhlIHJvb2YgZGVja1xuICAgKiBpbiBhbnkgY2FyZGluYWwgb3JpZW50YXRpb24uXG4gICAqL1xuICBwcml2YXRlIHJlc29sdmVCdWlsZGluZ0NvbGxpc2lvbnMocHJldlg6IG51bWJlciwgcHJldlo6IG51bWJlciwgaXNGYWxsaW5nOiBib29sZWFuKTogYm9vbGVhbiB7XG4gICAgY29uc3QgciA9IDAuNDtcbiAgICBmb3IgKGNvbnN0IHNlZyBvZiB0aGlzLnJvb2Z0b3BzLnNlZ21lbnRzKSB7XG4gICAgICBpZiAodGhpcy5weSA+PSBzZWcueVRvcCAtIDAuMzUpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBjdXJyID0gdGhpcy5yb29mdG9wcy53b3JsZFRvTG9jYWwoc2VnLCB0aGlzLnB4LCB0aGlzLnB6KTtcbiAgICAgIGNvbnN0IHByZXYgPSB0aGlzLnJvb2Z0b3BzLndvcmxkVG9Mb2NhbChzZWcsIHByZXZYLCBwcmV2Wik7XG4gICAgICBjb25zdCBoYWxmVyA9IHNlZy53aWR0aCAqIDAuNSArIHI7XG5cbiAgICAgIGlmIChjdXJyLmx4ID4gLWhhbGZXICYmIGN1cnIubHggPCBoYWxmVyAmJiBjdXJyLmZ3ZCA+IC1yICYmIGN1cnIuZndkIDwgc2VnLmxlbmd0aCArIHIpIHtcbiAgICAgICAgaWYgKHByZXYuZndkIDw9IC1yICsgMC4yKSB7XG4gICAgICAgICAgY29uc3Qgb3V0ID0gdGhpcy5yb29mdG9wcy5sb2NhbFRvV29ybGQoc2VnLCBjdXJyLmx4LCByICsgMC4wNik7XG4gICAgICAgICAgdGhpcy5weCA9IG91dC54O1xuICAgICAgICAgIHRoaXMucHogPSBvdXQuejtcbiAgICAgICAgICB0aGlzLnNwZWVkID0gMDtcbiAgICAgICAgICBpZiAoIWlzRmFsbGluZykge1xuICAgICAgICAgICAgdGhpcy50cmlnZ2VyRmFpbCgnZmFjYWRlJywgdHJ1ZSk7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgcHVzaExlZnQgPSBwcmV2Lmx4IDw9IDA7XG4gICAgICAgICAgY29uc3QgcHVzaGVkTHggPSBwdXNoTGVmdCA/IC1oYWxmVyAtIDAuMDggOiBoYWxmVyArIDAuMDg7XG4gICAgICAgICAgY29uc3Qgb3V0ID0gdGhpcy5yb29mdG9wcy5sb2NhbFRvV29ybGQoc2VnLCBwdXNoZWRMeCwgY3Vyci5seik7XG4gICAgICAgICAgdGhpcy5weCA9IG91dC54O1xuICAgICAgICAgIHRoaXMucHogPSBvdXQuejtcbiAgICAgICAgICBpZiAoc2VnLmRpckluZGV4ID09PSB0aGlzLmRpckluZGV4KSB7XG4gICAgICAgICAgICBpZiAocHVzaExlZnQgJiYgdGhpcy52eCA+IDApIHRoaXMudnggPSAwO1xuICAgICAgICAgICAgaWYgKCFwdXNoTGVmdCAmJiB0aGlzLnZ4IDwgMCkgdGhpcy52eCA9IDA7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuICAgIHRoaXMuc2ltVGltZSArPSBkdDtcbiAgICBjb25zdCBiZWF0UHVsc2UgPSB0aGlzLmF1ZGlvLmdldEJlYXRQdWxzZSh0aGlzLmVsYXBzZWQpO1xuXG4gICAgaWYgKHRoaXMuY2FsbG91dFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5jYWxsb3V0VGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jYWxsb3V0VGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmNhbGxvdXRFbC5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZGlzdHJpY3RCYW5uZXJUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuZGlzdHJpY3RCYW5uZXJUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmRpc3RyaWN0QmFubmVyVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmRpc3RyaWN0QmFubmVyRWwuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLmNoYWxsZW5nZVRvYXN0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmNoYWxsZW5nZVRvYXN0VGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jaGFsbGVuZ2VUb2FzdFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5zaG93TmV4dENoYWxsZW5nZVRvYXN0KCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLnNwYXJrUG9vbCkge1xuICAgICAgaWYgKHNwLmxpZmUgPiAwKSB7XG4gICAgICAgIHNwLmxpZmUgLT0gZHQ7XG4gICAgICAgIHNwLm1lc2gucG9zaXRpb24uYWRkU2NhbGVkVmVjdG9yKHNwLnZlbCwgZHQpO1xuICAgICAgICBzcC52ZWwueSAtPSAxNCAqIGR0O1xuICAgICAgICBjb25zdCBhbHBoYSA9IE1hdGgubWF4KDAsIHNwLmxpZmUgLyBzcC5tYXhMaWZlKTtcbiAgICAgICAgKHNwLm1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwpLm9wYWNpdHkgPSBhbHBoYTtcbiAgICAgICAgc3AubWVzaC5zY2FsZS5zZXRTY2FsYXIoMC41ICsgYWxwaGEgKiAwLjcpO1xuICAgICAgICBpZiAoc3AubGlmZSA8PSAwKSBzcC5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucnVubmVyLnVwZGF0ZUFuaW1hdGlvbihkdCwgdGhpcy5lbGFwc2VkLCAnaWRsZScsIDAsIDAsIDI1LCAwLCBmYWxzZSwgZmFsc2UsIDAsIDApO1xuICAgICAgdGhpcy5yb29mdG9wcy51cGRhdGVTaGFyZHModGhpcy5lbGFwc2VkLCBkdCwgbnVsbCwgYmVhdFB1bHNlKTtcbiAgICAgIGNvbnN0IGF0bW8gPSB0aGlzLmF0bW9zcGhlcmUudXBkYXRlKGR0LCAwLCAwLCAwLCA2LCAwLCAwKTtcbiAgICAgIHRoaXMuYXBwbHlBdG1vc3BoZXJlRmVlZGJhY2soYXRtbywgZHQpO1xuICAgICAgdGhpcy5jaXR5U3RyZWV0LnVwZGF0ZShkdCwgMCwgMCk7XG5cbiAgICAgIGNvbnN0IHBvcnRyYWl0ID0gdGhpcy5nZXRQb3J0cmFpdEZhY3RvcigpO1xuICAgICAgY29uc3Qgb3JiaXRBbmdsZSA9IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDAuMjgpICogMC4yNDtcbiAgICAgIHRoaXMuY2FtZXJhLnVwLnNldCgwLCAxLCAwKTtcbiAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnNldChcbiAgICAgICAgMi4xIC0gcG9ydHJhaXQgKiAwLjQ1ICsgTWF0aC5zaW4ob3JiaXRBbmdsZSkgKiAoMS4xIC0gcG9ydHJhaXQgKiAwLjM1KSxcbiAgICAgICAgMS43OCArIHBvcnRyYWl0ICogMC4zNSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDAuNikgKiAwLjA4LFxuICAgICAgICAyLjU1ICsgcG9ydHJhaXQgKiAxLjE1XG4gICAgICApO1xuICAgICAgdGhpcy5jYW1lcmEubG9va0F0KDAuNDUgLSBwb3J0cmFpdCAqIDAuMywgMS4zMiAtIHBvcnRyYWl0ICogMC4xLCAtOC4wKTtcbiAgICAgIHRoaXMuc3luY1N0YXRlU25hcHNob3QoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGVwUGxheWluZyhkdCwgYmVhdFB1bHNlKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc2NyZWVuID09PSAnZmFsbGluZycpIHtcbiAgICAgIHRoaXMuc3RlcEZhbGxpbmcoZHQpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIGNvbnN0IGF0bW8gPSB0aGlzLmF0bW9zcGhlcmUudXBkYXRlKGR0ICogMC40LCB0aGlzLnB4LCB0aGlzLnB5LCB0aGlzLnB6LCA0LCB0aGlzLmN1cnJlbnRZYXcsIHRoaXMuZGlzdGFuY2UpO1xuICAgICAgdGhpcy5hcHBseUF0bW9zcGhlcmVGZWVkYmFjayhhdG1vLCBkdCAqIDAuNCk7XG4gICAgICB0aGlzLmNpdHlTdHJlZXQudXBkYXRlKGR0ICogMC40LCB0aGlzLnB4LCB0aGlzLnB6KTtcbiAgICAgIHRoaXMucm9vZnRvcHMudXBkYXRlU2hhcmRzKHRoaXMuZWxhcHNlZCwgZHQgKiAwLjQsIG51bGwsIGJlYXRQdWxzZSk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jU3RhdGVTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwUGxheWluZyhkdDogbnVtYmVyLCBiZWF0UHVsc2U6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRyID0gVFJBTlNMQVRJT05TW3RoaXMubGFuZ107XG4gICAgdGhpcy5ydW5UaW1lICs9IGR0O1xuICAgIGlmICh0aGlzLnJ1blRpbWUgPiA2LjUpIHtcbiAgICAgIHRoaXMuY29udHJvbHNIaW50RWwuY2xhc3NMaXN0LmFkZCgnZmFkZWQnKTtcbiAgICB9XG5cbiAgICBjb25zdCBpbnAgPSB0aGlzLmlucHV0LnBvbGwoZHQpO1xuXG4gICAgLy8gUSAoVG9nZ2xlYWJsZSBPZGFrIE1vZHUpIGFuZCBFIChZXHUwMTMxbGRcdTAxMzF6IE1cdTAxMzFrbmF0XHUwMTMxc1x1MDEzMSlcbiAgICBpZiAoaW5wLmZvY3VzUHJlc3NlZCkge1xuICAgICAgdGhpcy50b2dnbGVGb2N1cygpO1xuICAgIH1cbiAgICBpZiAoaW5wLm1hZ25ldFByZXNzZWQpIHtcbiAgICAgIHRoaXMuYWN0aXZhdGVNYWduZXQoKTtcbiAgICB9XG5cbiAgICAvLyBEcmFpbiBzdGFyIGVuZXJneSBncmFkdWFsbHkgd2hpbGUgRm9jdXMgTW9kZSBpcyB0b2dnbGVkIE9OOyBhdXRvLWRlYWN0aXZhdGUgYXQgMFxuICAgIGlmICh0aGlzLmZvY3VzQWN0aXZlKSB7XG4gICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5tYXgoMCwgdGhpcy5tb21lbnR1bSAtIEZPQ1VTX0RSQUlOX1BFUl9TRUMgKiBkdCk7XG4gICAgICBpZiAodGhpcy5tb21lbnR1bSA8PSAwKSB7XG4gICAgICAgIHRoaXMuZm9jdXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5mb2N1c1ZpZ25ldHRlRWwuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUZvY3VzRW5kKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubWFnbmV0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLm1hZ25ldFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5tYWduZXRUaW1lciAtIGR0KTtcbiAgICAgIGlmICh0aGlzLm1hZ25ldFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5tYWduZXRDb29sZG93biA9IE1BR05FVF9DT09MRE9XTjtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMubWFnbmV0Q29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLm1hZ25ldENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5tYWduZXRDb29sZG93biAtIGR0KTtcbiAgICB9XG5cbiAgICAvLyBTbW9vdGggdGltZS1zY2FsZSB0cmFuc2l0aW9uIGZvciBPZGFrIE1vZHVcbiAgICBjb25zdCB0YXJnZXRTY2FsZSA9IHRoaXMuZm9jdXNBY3RpdmUgPyBGT0NVU19USU1FX1NDQUxFIDogMS4wO1xuICAgIHRoaXMudGltZVNjYWxlID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy50aW1lU2NhbGUsIHRhcmdldFNjYWxlLCBNYXRoLm1pbigxLCBkdCAqIDEyKSk7XG4gICAgdGhpcy5hdWRpby5zZXRUaW1lU2NhbGUodGhpcy50aW1lU2NhbGUpO1xuICAgIGNvbnN0IHdvcmxkRHQgPSBkdCAqIHRoaXMudGltZVNjYWxlO1xuXG4gICAgLy8gUGFya291ciBjb21ibyB3aW5kb3cgZGVjYXkgKHNsb3dzIGNsZWFubHkgZHVyaW5nIEZvY3VzIE1vZGUhKVxuICAgIGlmICh0aGlzLmNvbWJvVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmNvbWJvVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmNvbWJvVGltZXIgLSB3b3JsZER0KTtcbiAgICAgIGlmICh0aGlzLmNvbWJvVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnBhcmtvdXJDb21ibyA9IDA7XG4gICAgICAgIHRoaXMuY29tYm9NdWx0aXBsaWVyID0gMTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHZW50bGUgcGFzc2l2ZSBtb21lbnR1bSBkZWNheSB3aGVuIEZvY3VzIE1vZGUgaXMgb2ZmXG4gICAgaWYgKCF0aGlzLmZvY3VzQWN0aXZlKSB7XG4gICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5tYXgoMCwgdGhpcy5tb21lbnR1bSAtIHdvcmxkRHQgKiAxLjQpO1xuICAgIH1cbiAgICBpZiAodGhpcy5zaGFyZENvbWJvVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnNoYXJkQ29tYm9UaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnNoYXJkQ29tYm9UaW1lciA8PSAwKSB0aGlzLnNoYXJkQ29tYm8gPSAwO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmRhc2hUaW1lciA+IDApIHRoaXMuZGFzaFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5kYXNoVGltZXIgLSB3b3JsZER0KTtcbiAgICBpZiAodGhpcy5nbGlkZVRpbWVyID4gMCkgdGhpcy5nbGlkZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5nbGlkZVRpbWVyIC0gd29ybGREdCk7XG4gICAgaWYgKHRoaXMud2V0Qm9vc3RUaW1lciA+IDApIHRoaXMud2V0Qm9vc3RUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMud2V0Qm9vc3RUaW1lciAtIHdvcmxkRHQpO1xuICAgIGlmICh0aGlzLndhbGxEZXRhY2hDb29sZG93biA+IDApIHRoaXMud2FsbERldGFjaENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy53YWxsRGV0YWNoQ29vbGRvd24gLSBkdCk7XG4gICAgaWYgKHRoaXMuc2xpZGVCdWZmZXJUaW1lciA+IDApIHRoaXMuc2xpZGVCdWZmZXJUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuc2xpZGVCdWZmZXJUaW1lciAtIGR0KTtcbiAgICBpZiAodGhpcy5zbGlkZVRpbWVyID4gMCkge1xuICAgICAgdGhpcy5zbGlkZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5zbGlkZVRpbWVyIC0gd29ybGREdCk7XG4gICAgICBpZiAoaW5wLnNsaWRlSGVsZCAmJiB0aGlzLmdyb3VuZGVkICYmIHRoaXMuc2xpZGVUaW1lciA8IDAuMTQpIHtcbiAgICAgICAgdGhpcy5zbGlkZVRpbWVyID0gMC4xNDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayBhcHByb2FjaGluZy9hY3RpdmUgOTAtZGVncmVlIFR1cm4gWm9uZVxuICAgIGNvbnN0IHR1cm5DaGVjayA9IHRoaXMucm9vZnRvcHMuZmluZEFjdGl2ZVR1cm5ab25lKHRoaXMucHgsIHRoaXMucHosIHRoaXMuZGlySW5kZXgpO1xuICAgIGlmICh0dXJuQ2hlY2spIHtcbiAgICAgIGNvbnN0IGFsbG93ZWQgPSB0dXJuQ2hlY2suc2VnLnR1cm5ab25lIS5hbGxvd2VkO1xuICAgICAgdGhpcy5hY3RpdmVUdXJuT3B0aW9ucyA9IGFsbG93ZWQ7XG4gICAgICB0aGlzLmFjdGl2ZVR1cm5TZWcgPSB0dXJuQ2hlY2suc2VnO1xuXG4gICAgICAvLyBTaG93IGNyaXNwIGxvY2FsaXplZCB0dXJuIHByb21wdCAoYWRhcHRzIHRvIFRvdWNoIHZzIERlc2t0b3ApXG4gICAgICBjb25zdCB0b3VjaFVpID0gdGhpcy5pc1RvdWNoVWkoKTtcbiAgICAgIHRoaXMudHVybkluZGljYXRvckVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMudHVybkluZGljYXRvckVsLmNsYXNzTGlzdC50b2dnbGUoJ3JpZ2h0JywgYWxsb3dlZCA9PT0gJ3JpZ2h0Jyk7XG4gICAgICB0aGlzLnR1cm5JbmRpY2F0b3JFbC5jbGFzc0xpc3QudG9nZ2xlKCdib3RoJywgYWxsb3dlZCA9PT0gJ2JvdGgnKTtcbiAgICAgIGlmIChhbGxvd2VkID09PSAnbGVmdCcpIHtcbiAgICAgICAgdGhpcy50dXJuSW5kaWNhdG9yRWwudGV4dENvbnRlbnQgPSB0b3VjaFVpID8gdHIudHVybkxlZnRUb3VjaCA6IHRyLnR1cm5MZWZ0O1xuICAgICAgfSBlbHNlIGlmIChhbGxvd2VkID09PSAncmlnaHQnKSB7XG4gICAgICAgIHRoaXMudHVybkluZGljYXRvckVsLnRleHRDb250ZW50ID0gdG91Y2hVaSA/IHRyLnR1cm5SaWdodFRvdWNoIDogdHIudHVyblJpZ2h0O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy50dXJuSW5kaWNhdG9yRWwudGV4dENvbnRlbnQgPSB0b3VjaFVpID8gdHIudHVybkJvdGhUb3VjaCA6IHRyLnR1cm5Cb3RoO1xuICAgICAgfVxuXG4gICAgICBpZiAodHVybkNoZWNrLmluV2luZG93KSB7XG4gICAgICAgIGNvbnN0IHdhbnRMZWZ0ID0gaW5wLnR1cm5MZWZ0UHJlc3NlZCB8fCAoaW5wLnN0ZWVyIDwgLTAuNjUgJiYgdHVybkNoZWNrLmRpc3RUb0NlbnRlciA8PSAyLjQpO1xuICAgICAgICBjb25zdCB3YW50UmlnaHQgPSBpbnAudHVyblJpZ2h0UHJlc3NlZCB8fCAoaW5wLnN0ZWVyID4gMC42NSAmJiB0dXJuQ2hlY2suZGlzdFRvQ2VudGVyIDw9IDIuNCk7XG5cbiAgICAgICAgaWYgKHdhbnRMZWZ0ICYmIChhbGxvd2VkID09PSAnbGVmdCcgfHwgYWxsb3dlZCA9PT0gJ2JvdGgnKSkge1xuICAgICAgICAgIHRoaXMucGVyZm9ybVR1cm4odHVybkNoZWNrLnNlZywgJ2xlZnQnKTtcbiAgICAgICAgfSBlbHNlIGlmICh3YW50UmlnaHQgJiYgKGFsbG93ZWQgPT09ICdyaWdodCcgfHwgYWxsb3dlZCA9PT0gJ2JvdGgnKSkge1xuICAgICAgICAgIHRoaXMucGVyZm9ybVR1cm4odHVybkNoZWNrLnNlZywgJ3JpZ2h0Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hY3RpdmVUdXJuT3B0aW9ucyA9ICdub25lJztcbiAgICAgIHRoaXMuYWN0aXZlVHVyblNlZyA9IG51bGw7XG4gICAgICB0aGlzLnR1cm5JbmRpY2F0b3JFbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJywgJ3JpZ2h0JywgJ2JvdGgnKTtcbiAgICB9XG5cbiAgICBjb25zdCBkaXN0Qm9udXMgPSBNYXRoLm1pbig1LjAsIHRoaXMuZGlzdGFuY2UgKiAwLjAwOCk7XG4gICAgY29uc3QgbW9tZW50dW1Cb251cyA9ICh0aGlzLm1vbWVudHVtIC8gMTAwKSAqIDYuNTtcbiAgICBjb25zdCBkYXNoQm9udXMgPSB0aGlzLmRhc2hUaW1lciA+IDAgPyBET1VCTEVfREFTSF9CT09TVCA6IDA7XG4gICAgY29uc3Qgd2V0Qm9udXMgPSB0aGlzLndldEJvb3N0VGltZXIgPiAwID8gMy44IDogMDtcbiAgICBjb25zdCBnbGlkZUJvbnVzID0gdGhpcy5nbGlkZVRpbWVyID4gMCAmJiAhdGhpcy5ncm91bmRlZCA/IDEuOCA6IDA7XG4gICAgY29uc3QgdGFyZ2V0U3BlZWQgPSBNYXRoLm1pbihNQVhfU1BFRUQgKyA0LCBCQVNFX1NQRUVEICsgZGlzdEJvbnVzICsgbW9tZW50dW1Cb251cyArIGRhc2hCb251cyArIHdldEJvbnVzICsgZ2xpZGVCb251cyk7XG4gICAgdGhpcy5zcGVlZCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMuc3BlZWQsIHRhcmdldFNwZWVkLCBNYXRoLm1pbigxLCB3b3JsZER0ICogNikpO1xuXG4gICAgLy8gTGF0ZXJhbCBzdGVlcmluZyArIHN1YnRsZSBkcmlmdCBvbiB3ZXQgem9uZXNcbiAgICBjb25zdCBsYXRlcmFsU3BlZWQgPSA5Ljg7XG4gICAgY29uc3QgZHJpZnQgPSB0aGlzLndldEJvb3N0VGltZXIgPiAwID8gdGhpcy53ZXREcmlmdERpciAqIDEuMzUgOiAwO1xuICAgIGNvbnN0IHRhcmdldFZ4ID0gaW5wLnN0ZWVyICogbGF0ZXJhbFNwZWVkICsgZHJpZnQ7XG4gICAgY29uc3Qgc3RlZXJTbW9vdGggPSB0aGlzLndldEJvb3N0VGltZXIgPiAwID8gNi4wIDogMTUuMDtcbiAgICB0aGlzLnZ4ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy52eCwgdGFyZ2V0VngsIE1hdGgubWluKDEsIGR0ICogc3RlZXJTbW9vdGgpKTtcblxuICAgIC8vIERlY2F5IHNrYXRlLXN0eWxlIGNhcnZpbmcgbGVhbiBzbW9vdGhseSBiYWNrIHRvIDBcbiAgICB0aGlzLmNhcnZlTGVhbiA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMuY2FydmVMZWFuLCAwLCBNYXRoLm1pbigxLCBkdCAqIDQuOCkpO1xuXG4gICAgLy8gSW5zdGFudCBzbGlkZSAvIGZhc3QtZmFsbCBkaXZlXG4gICAgaWYgKGlucC5zbGlkZVByZXNzZWQpIHtcbiAgICAgIHRoaXMuc2xpZGVCdWZmZXJUaW1lciA9IDAuMjQ7XG4gICAgICBpZiAodGhpcy5ncm91bmRlZCkge1xuICAgICAgICB0aGlzLnNsaWRlVGltZXIgPSAwLjY1O1xuICAgICAgICB0aGlzLnNsaWRlQnVmZmVyVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTbGlkZSh0aGlzLndldEJvb3N0VGltZXIgPiAwIHx8IHRoaXMucmFpbkludGVuc2l0eSA+IDAuNjUpO1xuICAgICAgICBwdWxzZUhhcHRpYygxMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnZ5ID0gTWF0aC5taW4odGhpcy52eSwgLTE5LjUpO1xuICAgICAgICB0aGlzLmRhc2hUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuaXNHbGlkaW5nID0gZmFsc2U7XG4gICAgICAgIGlmICh0aGlzLndhbGxSdW5TaWRlKSB7XG4gICAgICAgICAgdGhpcy53YWxsUnVuU2lkZSA9IG51bGw7XG4gICAgICAgICAgdGhpcy53YWxsRGV0YWNoQ29vbGRvd24gPSAwLjIyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ295b3RlIHRpbWUgZ3JhY2Ugd2luZG93XG4gICAgaWYgKHRoaXMuZ3JvdW5kZWQpIHtcbiAgICAgIHRoaXMuY295b3RlVGltZXIgPSAwLjEzO1xuICAgICAgdGhpcy51c2VkRG91YmxlRGFzaCA9IGZhbHNlO1xuICAgICAgdGhpcy5pc0dsaWRpbmcgPSBmYWxzZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb3lvdGVUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuY295b3RlVGltZXIgLSB3b3JsZER0KTtcbiAgICB9XG5cbiAgICAvLyBKdW1wIC8gV2FsbC1KdW1wIC8gRG91YmxlLUp1bXAgRGFzaCAvIFdpbmctT3JiIEFpciBCb29zdFxuICAgIGlmIChpbnAuanVtcFByZXNzZWQpIHtcbiAgICAgIGlmICh0aGlzLndhbGxSdW5TaWRlKSB7XG4gICAgICAgIHRoaXMudnkgPSBKVU1QX1ZFTE9DSVRZICogMC45ODtcbiAgICAgICAgdGhpcy52eCA9IHRoaXMud2FsbFJ1blNpZGUgPT09ICdsZWZ0JyA/IDcuMiA6IC03LjI7XG4gICAgICAgIHRoaXMud2FsbFJ1blNpZGUgPSBudWxsO1xuICAgICAgICB0aGlzLndhbGxEZXRhY2hDb29sZG93biA9IDAuMjQ7XG4gICAgICAgIHRoaXMuZ3JvdW5kZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy51c2VkRG91YmxlRGFzaCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlKdW1wKCk7XG4gICAgICAgIHRoaXMuc3Bhd25TcGFya3ModGhpcy5weCwgdGhpcy5weSArIDAuOCwgdGhpcy5weiwgMTAsIDB4NTJlOGZmKTtcbiAgICAgICAgcHVsc2VIYXB0aWMoMTQpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmNveW90ZVRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLnZ5ID0gSlVNUF9WRUxPQ0lUWTtcbiAgICAgICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmNveW90ZVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5zbGlkZVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5zbGlkZUJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5SnVtcCgpO1xuICAgICAgICBwdWxzZUhhcHRpYygxMik7XG4gICAgICB9IGVsc2UgaWYgKCF0aGlzLnVzZWREb3VibGVEYXNoICYmIHRoaXMubW9tZW50dW0gPj0gREFTSF9DT1NUX01PTUVOVFVNKSB7XG4gICAgICAgIHRoaXMudXNlZERvdWJsZURhc2ggPSB0cnVlO1xuICAgICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5tYXgoMCwgdGhpcy5tb21lbnR1bSAtIERBU0hfQ09TVF9NT01FTlRVTSk7XG4gICAgICAgIHRoaXMudnkgPSBET1VCTEVfREFTSF9WWTtcbiAgICAgICAgLy8gV2luZyBPcmIgZXh0ZW5kcyBtaWQtYWlyIGRhc2ggZmxpZ2h0IGR1cmF0aW9uIVxuICAgICAgICB0aGlzLmRhc2hUaW1lciA9IHRoaXMuZ2xpZGVUaW1lciA+IDAgPyAwLjg1IDogMC40ODtcbiAgICAgICAgdGhpcy5zbGlkZVRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5zbGlkZUJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5ydW5uZXIudHJpZ2dlckRhc2hCdXJzdCgpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlEb3VibGVEYXNoKCk7XG4gICAgICAgIHRoaXMuc3Bhd25TcGFya3ModGhpcy5weCwgdGhpcy5weSArIDAuOSwgdGhpcy5weiwgMTQsIHRoaXMuZ2xpZGVUaW1lciA+IDAgPyAweGZmZDg2NiA6IDB4OGVmN2ZmKTtcbiAgICAgICAgdGhpcy5yZWdpc3RlclBhcmtvdXJNb3ZlKHRoaXMuZ2xpZGVUaW1lciA+IDAgPyAnbG9uZ193aW5nX2Rhc2gnIDogJ3N0YXJfZGFzaCcpO1xuICAgICAgICB0aGlzLmFkZENhbWVyYVB1bmNoKDAuMTYsIDYuOCwgMC42Mik7XG4gICAgICAgIHRoaXMuaGFuZGxlQ2hhbGxlbmdlUHJvZ3Jlc3ModGhpcy5jaGFsbGVuZ2VzLnJlY29yZERhc2goKSk7XG4gICAgICAgIHB1bHNlSGFwdGljKDI0KTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5haXJCb29zdENoYXJnZXMgPiAwKSB7XG4gICAgICAgIC8vIEV4dHJhIG1pZC1haXIgZmxpZ2h0IGNoYXJnZSBncmFudGVkIGJ5IGNvbGxlY3RpYmxlIFdpbmcgT3JicyFcbiAgICAgICAgdGhpcy5haXJCb29zdENoYXJnZXMtLTtcbiAgICAgICAgdGhpcy52eSA9IERPVUJMRV9EQVNIX1ZZICogMS4wODtcbiAgICAgICAgdGhpcy5kYXNoVGltZXIgPSB0aGlzLmdsaWRlVGltZXIgPiAwID8gMC44NSA6IDAuNjI7XG4gICAgICAgIHRoaXMuc2xpZGVUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuc2xpZGVCdWZmZXJUaW1lciA9IDA7XG4gICAgICAgIHRoaXMucnVubmVyLnRyaWdnZXJEYXNoQnVyc3QoKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5V2luZ0Jvb3N0KCk7XG4gICAgICAgIHRoaXMuc3Bhd25TcGFya3ModGhpcy5weCwgdGhpcy5weSArIDAuOSwgdGhpcy5weiwgMTYsIDB4ZmZkODY2KTtcbiAgICAgICAgdGhpcy5yZWdpc3RlclBhcmtvdXJNb3ZlKCd3aW5nX2Jvb3N0Jyk7XG4gICAgICAgIHRoaXMuYWRkQ2FtZXJhUHVuY2goMC4xNCwgNy40LCAwLjU4KTtcbiAgICAgICAgdGhpcy5oYW5kbGVDaGFsbGVuZ2VQcm9ncmVzcyh0aGlzLmNoYWxsZW5nZXMucmVjb3JkRGFzaCgpKTtcbiAgICAgICAgcHVsc2VIYXB0aWMoMjApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNhdmUgcHJldmlvdXMgcG9zaXRpb24gZm9yIHN3ZXB0IHNvbGlkIGNvbGxpc2lvbiByZXNvbHV0aW9uXG4gICAgY29uc3QgcHJldlggPSB0aGlzLnB4O1xuICAgIGNvbnN0IHByZXZZID0gdGhpcy5weTtcbiAgICBjb25zdCBwcmV2WiA9IHRoaXMucHo7XG4gICAgY29uc3Qgd2FzV2FsbFJ1bm5pbmcgPSB0aGlzLndhbGxSdW5TaWRlO1xuXG4gICAgLy8gSW50ZWdyYXRlIG1vdmVtZW50IGFsb25nIGN1cnJlbnQgY2FyZGluYWwgaGVhZGluZyBiYXNpc1xuICAgIGNvbnN0IGJhc2lzID0gZ2V0RGlyQmFzaXModGhpcy5kaXJJbmRleCk7XG4gICAgdGhpcy5weCArPSBiYXNpcy5meCAqIHRoaXMuc3BlZWQgKiB3b3JsZER0O1xuICAgIHRoaXMucHogKz0gYmFzaXMuZnogKiB0aGlzLnNwZWVkICogd29ybGREdDtcbiAgICBpZiAoIXRoaXMud2FsbFJ1blNpZGUpIHtcbiAgICAgIHRoaXMucHggKz0gYmFzaXMucnggKiB0aGlzLnZ4ICogd29ybGREdDtcbiAgICAgIHRoaXMucHogKz0gYmFzaXMucnogKiB0aGlzLnZ4ICogd29ybGREdDtcbiAgICB9XG5cbiAgICAvLyBTb2xpZCBzaWRlIHdhbGwtcnVuIHBhbmVscyAoY2hlY2tlZCBpbiBzZWdtZW50LWxvY2FsIGNvb3JkaW5hdGVzISlcbiAgICBjb25zdCBwbGF5ZXJSYWRpdXMgPSAwLjM2O1xuICAgIGNvbnN0IHBsYXllckhlaWdodCA9IHRoaXMuc2xpZGVUaW1lciA+IDAgPyAwLjgyIDogMS43MjtcbiAgICBsZXQgYXR0YWNoZWRQYW5lbDogeyBzZWc6IFJvb2Z0b3BTZWdtZW50OyB3cDogV2FsbFJ1blBhbmVsIH0gfCBudWxsID0gbnVsbDtcblxuICAgIGZvciAoY29uc3Qgc2VnIG9mIHRoaXMucm9vZnRvcHMuc2VnbWVudHMpIHtcbiAgICAgIGlmIChzZWcud2FsbFJ1bnMubGVuZ3RoID09PSAwIHx8IHNlZy5kaXJJbmRleCAhPT0gdGhpcy5kaXJJbmRleCkgY29udGludWU7XG4gICAgICBjb25zdCBsb2MgPSB0aGlzLnJvb2Z0b3BzLndvcmxkVG9Mb2NhbChzZWcsIHRoaXMucHgsIHRoaXMucHopO1xuICAgICAgaWYgKGxvYy5md2QgPCAtNCB8fCBsb2MuZndkID4gc2VnLmxlbmd0aCArIDQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcHJldkxvYyA9IHRoaXMucm9vZnRvcHMud29ybGRUb0xvY2FsKHNlZywgcHJldlgsIHByZXZaKTtcblxuICAgICAgZm9yIChjb25zdCB3cCBvZiBzZWcud2FsbFJ1bnMpIHtcbiAgICAgICAgY29uc3Qgd2l0aGluWiA9IGxvYy5seiA8PSB3cC5selN0YXJ0ICYmIGxvYy5seiA+PSB3cC5sekVuZDtcbiAgICAgICAgY29uc3Qgd2l0aGluWUJhcnJpZXIgPSB0aGlzLnB5IDwgd3AueU1heCArIDAuMSAmJiB0aGlzLnB5ICsgcGxheWVySGVpZ2h0ID4gd3AueU1pbiAtIDAuMjU7XG5cbiAgICAgICAgaWYgKHdpdGhpblogJiYgd2l0aGluWUJhcnJpZXIpIHtcbiAgICAgICAgICAvLyAxLiBTb2xpZCB3YWxsIGJhcnJpZXJcbiAgICAgICAgICBpZiAod3Auc2lkZSA9PT0gJ2xlZnQnKSB7XG4gICAgICAgICAgICBpZiAocHJldkxvYy5seCA+PSB3cC53YWxsTHggLSB3cC5oYWxmVGhpY2tuZXNzICYmIGxvYy5seCA8IHdwLmx4RmFjZSArIHBsYXllclJhZGl1cykge1xuICAgICAgICAgICAgICBjb25zdCBvdXQgPSB0aGlzLnJvb2Z0b3BzLmxvY2FsVG9Xb3JsZChzZWcsIHdwLmx4RmFjZSArIHBsYXllclJhZGl1cywgbG9jLmx6KTtcbiAgICAgICAgICAgICAgdGhpcy5weCA9IG91dC54O1xuICAgICAgICAgICAgICB0aGlzLnB6ID0gb3V0Lno7XG4gICAgICAgICAgICAgIGxvYy5seCA9IHdwLmx4RmFjZSArIHBsYXllclJhZGl1cztcbiAgICAgICAgICAgICAgaWYgKHRoaXMudnggPCAwKSB0aGlzLnZ4ID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKHByZXZMb2MubHggPD0gd3Aud2FsbEx4ICsgd3AuaGFsZlRoaWNrbmVzcyAmJiBsb2MubHggPiB3cC5seEZhY2UgLSBwbGF5ZXJSYWRpdXMpIHtcbiAgICAgICAgICAgICAgY29uc3Qgb3V0ID0gdGhpcy5yb29mdG9wcy5sb2NhbFRvV29ybGQoc2VnLCB3cC5seEZhY2UgLSBwbGF5ZXJSYWRpdXMsIGxvYy5seik7XG4gICAgICAgICAgICAgIHRoaXMucHggPSBvdXQueDtcbiAgICAgICAgICAgICAgdGhpcy5weiA9IG91dC56O1xuICAgICAgICAgICAgICBsb2MubHggPSB3cC5seEZhY2UgLSBwbGF5ZXJSYWRpdXM7XG4gICAgICAgICAgICAgIGlmICh0aGlzLnZ4ID4gMCkgdGhpcy52eCA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gMi4gRmlybSB3YWxsLXJ1biBtYWduZXRpYyBhdHRhY2htZW50XG4gICAgICAgICAgaWYgKCF0aGlzLmdyb3VuZGVkICYmIHRoaXMud2FsbERldGFjaENvb2xkb3duIDw9IDAgJiYgdGhpcy52eSA+IC0xNC41KSB7XG4gICAgICAgICAgICBjb25zdCB3aXRoaW5XYWxsWSA9IHRoaXMucHkgPj0gd3AueU1pbiAmJiB0aGlzLnB5IDw9IHdwLnlNYXg7XG4gICAgICAgICAgICBjb25zdCBpbm5lckRpc3QgPSB3cC5zaWRlID09PSAnbGVmdCcgPyBsb2MubHggLSB3cC5seEZhY2UgOiB3cC5seEZhY2UgLSBsb2MubHg7XG4gICAgICAgICAgICBjb25zdCBzdGVlcmluZ0F3YXlIYXJkID1cbiAgICAgICAgICAgICAgKHdwLnNpZGUgPT09ICdsZWZ0JyAmJiBpbnAuc3RlZXIgPiAwLjc4KSB8fFxuICAgICAgICAgICAgICAod3Auc2lkZSA9PT0gJ3JpZ2h0JyAmJiBpbnAuc3RlZXIgPCAtMC43OCk7XG5cbiAgICAgICAgICAgIGlmICh3aXRoaW5XYWxsWSAmJiAhc3RlZXJpbmdBd2F5SGFyZCAmJiAod2FzV2FsbFJ1bm5pbmcgPT09IHdwLnNpZGUgfHwgKGlubmVyRGlzdCA+PSAtMC4zNSAmJiBpbm5lckRpc3QgPD0gMS4zOCkpKSB7XG4gICAgICAgICAgICAgIGF0dGFjaGVkUGFuZWwgPSB7IHNlZywgd3AgfTtcbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoYXR0YWNoZWRQYW5lbCkgYnJlYWs7XG4gICAgfVxuXG4gICAgaWYgKGF0dGFjaGVkUGFuZWwpIHtcbiAgICAgIGNvbnN0IHsgc2VnLCB3cCB9ID0gYXR0YWNoZWRQYW5lbDtcbiAgICAgIHRoaXMud2FsbFJ1blNpZGUgPSB3cC5zaWRlO1xuICAgICAgY29uc3QgbG9jID0gdGhpcy5yb29mdG9wcy53b3JsZFRvTG9jYWwoc2VnLCB0aGlzLnB4LCB0aGlzLnB6KTtcbiAgICAgIGNvbnN0IHNuYXBwZWQgPSB0aGlzLnJvb2Z0b3BzLmxvY2FsVG9Xb3JsZChzZWcsIHdwLmx4RmFjZSArICh3cC5zaWRlID09PSAnbGVmdCcgPyAwLjQyIDogLTAuNDIpLCBsb2MubHopO1xuICAgICAgdGhpcy5weCA9IHNuYXBwZWQueDtcbiAgICAgIHRoaXMucHogPSBzbmFwcGVkLno7XG4gICAgICB0aGlzLnZ4ID0gMDtcbiAgICAgIHRoaXMudnkgPSAwO1xuICAgICAgdGhpcy5weSA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCh0aGlzLnB5LCB3cC55TWluICsgMC41NSwgd3AueU1heCAtIDAuODUpO1xuICAgICAgdGhpcy5zbGlkZVRpbWVyID0gMDtcbiAgICAgIHRoaXMudXNlZERvdWJsZURhc2ggPSBmYWxzZTtcbiAgICAgIHRoaXMuaXNHbGlkaW5nID0gZmFsc2U7XG4gICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vbWVudHVtICsgd29ybGREdCAqIDE4KTtcbiAgICAgIGlmICh3YXNXYWxsUnVubmluZyAhPT0gd3Auc2lkZSkge1xuICAgICAgICB0aGlzLnJlZ2lzdGVyUGFya291ck1vdmUoJ3dhbGxfcnVuJyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVdhbGxSdW4oKTtcbiAgICAgICAgdGhpcy5hZGRDYW1lcmFQdW5jaCgwLjA4LCAyLjgsIDAuMjgpO1xuICAgICAgICB0aGlzLmhhbmRsZUNoYWxsZW5nZVByb2dyZXNzKHRoaXMuY2hhbGxlbmdlcy5yZWNvcmRXYWxsUnVuKCkpO1xuICAgICAgICB0aGlzLnNwYXduU3BhcmtzKHRoaXMucHgsIHRoaXMucHkgKyAwLjgsIHRoaXMucHosIDgsIDB4NDhlNWZmKTtcbiAgICAgICAgcHVsc2VIYXB0aWMoMTIpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndhbGxSdW5TaWRlID0gbnVsbDtcbiAgICAgIGlmICh3YXNXYWxsUnVubmluZyAhPT0gbnVsbCAmJiAhdGhpcy5ncm91bmRlZCAmJiB0aGlzLndhbGxEZXRhY2hDb29sZG93biA8PSAwKSB7XG4gICAgICAgIHRoaXMudnkgPSBNYXRoLm1heCh0aGlzLnZ5LCA0LjQpO1xuICAgICAgICB0aGlzLmNveW90ZVRpbWVyID0gMC4xNjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHcmF2aXR5IHdpdGggV2luZy1PcmIgbG93LWdyYXZpdHkgZ2xpZGluZyBzdXBwb3J0XG4gICAgaWYgKCF0aGlzLndhbGxSdW5TaWRlKSB7XG4gICAgICBsZXQgZ3JhdiA9IEdSQVZJVFk7XG4gICAgICBpZiAodGhpcy5kYXNoVGltZXIgPiAwKSB7XG4gICAgICAgIGdyYXYgPSB0aGlzLmdsaWRlVGltZXIgPiAwID8gR1JBVklUWSAqIDAuMjYgOiBHUkFWSVRZICogMC41MjtcbiAgICAgICAgdGhpcy5pc0dsaWRpbmcgPSBmYWxzZTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5nbGlkZVRpbWVyID4gMCAmJiAhdGhpcy5ncm91bmRlZCAmJiAhaW5wLnNsaWRlSGVsZCkge1xuICAgICAgICB0aGlzLmlzR2xpZGluZyA9IGlucC5qdW1wSGVsZCAmJiB0aGlzLnZ5IDwgMDtcbiAgICAgICAgaWYgKHRoaXMuaXNHbGlkaW5nKSB7XG4gICAgICAgICAgZ3JhdiA9IEdSQVZJVFkgKiAwLjIyO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMudnkgPCAwKSB7XG4gICAgICAgICAgZ3JhdiA9IEdSQVZJVFkgKiAwLjQ2O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGdyYXYgPSBHUkFWSVRZICogMC43ODtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5pc0dsaWRpbmcgPSBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgdGhpcy52eSArPSBncmF2ICogd29ybGREdDtcbiAgICAgIGlmICh0aGlzLmlzR2xpZGluZykge1xuICAgICAgICB0aGlzLnZ5ID0gTWF0aC5tYXgodGhpcy52eSwgLTIuNik7XG4gICAgICB9XG4gICAgICB0aGlzLnB5ICs9IHRoaXMudnkgKiB3b3JsZER0O1xuICAgIH1cblxuICAgIC8vIEdyb3VuZCByb29mdG9wIGNvbGxpc2lvblxuICAgIGNvbnN0IHNlZyA9IHRoaXMucm9vZnRvcHMuZmluZEdyb3VuZEF0KHRoaXMucHgsIHRoaXMucHopO1xuICAgIHRoaXMuY3VycmVudFNlZyA9IHNlZztcblxuICAgIGlmIChzZWcgJiYgIXRoaXMud2FsbFJ1blNpZGUpIHtcbiAgICAgIGlmICh0aGlzLnZ5IDw9IDAgJiYgcHJldlkgPj0gc2VnLnlUb3AgLSAwLjU1ICYmIHRoaXMucHkgPD0gc2VnLnlUb3ApIHtcbiAgICAgICAgY29uc3QgaW1wYWN0U3BlZWQgPSBNYXRoLmFicyh0aGlzLnZ5KTtcbiAgICAgICAgdGhpcy5weSA9IHNlZy55VG9wO1xuICAgICAgICB0aGlzLnZ5ID0gMDtcbiAgICAgICAgY29uc3QganVzdExhbmRlZCA9ICF0aGlzLmdyb3VuZGVkO1xuICAgICAgICB0aGlzLmdyb3VuZGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5pc0dsaWRpbmcgPSBmYWxzZTtcbiAgICAgICAgaWYgKGp1c3RMYW5kZWQgJiYgaW1wYWN0U3BlZWQgPiAzLjUpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlMYW5kKGltcGFjdFNwZWVkLCB0aGlzLndldEJvb3N0VGltZXIgPiAwIHx8IHRoaXMucmFpbkludGVuc2l0eSA+IDAuNjUpO1xuICAgICAgICAgIGlmIChpbXBhY3RTcGVlZCA+IDcuNSkge1xuICAgICAgICAgICAgY29uc3QgbGFuZFNoYWtlID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKChpbXBhY3RTcGVlZCAtIDYuNSkgKiAwLjAxMiwgMC4wNiwgMC4xOCk7XG4gICAgICAgICAgICBjb25zdCBsYW5kRGlwID0gLVRIUkVFLk1hdGhVdGlscy5jbGFtcCgoaW1wYWN0U3BlZWQgLSA2LjUpICogMC4wMjUsIDAuMTQsIDAuNDIpO1xuICAgICAgICAgICAgdGhpcy5hZGRDYW1lcmFQdW5jaChsYW5kU2hha2UsIC0yLjAsIDAuMTQsIGxhbmREaXApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoanVzdExhbmRlZCAmJiAodGhpcy5zbGlkZUJ1ZmZlclRpbWVyID4gMCB8fCBpbnAuc2xpZGVIZWxkKSkge1xuICAgICAgICAgIHRoaXMuc2xpZGVUaW1lciA9IDAuNjU7XG4gICAgICAgICAgdGhpcy5zbGlkZUJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTbGlkZSh0aGlzLndldEJvb3N0VGltZXIgPiAwIHx8IHRoaXMucmFpbkludGVuc2l0eSA+IDAuNjUpO1xuICAgICAgICAgIHB1bHNlSGFwdGljKDEwKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLnB5ID4gc2VnLnlUb3AgKyAwLjA0KSB7XG4gICAgICAgIHRoaXMuZ3JvdW5kZWQgPSBmYWxzZTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5weSA8IHNlZy55VG9wIC0gMC41NSkge1xuICAgICAgICB0aGlzLmdyb3VuZGVkID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICghdGhpcy53YWxsUnVuU2lkZSkge1xuICAgICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIFNvbGlkIGJ1aWxkaW5nIGZhY2FkZS9zaWRlIHdhbGwgY29sbGlzaW9uXG4gICAgaWYgKHRoaXMucmVzb2x2ZUJ1aWxkaW5nQ29sbGlzaW9ucyhwcmV2WCwgcHJldlosIGZhbHNlKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGZhbGxpbmcgb2ZmIHJvb2Z0b3AgdG93YXJkIHRoZSBsaXZpbmcgY2l0eSBzdHJlZXQgYmVsb3dcbiAgICBjb25zdCBsb3dlc3RGbG9vciA9IHNlZyA/IHNlZy55VG9wIDogLTU7XG4gICAgaWYgKHRoaXMucHkgPCBsb3dlc3RGbG9vciAtIDYuNSkge1xuICAgICAgdGhpcy50cmlnZ2VyRmFpbCgnZmVsbCcsIGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgU3RhciBNYWduZXQgYXR0cmFjdGlvbiArIGJlYXQtc3luY2VkIG5lb24gcHVsc2luZyBCRUZPUkUgcGlja3VwIGNoZWNrc1xuICAgIGNvbnN0IG1hZ25ldFRhcmdldCA9XG4gICAgICB0aGlzLm1hZ25ldFRpbWVyID4gMFxuICAgICAgICA/IHsgeDogdGhpcy5weCwgeTogdGhpcy5weSArIHBsYXllckhlaWdodCAqIDAuNTUsIHo6IHRoaXMucHogfVxuICAgICAgICA6IG51bGw7XG4gICAgdGhpcy5yb29mdG9wcy51cGRhdGVTaGFyZHModGhpcy5lbGFwc2VkLCBkdCwgbWFnbmV0VGFyZ2V0LCBiZWF0UHVsc2UpO1xuXG4gICAgLy8gQ2hlY2sgc3RhciBzaGFyZHMsIHdpbmcgb3JicyAod29ybGQgc3BhY2UpLCB3ZXQgem9uZXMgJiBvYnN0YWNsZXMgKHNlZ21lbnQtbG9jYWwgc3BhY2UhKVxuICAgIGNvbnN0IHBpY2t1cFJhZGl1cyA9IHRoaXMubWFnbmV0VGltZXIgPiAwID8gMS44NSA6IDEuNDI7XG4gICAgY29uc3QgcGlja3VwUmFkaXVzU3EgPSBwaWNrdXBSYWRpdXMgKiBwaWNrdXBSYWRpdXM7XG4gICAgY29uc3Qgb3JiUGlja3VwUmFkaXVzID0gdGhpcy5tYWduZXRUaW1lciA+IDAgPyAyLjE1IDogMS43MjtcbiAgICBjb25zdCBvcmJQaWNrdXBSYWRpdXNTcSA9IG9yYlBpY2t1cFJhZGl1cyAqIG9yYlBpY2t1cFJhZGl1cztcblxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnJvb2Z0b3BzLnNlZ21lbnRzKSB7XG4gICAgICBjb25zdCBsb2MgPSB0aGlzLnJvb2Z0b3BzLndvcmxkVG9Mb2NhbChzLCB0aGlzLnB4LCB0aGlzLnB6KTtcbiAgICAgIGNvbnN0IG5lYXJTZWcgPSBsb2MuZndkID49IC02ICYmIGxvYy5md2QgPD0gcy5sZW5ndGggKyA2ICYmIE1hdGguYWJzKGxvYy5seCkgPD0gcy53aWR0aCAqIDAuNSArIDY7XG4gICAgICBpZiAoIW5lYXJTZWcpIGNvbnRpbnVlO1xuXG4gICAgICAvLyAxYS4gQ29sbGVjdGlibGVzIChTdGFyIFNoYXJkcyAtIHdvcmxkIGNvb3JkcywgYm9vc3RlZCBieSBhY3RpdmUgUGFya291ciBDb21ibyBNdWx0aXBsaWVyISlcbiAgICAgIGZvciAoY29uc3Qgc2hhcmQgb2Ygcy5zaGFyZHMpIHtcbiAgICAgICAgaWYgKHNoYXJkLmNvbGxlY3RlZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGR4ID0gdGhpcy5weCAtIHNoYXJkLng7XG4gICAgICAgIGNvbnN0IGR5ID0gdGhpcy5weSArIHBsYXllckhlaWdodCAqIDAuNTIgLSBzaGFyZC55O1xuICAgICAgICBjb25zdCBkeiA9IHRoaXMucHogLSBzaGFyZC56O1xuICAgICAgICBpZiAoZHggKiBkeCArIGR5ICogZHkgKyBkeiAqIGR6IDwgcGlja3VwUmFkaXVzU3EpIHtcbiAgICAgICAgICBzaGFyZC5jb2xsZWN0ZWQgPSB0cnVlO1xuICAgICAgICAgIHNoYXJkLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICAgIGNvbnN0IGdhaW5lZCA9IHRoaXMuY29tYm9NdWx0aXBsaWVyO1xuICAgICAgICAgIHRoaXMuc2hhcmRzICs9IGdhaW5lZDtcbiAgICAgICAgICB0aGlzLnNoYXJkQ29tYm8rKztcbiAgICAgICAgICB0aGlzLnNoYXJkQ29tYm9UaW1lciA9IDIuNTtcbiAgICAgICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vbWVudHVtICsgMTUpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNoYXJkKHRoaXMuc2hhcmRDb21ibyAtIDEpO1xuICAgICAgICAgIHRoaXMuc3Bhd25TcGFya3Moc2hhcmQueCwgc2hhcmQueSwgc2hhcmQueiwgMTAsIHRoaXMubWFnbmV0VGltZXIgPiAwID8gMHhkMDhiZmYgOiAweDllZjRmZik7XG4gICAgICAgICAgdGhpcy5oYW5kbGVDaGFsbGVuZ2VQcm9ncmVzcyh0aGlzLmNoYWxsZW5nZXMucmVjb3JkU2hhcmRzQ29sbGVjdGVkKGdhaW5lZCkpO1xuICAgICAgICAgIHB1bHNlSGFwdGljKDEwKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyAxYi4gQ29sbGVjdGlibGVzIChXaW5nIE9yYnMgLSBLYW5hdCBLXHUwMEZDcmVzaTogZXh0ZW5kcyBmbGlnaHQvYWlyIHRpbWUhKVxuICAgICAgZm9yIChjb25zdCBvcmIgb2Ygcy53aW5nT3Jicykge1xuICAgICAgICBpZiAob3JiLmNvbGxlY3RlZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGR4ID0gdGhpcy5weCAtIG9yYi54O1xuICAgICAgICBjb25zdCBkeSA9IHRoaXMucHkgKyBwbGF5ZXJIZWlnaHQgKiAwLjUyIC0gb3JiLnk7XG4gICAgICAgIGNvbnN0IGR6ID0gdGhpcy5weiAtIG9yYi56O1xuICAgICAgICBpZiAoZHggKiBkeCArIGR5ICogZHkgKyBkeiAqIGR6IDwgb3JiUGlja3VwUmFkaXVzU3EpIHtcbiAgICAgICAgICBvcmIuY29sbGVjdGVkID0gdHJ1ZTtcbiAgICAgICAgICBvcmIubWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5ncmFudFdpbmdPcmIob3JiLngsIG9yYi55LCBvcmIueik7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gMi4gV2V0IFNsaXBwZXJ5IFpvbmVzIChsb2NhbCBjb29yZHMpXG4gICAgICBpZiAodGhpcy5ncm91bmRlZCkge1xuICAgICAgICBmb3IgKGNvbnN0IHd6IG9mIHMud2V0Wm9uZXMpIHtcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICBNYXRoLmFicyhsb2MubHggLSB3ei5seCkgPD0gd3ouaGFsZldpZHRoICYmXG4gICAgICAgICAgICBNYXRoLmFicyhsb2MubHogLSB3ei5seikgPD0gd3ouaGFsZkxlbmd0aFxuICAgICAgICAgICkge1xuICAgICAgICAgICAgaWYgKCF3ei50cmlnZ2VyZWQpIHtcbiAgICAgICAgICAgICAgd3oudHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgdGhpcy53ZXRCb29zdFRpbWVyID0gMS4xNTtcbiAgICAgICAgICAgICAgdGhpcy53ZXREcmlmdERpciA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAtMSA6IDE7XG4gICAgICAgICAgICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyA4KTtcbiAgICAgICAgICAgICAgdGhpcy5hdWRpby5wbGF5V2V0Qm9vc3QoKTtcbiAgICAgICAgICAgICAgdGhpcy5hZGRDYW1lcmFQdW5jaCgwLjA2LCAzLjQsIDAuMjQpO1xuICAgICAgICAgICAgICB0aGlzLnNwYXduU3BhcmtzKHRoaXMucHgsIHRoaXMucHkgKyAwLjE1LCB0aGlzLnB6LCAxMCwgMHg0OGQ4ZmYpO1xuICAgICAgICAgICAgICB0aGlzLnJlZ2lzdGVyUGFya291ck1vdmUoJ3dldF9ib29zdCcpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyAzLiBTb2xpZCBPYnN0YWNsZXMgKEFDIHVuaXRzLCBOZW9uIEJpbGxib2FyZHMsIFN1cHBvcnQgUGlsbGFycykgaW4gc2VnbWVudC1sb2NhbCBjb29yZHMhXG4gICAgICBpZiAocy5vYnN0YWNsZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBwcmV2TG9jID0gdGhpcy5yb29mdG9wcy53b3JsZFRvTG9jYWwocywgcHJldlgsIHByZXZaKTtcbiAgICAgICAgY29uc3QgbHpTd2VlcE1pbiA9IE1hdGgubWluKHByZXZMb2MubHosIGxvYy5seikgLSBwbGF5ZXJSYWRpdXM7XG4gICAgICAgIGNvbnN0IGx6U3dlZXBNYXggPSBNYXRoLm1heChwcmV2TG9jLmx6LCBsb2MubHopICsgcGxheWVyUmFkaXVzO1xuICAgICAgICAvLyBBaXJib3JuZSBydW5uZXIgbGVncyBhcmUgdHVja2VkIGluIGFlcm9keW5hbWljIGp1bXAvZ2xpZGUvZGFzaCBwb3Nlcywgc28gZ3JhbnQgZmFpciB2ZXJ0aWNhbCBmb290IGNsZWFyYW5jZVxuICAgICAgICBjb25zdCBmb290Q2xlYXJhbmNlID0gIXRoaXMuZ3JvdW5kZWQgPyAwLjM0IDogMC4wODtcblxuICAgICAgICBmb3IgKGNvbnN0IG9iIG9mIHMub2JzdGFjbGVzKSB7XG4gICAgICAgICAgY29uc3QgZHhBYnMgPSBNYXRoLmFicyhsb2MubHggLSBvYi5seCk7XG4gICAgICAgICAgY29uc3QgaGl0WCA9IGR4QWJzIDwgb2IuaGFsZldpZHRoICsgcGxheWVyUmFkaXVzO1xuICAgICAgICAgIGNvbnN0IGhpdFogPSBselN3ZWVwTWluIDwgb2IubHogKyBvYi5oYWxmRGVwdGggJiYgbHpTd2VlcE1heCA+IG9iLmx6IC0gb2IuaGFsZkRlcHRoO1xuICAgICAgICAgIGNvbnN0IHBNaW5ZID0gdGhpcy5weSArIGZvb3RDbGVhcmFuY2U7XG4gICAgICAgICAgY29uc3QgcE1heFkgPSB0aGlzLnB5ICsgcGxheWVySGVpZ2h0O1xuXG4gICAgICAgICAgaWYgKGhpdFggJiYgaGl0Wikge1xuICAgICAgICAgICAgLy8gUmV3YXJkIHNsaWRpbmcgY2xlYW5seSB1bmRlcm5lYXRoIGEgbmVvbiBiaWxsYm9hcmQgd2l0aCBhIHN0eWxlIGNvbWJvIVxuICAgICAgICAgICAgaWYgKG9iLnR5cGUgPT09ICdiaWxsYm9hcmQnICYmICFvYi5zbGlkVW5kZXIgJiYgdGhpcy5zbGlkZVRpbWVyID4gMCAmJiBwTWF4WSA8PSBvYi5taW5ZKSB7XG4gICAgICAgICAgICAgIG9iLnNsaWRVbmRlciA9IHRydWU7XG4gICAgICAgICAgICAgIHRoaXMubmVhck1pc3NPYnN0YWNsZXMuYWRkKG9iKTtcbiAgICAgICAgICAgICAgdGhpcy5hZGRDYW1lcmFQdW5jaCgwLjA3LCAzLjAsIDAuMjgsIC0wLjEpO1xuICAgICAgICAgICAgICB0aGlzLnNwYXduU3BhcmtzKHRoaXMucHgsIHRoaXMucHkgKyAwLjI1LCB0aGlzLnB6LCAxMCwgMHhmZjVlZDIpO1xuICAgICAgICAgICAgICB0aGlzLnJlZ2lzdGVyUGFya291ck1vdmUoJ2JpbGxib2FyZF9zbGlkZScpO1xuICAgICAgICAgICAgICB0aGlzLmhhbmRsZUNoYWxsZW5nZVByb2dyZXNzKHRoaXMuY2hhbGxlbmdlcy5yZWNvcmRCaWxsYm9hcmRTbGlkZSgpKTtcbiAgICAgICAgICAgICAgcHVsc2VIYXB0aWMoMTIpO1xuICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHBNYXhZID4gb2IubWluWSAmJiBwTWluWSA8IG9iLm1heFkpIHtcbiAgICAgICAgICAgICAgLy8gR2VuZXJvdXMgdG9wLWVkZ2UgY2xlYXJhbmNlICYgcGFya291ciB2YXVsdGluZyBmb3IgQUMgdW5pdHMsIGJpbGxib2FyZHMsIGFuZCBwaWxsYXJzXG4gICAgICAgICAgICAgIGNvbnN0IHZhdWx0TWFyZ2luID0gb2IudHlwZSA9PT0gJ2FjJyA/IDAuNDUgOiAwLjQ4O1xuICAgICAgICAgICAgICBpZiAoTWF0aC5tYXgocHJldlksIHRoaXMucHkpID49IG9iLm1heFkgLSB2YXVsdE1hcmdpbikge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLnZ5IDw9IDEuNSkge1xuICAgICAgICAgICAgICAgICAgdGhpcy5weSA9IG9iLm1heFk7XG4gICAgICAgICAgICAgICAgICB0aGlzLnZ5ID0gSlVNUF9WRUxPQ0lUWSAqIChvYi50eXBlID09PSAnYWMnID8gMC43NiA6IDAuNzgpO1xuICAgICAgICAgICAgICAgICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgdGhpcy51c2VkRG91YmxlRGFzaCA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgdGhpcy5uZWFyTWlzc09ic3RhY2xlcy5hZGQob2IpO1xuICAgICAgICAgICAgICAgICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArIChvYi50eXBlID09PSAnYWMnID8gNSA6IDgpKTtcbiAgICAgICAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVZhdWx0KG9iLnR5cGUgIT09ICdhYycpO1xuICAgICAgICAgICAgICAgICAgdGhpcy5hZGRDYW1lcmFQdW5jaCgwLjExLCAzLjgsIDAuMywgLTAuMDgpO1xuICAgICAgICAgICAgICAgICAgdGhpcy5zcGF3blNwYXJrcyh0aGlzLnB4LCBvYi5tYXhZICsgMC4xMiwgdGhpcy5weiwgOCwgMHg1ZWYyZmYpO1xuICAgICAgICAgICAgICAgICAgdGhpcy5yZWdpc3RlclBhcmtvdXJNb3ZlKG9iLnR5cGUgPT09ICdhYycgPyAndmF1bHQnIDogJ2JpbGxib2FyZF92YXVsdCcpO1xuICAgICAgICAgICAgICAgICAgdGhpcy5oYW5kbGVDaGFsbGVuZ2VQcm9ncmVzcyh0aGlzLmNoYWxsZW5nZXMucmVjb3JkVmF1bHQoKSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIElmIHN0aWxsIHJpc2luZyBjbGVhbmx5IG92ZXIgdGhlIHRvcCBlZGdlICh2eSA+IDEuNSksIGxldCB0aGUgcnVubmVyIGNsZWFyIGl0IHdpdGhvdXQgZHlpbmdcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGNvbnN0IGNsYW1wZWQgPSB0aGlzLnJvb2Z0b3BzLmxvY2FsVG9Xb3JsZChzLCBsb2MubHgsIG9iLmx6ICsgb2IuaGFsZkRlcHRoICsgcGxheWVyUmFkaXVzICsgMC4wNik7XG4gICAgICAgICAgICAgIHRoaXMucHggPSBjbGFtcGVkLng7XG4gICAgICAgICAgICAgIHRoaXMucHogPSBjbGFtcGVkLno7XG4gICAgICAgICAgICAgIHRoaXMucnVubmVyLmdyb3VwLnBvc2l0aW9uLnNldCh0aGlzLnB4LCB0aGlzLnB5LCB0aGlzLnB6KTtcbiAgICAgICAgICAgICAgY29uc3QgcmVhc29uS2V5OiBGYWlsUmVhc29uS2V5ID1cbiAgICAgICAgICAgICAgICBvYi50eXBlID09PSAnYmlsbGJvYXJkJ1xuICAgICAgICAgICAgICAgICAgPyAnYmlsbGJvYXJkJ1xuICAgICAgICAgICAgICAgICAgOiBvYi50eXBlID09PSAncGlsbGFyJ1xuICAgICAgICAgICAgICAgICAgICA/ICdwaWxsYXInXG4gICAgICAgICAgICAgICAgICAgIDogJ2FjJztcbiAgICAgICAgICAgICAgdGhpcy50cmlnZ2VyRmFpbChyZWFzb25LZXksIHRydWUpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gTmVhci1NaXNzIERldGVjdGlvbjogcmF6b3ItY2xvc2UgbGF0ZXJhbCBncmF6ZSBwYXN0IGFuIG9ic3RhY2xlIHdpdGhvdXQgY29sbGlkaW5nIVxuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgIGhpdFogJiZcbiAgICAgICAgICAgICFoaXRYICYmXG4gICAgICAgICAgICAhdGhpcy5uZWFyTWlzc09ic3RhY2xlcy5oYXMob2IpICYmXG4gICAgICAgICAgICBkeEFicyA8IG9iLmhhbGZXaWR0aCArIHBsYXllclJhZGl1cyArIDAuNjggJiZcbiAgICAgICAgICAgIHBNYXhZID4gb2IubWluWSAtIDAuMTUgJiZcbiAgICAgICAgICAgIHBNaW5ZIDwgb2IubWF4WSArIDAuNDJcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIHRoaXMubmVhck1pc3NPYnN0YWNsZXMuYWRkKG9iKTtcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlck5lYXJNaXNzKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQWNjdW11bGF0ZSB0b3RhbCBkaXN0YW5jZSB0cmF2ZWxlZCBhbG9uZyBhbnkgaGVhZGluZyAmIHRyYW5zaXRpb24gcm9vZnRvcCBkaXN0cmljdHMgZXZlcnkgfjQyMG1cbiAgICB0aGlzLmRpc3RhbmNlRmxvYXQgKz0gdGhpcy5zcGVlZCAqIHdvcmxkRHQ7XG4gICAgY29uc3QgbmV4dERpc3QgPSBNYXRoLmZsb29yKHRoaXMuZGlzdGFuY2VGbG9hdCk7XG4gICAgY29uc3QgZGlzdENoYW5nZWQgPSBuZXh0RGlzdCAhPT0gdGhpcy5kaXN0YW5jZTtcbiAgICB0aGlzLmRpc3RhbmNlID0gbmV4dERpc3Q7XG4gICAgaWYgKCF0aGlzLmRpc3RyaWN0TWFudWFsT3ZlcnJpZGUpIHtcbiAgICAgIGNvbnN0IG5leHRUaGVtZSA9IGdldERpc3RyaWN0Rm9yRGlzdGFuY2UodGhpcy5kaXN0YW5jZSk7XG4gICAgICBpZiAobmV4dFRoZW1lLmlkICE9PSB0aGlzLmN1cnJlbnREaXN0cmljdCkge1xuICAgICAgICB0aGlzLnNldERpc3RyaWN0KG5leHRUaGVtZS5pZCwgdHJ1ZSwgZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZGlzdENoYW5nZWQpIHtcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbGxlbmdlUHJvZ3Jlc3ModGhpcy5jaGFsbGVuZ2VzLnJlY29yZERpc3RhbmNlKHRoaXMuZGlzdGFuY2UsIHRoaXMuY3VycmVudERpc3RyaWN0KSk7XG4gICAgfVxuICAgIHRoaXMucm9vZnRvcHMuZW5zdXJlQWhlYWQodGhpcy5weCwgdGhpcy5weik7XG5cbiAgICAvLyBQZXJzb25hbCBCZXN0IGhvbG9ncmFwaGljIG1pbGVzdG9uZSBnYXRlIGluLXdvcmxkIVxuICAgIGlmICh0aGlzLnJ1blN0YXJ0QmVzdERpc3RhbmNlID49IDIwKSB7XG4gICAgICBjb25zdCByZW1haW5pbmdUb1JlY29yZCA9IHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2UgLSB0aGlzLmRpc3RhbmNlRmxvYXQ7XG4gICAgICBpZiAoIXRoaXMucmVjb3JkR2F0ZVNwYXduZWQgJiYgcmVtYWluaW5nVG9SZWNvcmQgPD0gMzggJiYgcmVtYWluaW5nVG9SZWNvcmQgPiAyKSB7XG4gICAgICAgIHRoaXMucmVjb3JkR2F0ZVNwYXduZWQgPSB0cnVlO1xuICAgICAgICBjb25zdCBnYXRlWCA9IHRoaXMucHggKyBiYXNpcy5meCAqIHJlbWFpbmluZ1RvUmVjb3JkO1xuICAgICAgICBjb25zdCBnYXRlWiA9IHRoaXMucHogKyBiYXNpcy5meiAqIHJlbWFpbmluZ1RvUmVjb3JkO1xuICAgICAgICB0aGlzLnJvb2Z0b3BzLnNwYXduUmVjb3JkR2F0ZShcbiAgICAgICAgICBnYXRlWCxcbiAgICAgICAgICB0aGlzLnB5LFxuICAgICAgICAgIGdhdGVaLFxuICAgICAgICAgIHRoaXMuZGlySW5kZXgsXG4gICAgICAgICAgdHIucmVjb3JkR2F0ZUxhYmVsKHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2UpXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMucmVjb3JkQmVhdGVuVGhpc1J1biAmJiB0aGlzLmRpc3RhbmNlID49IHRoaXMucnVuU3RhcnRCZXN0RGlzdGFuY2UpIHtcbiAgICAgICAgdGhpcy5yZWNvcmRCZWF0ZW5UaGlzUnVuID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5yb29mdG9wcy5tYXJrUmVjb3JkR2F0ZVBhc3NlZCh0ci5uZXdSZWNvcmRCYWRnZS5yZXBsYWNlKC9cdTI2MDUvZywgJycpLnRyaW0oKSk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheU5ld1JlY29yZCgpO1xuICAgICAgICB0aGlzLmFkZENhbWVyYVB1bmNoKDAuMSwgNC4yLCAwLjQ1KTtcbiAgICAgICAgdGhpcy5zcGF3blNwYXJrcyh0aGlzLnB4LCB0aGlzLnB5ICsgMS4yLCB0aGlzLnB6LCAxOCwgMHhmZmQ4NjYpO1xuICAgICAgICB0aGlzLnNob3dDYWxsb3V0KCduZXdfcmVjb3JkJyk7XG4gICAgICAgIHB1bHNlSGFwdGljKDI4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTbW9vdGhseSByb3RhdGUgcnVubmVyICYgY2FtZXJhIHlhdyBmb3IgOTAtZGVncmVlIGNhcnZpbmcgdHVybnNcbiAgICB0aGlzLmN1cnJlbnRZYXcgPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLmN1cnJlbnRZYXcsIHRoaXMudGFyZ2V0WWF3LCBNYXRoLm1pbigxLCBkdCAqIDEwLjUpKTtcblxuICAgIC8vIERldGVybWluZSB2aXN1YWwgYW5pbWF0aW9uIGFjdGlvblxuICAgIGlmICh0aGlzLndhbGxSdW5TaWRlID09PSAnbGVmdCcpIHtcbiAgICAgIHRoaXMuYWN0aW9uID0gJ3dhbGxydW5fbGVmdCc7XG4gICAgfSBlbHNlIGlmICh0aGlzLndhbGxSdW5TaWRlID09PSAncmlnaHQnKSB7XG4gICAgICB0aGlzLmFjdGlvbiA9ICd3YWxscnVuX3JpZ2h0JztcbiAgICB9IGVsc2UgaWYgKHRoaXMuZGFzaFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5hY3Rpb24gPSAnZG91YmxlX2Rhc2gnO1xuICAgIH0gZWxzZSBpZiAoIXRoaXMuZ3JvdW5kZWQgJiYgdGhpcy5pc0dsaWRpbmcpIHtcbiAgICAgIHRoaXMuYWN0aW9uID0gJ2dsaWRlJztcbiAgICB9IGVsc2UgaWYgKCF0aGlzLmdyb3VuZGVkKSB7XG4gICAgICB0aGlzLmFjdGlvbiA9ICdqdW1wJztcbiAgICB9IGVsc2UgaWYgKHRoaXMuc2xpZGVUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYWN0aW9uID0gJ3NsaWRlJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hY3Rpb24gPSAncnVuJztcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiAmIHJvdGF0ZSBydW5uZXIsIHN0ZXAgc2thdGUtY2FydmluZyBhbmltYXRpb25cbiAgICB0aGlzLnJ1bm5lci5ncm91cC5wb3NpdGlvbi5zZXQodGhpcy5weCwgdGhpcy5weSwgdGhpcy5weik7XG4gICAgdGhpcy5ydW5uZXIuZ3JvdXAucm90YXRpb24ueSA9IHRoaXMuY3VycmVudFlhdztcbiAgICBjb25zdCB7IHN0ZXBUcmlnZ2VyZWQgfSA9IHRoaXMucnVubmVyLnVwZGF0ZUFuaW1hdGlvbihcbiAgICAgIHdvcmxkRHQsXG4gICAgICB0aGlzLmVsYXBzZWQsXG4gICAgICB0aGlzLmFjdGlvbixcbiAgICAgIHRoaXMuc3BlZWQsXG4gICAgICBpbnAuc3RlZXIsXG4gICAgICB0aGlzLm1vbWVudHVtLFxuICAgICAgdGhpcy52eSxcbiAgICAgIHRoaXMubWFnbmV0VGltZXIgPiAwLFxuICAgICAgdGhpcy5mb2N1c0FjdGl2ZSxcbiAgICAgIHRoaXMuY2FydmVMZWFuLFxuICAgICAgdGhpcy5jdXJyZW50WWF3LFxuICAgICAgdGhpcy5nbGlkZVRpbWVyID4gMFxuICAgICk7XG4gICAgaWYgKHN0ZXBUcmlnZ2VyZWQpIHtcbiAgICAgIGlmICh0aGlzLndhbGxSdW5TaWRlICE9PSBudWxsKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVdhbGxSdW5TdGVwKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlGb290c3RlcCh0aGlzLndldEJvb3N0VGltZXIgPiAwLCB0aGlzLnJhaW5JbnRlbnNpdHkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBuaWdodCBhdG1vc3BoZXJlIChyYWluIGludGVuc2l0eSArIGxpZ2h0bmluZyArIGRpc3RyaWN0IHNreSksIGxpdmluZyBjaXR5IHN0cmVldCwgYW5kIHNoYWRvdyBmcnVzdHVtXG4gICAgY29uc3QgYXRtbyA9IHRoaXMuYXRtb3NwaGVyZS51cGRhdGUoXG4gICAgICB3b3JsZER0LFxuICAgICAgdGhpcy5weCxcbiAgICAgIHRoaXMucHksXG4gICAgICB0aGlzLnB6LFxuICAgICAgdGhpcy5zcGVlZCxcbiAgICAgIHRoaXMuY3VycmVudFlhdyxcbiAgICAgIHRoaXMuZGlzdGFuY2VcbiAgICApO1xuICAgIHRoaXMuYXBwbHlBdG1vc3BoZXJlRmVlZGJhY2soYXRtbywgZHQpO1xuICAgIHRoaXMuY2l0eVN0cmVldC51cGRhdGUod29ybGREdCwgdGhpcy5weCwgdGhpcy5weik7XG4gICAgdGhpcy5tb29uTGlnaHQucG9zaXRpb24uc2V0KHRoaXMucHggKyAxNiwgdGhpcy5weSArIDI2LCB0aGlzLnB6IC0gMTIpO1xuICAgIHRoaXMubW9vbkxpZ2h0LnRhcmdldC5wb3NpdGlvbi5zZXQodGhpcy5weCwgdGhpcy5weSwgdGhpcy5weiAtIDEwKTtcblxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgICAvLyBFbmhhbmNlZCBDYW1lcmEgRWZmZWN0czogU3BlZWQgRk9WLCBQdW5jaCwgUm9sbCwgTGFuZGluZyBEaXAgJiBFZGdlIEZYXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgIGNvbnN0IHBvcnRyYWl0ID0gdGhpcy5nZXRQb3J0cmFpdEZhY3RvcigpO1xuICAgIGNvbnN0IG1vbU5vcm0gPSB0aGlzLm1vbWVudHVtIC8gMTAwO1xuICAgIGNvbnN0IHNwZWVkTm9ybSA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCgodGhpcy5zcGVlZCAtIEJBU0VfU1BFRUQpIC8gKE1BWF9TUEVFRCAtIEJBU0VfU1BFRUQpLCAwLCAxLjM1KTtcbiAgICBjb25zdCBmeFJhdGUgPSAwLjY1ICsgMC4zNSAqIHRoaXMudGltZVNjYWxlO1xuXG4gICAgLy8gRGVjYXkgdHJhbnNpZW50IEZPViBwdW5jaCwgbGFuZGluZyBkaXAsIGFuZCBjaHJvbWF0aWMgZWRnZSBwdWxzZSBzbW9vdGhseVxuICAgIHRoaXMuY2FtZXJhRm92UHVuY2ggPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLmNhbWVyYUZvdlB1bmNoLCAwLCBNYXRoLm1pbigxLCBkdCAqIDUuMiAqIGZ4UmF0ZSkpO1xuICAgIHRoaXMuY2FtZXJhRGlwWSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMuY2FtZXJhRGlwWSwgMCwgTWF0aC5taW4oMSwgZHQgKiA4LjUgKiBmeFJhdGUpKTtcbiAgICB0aGlzLmNocm9tYVB1bHNlID0gTWF0aC5tYXgoMCwgdGhpcy5jaHJvbWFQdWxzZSAtIGR0ICogMS45ICogZnhSYXRlKTtcblxuICAgIGNvbnN0IGZvY3VzRm92T2Zmc2V0ID0gdGhpcy5mb2N1c0FjdGl2ZSA/IC00LjggOiAwO1xuICAgIGNvbnN0IGJhc2VGb3YgPSA2MiArIHBvcnRyYWl0ICogMTg7XG4gICAgY29uc3QgZGFzaEZvdiA9IHRoaXMuZGFzaFRpbWVyID4gMCA/IDUuNSA6IDA7XG4gICAgY29uc3QgZGVzaXJlZEZvdiA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChcbiAgICAgIGJhc2VGb3YgKyBzcGVlZE5vcm0gKiAxMC41ICsgbW9tTm9ybSAqIDUuNSArIGRhc2hGb3YgKyB0aGlzLmNhbWVyYUZvdlB1bmNoICsgZm9jdXNGb3ZPZmZzZXQsXG4gICAgICA1NCxcbiAgICAgIHBvcnRyYWl0ID4gMC4yID8gOTYgOiA4NlxuICAgICk7XG4gICAgdGhpcy5jYW1lcmEuZm92ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5jYW1lcmEuZm92LCBkZXNpcmVkRm92LCBNYXRoLm1pbigxLCBkdCAqIDYuNSkpO1xuICAgIHRoaXMuY2FtZXJhLnVwZGF0ZVByb2plY3Rpb25NYXRyaXgoKTtcblxuICAgIGNvbnN0IHB1bGxCYWNrID0gNi4yICsgcG9ydHJhaXQgKiAxLjQ1ICsgc3BlZWROb3JtICogMS4xNSArIG1vbU5vcm0gKiAwLjk1ICsgKHRoaXMuZGFzaFRpbWVyID4gMCA/IDEuMDUgOiAwKTtcbiAgICBjb25zdCBjYW1IZWlnaHQgPSAzLjA1ICsgcG9ydHJhaXQgKiAwLjY1ICsgbW9tTm9ybSAqIDAuMzIgKyB0aGlzLmNhbWVyYURpcFk7XG4gICAgbGV0IHNoYWtlWCA9IDA7XG4gICAgbGV0IHNoYWtlWSA9IDA7XG4gICAgaWYgKHRoaXMuY2FtZXJhU2hha2UgPiAwKSB7XG4gICAgICB0aGlzLmNhbWVyYVNoYWtlID0gTWF0aC5tYXgoMCwgdGhpcy5jYW1lcmFTaGFrZSAtIGR0ICogMS44NSk7XG4gICAgICBjb25zdCBtYWcgPSB0aGlzLmNhbWVyYVNoYWtlICogKHRoaXMuZm9jdXNBY3RpdmUgPyAwLjYgOiAxLjApO1xuICAgICAgc2hha2VYID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogbWFnO1xuICAgICAgc2hha2VZID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogbWFnO1xuICAgIH1cblxuICAgIGNvbnN0IGNhbUZ3ZFggPSAtTWF0aC5zaW4odGhpcy5jdXJyZW50WWF3KTtcbiAgICBjb25zdCBjYW1Gd2RaID0gLU1hdGguY29zKHRoaXMuY3VycmVudFlhdyk7XG4gICAgY29uc3QgY2FtUmlnaHRYID0gTWF0aC5jb3ModGhpcy5jdXJyZW50WWF3KTtcbiAgICBjb25zdCBjYW1SaWdodFogPSAtTWF0aC5zaW4odGhpcy5jdXJyZW50WWF3KTtcblxuICAgIC8vIFNtb290aCBEdXRjaC10aWx0IHJvbGwgZHVyaW5nIDkwXHUwMEIwIGNhcnZlcywgd2FsbC1ydW5zLCBhbmQgbGFuZSBzdHJhZmluZ1xuICAgIGNvbnN0IHdhbGxSb2xsID0gdGhpcy53YWxsUnVuU2lkZSA9PT0gJ2xlZnQnID8gMC4xMjUgOiB0aGlzLndhbGxSdW5TaWRlID09PSAncmlnaHQnID8gLTAuMTI1IDogMDtcbiAgICBjb25zdCBzdHJhZmVSb2xsID0gaW5wLnN0ZWVyICogMC4wNDIgKyBUSFJFRS5NYXRoVXRpbHMuY2xhbXAodGhpcy52eCAvIDEyLCAtMSwgMSkgKiAwLjAyO1xuICAgIGNvbnN0IHRhcmdldFJvbGwgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoXG4gICAgICAodGhpcy5jYXJ2ZUxlYW4gKiAwLjEwNSArIHdhbGxSb2xsICsgc3RyYWZlUm9sbCkgKiAodGhpcy5mb2N1c0FjdGl2ZSA/IDAuNjUgOiAxLjApLFxuICAgICAgLTAuMTgsXG4gICAgICAwLjE4XG4gICAgKTtcbiAgICB0aGlzLmNhbWVyYVJvbGwgPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLmNhbWVyYVJvbGwsIHRhcmdldFJvbGwsIE1hdGgubWluKDEsIGR0ICogNy44KSk7XG4gICAgdGhpcy5jYW1lcmEudXAuc2V0KGNhbVJpZ2h0WCAqIHRoaXMuY2FtZXJhUm9sbCwgMSwgY2FtUmlnaHRaICogdGhpcy5jYW1lcmFSb2xsKS5ub3JtYWxpemUoKTtcblxuICAgIGNvbnN0IHRhcmdldENhbVBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKFxuICAgICAgdGhpcy5weCAtIGNhbUZ3ZFggKiBwdWxsQmFjayArIHNoYWtlWCxcbiAgICAgIE1hdGgubWF4KHRoaXMucHkgKyBjYW1IZWlnaHQsIC0yKSArIHNoYWtlWSxcbiAgICAgIHRoaXMucHogLSBjYW1Gd2RaICogcHVsbEJhY2tcbiAgICApO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmxlcnAodGFyZ2V0Q2FtUG9zLCBNYXRoLm1pbigxLCBkdCAqIDkuNSkpO1xuICAgIHRoaXMuY2FtZXJhLmxvb2tBdChcbiAgICAgIHRoaXMucHggKyBjYW1Gd2RYICogKDExLjUgKyBwb3J0cmFpdCAqIDEuNSksXG4gICAgICB0aGlzLnB5ICsgMS4zNSArIHRoaXMuY2FtZXJhRGlwWSAqIDAuMzUgLSBwb3J0cmFpdCAqIDAuMTUsXG4gICAgICB0aGlzLnB6ICsgY2FtRndkWiAqICgxMS41ICsgcG9ydHJhaXQgKiAxLjUpXG4gICAgKTtcblxuICAgIC8vIFN1YnRsZSByYWRpYWwgc3BlZWQtbGluZXMgJiBjaHJvbWF0aWMtbGlrZSBlZGdlIHB1bHNlIG92ZXJsYXlzXG4gICAgY29uc3QgcmF3U3BlZWRMaW5lcyA9XG4gICAgICBNYXRoLm1heCgwLCAoc3BlZWROb3JtIC0gMC4zOCkgKiAwLjY1KSArXG4gICAgICAodGhpcy5kYXNoVGltZXIgPiAwID8gMC41NSA6IDApICtcbiAgICAgICh0aGlzLndldEJvb3N0VGltZXIgPiAwID8gMC4yNSA6IDApO1xuICAgIGNvbnN0IHRhcmdldFNwZWVkTGluZXMgPSB0aGlzLmZvY3VzQWN0aXZlXG4gICAgICA/IHJhd1NwZWVkTGluZXMgKiAwLjI4XG4gICAgICA6IFRIUkVFLk1hdGhVdGlscy5jbGFtcChyYXdTcGVlZExpbmVzLCAwLCAwLjg1KTtcbiAgICB0aGlzLnNwZWVkTGluZXNJbnRlbnNpdHkgPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnNwZWVkTGluZXNJbnRlbnNpdHksIHRhcmdldFNwZWVkTGluZXMsIE1hdGgubWluKDEsIGR0ICogNikpO1xuICAgIGlmICh0aGlzLnNwZWVkTGluZXNJbnRlbnNpdHkgPiAwLjAxNSkge1xuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMjIgKiBmeFJhdGUpICogMC4wMjU7XG4gICAgICB0aGlzLnNwZWVkTGluZXNPdmVybGF5RWwuc3R5bGUub3BhY2l0eSA9IHRoaXMuc3BlZWRMaW5lc0ludGVuc2l0eS50b0ZpeGVkKDMpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzT3ZlcmxheUVsLnN0eWxlLnRyYW5zZm9ybSA9IGBzY2FsZSgke3B1bHNlLnRvRml4ZWQoMyl9KWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3BlZWRMaW5lc092ZXJsYXlFbC5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICAgIH1cblxuICAgIGNvbnN0IGJhc2VDaHJvbWEgPVxuICAgICAgKHRoaXMuZm9jdXNBY3RpdmUgPyAwLjMyIDogMCkgK1xuICAgICAgKHRoaXMuZGFzaFRpbWVyID4gMCA/IDAuMzggOiAwKSArXG4gICAgICBNYXRoLm1heCgwLCAobW9tTm9ybSAtIDAuNzIpICogMC40Mik7XG4gICAgY29uc3QgdG90YWxDaHJvbWEgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoTWF0aC5tYXgodGhpcy5jaHJvbWFQdWxzZSwgYmFzZUNocm9tYSksIDAsIDAuODUpO1xuICAgIHRoaXMuY2hyb21hRWRnZU92ZXJsYXlFbC5zdHlsZS5vcGFjaXR5ID0gdG90YWxDaHJvbWEgPiAwLjAxNSA/IHRvdGFsQ2hyb21hLnRvRml4ZWQoMykgOiAnMCc7XG5cbiAgICB0aGlzLnVwZGF0ZUh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwRmFsbGluZyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5mYWxsU2xvd01vVGltZXIgLT0gZHQ7XG4gICAgY29uc3Qgc2xvd0R0ID0gZHQgKiAwLjM2O1xuXG4gICAgY29uc3QgcHJldlggPSB0aGlzLnB4O1xuICAgIGNvbnN0IHByZXZaID0gdGhpcy5wejtcbiAgICBjb25zdCBiYXNpcyA9IGdldERpckJhc2lzKHRoaXMuZGlySW5kZXgpO1xuXG4gICAgaWYgKHRoaXMuZmFsbEZyb21JbXBhY3QpIHtcbiAgICAgIHRoaXMucHggLT0gYmFzaXMuZnggKiAyLjIgKiBzbG93RHQ7XG4gICAgICB0aGlzLnB6IC09IGJhc2lzLmZ6ICogMi4yICogc2xvd0R0O1xuICAgICAgdGhpcy52eSArPSBHUkFWSVRZICogMC42ICogc2xvd0R0O1xuICAgICAgdGhpcy5weSArPSB0aGlzLnZ5ICogc2xvd0R0O1xuICAgICAgY29uc3Qgc2VnID0gdGhpcy5yb29mdG9wcy5maW5kR3JvdW5kQXQodGhpcy5weCwgdGhpcy5weik7XG4gICAgICBpZiAoc2VnICYmIHRoaXMucHkgPCBzZWcueVRvcCkge1xuICAgICAgICB0aGlzLnB5ID0gc2VnLnlUb3A7XG4gICAgICAgIHRoaXMudnkgPSAwO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnZ5ICs9IEdSQVZJVFkgKiAwLjY1ICogc2xvd0R0O1xuICAgICAgdGhpcy5weSArPSB0aGlzLnZ5ICogc2xvd0R0O1xuICAgICAgdGhpcy5weCArPSBiYXNpcy5meCAqIHRoaXMuc3BlZWQgKiAwLjM1ICogc2xvd0R0O1xuICAgICAgdGhpcy5weiArPSBiYXNpcy5meiAqIHRoaXMuc3BlZWQgKiAwLjM1ICogc2xvd0R0O1xuICAgIH1cblxuICAgIHRoaXMucmVzb2x2ZUJ1aWxkaW5nQ29sbGlzaW9ucyhwcmV2WCwgcHJldlosIHRydWUpO1xuXG4gICAgdGhpcy5ydW5uZXIuZ3JvdXAucG9zaXRpb24uc2V0KHRoaXMucHgsIHRoaXMucHksIHRoaXMucHopO1xuICAgIHRoaXMucnVubmVyLnVwZGF0ZUFuaW1hdGlvbihzbG93RHQsIHRoaXMuZWxhcHNlZCwgJ2ZhbGwnLCB0aGlzLnNwZWVkICogMC40LCAwLCB0aGlzLm1vbWVudHVtLCB0aGlzLnZ5LCBmYWxzZSwgZmFsc2UsIDAsIHRoaXMuY3VycmVudFlhdyk7XG4gICAgY29uc3QgYXRtbyA9IHRoaXMuYXRtb3NwaGVyZS51cGRhdGUoc2xvd0R0LCB0aGlzLnB4LCB0aGlzLnB5LCB0aGlzLnB6LCB0aGlzLnNwZWVkICogMC40LCB0aGlzLmN1cnJlbnRZYXcsIHRoaXMuZGlzdGFuY2UpO1xuICAgIHRoaXMuYXBwbHlBdG1vc3BoZXJlRmVlZGJhY2soYXRtbywgZHQpO1xuICAgIHRoaXMuY2l0eVN0cmVldC51cGRhdGUoc2xvd0R0LCB0aGlzLnB4LCB0aGlzLnB6KTtcblxuICAgIC8vIERyYW1hdGljIGhpZ2gtYW5nbGUgY2FtZXJhIGxvb2tpbmcgZG93biBwYXN0IHRoZSBmYWxsaW5nIHJ1bm5lciB0b3dhcmQgdGhlIGxpdmluZyBjaXR5IHN0cmVldCBiZWxvdyFcbiAgICB0aGlzLmNhbWVyYS51cC5zZXQoMCwgMSwgMCk7XG4gICAgY29uc3QgY2FtRndkWCA9IC1NYXRoLnNpbih0aGlzLmN1cnJlbnRZYXcpO1xuICAgIGNvbnN0IGNhbUZ3ZFogPSAtTWF0aC5jb3ModGhpcy5jdXJyZW50WWF3KTtcbiAgICBjb25zdCBjYW1SaWdodFggPSBNYXRoLmNvcyh0aGlzLmN1cnJlbnRZYXcpO1xuICAgIGNvbnN0IGNhbVJpZ2h0WiA9IC1NYXRoLnNpbih0aGlzLmN1cnJlbnRZYXcpO1xuICAgIGNvbnN0IHRhcmdldENhbSA9IG5ldyBUSFJFRS5WZWN0b3IzKFxuICAgICAgdGhpcy5weCAtIGNhbUZ3ZFggKiA1LjIgKyBjYW1SaWdodFggKiAyLjYsXG4gICAgICB0aGlzLnB5ICsgNi44LFxuICAgICAgdGhpcy5weiAtIGNhbUZ3ZFogKiA1LjIgKyBjYW1SaWdodFogKiAyLjZcbiAgICApO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmxlcnAodGFyZ2V0Q2FtLCBNYXRoLm1pbigxLCBkdCAqIDQuNSkpO1xuICAgIHRoaXMuY2FtZXJhLmxvb2tBdCh0aGlzLnB4ICsgY2FtRndkWCAqIDEuNSwgdGhpcy5weSAtIDMuMiwgdGhpcy5weiArIGNhbUZ3ZFogKiAxLjUpO1xuXG4gICAgaWYgKHRoaXMuZmFsbFNsb3dNb1RpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuc2hvd0dhbWVPdmVyKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVIdWQoKTogdm9pZCB7XG4gICAgY29uc3QgdHIgPSBUUkFOU0xBVElPTlNbdGhpcy5sYW5nXTtcbiAgICBjb25zdCB0b3VjaFVpID0gdGhpcy5pc1RvdWNoVWkoKTtcbiAgICB0aGlzLmh1ZERpc3RFbC50ZXh0Q29udGVudCA9IGAke3RoaXMuZGlzdGFuY2V9IG1gO1xuICAgIGNvbnN0IGJlc3QgPSBNYXRoLm1heCh0aGlzLnJlY29yZHMuYmVzdERpc3RhbmNlLCB0aGlzLmRpc3RhbmNlKTtcbiAgICB0aGlzLmh1ZEJlc3RFbC50ZXh0Q29udGVudCA9IGAke2Jlc3R9IG1gO1xuICAgIHRoaXMuaHVkU2hhcmRzRWwudGV4dENvbnRlbnQgPSBgXHUyNjA1ICR7dGhpcy5zaGFyZHN9YDtcblxuICAgIC8vIFVwZGF0ZSBQYXJrb3VyIENvbWJvIE11bHRpcGxpZXIgSFVEIHBpbGxcbiAgICBjb25zdCBjb21ib1Zpc2libGUgPSB0aGlzLnBhcmtvdXJDb21ibyA+PSAxICYmIHRoaXMuY29tYm9UaW1lciA+IDA7XG4gICAgdGhpcy5odWRDb21ib1BpbGxFbC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBjb21ib1Zpc2libGUpO1xuICAgIGlmIChjb21ib1Zpc2libGUpIHtcbiAgICAgIHRoaXMuaHVkQ29tYm9WYWxFbC50ZXh0Q29udGVudCA9IGBcdTAwRDcke3RoaXMuY29tYm9NdWx0aXBsaWVyfWA7XG4gICAgICB0aGlzLmh1ZENvbWJvQmFyRWwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsICh0aGlzLmNvbWJvVGltZXIgLyBDT01CT19XSU5ET1cpICogMTAwKX0lYDtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgV2luZyBPcmIgYWN0aXZlIGZsaWdodC9nbGlkZSBIVUQgcGlsbFxuICAgIGNvbnN0IGZsaWdodFZpc2libGUgPSB0aGlzLmdsaWRlVGltZXIgPiAwIHx8IHRoaXMuYWlyQm9vc3RDaGFyZ2VzID4gMDtcbiAgICB0aGlzLmh1ZEZsaWdodFBpbGxFbC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBmbGlnaHRWaXNpYmxlKTtcbiAgICBpZiAoZmxpZ2h0VmlzaWJsZSkge1xuICAgICAgY29uc3QgY2hhcmdlVHh0ID0gdGhpcy5haXJCb29zdENoYXJnZXMgPiAwID8gYFx1MjcyNlx1MDBENyR7dGhpcy5haXJCb29zdENoYXJnZXN9YCA6ICcnO1xuICAgICAgaWYgKHRoaXMuZ2xpZGVUaW1lciA+IDAgJiYgY2hhcmdlVHh0KSB7XG4gICAgICAgIHRoaXMuaHVkRmxpZ2h0VmFsRWwudGV4dENvbnRlbnQgPSBgJHt0aGlzLmdsaWRlVGltZXIudG9GaXhlZCgxKX1zIFx1MjAyMiAke2NoYXJnZVR4dH1gO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmdsaWRlVGltZXIgPiAwKSB7XG4gICAgICAgIHRoaXMuaHVkRmxpZ2h0VmFsRWwudGV4dENvbnRlbnQgPSBgJHt0aGlzLmdsaWRlVGltZXIudG9GaXhlZCgxKX1zYDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuaHVkRmxpZ2h0VmFsRWwudGV4dENvbnRlbnQgPSBjaGFyZ2VUeHQ7XG4gICAgICB9XG4gICAgICB0aGlzLmh1ZEZsaWdodEJhckVsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5taW4oMTAwLCAodGhpcy5nbGlkZVRpbWVyIC8gR0xJREVfTUFYX0RVUkFUSU9OKSAqIDEwMCl9JWA7XG4gICAgfVxuXG4gICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHRoaXMubW9tZW50dW0pKSk7XG4gICAgdGhpcy5tb21lbnR1bUZpbGxFbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcblxuICAgIGNvbnN0IGRhc2hSZWFkeSA9IHRoaXMubW9tZW50dW0gPj0gREFTSF9DT1NUX01PTUVOVFVNIHx8IHRoaXMuYWlyQm9vc3RDaGFyZ2VzID4gMDtcbiAgICB0aGlzLm1vbWVudHVtRmlsbEVsLmNsYXNzTGlzdC50b2dnbGUoJ2NoYXJnZWQnLCBkYXNoUmVhZHkpO1xuICAgIHRoaXMuZGFzaFN0YXR1c0VsLmNsYXNzTGlzdC50b2dnbGUoJ3JlYWR5JywgZGFzaFJlYWR5KTtcbiAgICBpZiAodGhpcy5nbGlkZVRpbWVyID4gMCkge1xuICAgICAgdGhpcy5kYXNoU3RhdHVzRWwudGV4dENvbnRlbnQgPSB0b3VjaFVpID8gdHIuZGFzaEdsaWRlVG91Y2ggOiB0ci5kYXNoR2xpZGU7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFpckJvb3N0Q2hhcmdlcyA+IDApIHtcbiAgICAgIHRoaXMuZGFzaFN0YXR1c0VsLnRleHRDb250ZW50ID0gdHIuZGFzaFdpbmdSZWFkeSh0aGlzLmFpckJvb3N0Q2hhcmdlcyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGFzaFN0YXR1c0VsLnRleHRDb250ZW50ID0gZGFzaFJlYWR5ID8gdHIuZGFzaFJlYWR5IDogdHIuZGFzaENvbGxlY3Q7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIFEgLSBUb2dnbGVhYmxlIEZvY3VzIE1vZGUgSFVEIGluZGljYXRvclxuICAgIGlmICh0aGlzLmZvY3VzQWN0aXZlKSB7XG4gICAgICB0aGlzLnNraWxsRm9jdXNCdG4uY2xhc3NOYW1lID0gJ3NraWxsLWJ0biBmb2N1cyBhY3RpdmUnO1xuICAgICAgdGhpcy5za2lsbEZvY3VzTWV0YS50ZXh0Q29udGVudCA9IHRvdWNoVWkgPyB0ci5za2lsbEZvY3VzT25Ub3VjaCA6IHRyLnNraWxsRm9jdXNPbjtcbiAgICAgIHRoaXMuc2tpbGxGb2N1c0Jhci5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICB9IGVsc2UgaWYgKHRoaXMubW9tZW50dW0gPj0gRk9DVVNfTUlOX0FDVElWQVRFKSB7XG4gICAgICB0aGlzLnNraWxsRm9jdXNCdG4uY2xhc3NOYW1lID0gJ3NraWxsLWJ0biBmb2N1cyByZWFkeSc7XG4gICAgICB0aGlzLnNraWxsRm9jdXNNZXRhLnRleHRDb250ZW50ID0gdHIuc2tpbGxGb2N1c1JlYWR5O1xuICAgICAgdGhpcy5za2lsbEZvY3VzQmFyLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNraWxsRm9jdXNCdG4uY2xhc3NOYW1lID0gJ3NraWxsLWJ0biBmb2N1cyBsb2NrZWQnO1xuICAgICAgdGhpcy5za2lsbEZvY3VzTWV0YS50ZXh0Q29udGVudCA9IHRyLnNraWxsRm9jdXNMb2NrZWQ7XG4gICAgICB0aGlzLnNraWxsRm9jdXNCYXIuc3R5bGUud2lkdGggPSAnMCUnO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBFIC0gU3RhciBNYWduZXQgSFVEIGluZGljYXRvclxuICAgIGlmICh0aGlzLm1hZ25ldFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5za2lsbE1hZ25ldEJ0bi5jbGFzc05hbWUgPSAnc2tpbGwtYnRuIG1hZ25ldCBhY3RpdmUnO1xuICAgICAgdGhpcy5za2lsbE1hZ25ldE1ldGEudGV4dENvbnRlbnQgPSB0ci5za2lsbE1hZ25ldEFjdGl2ZSh0aGlzLm1hZ25ldFRpbWVyLnRvRml4ZWQoMSkpO1xuICAgICAgdGhpcy5za2lsbE1hZ25ldEJhci5zdHlsZS53aWR0aCA9IGAkeyh0aGlzLm1hZ25ldFRpbWVyIC8gTUFHTkVUX0RVUkFUSU9OKSAqIDEwMH0lYDtcbiAgICB9IGVsc2UgaWYgKHRoaXMubWFnbmV0Q29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLnNraWxsTWFnbmV0QnRuLmNsYXNzTmFtZSA9ICdza2lsbC1idG4gbWFnbmV0IGxvY2tlZCc7XG4gICAgICB0aGlzLnNraWxsTWFnbmV0TWV0YS50ZXh0Q29udGVudCA9IHRyLnNraWxsTWFnbmV0Q29vbGRvd24odGhpcy5tYWduZXRDb29sZG93bi50b0ZpeGVkKDEpKTtcbiAgICAgIHRoaXMuc2tpbGxNYWduZXRCYXIuc3R5bGUud2lkdGggPSBgJHsoMSAtIHRoaXMubWFnbmV0Q29vbGRvd24gLyBNQUdORVRfQ09PTERPV04pICogMTAwfSVgO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb21lbnR1bSA+PSBNQUdORVRfQ09TVCkge1xuICAgICAgdGhpcy5za2lsbE1hZ25ldEJ0bi5jbGFzc05hbWUgPSAnc2tpbGwtYnRuIG1hZ25ldCByZWFkeSc7XG4gICAgICB0aGlzLnNraWxsTWFnbmV0TWV0YS50ZXh0Q29udGVudCA9IHRyLnNraWxsTWFnbmV0UmVhZHkoTUFHTkVUX0NPU1QpO1xuICAgICAgdGhpcy5za2lsbE1hZ25ldEJhci5zdHlsZS53aWR0aCA9ICcxMDAlJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5za2lsbE1hZ25ldEJ0bi5jbGFzc05hbWUgPSAnc2tpbGwtYnRuIG1hZ25ldCBsb2NrZWQnO1xuICAgICAgdGhpcy5za2lsbE1hZ25ldE1ldGEudGV4dENvbnRlbnQgPSB0ci5za2lsbE1hZ25ldExvY2tlZChNQUdORVRfQ09TVCk7XG4gICAgICB0aGlzLnNraWxsTWFnbmV0QmFyLnN0eWxlLndpZHRoID0gYCR7TWF0aC5taW4oMTAwLCAodGhpcy5tb21lbnR1bSAvIE1BR05FVF9DT1NUKSAqIDEwMCl9JWA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU3RhdGVTbmFwc2hvdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZVNuYXBzaG90O1xuICAgIHMuc2NyZWVuID0gdGhpcy5zY3JlZW47XG4gICAgcy5sYW5nID0gdGhpcy5sYW5nO1xuICAgIHMub3V0Zml0ID0gdGhpcy5vdXRmaXQ7XG4gICAgcy5kaXN0cmljdCA9IHRoaXMuY3VycmVudERpc3RyaWN0O1xuICAgIHMud2VhdGhlclBoYXNlID0gdGhpcy53ZWF0aGVyUGhhc2U7XG4gICAgcy5yYWluSW50ZW5zaXR5ID0gTnVtYmVyKHRoaXMucmFpbkludGVuc2l0eS50b0ZpeGVkKDIpKTtcbiAgICBzLmxpZ2h0bmluZ0ZsYXNoID0gTnVtYmVyKHRoaXMubGlnaHRuaW5nRmxhc2gudG9GaXhlZCgyKSk7XG4gICAgcy5zY29yZSA9IHRoaXMuZGlzdGFuY2U7XG4gICAgcy5iZXN0RGlzdGFuY2UgPSBNYXRoLm1heCh0aGlzLnJlY29yZHMuYmVzdERpc3RhbmNlLCB0aGlzLmRpc3RhbmNlKTtcbiAgICBzLmJlc3RTaGFyZHMgPSBNYXRoLm1heCh0aGlzLnJlY29yZHMuYmVzdFNoYXJkcywgdGhpcy5zaGFyZHMpO1xuICAgIHMubmV3UmVjb3JkID0gdGhpcy5pc05ld1JlY29yZFJ1bigpO1xuICAgIHMuc2hhcmRzID0gdGhpcy5zaGFyZHM7XG4gICAgcy5jb21ibyA9IHRoaXMucGFya291ckNvbWJvO1xuICAgIHMuY29tYm9NdWx0aXBsaWVyID0gdGhpcy5jb21ib011bHRpcGxpZXI7XG4gICAgcy53aW5nT3JicyA9IHRoaXMud2luZ09yYnNDb2xsZWN0ZWQ7XG4gICAgcy5nbGlkZVRpbWVyID0gTnVtYmVyKHRoaXMuZ2xpZGVUaW1lci50b0ZpeGVkKDIpKTtcbiAgICBzLmFpckJvb3N0Q2hhcmdlcyA9IHRoaXMuYWlyQm9vc3RDaGFyZ2VzO1xuICAgIHMubW9tZW50dW0gPSBNYXRoLnJvdW5kKHRoaXMubW9tZW50dW0pO1xuICAgIHMuZGFzaFJlYWR5ID0gdGhpcy5tb21lbnR1bSA+PSBEQVNIX0NPU1RfTU9NRU5UVU0gfHwgdGhpcy5haXJCb29zdENoYXJnZXMgPiAwO1xuICAgIHMuZm9jdXNBY3RpdmUgPSB0aGlzLmZvY3VzQWN0aXZlO1xuICAgIHMuZm9jdXNUaW1lciA9IHRoaXMuZm9jdXNBY3RpdmUgPyBOdW1iZXIoKHRoaXMubW9tZW50dW0gLyBGT0NVU19EUkFJTl9QRVJfU0VDKS50b0ZpeGVkKDIpKSA6IDA7XG4gICAgcy5mb2N1c0Nvb2xkb3duID0gMDtcbiAgICBzLm1hZ25ldEFjdGl2ZSA9IHRoaXMubWFnbmV0VGltZXIgPiAwO1xuICAgIHMubWFnbmV0VGltZXIgPSBOdW1iZXIodGhpcy5tYWduZXRUaW1lci50b0ZpeGVkKDIpKTtcbiAgICBzLm1hZ25ldENvb2xkb3duID0gTnVtYmVyKHRoaXMubWFnbmV0Q29vbGRvd24udG9GaXhlZCgyKSk7XG4gICAgcy50aW1lU2NhbGUgPSBOdW1iZXIodGhpcy50aW1lU2NhbGUudG9GaXhlZCgyKSk7XG4gICAgcy5oZWFkaW5nID0gdGhpcy5kaXJJbmRleDtcbiAgICBzLnlhdyA9IE51bWJlcih0aGlzLmN1cnJlbnRZYXcudG9GaXhlZCgzKSk7XG4gICAgcy50dXJuT3B0aW9ucyA9IHRoaXMuYWN0aXZlVHVybk9wdGlvbnM7XG4gICAgcy5jYW1lcmFGb3YgPSBOdW1iZXIodGhpcy5jYW1lcmEuZm92LnRvRml4ZWQoMikpO1xuICAgIHMuY2FtZXJhUm9sbCA9IE51bWJlcih0aGlzLmNhbWVyYVJvbGwudG9GaXhlZCgzKSk7XG4gICAgcy5jYW1lcmFTaGFrZSA9IE51bWJlcih0aGlzLmNhbWVyYVNoYWtlLnRvRml4ZWQoMykpO1xuICAgIHMuc3BlZWRMaW5lc0ludGVuc2l0eSA9IE51bWJlcih0aGlzLnNwZWVkTGluZXNJbnRlbnNpdHkudG9GaXhlZCgzKSk7XG4gICAgcy5jaHJvbWFQdWxzZSA9IE51bWJlcih0aGlzLmNocm9tYVB1bHNlLnRvRml4ZWQoMykpO1xuICAgIHMubmVhck1pc3NlcyA9IHRoaXMubmVhck1pc3NDb3VudDtcbiAgICBzLmNoYWxsZW5nZXNDb21wbGV0ZWQgPSB0aGlzLmNoYWxsZW5nZXMuZ2V0Q29tcGxldGVkQ291bnQoKTtcbiAgICBzLmxlYWRlcmJvYXJkQ291bnQgPSB0aGlzLmxlYWRlcmJvYXJkLmxlbmd0aDtcbiAgICBzLmxlYWRlcmJvYXJkT3BlbiA9IHRoaXMubGVhZGVyYm9hcmRPcGVuO1xuICAgIHMubGl2ZXMgPSB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2NyZWVuID09PSAndGl0bGUnID8gMSA6IDA7XG4gICAgcy5mYWlsUmVhc29uID0gdGhpcy5mYWlsUmVhc29uO1xuXG4gICAgcy5wbGF5ZXIueCA9IE51bWJlcih0aGlzLnB4LnRvRml4ZWQoMikpO1xuICAgIHMucGxheWVyLnkgPSBOdW1iZXIodGhpcy5weS50b0ZpeGVkKDIpKTtcbiAgICBzLnBsYXllci56ID0gTnVtYmVyKHRoaXMucHoudG9GaXhlZCgyKSk7XG4gICAgcy5wbGF5ZXIudnggPSBOdW1iZXIodGhpcy52eC50b0ZpeGVkKDIpKTtcbiAgICBzLnBsYXllci52eSA9IE51bWJlcih0aGlzLnZ5LnRvRml4ZWQoMikpO1xuICAgIHMucGxheWVyLnNwZWVkID0gTnVtYmVyKHRoaXMuc3BlZWQudG9GaXhlZCgyKSk7XG4gICAgcy5wbGF5ZXIuYWN0aW9uID0gdGhpcy5hY3Rpb247XG4gICAgcy5wbGF5ZXIuZ3JvdW5kZWQgPSB0aGlzLmdyb3VuZGVkO1xuICAgIHMucGxheWVyLmdsaWRpbmcgPSB0aGlzLmlzR2xpZGluZztcbiAgICBzLnBsYXllci5kYXNoUmVhZHkgPSBzLmRhc2hSZWFkeTtcbiAgICBzLnBsYXllci5vbldldFpvbmUgPSB0aGlzLndldEJvb3N0VGltZXIgPiAwO1xuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB0aGlzLnN0YXRlU25hcHNob3QsXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3QgZml4ZWQgPSAxIC8gNjA7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzIC8gZml4ZWQpKTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgdGhpcy5zdGVwKGZpeGVkKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHN0YXJ0UnVuOiAoKSA9PiB0aGlzLnN0YXJ0UnVuKCksXG4gICAgICByZXN0YXJ0OiAoKSA9PiB0aGlzLnN0YXJ0UnVuKCksXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB9LFxuICAgICAgc2V0TGFuZ3VhZ2U6IChsYW5nOiBMYW5nKSA9PiB0aGlzLnNldExhbmd1YWdlKGxhbmcpLFxuICAgICAgc2V0T3V0Zml0OiAob3V0Zml0OiBPdXRmaXRJZCkgPT4gdGhpcy5zZXRPdXRmaXQob3V0Zml0KSxcbiAgICAgIHNldERpc3RyaWN0OiAoZGlzdHJpY3Q6IERpc3RyaWN0SWQpID0+IHRoaXMuc2V0RGlzdHJpY3QoZGlzdHJpY3QsIHRydWUsIHRydWUpLFxuICAgICAgdHJpZ2dlckxpZ2h0bmluZzogKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuYXRtb3NwaGVyZSkgcmV0dXJuO1xuICAgICAgICBjb25zdCByZXMgPSB0aGlzLmF0bW9zcGhlcmUudHJpZ2dlckxpZ2h0bmluZyh0aGlzLmN1cnJlbnRZYXcpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlUaHVuZGVyKHJlcy50aHVuZGVyRGVsYXksIHJlcy50aHVuZGVyU3RyZW5ndGgpO1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuYWRkQ2FtZXJhUHVuY2goMC4xMSAqIHJlcy50aHVuZGVyU3RyZW5ndGgsIDEuNSwgMC4yOCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBzZXRSYWluSW50ZW5zaXR5OiAoaW50ZW5zaXR5OiBudW1iZXIpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmF0bW9zcGhlcmUpIHJldHVybjtcbiAgICAgICAgdGhpcy5hdG1vc3BoZXJlLnNldFJhaW5JbnRlbnNpdHlPdmVycmlkZShpbnRlbnNpdHkpO1xuICAgICAgfSxcbiAgICAgIGFjdGl2YXRlRm9jdXM6ICgpID0+IHRoaXMudG9nZ2xlRm9jdXMoKSxcbiAgICAgIHRvZ2dsZUZvY3VzOiAoKSA9PiB0aGlzLnRvZ2dsZUZvY3VzKCksXG4gICAgICBhY3RpdmF0ZU1hZ25ldDogKCkgPT4gdGhpcy5hY3RpdmF0ZU1hZ25ldCgpLFxuICAgICAgdHJpZ2dlclR1cm46IChkaXI6ICdsZWZ0JyB8ICdyaWdodCcpID0+IHRoaXMudHJpZ2dlclR1cm4oZGlyKSxcbiAgICAgIGdyYW50V2luZ09yYjogKCkgPT4gdGhpcy5ncmFudFdpbmdPcmIoKSxcbiAgICAgIG9wZW5MZWFkZXJib2FyZDogKCkgPT4gdGhpcy5vcGVuTGVhZGVyYm9hcmQoKSxcbiAgICAgIGNsb3NlTGVhZGVyYm9hcmQ6ICgpID0+IHRoaXMuY2xvc2VMZWFkZXJib2FyZCgpLFxuICAgICAgcm90YXRlQ2hhbGxlbmdlczogKCkgPT4gdGhpcy5yb3RhdGVDaGFsbGVuZ2VzKCksXG4gICAgICB0cmlnZ2VyTmVhck1pc3M6ICgpID0+IHRoaXMudHJpZ2dlck5lYXJNaXNzKCksXG4gICAgfTtcbiAgfVxufVxuXG5uZXcgTmVvblJvb2Z0b3BHYW1lKCk7XG4iLCAiaW1wb3J0IHR5cGUgeyBPdXRmaXRJZCB9IGZyb20gJy4vd29ybGQvb3V0Zml0cyc7XG5pbXBvcnQgdHlwZSB7IERpc3RyaWN0SWQgfSBmcm9tICcuL3dvcmxkL2Rpc3RyaWN0cyc7XG5cbmV4cG9ydCB0eXBlIExhbmcgPSAndHInIHwgJ2VuJztcblxuZXhwb3J0IHR5cGUgRmFpbFJlYXNvbktleSA9XG4gIHwgJ2ZhY2FkZSdcbiAgfCAnZmVsbCdcbiAgfCAnYmlsbGJvYXJkJ1xuICB8ICdwaWxsYXInXG4gIHwgJ2FjJztcblxuZXhwb3J0IHR5cGUgQ2FsbG91dEtleSA9XG4gIHwgJ3dpbmdfb3JiJ1xuICB8ICdmb2N1c19vZmYnXG4gIHwgJ2ZvY3VzX29uJ1xuICB8ICdtYWduZXRfb24nXG4gIHwgJ3R1cm5fbGVmdCdcbiAgfCAndHVybl9yaWdodCdcbiAgfCAnbG9uZ193aW5nX2Rhc2gnXG4gIHwgJ3N0YXJfZGFzaCdcbiAgfCAnd2luZ19ib29zdCdcbiAgfCAnd2FsbF9ydW4nXG4gIHwgJ3dldF9ib29zdCdcbiAgfCAndmF1bHQnXG4gIHwgJ2JpbGxib2FyZF92YXVsdCdcbiAgfCAnYmlsbGJvYXJkX3NsaWRlJ1xuICB8ICduZWFyX21pc3MnXG4gIHwgJ25ld19yZWNvcmQnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRyYW5zbGF0aW9ucyB7XG4gIGRvY1RpdGxlOiBzdHJpbmc7XG4gIGtpY2tlcjogc3RyaW5nO1xuICB0aXRsZU1haW46IHN0cmluZztcbiAgbW9ub2xvZ3VlOiBzdHJpbmc7XG4gIHN0YXJ0QnRuOiBzdHJpbmc7XG4gIG91dGZpdExhYmVsOiBzdHJpbmc7XG4gIG91dGZpdE5hbWVzOiBSZWNvcmQ8T3V0Zml0SWQsIHN0cmluZz47XG4gIG91dGZpdFNob3J0OiBSZWNvcmQ8T3V0Zml0SWQsIHN0cmluZz47XG4gIGRpc3RyaWN0Wm9uZVByZWZpeDogKHpvbmVOdW06IG51bWJlcikgPT4gc3RyaW5nO1xuICBkaXN0cmljdE5hbWVzOiBSZWNvcmQ8RGlzdHJpY3RJZCwgc3RyaW5nPjtcbiAgdGl0bGVDb250cm9sc0Rlc2t0b3A6IHN0cmluZztcbiAgdGl0bGVDb250cm9sc1RvdWNoOiBzdHJpbmc7XG4gIGh1ZENvbnRyb2xzRGVza3RvcDogc3RyaW5nO1xuICBodWRDb250cm9sc1RvdWNoOiBzdHJpbmc7XG4gIGh1ZERpc3RhbmNlOiBzdHJpbmc7XG4gIGh1ZEJlc3Q6IHN0cmluZztcbiAgaHVkQ29tYm86IHN0cmluZztcbiAgaHVkRmxpZ2h0OiBzdHJpbmc7XG4gIGh1ZFNoYXJkczogc3RyaW5nO1xuICBtdXRlQXJpYTogc3RyaW5nO1xuICBtdXRlVGl0bGU6IHN0cmluZztcbiAgbGFuZ0FyaWE6IHN0cmluZztcbiAgbGFuZ1RpdGxlOiBzdHJpbmc7XG4gIHR1cm5MZWZ0OiBzdHJpbmc7XG4gIHR1cm5SaWdodDogc3RyaW5nO1xuICB0dXJuQm90aDogc3RyaW5nO1xuICB0dXJuTGVmdFRvdWNoOiBzdHJpbmc7XG4gIHR1cm5SaWdodFRvdWNoOiBzdHJpbmc7XG4gIHR1cm5Cb3RoVG91Y2g6IHN0cmluZztcbiAgcGF1c2VBcmlhOiBzdHJpbmc7XG4gIHBhdXNlVGl0bGU6IHN0cmluZztcbiAgcGF1c2VPdmVybGF5VGl0bGU6IHN0cmluZztcbiAgcmVzdW1lQnRuOiBzdHJpbmc7XG4gIHJlc3RhcnRCdG46IHN0cmluZztcbiAgc2tpbGxGb2N1c05hbWU6IHN0cmluZztcbiAgc2tpbGxGb2N1c1RpdGxlOiBzdHJpbmc7XG4gIHNraWxsRm9jdXNPbjogc3RyaW5nO1xuICBza2lsbEZvY3VzT25Ub3VjaDogc3RyaW5nO1xuICBza2lsbEZvY3VzUmVhZHk6IHN0cmluZztcbiAgc2tpbGxGb2N1c0xvY2tlZDogc3RyaW5nO1xuICBza2lsbE1hZ25ldE5hbWU6IHN0cmluZztcbiAgc2tpbGxNYWduZXRUaXRsZTogc3RyaW5nO1xuICBza2lsbE1hZ25ldEFjdGl2ZTogKHNlYzogc3RyaW5nKSA9PiBzdHJpbmc7XG4gIHNraWxsTWFnbmV0Q29vbGRvd246IChzZWM6IHN0cmluZykgPT4gc3RyaW5nO1xuICBza2lsbE1hZ25ldFJlYWR5OiAoY29zdDogbnVtYmVyKSA9PiBzdHJpbmc7XG4gIHNraWxsTWFnbmV0TG9ja2VkOiAoY29zdDogbnVtYmVyKSA9PiBzdHJpbmc7XG4gIGVuZXJneVRpdGxlOiBzdHJpbmc7XG4gIGRhc2hHbGlkZTogc3RyaW5nO1xuICBkYXNoR2xpZGVUb3VjaDogc3RyaW5nO1xuICBkYXNoV2luZ1JlYWR5OiAoY2hhcmdlczogbnVtYmVyKSA9PiBzdHJpbmc7XG4gIGRhc2hSZWFkeTogc3RyaW5nO1xuICBkYXNoQ29sbGVjdDogc3RyaW5nO1xuICBnYW1lb3ZlclRpdGxlOiBzdHJpbmc7XG4gIG5ld1JlY29yZEJhZGdlOiBzdHJpbmc7XG4gIGdvRGlzdGFuY2U6IHN0cmluZztcbiAgZ29QZXJzb25hbEJlc3Q6IHN0cmluZztcbiAgZ29TaGFyZHM6IHN0cmluZztcbiAgZ29CZXN0U2hhcmRzOiAoYmVzdFNoYXJkczogbnVtYmVyKSA9PiBzdHJpbmc7XG4gIGdvQmVhdEJ5OiAoZGVsdGE6IG51bWJlcikgPT4gc3RyaW5nO1xuICBnb1RvQmVhdDogKGRlbHRhOiBudW1iZXIpID0+IHN0cmluZztcbiAgcmV0cnlCdG46IHN0cmluZztcbiAgcmVjb3JkR2F0ZUxhYmVsOiAobWV0ZXJzOiBudW1iZXIpID0+IHN0cmluZztcbiAgLy8gTWlkbmlnaHQgQ2hhbGxlbmdlc1xuICBjaGFsbGVuZ2VzVGl0bGU6IHN0cmluZztcbiAgY2hhbGxlbmdlc1Nob3J0QnRuOiBzdHJpbmc7XG4gIGNoYWxsZW5nZXNSZWZyZXNoVGl0bGU6IHN0cmluZztcbiAgY2hhbGxlbmdlc1RvYXN0VGFnOiBzdHJpbmc7XG4gIGNoYWxsZW5nZXNSZXdhcmQ6IChzaGFyZHM6IG51bWJlcikgPT4gc3RyaW5nO1xuICBjaGFsbGVuZ2VzQ29tcGxldGVkVGFnOiBzdHJpbmc7XG4gIGNoYWxsZW5nZXNGb2N1c1VzZWRUYWc6IHN0cmluZztcbiAgY2hhbGxlbmdlc0h1ZEhlYWRlcjogc3RyaW5nO1xuICAvLyBMZWFkZXJib2FyZFxuICBsZWFkZXJib2FyZEJ0bjogc3RyaW5nO1xuICBsZWFkZXJib2FyZFRpdGxlOiBzdHJpbmc7XG4gIGxlYWRlcmJvYXJkU3VidGl0bGU6IHN0cmluZztcbiAgbGVhZGVyYm9hcmRDb2xSYW5rOiBzdHJpbmc7XG4gIGxlYWRlcmJvYXJkQ29sUnVubmVyOiBzdHJpbmc7XG4gIGxlYWRlcmJvYXJkQ29sRGlzdDogc3RyaW5nO1xuICBsZWFkZXJib2FyZENvbFNoYXJkczogc3RyaW5nO1xuICBsZWFkZXJib2FyZENvbENvbWJvOiBzdHJpbmc7XG4gIGxlYWRlcmJvYXJkWW91VGFnOiBzdHJpbmc7XG4gIGxlYWRlcmJvYXJkQ2xvc2VCdG46IHN0cmluZztcbiAgbGVhZGVyYm9hcmREZWZhdWx0TmFtZTogc3RyaW5nO1xuICBsZWFkZXJib2FyZE5hbWVQcm9tcHQ6IChyYW5rOiBudW1iZXIpID0+IHN0cmluZztcbiAgbGVhZGVyYm9hcmROYW1lUGxhY2Vob2xkZXI6IHN0cmluZztcbiAgbGVhZGVyYm9hcmRTYXZlQnRuOiBzdHJpbmc7XG4gIGxlYWRlcmJvYXJkU2F2ZWRNc2c6IChyYW5rOiBudW1iZXIpID0+IHN0cmluZztcbiAgZmFpbFJlYXNvbnM6IFJlY29yZDxGYWlsUmVhc29uS2V5LCBzdHJpbmc+O1xuICBjYWxsb3V0czogUmVjb3JkPENhbGxvdXRLZXksIHN0cmluZz47XG59XG5cbmV4cG9ydCBjb25zdCBUUkFOU0xBVElPTlM6IFJlY29yZDxMYW5nLCBUcmFuc2xhdGlvbnM+ID0ge1xuICB0cjoge1xuICAgIGRvY1RpdGxlOiAnTmVvbiBcdTAwQzdhdFx1MDEzMSBLb1x1MDE1RnVzdScsXG4gICAga2lja2VyOiAnR0VDRSBHXHUwMEQ2S0RFTEVOTEVSXHUwMTMwIFx1MjAyMiBQQVJLVVInLFxuICAgIHRpdGxlTWFpbjogJ05FT04gXHUwMEM3QVRJIEtPXHUwMTVFVVNVJyxcbiAgICBtb25vbG9ndWU6XG4gICAgICAnXHUyMDFDXHUwMTVFZWhpciB1eXVya2VuLCBnZXJcdTAwRTdlayBcdTAwRjZ6Z1x1MDBGQ3JsXHUwMEZDayBcdTAwRTdhdFx1MDEzMWxhclx1MDEzMW4gdWN1bmRhIGJhXHUwMTVGbGFyLi4uIFlhXHUwMTFGbXVydW4gdmUgYXkgXHUwMTMxXHUwMTVGXHUwMTMxXHUwMTFGXHUwMTMxblx1MDEzMW4gYWx0XHUwMTMxbmRhLCB0ZWsgc1x1MDEzMW5cdTAxMzFyIGdcdTAwRjZreVx1MDBGQ3pcdTAwRkMuXHUyMDFEJyxcbiAgICBzdGFydEJ0bjogJ0tPXHUwMTVFVVlBIEJBXHUwMTVFTEEnLFxuICAgIG91dGZpdExhYmVsOiAnS0lZQUZFVCcsXG4gICAgb3V0Zml0TmFtZXM6IHtcbiAgICAgIGNsYXNzaWM6ICdLbGFzaWsgR2VjZSBLYXBcdTAwRkNcdTAxNUZvbnUnLFxuICAgICAgY3JpbXNvbjogJ1NpYmVyIEtcdTAxMzF6XHUwMTMxbCBDZWtldCcsXG4gICAgICBtb29ubGlnaHQ6ICdBeSBJXHUwMTVGXHUwMTMxXHUwMTFGXHUwMTMxIFJcdTAwRkN6Z2FybFx1MDEzMWsnLFxuICAgICAgdm9sdDogJ05lb24gVm9sdCBZZWxlaycsXG4gICAgfSxcbiAgICBvdXRmaXRTaG9ydDoge1xuICAgICAgY2xhc3NpYzogJ0tsYXNpaycsXG4gICAgICBjcmltc29uOiAnU2liZXIgS1x1MDEzMXpcdTAxMzFsJyxcbiAgICAgIG1vb25saWdodDogJ0F5IElcdTAxNUZcdTAxMzFcdTAxMUZcdTAxMzEnLFxuICAgICAgdm9sdDogJ05lb24gVm9sdCcsXG4gICAgfSxcbiAgICBkaXN0cmljdFpvbmVQcmVmaXg6ICh6b25lTnVtKSA9PiBgQlx1MDBENkxHRSAwJHt6b25lTnVtfWAsXG4gICAgZGlzdHJpY3ROYW1lczoge1xuICAgICAgZG93bnRvd246ICdORU9OIE1FUktFWicsXG4gICAgICBpbmR1c3RyaWFsOiAnU0FOQVlcdTAxMzAgXHUwMEM3QVRJTEFSSScsXG4gICAgICBhdHJpdW1zOiAnQ0FNIFRFUkFTTEFSJyxcbiAgICAgIHNwaXJlOiAnR1x1MDBENktERUxFTiBaXHUwMTMwUlZFU1x1MDEzMCcsXG4gICAgfSxcbiAgICB0aXRsZUNvbnRyb2xzRGVza3RvcDpcbiAgICAgICdBIC8gRCBZXHUwMEY2biAmIFZpcmFqIFx1MjAyMiBTUEFDRSBaXHUwMTMxcGxhICYgQXRcdTAxMzFsIFx1MjAyMiBTIEtheSBcdTIwMjIgUSBPZGFrIChBXHUwMEU3L0thcGF0KSBcdTIwMjIgRSBNXHUwMTMxa25hdFx1MDEzMXMnLFxuICAgIHRpdGxlQ29udHJvbHNUb3VjaDpcbiAgICAgICdLYXlkXHUwMTMxcjogXHUwMTVFZXJpdCAmIFZpcmFqIFx1MjAyMiBEb2t1bi9ZdWthclx1MDEzMTogWlx1MDEzMXBsYSAmIEF0XHUwMTMxbCBcdTIwMjIgQmFzXHUwMTMxbFx1MDEzMSBUdXQ6IFNcdTAwRkN6XHUwMEZDbCBcdTIwMjIgQVx1MDE1RmFcdTAxMUZcdTAxMzE6IEtheScsXG4gICAgaHVkQ29udHJvbHNEZXNrdG9wOlxuICAgICAgJ0EgLyBEOiBcdTAxNUVlcml0ICYgOTBcdTAwQjAgVmlyYWogXHUyMDIyIFNQQUNFOiBaXHUwMTMxcGxhIC8gQXRcdTAxMzFsIFx1MjAyMiBTOiBLYXkgXHUyMDIyIFE6IE9kYWsgKEFcdTAwRTcvS2FwYXQpIFx1MjAyMiBFOiBNXHUwMTMxa25hdFx1MDEzMXMnLFxuICAgIGh1ZENvbnRyb2xzVG91Y2g6XG4gICAgICAnXHUyNUM0XHUyNUJBIEtheWRcdTAxMzFyOiBcdTAxNUVlcml0ICYgVmlyYWogXHUyMDIyIFx1MjVCMi9Eb2t1bjogWlx1MDEzMXBsYSBcdTIwMjIgQmFzXHUwMTMxbFx1MDEzMSBUdXQ6IFNcdTAwRkN6XHUwMEZDbCBcdTIwMjIgXHUyNUJDIEtheScsXG4gICAgaHVkRGlzdGFuY2U6ICdNRVNBRkUnLFxuICAgIGh1ZEJlc3Q6ICdFTiBcdTAxMzBZXHUwMTMwJyxcbiAgICBodWRDb21ibzogJ0tPTUJPJyxcbiAgICBodWRGbGlnaHQ6ICdLQU5BVCBVXHUwMEM3VVx1MDE1RVUnLFxuICAgIGh1ZFNoYXJkczogJ1lJTERJWicsXG4gICAgbXV0ZUFyaWE6ICdTZXNpIEFcdTAwRTcgdmV5YSBLYXBhdCcsXG4gICAgbXV0ZVRpdGxlOiAnU2VzJyxcbiAgICBsYW5nQXJpYTogJ0RpbGkgRGVcdTAxMUZpXHUwMTVGdGlyIChUXHUwMEZDcmtcdTAwRTdlIC8gXHUwMTMwbmdpbGl6Y2UpJyxcbiAgICBsYW5nVGl0bGU6ICdEaWw6IFRSIC8gRU4nLFxuICAgIHR1cm5MZWZ0OiAnXHUyNUM0IEEgXHUyMDIyIFNPTEEgRFx1MDBENk4nLFxuICAgIHR1cm5SaWdodDogJ1NBXHUwMTFFQSBEXHUwMEQ2TiBcdTIwMjIgRCBcdTI1QkEnLFxuICAgIHR1cm5Cb3RoOiAnXHUyNUM0IEEgXHUyMDIyIFNPTCAvIFNBXHUwMTFFIFx1MjAyMiBEIFx1MjVCQScsXG4gICAgdHVybkxlZnRUb3VjaDogJ1x1MjVDNCBTT0xBIEtBWURJUicsXG4gICAgdHVyblJpZ2h0VG91Y2g6ICdTQVx1MDExRUEgS0FZRElSIFx1MjVCQScsXG4gICAgdHVybkJvdGhUb3VjaDogJ1x1MjVDNCBTT0xBIC8gU0FcdTAxMUVBIEtBWURJUiBcdTI1QkEnLFxuICAgIHBhdXNlQXJpYTogJ095dW51IER1cmFrbGF0JyxcbiAgICBwYXVzZVRpdGxlOiAnRHVyYWtsYXQgKFApJyxcbiAgICBwYXVzZU92ZXJsYXlUaXRsZTogJ0RVUkFLTEFUSUxESScsXG4gICAgcmVzdW1lQnRuOiAnREVWQU0gRVQnLFxuICAgIHJlc3RhcnRCdG46ICdZRU5cdTAxMzBERU4gQkFcdTAxNUVMQVQnLFxuICAgIHNraWxsRm9jdXNOYW1lOiAnT0RBSyBNT0RVJyxcbiAgICBza2lsbEZvY3VzVGl0bGU6ICdPZGFrIE1vZHUgKFEgLSBBXHUwMEU3L0thcGF0KScsXG4gICAgc2tpbGxGb2N1c09uOiAnQVx1MDBDN0lLIFx1MjAyMiBROiBLQVBBVCcsXG4gICAgc2tpbGxGb2N1c09uVG91Y2g6ICdBXHUwMEM3SUsgXHUyMDIyIERPS1VOOiBLQVBBVCcsXG4gICAgc2tpbGxGb2N1c1JlYWR5OiAnQVx1MDBDNy9LQVBBVCBcdTIwMjIgSEFaSVInLFxuICAgIHNraWxsRm9jdXNMb2NrZWQ6ICdFTkVSSlx1MDEzMCBHRVJFS0xcdTAxMzAnLFxuICAgIHNraWxsTWFnbmV0TmFtZTogJ01JS05BVElTJyxcbiAgICBza2lsbE1hZ25ldFRpdGxlOiAnWVx1MDEzMWxkXHUwMTMxeiBNXHUwMTMxa25hdFx1MDEzMXNcdTAxMzEgKEUpJyxcbiAgICBza2lsbE1hZ25ldEFjdGl2ZTogKHNlYykgPT4gYEFLVFx1MDEzMEYgXHUyMDIyICR7c2VjfXNgLFxuICAgIHNraWxsTWFnbmV0Q29vbGRvd246IChzZWMpID0+IGBCRUtMRU1FIFx1MjAyMiAke3NlY31zYCxcbiAgICBza2lsbE1hZ25ldFJlYWR5OiAoY29zdCkgPT4gYCR7Y29zdH0gRU5FUkpcdTAxMzAgXHUyMDIyIEhBWklSYCxcbiAgICBza2lsbE1hZ25ldExvY2tlZDogKGNvc3QpID0+IGAke2Nvc3R9IEVORVJKXHUwMTMwIEdFUkVLTFx1MDEzMGAsXG4gICAgZW5lcmd5VGl0bGU6ICdZSUxESVogRU5FUkpcdTAxMzBTXHUwMTMwJyxcbiAgICBkYXNoR2xpZGU6ICdTXHUwMERDWlx1MDBEQ0xNRTogU1BBQ0UgQkFTSUxJIFRVVCcsXG4gICAgZGFzaEdsaWRlVG91Y2g6ICdTXHUwMERDWlx1MDBEQ0xNRTogRUtSQU5BIEJBU0lMSSBUVVQnLFxuICAgIGRhc2hXaW5nUmVhZHk6IChjaGFyZ2VzKSA9PiBgS0FOQVQgQVRJTElNSSBIQVpJUiAoXHUwMEQ3JHtjaGFyZ2VzfSlgLFxuICAgIGRhc2hSZWFkeTogJ1x1MDBDN1x1MDEzMEZUIEFUSUxJTSBIQVpJUiEnLFxuICAgIGRhc2hDb2xsZWN0OiAnQVRJTElNOiBZSUxESVogVE9QTEEnLFxuICAgIGdhbWVvdmVyVGl0bGU6ICdLT1x1MDE1RVUgU09OQSBFUkRcdTAxMzAnLFxuICAgIG5ld1JlY29yZEJhZGdlOiAnXHUyNjA1IFlFTlx1MDEzMCBSRUtPUiEgXHUyNjA1JyxcbiAgICBnb0Rpc3RhbmNlOiAnTUVTQUZFJyxcbiAgICBnb1BlcnNvbmFsQmVzdDogJ0tcdTAxMzBcdTAxNUVcdTAxMzBTRUwgUkVLT1InLFxuICAgIGdvU2hhcmRzOiAnWUlMRElaJyxcbiAgICBnb0Jlc3RTaGFyZHM6IChiZXN0U2hhcmRzKSA9PiBgRW4gXHUwMTMweWkgWVx1MDEzMWxkXHUwMTMxejogXHUyNjA1ICR7YmVzdFNoYXJkc31gLFxuICAgIGdvQmVhdEJ5OiAoZGVsdGEpID0+IGBcdTAwRDZuY2VraSByZWtvcnUgKyR7ZGVsdGF9IG0gZ2VcdTAwRTd0aW4hYCxcbiAgICBnb1RvQmVhdDogKGRlbHRhKSA9PiBgUmVrb3JhICR7ZGVsdGF9IG0ga2FsZFx1MDEzMWAsXG4gICAgcmV0cnlCdG46ICdURUtSQVIgS09cdTAxNUUnLFxuICAgIHJlY29yZEdhdGVMYWJlbDogKG1ldGVycykgPT4gYEtcdTAxMzBcdTAxNUVcdTAxMzBTRUwgUkVLT1IgXHUyMDIyICR7bWV0ZXJzfSBtYCxcbiAgICBjaGFsbGVuZ2VzVGl0bGU6ICdHRUNFIFlBUklTSSBNRVlEQU4gT0tVTUFMQVJJJyxcbiAgICBjaGFsbGVuZ2VzU2hvcnRCdG46ICdHXHUwMEQ2UkVWTEVSJyxcbiAgICBjaGFsbGVuZ2VzUmVmcmVzaFRpdGxlOiAnWWVuaSBHXHUwMEY2cmV2IFNldGknLFxuICAgIGNoYWxsZW5nZXNUb2FzdFRhZzogJ01FWURBTiBPS1VNQSBUQU1BTUxBTkRJIScsXG4gICAgY2hhbGxlbmdlc1Jld2FyZDogKHNoYXJkcykgPT4gYCske3NoYXJkc30gXHUyNjA1IFx1MDBENkRcdTAwRENMYCxcbiAgICBjaGFsbGVuZ2VzQ29tcGxldGVkVGFnOiAnVEFNQU1MQU5ESScsXG4gICAgY2hhbGxlbmdlc0ZvY3VzVXNlZFRhZzogJ09EQUsgS1VMTEFOSUxESScsXG4gICAgY2hhbGxlbmdlc0h1ZEhlYWRlcjogJ0dFQ0UgR1x1MDBENlJFVkxFUlx1MDEzMCcsXG4gICAgbGVhZGVyYm9hcmRCdG46ICdMXHUwMTMwREVSTFx1MDEzMEsnLFxuICAgIGxlYWRlcmJvYXJkVGl0bGU6ICdMXHUwMTMwREVSTFx1MDEzMEsgVEFCTE9TVScsXG4gICAgbGVhZGVyYm9hcmRTdWJ0aXRsZTogJ0dFQ0UgXHUwMEM3QVRJTEFSSU5JTiBFTiBISVpMSSBLT1x1MDE1RVVDVUxBUkknLFxuICAgIGxlYWRlcmJvYXJkQ29sUmFuazogJyMnLFxuICAgIGxlYWRlcmJvYXJkQ29sUnVubmVyOiAnS09cdTAxNUVVQ1UnLFxuICAgIGxlYWRlcmJvYXJkQ29sRGlzdDogJ01FU0FGRScsXG4gICAgbGVhZGVyYm9hcmRDb2xTaGFyZHM6ICdZSUxESVonLFxuICAgIGxlYWRlcmJvYXJkQ29sQ29tYm86ICdLT01CTycsXG4gICAgbGVhZGVyYm9hcmRZb3VUYWc6ICdTRU4nLFxuICAgIGxlYWRlcmJvYXJkQ2xvc2VCdG46ICdLQVBBVCcsXG4gICAgbGVhZGVyYm9hcmREZWZhdWx0TmFtZTogJ0tvXHUwMTVGdWN1JyxcbiAgICBsZWFkZXJib2FyZE5hbWVQcm9tcHQ6IChyYW5rKSA9PiBgVE9QIDEwISAjJHtyYW5rfSBTSVJBWUEgR1x1MDEzMFJEXHUwMTMwTiBcdTIwMTQgVEFLTUEgQURJTjpgLFxuICAgIGxlYWRlcmJvYXJkTmFtZVBsYWNlaG9sZGVyOiAnS29cdTAxNUZ1Y3UnLFxuICAgIGxlYWRlcmJvYXJkU2F2ZUJ0bjogJ0tBWURFVCcsXG4gICAgbGVhZGVyYm9hcmRTYXZlZE1zZzogKHJhbmspID0+IGBcdTI3MTMgIyR7cmFua30gc1x1MDEzMXJheWEga2F5ZGVkaWxkaSFgLFxuICAgIGZhaWxSZWFzb25zOiB7XG4gICAgICBmYWNhZGU6ICdHXHUwMEY2a2RlbGVuIGNlcGhlc2luZSBcdTAwRTdhcnB0XHUwMTMxbiEnLFxuICAgICAgZmVsbDogJ0lcdTAxNUZcdTAxMzFrbFx1MDEzMSBcdTAxNUZlaGlyIHNva2FrbGFyXHUwMTMxbmEgZFx1MDBGQ1x1MDE1RnRcdTAwRkNuLicsXG4gICAgICBiaWxsYm9hcmQ6ICdOZW9uIHRhYmVsYXlhIFx1MDBFN2FycHRcdTAxMzFuISBBbHRcdTAxMzFuZGFuIGtheSB2ZXlhIFx1MDBGQ3N0XHUwMEZDbmRlbiBhdGxhLicsXG4gICAgICBwaWxsYXI6ICdUYWJlbGEgZGlyZVx1MDExRmluZSBcdTAwRTdhcnB0XHUwMTMxbiEnLFxuICAgICAgYWM6ICdIYXZhbGFuZFx1MDEzMXJtYSBcdTAwRkNuaXRlc2luZSBcdTAwRTdhcnB0XHUwMTMxbiEnLFxuICAgIH0sXG4gICAgY2FsbG91dHM6IHtcbiAgICAgIHdpbmdfb3JiOiAnS0FOQVQgS1x1MDBEQ1JFU1x1MDEzMCEgK1VcdTAwQzdVXHUwMTVFIFNcdTAwRENSRVNcdTAxMzAnLFxuICAgICAgZm9jdXNfb2ZmOiAnT0RBSyBLQVBBTEknLFxuICAgICAgZm9jdXNfb246ICdPREFLIE1PRFUgQVx1MDBDN0lLIScsXG4gICAgICBtYWduZXRfb246ICdZSUxESVogTUlLTkFUSVNJIScsXG4gICAgICB0dXJuX2xlZnQ6ICdTT0xBIFZcdTAxMzBSQUohJyxcbiAgICAgIHR1cm5fcmlnaHQ6ICdTQVx1MDExRUEgVlx1MDEzMFJBSiEnLFxuICAgICAgbG9uZ193aW5nX2Rhc2g6ICdVWlVOIEtBTkFUIEFUSUxJTUkhJyxcbiAgICAgIHN0YXJfZGFzaDogJ1lJTERJWiBBVElMSU1JIScsXG4gICAgICB3aW5nX2Jvb3N0OiAnS0FOQVQgQVRJTElNSSEnLFxuICAgICAgd2FsbF9ydW46ICdEVVZBUiBLT1x1MDE1RVVTVSEnLFxuICAgICAgd2V0X2Jvb3N0OiAnSVNMQUsgSElaTEFOTUEhJyxcbiAgICAgIHZhdWx0OiAnQVRMQVlJXHUwMTVFIScsXG4gICAgICBiaWxsYm9hcmRfdmF1bHQ6ICdUQUJFTEEgQVRMQVlJXHUwMTVFSSEnLFxuICAgICAgYmlsbGJvYXJkX3NsaWRlOiAnVEFCRUxBIEtBWUlcdTAxNUVJIScsXG4gICAgICBuZWFyX21pc3M6ICdLSUwgUEFZSSEnLFxuICAgICAgbmV3X3JlY29yZDogJ1x1MjYwNSBZRU5cdTAxMzAgUkVLT1IhIFx1MjYwNScsXG4gICAgfSxcbiAgfSxcbiAgZW46IHtcbiAgICBkb2NUaXRsZTogJ05lb24gUm9vZnRvcCBSdW5uZXInLFxuICAgIGtpY2tlcjogJ05JR0hUIFNLWVNDUkFQRVJTIFx1MjAyMiBQQVJLT1VSJyxcbiAgICB0aXRsZU1haW46ICdORU9OIFJPT0ZUT1AgUlVOTkVSJyxcbiAgICBtb25vbG9ndWU6XG4gICAgICAnXHUyMDFDV2hpbGUgdGhlIGNpdHkgc2xlZXBzLCB0cnVlIGZyZWVkb20gYmVnaW5zIGF0IHRoZSBlZGdlIG9mIHRoZSByb29mdG9wcy4uLiBCZW5lYXRoIHRoZSByYWluIGFuZCBtb29ubGlnaHQsIHRoZSBza3kgaXMgdGhlIG9ubHkgbGltaXQuXHUyMDFEJyxcbiAgICBzdGFydEJ0bjogJ1NUQVJUIFJVTicsXG4gICAgb3V0Zml0TGFiZWw6ICdPVVRGSVQnLFxuICAgIG91dGZpdE5hbWVzOiB7XG4gICAgICBjbGFzc2ljOiAnQ2xhc3NpYyBOaWdodCBIb29kaWUnLFxuICAgICAgY3JpbXNvbjogJ0N5YmVyIENyaW1zb24gSmFja2V0JyxcbiAgICAgIG1vb25saWdodDogJ01vb25saWdodCBXaGl0ZSBXaW5kYnJlYWtlcicsXG4gICAgICB2b2x0OiAnTmVvbiBWb2x0IFZlc3QnLFxuICAgIH0sXG4gICAgb3V0Zml0U2hvcnQ6IHtcbiAgICAgIGNsYXNzaWM6ICdDbGFzc2ljJyxcbiAgICAgIGNyaW1zb246ICdDeWJlciBDcmltc29uJyxcbiAgICAgIG1vb25saWdodDogJ01vb25saWdodCcsXG4gICAgICB2b2x0OiAnTmVvbiBWb2x0JyxcbiAgICB9LFxuICAgIGRpc3RyaWN0Wm9uZVByZWZpeDogKHpvbmVOdW0pID0+IGBaT05FIDAke3pvbmVOdW19YCxcbiAgICBkaXN0cmljdE5hbWVzOiB7XG4gICAgICBkb3dudG93bjogJ05FT04gRE9XTlRPV04nLFxuICAgICAgaW5kdXN0cmlhbDogJ0lORFVTVFJJQUwgU0VDVE9SJyxcbiAgICAgIGF0cml1bXM6ICdTS1kgQVRSSVVNUycsXG4gICAgICBzcGlyZTogJ1NQSVJFIEhFSUdIVFMnLFxuICAgIH0sXG4gICAgdGl0bGVDb250cm9sc0Rlc2t0b3A6XG4gICAgICAnQSAvIEQgU3RlZXIgJiBUdXJuIFx1MjAyMiBTUEFDRSBKdW1wICYgRGFzaCBcdTIwMjIgUyBTbGlkZSBcdTIwMjIgUSBGb2N1cyAoVG9nZ2xlKSBcdTIwMjIgRSBNYWduZXQnLFxuICAgIHRpdGxlQ29udHJvbHNUb3VjaDpcbiAgICAgICdTd2lwZTogTGFuZSAmIFR1cm4gXHUyMDIyIFRhcC9VcDogSnVtcCAmIERhc2ggXHUyMDIyIEhvbGQ6IEdsaWRlIFx1MjAyMiBEb3duOiBTbGlkZScsXG4gICAgaHVkQ29udHJvbHNEZXNrdG9wOlxuICAgICAgJ0EgLyBEOiBMYW5lICYgOTBcdTAwQjAgVHVybiBcdTIwMjIgU1BBQ0U6IEp1bXAgLyBEYXNoIFx1MjAyMiBTOiBTbGlkZSBcdTIwMjIgUTogRm9jdXMgKFRvZ2dsZSkgXHUyMDIyIEU6IE1hZ25ldCcsXG4gICAgaHVkQ29udHJvbHNUb3VjaDpcbiAgICAgICdcdTI1QzRcdTI1QkEgU3dpcGU6IExhbmUgJiBUdXJuIFx1MjAyMiBcdTI1QjIvVGFwOiBKdW1wIFx1MjAyMiBIb2xkOiBHbGlkZSBcdTIwMjIgXHUyNUJDIFNsaWRlJyxcbiAgICBodWREaXN0YW5jZTogJ0RJU1RBTkNFJyxcbiAgICBodWRCZXN0OiAnQkVTVCcsXG4gICAgaHVkQ29tYm86ICdDT01CTycsXG4gICAgaHVkRmxpZ2h0OiAnV0lORyBGTElHSFQnLFxuICAgIGh1ZFNoYXJkczogJ1NIQVJEUycsXG4gICAgbXV0ZUFyaWE6ICdUb2dnbGUgU291bmQnLFxuICAgIG11dGVUaXRsZTogJ1NvdW5kJyxcbiAgICBsYW5nQXJpYTogJ1N3aXRjaCBMYW5ndWFnZSAoVHVya2lzaCAvIEVuZ2xpc2gpJyxcbiAgICBsYW5nVGl0bGU6ICdMYW5ndWFnZTogVFIgLyBFTicsXG4gICAgdHVybkxlZnQ6ICdcdTI1QzQgQSBcdTIwMjIgVFVSTiBMRUZUJyxcbiAgICB0dXJuUmlnaHQ6ICdUVVJOIFJJR0hUIFx1MjAyMiBEIFx1MjVCQScsXG4gICAgdHVybkJvdGg6ICdcdTI1QzQgQSBcdTIwMjIgTEVGVCAvIFJJR0hUIFx1MjAyMiBEIFx1MjVCQScsXG4gICAgdHVybkxlZnRUb3VjaDogJ1x1MjVDNCBTV0lQRSBMRUZUJyxcbiAgICB0dXJuUmlnaHRUb3VjaDogJ1NXSVBFIFJJR0hUIFx1MjVCQScsXG4gICAgdHVybkJvdGhUb3VjaDogJ1x1MjVDNCBTV0lQRSBMRUZUIC8gUklHSFQgXHUyNUJBJyxcbiAgICBwYXVzZUFyaWE6ICdQYXVzZSBHYW1lJyxcbiAgICBwYXVzZVRpdGxlOiAnUGF1c2UgKFApJyxcbiAgICBwYXVzZU92ZXJsYXlUaXRsZTogJ1BBVVNFRCcsXG4gICAgcmVzdW1lQnRuOiAnUkVTVU1FJyxcbiAgICByZXN0YXJ0QnRuOiAnUkVTVEFSVCcsXG4gICAgc2tpbGxGb2N1c05hbWU6ICdGT0NVUyBNT0RFJyxcbiAgICBza2lsbEZvY3VzVGl0bGU6ICdGb2N1cyBNb2RlIChRIC0gVG9nZ2xlKScsXG4gICAgc2tpbGxGb2N1c09uOiAnT04gXHUyMDIyIFE6IE9GRicsXG4gICAgc2tpbGxGb2N1c09uVG91Y2g6ICdPTiBcdTIwMjIgVEFQOiBPRkYnLFxuICAgIHNraWxsRm9jdXNSZWFkeTogJ1RPR0dMRSBcdTIwMjIgUkVBRFknLFxuICAgIHNraWxsRm9jdXNMb2NrZWQ6ICdFTkVSR1kgTkVFREVEJyxcbiAgICBza2lsbE1hZ25ldE5hbWU6ICdNQUdORVQnLFxuICAgIHNraWxsTWFnbmV0VGl0bGU6ICdTdGFyIE1hZ25ldCAoRSknLFxuICAgIHNraWxsTWFnbmV0QWN0aXZlOiAoc2VjKSA9PiBgQUNUSVZFIFx1MjAyMiAke3NlY31zYCxcbiAgICBza2lsbE1hZ25ldENvb2xkb3duOiAoc2VjKSA9PiBgQ09PTERPV04gXHUyMDIyICR7c2VjfXNgLFxuICAgIHNraWxsTWFnbmV0UmVhZHk6IChjb3N0KSA9PiBgJHtjb3N0fSBFTkVSR1kgXHUyMDIyIFJFQURZYCxcbiAgICBza2lsbE1hZ25ldExvY2tlZDogKGNvc3QpID0+IGAke2Nvc3R9IEVORVJHWSBORUVERURgLFxuICAgIGVuZXJneVRpdGxlOiAnU1RBUiBFTkVSR1knLFxuICAgIGRhc2hHbGlkZTogJ0dMSURFOiBIT0xEIFNQQUNFJyxcbiAgICBkYXNoR2xpZGVUb3VjaDogJ0dMSURFOiBIT0xEIFNDUkVFTicsXG4gICAgZGFzaFdpbmdSZWFkeTogKGNoYXJnZXMpID0+IGBXSU5HIEJPT1NUIFJFQURZIChcdTAwRDcke2NoYXJnZXN9KWAsXG4gICAgZGFzaFJlYWR5OiAnRE9VQkxFIERBU0ggUkVBRFkhJyxcbiAgICBkYXNoQ29sbGVjdDogJ0RBU0g6IENPTExFQ1QgU0hBUkRTJyxcbiAgICBnYW1lb3ZlclRpdGxlOiAnUlVOIEVOREVEJyxcbiAgICBuZXdSZWNvcmRCYWRnZTogJ1x1MjYwNSBORVcgUkVDT1JEISBcdTI2MDUnLFxuICAgIGdvRGlzdGFuY2U6ICdESVNUQU5DRScsXG4gICAgZ29QZXJzb25hbEJlc3Q6ICdQRVJTT05BTCBCRVNUJyxcbiAgICBnb1NoYXJkczogJ1NIQVJEUycsXG4gICAgZ29CZXN0U2hhcmRzOiAoYmVzdFNoYXJkcykgPT4gYEJlc3QgU2hhcmRzOiBcdTI2MDUgJHtiZXN0U2hhcmRzfWAsXG4gICAgZ29CZWF0Qnk6IChkZWx0YSkgPT4gYE5ldyBwZXJzb25hbCBiZXN0IGJ5ICske2RlbHRhfSBtIWAsXG4gICAgZ29Ub0JlYXQ6IChkZWx0YSkgPT4gYCR7ZGVsdGF9IG0gZnJvbSBwZXJzb25hbCBiZXN0YCxcbiAgICByZXRyeUJ0bjogJ1JVTiBBR0FJTicsXG4gICAgcmVjb3JkR2F0ZUxhYmVsOiAobWV0ZXJzKSA9PiBgUEVSU09OQUwgQkVTVCBcdTIwMjIgJHttZXRlcnN9IG1gLFxuICAgIGNoYWxsZW5nZXNUaXRsZTogJ01JRE5JR0hUIENIQUxMRU5HRVMnLFxuICAgIGNoYWxsZW5nZXNTaG9ydEJ0bjogJ0NIQUxMRU5HRVMnLFxuICAgIGNoYWxsZW5nZXNSZWZyZXNoVGl0bGU6ICdSb3RhdGUgQ2hhbGxlbmdlIFNldCcsXG4gICAgY2hhbGxlbmdlc1RvYXN0VGFnOiAnQ0hBTExFTkdFIENPTVBMRVRFIScsXG4gICAgY2hhbGxlbmdlc1Jld2FyZDogKHNoYXJkcykgPT4gYCske3NoYXJkc30gXHUyNjA1IEJPTlVTYCxcbiAgICBjaGFsbGVuZ2VzQ29tcGxldGVkVGFnOiAnRE9ORScsXG4gICAgY2hhbGxlbmdlc0ZvY3VzVXNlZFRhZzogJ0ZPQ1VTIFVTRUQnLFxuICAgIGNoYWxsZW5nZXNIdWRIZWFkZXI6ICdNSUROSUdIVCBHT0FMUycsXG4gICAgbGVhZGVyYm9hcmRCdG46ICdMRUFERVJCT0FSRCcsXG4gICAgbGVhZGVyYm9hcmRUaXRsZTogJ0xFQURFUkJPQVJEJyxcbiAgICBsZWFkZXJib2FyZFN1YnRpdGxlOiAnRkFTVEVTVCBNSUROSUdIVCBST09GVE9QIFJVTk5FUlMnLFxuICAgIGxlYWRlcmJvYXJkQ29sUmFuazogJyMnLFxuICAgIGxlYWRlcmJvYXJkQ29sUnVubmVyOiAnUlVOTkVSJyxcbiAgICBsZWFkZXJib2FyZENvbERpc3Q6ICdESVNUJyxcbiAgICBsZWFkZXJib2FyZENvbFNoYXJkczogJ1NIQVJEUycsXG4gICAgbGVhZGVyYm9hcmRDb2xDb21ibzogJ0NPTUJPJyxcbiAgICBsZWFkZXJib2FyZFlvdVRhZzogJ1lPVScsXG4gICAgbGVhZGVyYm9hcmRDbG9zZUJ0bjogJ0NMT1NFJyxcbiAgICBsZWFkZXJib2FyZERlZmF1bHROYW1lOiAnUnVubmVyJyxcbiAgICBsZWFkZXJib2FyZE5hbWVQcm9tcHQ6IChyYW5rKSA9PiBgVE9QIDEwISBSQU5LICMke3Jhbmt9IFx1MjAxNCBBUkNBREUgVEFHOmAsXG4gICAgbGVhZGVyYm9hcmROYW1lUGxhY2Vob2xkZXI6ICdSdW5uZXInLFxuICAgIGxlYWRlcmJvYXJkU2F2ZUJ0bjogJ1NBVkUnLFxuICAgIGxlYWRlcmJvYXJkU2F2ZWRNc2c6IChyYW5rKSA9PiBgXHUyNzEzIFNhdmVkIGF0IHJhbmsgIyR7cmFua30hYCxcbiAgICBmYWlsUmVhc29uczoge1xuICAgICAgZmFjYWRlOiAnWW91IHNsYW1tZWQgaW50byBhIHNreXNjcmFwZXIgZmFjYWRlIScsXG4gICAgICBmZWxsOiAnWW91IGZlbGwgaW50byB0aGUgbmVvbiBjaXR5IHN0cmVldHMgYmVsb3cuJyxcbiAgICAgIGJpbGxib2FyZDogJ1lvdSBoaXQgYSBuZW9uIGJpbGxib2FyZCEgU2xpZGUgdW5kZXIgb3IgdmF1bHQgb3ZlciBpdC4nLFxuICAgICAgcGlsbGFyOiAnWW91IGhpdCBhIGJpbGxib2FyZCBzdXBwb3J0IHBpbGxhciEnLFxuICAgICAgYWM6ICdZb3UgY29sbGlkZWQgd2l0aCBhIHZlbnRpbGF0aW9uIHVuaXQhJyxcbiAgICB9LFxuICAgIGNhbGxvdXRzOiB7XG4gICAgICB3aW5nX29yYjogJ1dJTkcgT1JCISArRkxJR0hUIFRJTUUnLFxuICAgICAgZm9jdXNfb2ZmOiAnRk9DVVMgT0ZGJyxcbiAgICAgIGZvY3VzX29uOiAnRk9DVVMgTU9ERSBPTiEnLFxuICAgICAgbWFnbmV0X29uOiAnU1RBUiBNQUdORVQhJyxcbiAgICAgIHR1cm5fbGVmdDogJ0xFRlQgQ0FSVkUhJyxcbiAgICAgIHR1cm5fcmlnaHQ6ICdSSUdIVCBDQVJWRSEnLFxuICAgICAgbG9uZ193aW5nX2Rhc2g6ICdMT05HIFdJTkcgREFTSCEnLFxuICAgICAgc3Rhcl9kYXNoOiAnU1RBUiBEQVNIIScsXG4gICAgICB3aW5nX2Jvb3N0OiAnV0lORyBCT09TVCEnLFxuICAgICAgd2FsbF9ydW46ICdXQUxMIFJVTiEnLFxuICAgICAgd2V0X2Jvb3N0OiAnV0VUIEJPT1NUIScsXG4gICAgICB2YXVsdDogJ1ZBVUxUIScsXG4gICAgICBiaWxsYm9hcmRfdmF1bHQ6ICdCSUxMQk9BUkQgVkFVTFQhJyxcbiAgICAgIGJpbGxib2FyZF9zbGlkZTogJ0JJTExCT0FSRCBTTElERSEnLFxuICAgICAgbmVhcl9taXNzOiAnTkVBUiBNSVNTIScsXG4gICAgICBuZXdfcmVjb3JkOiAnXHUyNjA1IE5FVyBSRUNPUkQhIFx1MjYwNScsXG4gICAgfSxcbiAgfSxcbn07XG4iLCAiZXhwb3J0IHR5cGUgT3V0Zml0SWQgPSAnY2xhc3NpYycgfCAnY3JpbXNvbicgfCAnbW9vbmxpZ2h0JyB8ICd2b2x0JztcblxuZXhwb3J0IGludGVyZmFjZSBPdXRmaXRDb25maWcge1xuICBpZDogT3V0Zml0SWQ7XG4gIHN3YXRjaFByaW1hcnk6IHN0cmluZztcbiAgc3dhdGNoQWNjZW50OiBzdHJpbmc7XG4gIC8vIFRvcnNvIChIb29kaWVCb2R5LCBIb29kQ29sbGFyLCBIb29kaWVIZW0pXG4gIHRvcnNvQ29sb3I6IG51bWJlcjtcbiAgdG9yc29Sb3VnaG5lc3M6IG51bWJlcjtcbiAgdG9yc29NZXRhbG5lc3M6IG51bWJlcjtcbiAgLy8gU2xlZXZlcyAoVXBwZXJBcm1fTC9SLCBGb3JlYXJtTWVzaF9ML1IpXG4gIHNsZWV2ZUNvbG9yOiBudW1iZXI7XG4gIHNsZWV2ZVJvdWdobmVzczogbnVtYmVyO1xuICBzbGVldmVNZXRhbG5lc3M6IG51bWJlcjtcbiAgLy8gVHJpbSAoU2xlZXZlU3RyaXBlLCBEcmF3c3RyaW5ncywgQmFja1N0YXJIL1YpXG4gIHRyaW1Db2xvcjogbnVtYmVyO1xuICB0cmltRW1pc3NpdmU6IG51bWJlcjtcbiAgdHJpbUVtaXNzaXZlSW50ZW5zaXR5OiBudW1iZXI7XG4gIC8vIFBhbnRzIChQZWx2aXMsIFRoaWdoLCBTaGluTWVzaClcbiAgcGFudHNDb2xvcjogbnVtYmVyO1xuICAvLyBTaG9lcyAmIGdsb3dpbmcgc29sZXNcbiAgc2hvZUNvbG9yOiBudW1iZXI7XG4gIHNvbGVDb2xvcjogbnVtYmVyO1xuICBzb2xlRW1pc3NpdmU6IG51bWJlcjtcbiAgLy8gQmFjayBlbWJsZW0gdGV4dHVyZSBwYWxldHRlXG4gIGVtYmxlbUJnOiBzdHJpbmc7XG4gIGVtYmxlbVN0cm9rZTogc3RyaW5nO1xuICBlbWJsZW1HbG93OiBzdHJpbmc7XG4gIGVtYmxlbVRleHQ6IHN0cmluZztcbiAgZW1ibGVtU3ViOiBzdHJpbmc7XG4gIC8vIFNwZWVkIHRyYWlsICYgZGVmYXVsdCBydW5uZXIgYXVyYVxuICBhdXJhQ29sb3I6IG51bWJlcjtcbiAgdHJhaWxTdG9wczogW3N0cmluZywgc3RyaW5nLCBzdHJpbmddO1xufVxuXG5leHBvcnQgY29uc3QgT1VURklUX09SREVSOiBPdXRmaXRJZFtdID0gWydjbGFzc2ljJywgJ2NyaW1zb24nLCAnbW9vbmxpZ2h0JywgJ3ZvbHQnXTtcblxuZXhwb3J0IGNvbnN0IE9VVEZJVFM6IFJlY29yZDxPdXRmaXRJZCwgT3V0Zml0Q29uZmlnPiA9IHtcbiAgY2xhc3NpYzoge1xuICAgIGlkOiAnY2xhc3NpYycsXG4gICAgc3dhdGNoUHJpbWFyeTogJyMxNTFhMjYnLFxuICAgIHN3YXRjaEFjY2VudDogJyM1MmU4ZmYnLFxuICAgIHRvcnNvQ29sb3I6IDB4MTExNTIwLFxuICAgIHRvcnNvUm91Z2huZXNzOiAwLjcyLFxuICAgIHRvcnNvTWV0YWxuZXNzOiAwLjA4LFxuICAgIHNsZWV2ZUNvbG9yOiAweDExMTUyMCxcbiAgICBzbGVldmVSb3VnaG5lc3M6IDAuNzIsXG4gICAgc2xlZXZlTWV0YWxuZXNzOiAwLjA4LFxuICAgIHRyaW1Db2xvcjogMHhkNGVjZmYsXG4gICAgdHJpbUVtaXNzaXZlOiAweDUyYzhmZixcbiAgICB0cmltRW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsXG4gICAgcGFudHNDb2xvcjogMHgwZDEwMTgsXG4gICAgc2hvZUNvbG9yOiAweDE1MWEyNCxcbiAgICBzb2xlQ29sb3I6IDB4ZGFmNGZmLFxuICAgIHNvbGVFbWlzc2l2ZTogMHg0OGU1ZmYsXG4gICAgZW1ibGVtQmc6ICcjMTExNDFjJyxcbiAgICBlbWJsZW1TdHJva2U6ICcjZDRlZWZmJyxcbiAgICBlbWJsZW1HbG93OiAnIzY2ZDlmZicsXG4gICAgZW1ibGVtVGV4dDogJyNiNGQ2ZjAnLFxuICAgIGVtYmxlbVN1YjogJyM2ZGE4ZDYnLFxuICAgIGF1cmFDb2xvcjogMHg1MmRjZmYsXG4gICAgdHJhaWxTdG9wczogW1xuICAgICAgJ3JnYmEoMTMwLCAyNDAsIDI1NSwgMC45MiknLFxuICAgICAgJ3JnYmEoOTUsIDE2MCwgMjU1LCAwLjQ1KScsXG4gICAgICAncmdiYSgxNjUsIDkwLCAyNTUsIDAuMCknLFxuICAgIF0sXG4gIH0sXG4gIGNyaW1zb246IHtcbiAgICBpZDogJ2NyaW1zb24nLFxuICAgIHN3YXRjaFByaW1hcnk6ICcjOGMxNjI4JyxcbiAgICBzd2F0Y2hBY2NlbnQ6ICcjMzhmMmZmJyxcbiAgICB0b3Jzb0NvbG9yOiAweDdkMTIyNCxcbiAgICB0b3Jzb1JvdWdobmVzczogMC40OCxcbiAgICB0b3Jzb01ldGFsbmVzczogMC4yMixcbiAgICBzbGVldmVDb2xvcjogMHgxOTFkMjgsXG4gICAgc2xlZXZlUm91Z2huZXNzOiAwLjU2LFxuICAgIHNsZWV2ZU1ldGFsbmVzczogMC4xOCxcbiAgICB0cmltQ29sb3I6IDB4NWVmN2ZmLFxuICAgIHRyaW1FbWlzc2l2ZTogMHgyNmU1ZmYsXG4gICAgdHJpbUVtaXNzaXZlSW50ZW5zaXR5OiAwLjksXG4gICAgcGFudHNDb2xvcjogMHgxMjE0MWMsXG4gICAgc2hvZUNvbG9yOiAweDI4MTIxYSxcbiAgICBzb2xlQ29sb3I6IDB4OWNmY2ZmLFxuICAgIHNvbGVFbWlzc2l2ZTogMHgzOGYyZmYsXG4gICAgZW1ibGVtQmc6ICcjNGMwYjE3JyxcbiAgICBlbWJsZW1TdHJva2U6ICcjNWVmN2ZmJyxcbiAgICBlbWJsZW1HbG93OiAnIzI2ZTVmZicsXG4gICAgZW1ibGVtVGV4dDogJyNmZmUyZTgnLFxuICAgIGVtYmxlbVN1YjogJyM2ZWY3ZmYnLFxuICAgIGF1cmFDb2xvcjogMHhmZjQ2NjgsXG4gICAgdHJhaWxTdG9wczogW1xuICAgICAgJ3JnYmEoMjU1LCA3NiwgMTEyLCAwLjkyKScsXG4gICAgICAncmdiYSg3MiwgMjMyLCAyNTUsIDAuNSknLFxuICAgICAgJ3JnYmEoNTYsIDI0MiwgMjU1LCAwLjApJyxcbiAgICBdLFxuICB9LFxuICBtb29ubGlnaHQ6IHtcbiAgICBpZDogJ21vb25saWdodCcsXG4gICAgc3dhdGNoUHJpbWFyeTogJyNkY2U4ZjgnLFxuICAgIHN3YXRjaEFjY2VudDogJyM5MDcyZmYnLFxuICAgIHRvcnNvQ29sb3I6IDB4ZDhlNGY1LFxuICAgIHRvcnNvUm91Z2huZXNzOiAwLjI2LFxuICAgIHRvcnNvTWV0YWxuZXNzOiAwLjMyLFxuICAgIHNsZWV2ZUNvbG9yOiAweGM4ZDhlZSxcbiAgICBzbGVldmVSb3VnaG5lc3M6IDAuMjgsXG4gICAgc2xlZXZlTWV0YWxuZXNzOiAwLjMsXG4gICAgdHJpbUNvbG9yOiAweDljODJmZixcbiAgICB0cmltRW1pc3NpdmU6IDB4N2E1Y2ZmLFxuICAgIHRyaW1FbWlzc2l2ZUludGVuc2l0eTogMC44NSxcbiAgICBwYW50c0NvbG9yOiAweDFhMWUzNCxcbiAgICBzaG9lQ29sb3I6IDB4Y2NkOGVjLFxuICAgIHNvbGVDb2xvcjogMHhkNmM4ZmYsXG4gICAgc29sZUVtaXNzaXZlOiAweDkwNzJmZixcbiAgICBlbWJsZW1CZzogJyNjOGQ2ZWMnLFxuICAgIGVtYmxlbVN0cm9rZTogJyM0YzMyYjgnLFxuICAgIGVtYmxlbUdsb3c6ICcjOGI2ZWZmJyxcbiAgICBlbWJsZW1UZXh0OiAnIzIzMWI1MicsXG4gICAgZW1ibGVtU3ViOiAnIzVhNDJjOCcsXG4gICAgYXVyYUNvbG9yOiAweGI2YTRmZixcbiAgICB0cmFpbFN0b3BzOiBbXG4gICAgICAncmdiYSgyMzAsIDI0MCwgMjU1LCAwLjk0KScsXG4gICAgICAncmdiYSgxNTYsIDEyNCwgMjU1LCAwLjUpJyxcbiAgICAgICdyZ2JhKDEwNSwgNzIsIDI0MCwgMC4wKScsXG4gICAgXSxcbiAgfSxcbiAgdm9sdDoge1xuICAgIGlkOiAndm9sdCcsXG4gICAgc3dhdGNoUHJpbWFyeTogJyMyMjJkM2EnLFxuICAgIHN3YXRjaEFjY2VudDogJyNjOGZmMmUnLFxuICAgIHRvcnNvQ29sb3I6IDB4MWIyNDMwLFxuICAgIHRvcnNvUm91Z2huZXNzOiAwLjU4LFxuICAgIHRvcnNvTWV0YWxuZXNzOiAwLjI4LFxuICAgIHNsZWV2ZUNvbG9yOiAweDI2MzUyMixcbiAgICBzbGVldmVSb3VnaG5lc3M6IDAuNSxcbiAgICBzbGVldmVNZXRhbG5lc3M6IDAuMTQsXG4gICAgdHJpbUNvbG9yOiAweGQ4ZmY0YSxcbiAgICB0cmltRW1pc3NpdmU6IDB4YjhmZjFhLFxuICAgIHRyaW1FbWlzc2l2ZUludGVuc2l0eTogMC45NSxcbiAgICBwYW50c0NvbG9yOiAweDEzMTcxZSxcbiAgICBzaG9lQ29sb3I6IDB4MWMyNDJjLFxuICAgIHNvbGVDb2xvcjogMHhlYWZmNzgsXG4gICAgc29sZUVtaXNzaXZlOiAweGM4ZmYyZSxcbiAgICBlbWJsZW1CZzogJyMxNjIwMmInLFxuICAgIGVtYmxlbVN0cm9rZTogJyNkNGZmM2UnLFxuICAgIGVtYmxlbUdsb3c6ICcjYjJmZjFhJyxcbiAgICBlbWJsZW1UZXh0OiAnI2Y0ZmY5YycsXG4gICAgZW1ibGVtU3ViOiAnI2ZmZDg0ZCcsXG4gICAgYXVyYUNvbG9yOiAweGM4ZmYyZSxcbiAgICB0cmFpbFN0b3BzOiBbXG4gICAgICAncmdiYSgyMDgsIDI1NSwgNTgsIDAuOTIpJyxcbiAgICAgICdyZ2JhKDI1NSwgMjE2LCA3NywgMC40OCknLFxuICAgICAgJ3JnYmEoMTIwLCAyNTUsIDkwLCAwLjApJyxcbiAgICBdLFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzVmFsaWRPdXRmaXRJZCh2YWw6IHVua25vd24pOiB2YWwgaXMgT3V0Zml0SWQge1xuICByZXR1cm4gdmFsID09PSAnY2xhc3NpYycgfHwgdmFsID09PSAnY3JpbXNvbicgfHwgdmFsID09PSAnbW9vbmxpZ2h0JyB8fCB2YWwgPT09ICd2b2x0Jztcbn1cbiIsICJpbXBvcnQgdHlwZSB7IExhbmcgfSBmcm9tICcuLi9pMThuJztcbmltcG9ydCB0eXBlIHsgRGlzdHJpY3RJZCB9IGZyb20gJy4uL3dvcmxkL2Rpc3RyaWN0cyc7XG5cbmV4cG9ydCB0eXBlIENoYWxsZW5nZUlkID1cbiAgfCAnd2FsbHJ1bnNfcnVuJ1xuICB8ICdjb21ib194NCdcbiAgfCAnc2hhcmRzX25vX2ZvY3VzJ1xuICB8ICd2YXVsdHNfcnVuJ1xuICB8ICdiaWxsYm9hcmRfc2xpZGVzJ1xuICB8ICdjYXJ2ZV90dXJucydcbiAgfCAnbmVhcl9taXNzZXMnXG4gIHwgJ2Rpc3RhbmNlXzQ1MCdcbiAgfCAncmVhY2hfaW5kdXN0cmlhbCdcbiAgfCAnZG91YmxlX2Rhc2hlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2hhbGxlbmdlRGVmaW5pdGlvbiB7XG4gIGlkOiBDaGFsbGVuZ2VJZDtcbiAgdGFyZ2V0OiBudW1iZXI7XG4gIHJld2FyZFNoYXJkczogbnVtYmVyO1xuICB0aXRsZTogUmVjb3JkPExhbmcsIHN0cmluZz47XG4gIHNob3J0OiBSZWNvcmQ8TGFuZywgc3RyaW5nPjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDaGFsbGVuZ2VSdW5TdGF0cyB7XG4gIHdhbGxSdW5zOiBudW1iZXI7XG4gIG1heENvbWJvTXVsdGlwbGllcjogbnVtYmVyO1xuICBzaGFyZHNXaXRob3V0Rm9jdXM6IG51bWJlcjtcbiAgdXNlZEZvY3VzOiBib29sZWFuO1xuICB2YXVsdHM6IG51bWJlcjtcbiAgYmlsbGJvYXJkU2xpZGVzOiBudW1iZXI7XG4gIHR1cm5zOiBudW1iZXI7XG4gIG5lYXJNaXNzZXM6IG51bWJlcjtcbiAgZGFzaGVzOiBudW1iZXI7XG4gIGRpc3RhbmNlOiBudW1iZXI7XG4gIHJlYWNoZWRJbmR1c3RyaWFsOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENoYWxsZW5nZVByb2dyZXNzVmlldyB7XG4gIGlkOiBDaGFsbGVuZ2VJZDtcbiAgdGl0bGU6IHN0cmluZztcbiAgc2hvcnQ6IHN0cmluZztcbiAgY3VycmVudDogbnVtYmVyO1xuICB0YXJnZXQ6IG51bWJlcjtcbiAgcmV3YXJkU2hhcmRzOiBudW1iZXI7XG4gIGNvbXBsZXRlZDogYm9vbGVhbjtcbiAgZmFpbGVkRm9yUnVuOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBlcnNpc3RlZENoYWxsZW5nZVN0YXRlIHtcbiAgZGF0ZUtleTogc3RyaW5nO1xuICByb3RhdGlvbkluZGV4OiBudW1iZXI7XG4gIGNvbXBsZXRlZElkczogQ2hhbGxlbmdlSWRbXTtcbn1cblxuZXhwb3J0IGNvbnN0IENIQUxMRU5HRV9QT09MOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10gPSBbXG4gIHtcbiAgICBpZDogJ3dhbGxydW5zX3J1bicsXG4gICAgdGFyZ2V0OiAzLFxuICAgIHJld2FyZFNoYXJkczogMTUsXG4gICAgdGl0bGU6IHtcbiAgICAgIHRyOiAnVGVrIGtvXHUwMTVGdWRhIDMgZHV2YXIga29cdTAxNUZ1c3UgeWFwJyxcbiAgICAgIGVuOiAnUGVyZm9ybSAzIHdhbGwtcnVucyBpbiBvbmUgcnVuJyxcbiAgICB9LFxuICAgIHNob3J0OiB7XG4gICAgICB0cjogJzMgRHV2YXIgS29cdTAxNUZ1c3UnLFxuICAgICAgZW46ICczIFdhbGwtUnVucycsXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29tYm9feDQnLFxuICAgIHRhcmdldDogNCxcbiAgICByZXdhcmRTaGFyZHM6IDE1LFxuICAgIHRpdGxlOiB7XG4gICAgICB0cjogJ1x1MDBENzQga29tYm8gXHUwMEU3YXJwYW5cdTAxMzFuYSB1bGFcdTAxNUYnLFxuICAgICAgZW46ICdSZWFjaCBcdTAwRDc0IGNvbWJvIG11bHRpcGxpZXInLFxuICAgIH0sXG4gICAgc2hvcnQ6IHtcbiAgICAgIHRyOiAnXHUwMEQ3NCBLb21ibycsXG4gICAgICBlbjogJ1x1MDBENzQgQ29tYm8nLFxuICAgIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NoYXJkc19ub19mb2N1cycsXG4gICAgdGFyZ2V0OiAyMCxcbiAgICByZXdhcmRTaGFyZHM6IDIwLFxuICAgIHRpdGxlOiB7XG4gICAgICB0cjogJ09kYWsgTW9kdSBvbG1hZGFuIDIwIHlcdTAxMzFsZFx1MDEzMXogdG9wbGEnLFxuICAgICAgZW46ICdDb2xsZWN0IDIwIHN0YXIgc2hhcmRzIHdpdGhvdXQgRm9jdXMgTW9kZScsXG4gICAgfSxcbiAgICBzaG9ydDoge1xuICAgICAgdHI6ICdPZGFrc1x1MDEzMXogMjAgXHUyNjA1JyxcbiAgICAgIGVuOiAnMjAgXHUyNjA1IE5vIEZvY3VzJyxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICd2YXVsdHNfcnVuJyxcbiAgICB0YXJnZXQ6IDMsXG4gICAgcmV3YXJkU2hhcmRzOiAxNSxcbiAgICB0aXRsZToge1xuICAgICAgdHI6ICczIGVuZ2VsaW4gXHUwMEZDc3RcdTAwRkNuZGVuIGF0bGEnLFxuICAgICAgZW46ICdWYXVsdCBvdmVyIDMgb2JzdGFjbGVzJyxcbiAgICB9LFxuICAgIHNob3J0OiB7XG4gICAgICB0cjogJzMgQXRsYXlcdTAxMzFcdTAxNUYnLFxuICAgICAgZW46ICczIFZhdWx0cycsXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYmlsbGJvYXJkX3NsaWRlcycsXG4gICAgdGFyZ2V0OiAzLFxuICAgIHJld2FyZFNoYXJkczogMTUsXG4gICAgdGl0bGU6IHtcbiAgICAgIHRyOiAnMyBuZW9uIHRhYmVsYW5cdTAxMzFuIGFsdFx1MDEzMW5kYW4ga2F5JyxcbiAgICAgIGVuOiAnU2xpZGUgdW5kZXIgMyBuZW9uIGJpbGxib2FyZHMnLFxuICAgIH0sXG4gICAgc2hvcnQ6IHtcbiAgICAgIHRyOiAnMyBUYWJlbGEgS2F5XHUwMTMxXHUwMTVGXHUwMTMxJyxcbiAgICAgIGVuOiAnMyBCaWxsYm9hcmQgU2xpZGVzJyxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJ2ZV90dXJucycsXG4gICAgdGFyZ2V0OiAzLFxuICAgIHJld2FyZFNoYXJkczogMTUsXG4gICAgdGl0bGU6IHtcbiAgICAgIHRyOiAnMyBrZXNraW4gOTBcdTAwQjAgdmlyYWogYWwnLFxuICAgICAgZW46ICdDYXJ2ZSAzIHNoYXJwIDkwXHUwMEIwIHR1cm5zJyxcbiAgICB9LFxuICAgIHNob3J0OiB7XG4gICAgICB0cjogJzMgS2Vza2luIFZpcmFqJyxcbiAgICAgIGVuOiAnMyBDYXJ2ZSBUdXJucycsXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmVhcl9taXNzZXMnLFxuICAgIHRhcmdldDogMyxcbiAgICByZXdhcmRTaGFyZHM6IDIwLFxuICAgIHRpdGxlOiB7XG4gICAgICB0cjogJzMga1x1MDEzMWwgcGF5XHUwMTMxIGdlXHUwMEU3aVx1MDE1RiB5YXAnLFxuICAgICAgZW46ICdQdWxsIG9mZiAzIG5lYXItbWlzc2VzJyxcbiAgICB9LFxuICAgIHNob3J0OiB7XG4gICAgICB0cjogJzMgS1x1MDEzMWwgUGF5XHUwMTMxJyxcbiAgICAgIGVuOiAnMyBOZWFyLU1pc3NlcycsXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGlzdGFuY2VfNDUwJyxcbiAgICB0YXJnZXQ6IDQ1MCxcbiAgICByZXdhcmRTaGFyZHM6IDIwLFxuICAgIHRpdGxlOiB7XG4gICAgICB0cjogJ1RlayBrb1x1MDE1RnVkYSA0NTAgbSBtZXNhZmV5ZSB1bGFcdTAxNUYnLFxuICAgICAgZW46ICdSZWFjaCA0NTAgbSBpbiBhIHNpbmdsZSBydW4nLFxuICAgIH0sXG4gICAgc2hvcnQ6IHtcbiAgICAgIHRyOiAnNDUwIG0gS29cdTAxNUYnLFxuICAgICAgZW46ICdSdW4gNDUwIG0nLFxuICAgIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JlYWNoX2luZHVzdHJpYWwnLFxuICAgIHRhcmdldDogMSxcbiAgICByZXdhcmRTaGFyZHM6IDIwLFxuICAgIHRpdGxlOiB7XG4gICAgICB0cjogJ1NhbmF5aSBcdTAwQzdhdFx1MDEzMWxhclx1MDEzMW5hIHVsYVx1MDE1RiAoNDIwIG0rKScsXG4gICAgICBlbjogJ1JlYWNoIEluZHVzdHJpYWwgU2VjdG9yICg0MjAgbSspJyxcbiAgICB9LFxuICAgIHNob3J0OiB7XG4gICAgICB0cjogJ1NhbmF5aSBCXHUwMEY2bGdlc2knLFxuICAgICAgZW46ICdJbmR1c3RyaWFsIFpvbmUnLFxuICAgIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2RvdWJsZV9kYXNoZXMnLFxuICAgIHRhcmdldDogMyxcbiAgICByZXdhcmRTaGFyZHM6IDE1LFxuICAgIHRpdGxlOiB7XG4gICAgICB0cjogJ1RlayBrb1x1MDE1RnVkYSAzIHlcdTAxMzFsZFx1MDEzMXogYXRcdTAxMzFsXHUwMTMxbVx1MDEzMSB5YXAnLFxuICAgICAgZW46ICdFeGVjdXRlIDMgc3RhciBkYXNoZXMgaW4gb25lIHJ1bicsXG4gICAgfSxcbiAgICBzaG9ydDoge1xuICAgICAgdHI6ICczIFlcdTAxMzFsZFx1MDEzMXogQXRcdTAxMzFsXHUwMTMxbVx1MDEzMScsXG4gICAgICBlbjogJzMgU3RhciBEYXNoZXMnLFxuICAgIH0sXG4gIH0sXG5dO1xuXG5jb25zdCBDSEFMTEVOR0VfQllfSUQgPSBuZXcgTWFwPENoYWxsZW5nZUlkLCBDaGFsbGVuZ2VEZWZpbml0aW9uPihcbiAgQ0hBTExFTkdFX1BPT0wubWFwKChjKSA9PiBbYy5pZCwgY10pXG4pO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VG9kYXlEYXRlS2V5KCk6IHN0cmluZyB7XG4gIGNvbnN0IG5vdyA9IG5ldyBEYXRlKCk7XG4gIGNvbnN0IHkgPSBub3cuZ2V0RnVsbFllYXIoKTtcbiAgY29uc3QgbSA9IFN0cmluZyhub3cuZ2V0TW9udGgoKSArIDEpLnBhZFN0YXJ0KDIsICcwJyk7XG4gIGNvbnN0IGQgPSBTdHJpbmcobm93LmdldERhdGUoKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgcmV0dXJuIGAke3l9LSR7bX0tJHtkfWA7XG59XG5cbmZ1bmN0aW9uIGhhc2hTdHJpbmcoc3RyOiBzdHJpbmcpOiBudW1iZXIge1xuICBsZXQgaCA9IDIxNjYxMzYyNjE7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgc3RyLmxlbmd0aDsgaSsrKSB7XG4gICAgaCBePSBzdHIuY2hhckNvZGVBdChpKTtcbiAgICBoID0gTWF0aC5pbXVsKGgsIDE2Nzc3NjE5KTtcbiAgfVxuICByZXR1cm4gaCA+Pj4gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBpY2tNaWRuaWdodFNldChkYXRlS2V5OiBzdHJpbmcsIHJvdGF0aW9uSW5kZXg6IG51bWJlcik6IENoYWxsZW5nZURlZmluaXRpb25bXSB7XG4gIGNvbnN0IHNlZWQgPSBoYXNoU3RyaW5nKGAke2RhdGVLZXl9I21pZG5pZ2h0IyR7cm90YXRpb25JbmRleH1gKTtcbiAgY29uc3QgcG9vbCA9IFsuLi5DSEFMTEVOR0VfUE9PTF07XG4gIGNvbnN0IGNob3NlbjogQ2hhbGxlbmdlRGVmaW5pdGlvbltdID0gW107XG4gIGxldCBzID0gc2VlZDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzICYmIHBvb2wubGVuZ3RoID4gMDsgaSsrKSB7XG4gICAgcyA9IChNYXRoLmltdWwocywgMTY2NDUyNSkgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICBjb25zdCBpZHggPSBzICUgcG9vbC5sZW5ndGg7XG4gICAgY2hvc2VuLnB1c2gocG9vbC5zcGxpY2UoaWR4LCAxKVswXSk7XG4gIH1cbiAgcmV0dXJuIGNob3Nlbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUVtcHR5UnVuU3RhdHMoKTogQ2hhbGxlbmdlUnVuU3RhdHMge1xuICByZXR1cm4ge1xuICAgIHdhbGxSdW5zOiAwLFxuICAgIG1heENvbWJvTXVsdGlwbGllcjogMSxcbiAgICBzaGFyZHNXaXRob3V0Rm9jdXM6IDAsXG4gICAgdXNlZEZvY3VzOiBmYWxzZSxcbiAgICB2YXVsdHM6IDAsXG4gICAgYmlsbGJvYXJkU2xpZGVzOiAwLFxuICAgIHR1cm5zOiAwLFxuICAgIG5lYXJNaXNzZXM6IDAsXG4gICAgZGFzaGVzOiAwLFxuICAgIGRpc3RhbmNlOiAwLFxuICAgIHJlYWNoZWRJbmR1c3RyaWFsOiBmYWxzZSxcbiAgfTtcbn1cblxuZXhwb3J0IGNsYXNzIE1pZG5pZ2h0Q2hhbGxlbmdlTWFuYWdlciB7XG4gIHByaXZhdGUgZGF0ZUtleTogc3RyaW5nO1xuICBwcml2YXRlIHJvdGF0aW9uSW5kZXggPSAwO1xuICBwcml2YXRlIGNvbXBsZXRlZElkcyA9IG5ldyBTZXQ8Q2hhbGxlbmdlSWQ+KCk7XG4gIHByaXZhdGUgYWN0aXZlU2V0OiBDaGFsbGVuZ2VEZWZpbml0aW9uW10gPSBbXTtcbiAgcHJpdmF0ZSBydW5TdGF0czogQ2hhbGxlbmdlUnVuU3RhdHMgPSBjcmVhdGVFbXB0eVJ1blN0YXRzKCk7XG4gIHByaXZhdGUgY29tcGxldGVkVGhpc1J1biA9IG5ldyBTZXQ8Q2hhbGxlbmdlSWQ+KCk7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbD86IFBlcnNpc3RlZENoYWxsZW5nZVN0YXRlIHwgbnVsbCkge1xuICAgIHRoaXMuZGF0ZUtleSA9IGdldFRvZGF5RGF0ZUtleSgpO1xuICAgIGlmIChpbml0aWFsICYmIGluaXRpYWwuZGF0ZUtleSA9PT0gdGhpcy5kYXRlS2V5KSB7XG4gICAgICB0aGlzLnJvdGF0aW9uSW5kZXggPSBOdW1iZXIuaXNGaW5pdGUoaW5pdGlhbC5yb3RhdGlvbkluZGV4KVxuICAgICAgICA/IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoaW5pdGlhbC5yb3RhdGlvbkluZGV4KSlcbiAgICAgICAgOiAwO1xuICAgICAgaWYgKEFycmF5LmlzQXJyYXkoaW5pdGlhbC5jb21wbGV0ZWRJZHMpKSB7XG4gICAgICAgIGZvciAoY29uc3QgaWQgb2YgaW5pdGlhbC5jb21wbGV0ZWRJZHMpIHtcbiAgICAgICAgICBpZiAoQ0hBTExFTkdFX0JZX0lELmhhcyhpZCkpIHtcbiAgICAgICAgICAgIHRoaXMuY29tcGxldGVkSWRzLmFkZChpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuYWN0aXZlU2V0ID0gcGlja01pZG5pZ2h0U2V0KHRoaXMuZGF0ZUtleSwgdGhpcy5yb3RhdGlvbkluZGV4KTtcbiAgfVxuXG4gIHB1YmxpYyBoeWRyYXRlKHNhdmVkPzogUGVyc2lzdGVkQ2hhbGxlbmdlU3RhdGUgfCBudWxsKTogdm9pZCB7XG4gICAgY29uc3QgdG9kYXkgPSBnZXRUb2RheURhdGVLZXkoKTtcbiAgICB0aGlzLmRhdGVLZXkgPSB0b2RheTtcbiAgICBpZiAoc2F2ZWQgJiYgc2F2ZWQuZGF0ZUtleSA9PT0gdG9kYXkpIHtcbiAgICAgIHRoaXMucm90YXRpb25JbmRleCA9IE51bWJlci5pc0Zpbml0ZShzYXZlZC5yb3RhdGlvbkluZGV4KVxuICAgICAgICA/IE1hdGgubWF4KDAsIE1hdGguZmxvb3Ioc2F2ZWQucm90YXRpb25JbmRleCkpXG4gICAgICAgIDogMDtcbiAgICAgIHRoaXMuY29tcGxldGVkSWRzLmNsZWFyKCk7XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShzYXZlZC5jb21wbGV0ZWRJZHMpKSB7XG4gICAgICAgIGZvciAoY29uc3QgaWQgb2Ygc2F2ZWQuY29tcGxldGVkSWRzKSB7XG4gICAgICAgICAgaWYgKENIQUxMRU5HRV9CWV9JRC5oYXMoaWQpKSB7XG4gICAgICAgICAgICB0aGlzLmNvbXBsZXRlZElkcy5hZGQoaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJvdGF0aW9uSW5kZXggPSAwO1xuICAgICAgdGhpcy5jb21wbGV0ZWRJZHMuY2xlYXIoKTtcbiAgICB9XG4gICAgdGhpcy5hY3RpdmVTZXQgPSBwaWNrTWlkbmlnaHRTZXQodGhpcy5kYXRlS2V5LCB0aGlzLnJvdGF0aW9uSW5kZXgpO1xuICB9XG5cbiAgcHVibGljIHNlcmlhbGl6ZSgpOiBQZXJzaXN0ZWRDaGFsbGVuZ2VTdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGRhdGVLZXk6IHRoaXMuZGF0ZUtleSxcbiAgICAgIHJvdGF0aW9uSW5kZXg6IHRoaXMucm90YXRpb25JbmRleCxcbiAgICAgIGNvbXBsZXRlZElkczogQXJyYXkuZnJvbSh0aGlzLmNvbXBsZXRlZElkcyksXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByb3RhdGVTZXQoKTogdm9pZCB7XG4gICAgdGhpcy5kYXRlS2V5ID0gZ2V0VG9kYXlEYXRlS2V5KCk7XG4gICAgdGhpcy5yb3RhdGlvbkluZGV4ID0gKHRoaXMucm90YXRpb25JbmRleCArIDEpICUgMTAwO1xuICAgIHRoaXMuY29tcGxldGVkSWRzLmNsZWFyKCk7XG4gICAgdGhpcy5jb21wbGV0ZWRUaGlzUnVuLmNsZWFyKCk7XG4gICAgdGhpcy5hY3RpdmVTZXQgPSBwaWNrTWlkbmlnaHRTZXQodGhpcy5kYXRlS2V5LCB0aGlzLnJvdGF0aW9uSW5kZXgpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0UnVuKCk6IHZvaWQge1xuICAgIHRoaXMucnVuU3RhdHMgPSBjcmVhdGVFbXB0eVJ1blN0YXRzKCk7XG4gICAgdGhpcy5jb21wbGV0ZWRUaGlzUnVuLmNsZWFyKCk7XG4gICAgLy8gSWYgYWxsIDMgY2hhbGxlbmdlcyBpbiB0aGUgc2V0IHdlcmUgY29tcGxldGVkIGluIHByZXZpb3VzIHJ1bnMsIGF1dG8tcm90YXRlIGEgZnJlc2ggc2V0XG4gICAgaWYgKHRoaXMuYWN0aXZlU2V0LmV2ZXJ5KChjKSA9PiB0aGlzLmNvbXBsZXRlZElkcy5oYXMoYy5pZCkpKSB7XG4gICAgICB0aGlzLnJvdGF0ZVNldCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRSdW5TdGF0cygpOiBDaGFsbGVuZ2VSdW5TdGF0cyB7XG4gICAgcmV0dXJuIHRoaXMucnVuU3RhdHM7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q29tcGxldGVkQ291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVTZXQuZmlsdGVyKChjKSA9PiB0aGlzLmNvbXBsZXRlZElkcy5oYXMoYy5pZCkpLmxlbmd0aDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDb21wbGV0ZWRUaGlzUnVuQ291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5jb21wbGV0ZWRUaGlzUnVuLnNpemU7XG4gIH1cblxuICBwdWJsaWMgcmVjb3JkV2FsbFJ1bigpOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10ge1xuICAgIHRoaXMucnVuU3RhdHMud2FsbFJ1bnMrKztcbiAgICByZXR1cm4gdGhpcy5ldmFsdWF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlY29yZENvbWJvTXVsdGlwbGllcihtdWx0OiBudW1iZXIpOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10ge1xuICAgIGlmIChtdWx0ID4gdGhpcy5ydW5TdGF0cy5tYXhDb21ib011bHRpcGxpZXIpIHtcbiAgICAgIHRoaXMucnVuU3RhdHMubWF4Q29tYm9NdWx0aXBsaWVyID0gbXVsdDtcbiAgICAgIHJldHVybiB0aGlzLmV2YWx1YXRlKCk7XG4gICAgfVxuICAgIHJldHVybiBbXTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvcmRGb2N1c1VzZWQoKTogdm9pZCB7XG4gICAgdGhpcy5ydW5TdGF0cy51c2VkRm9jdXMgPSB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlY29yZFNoYXJkc0NvbGxlY3RlZChhbW91bnQ6IG51bWJlcik6IENoYWxsZW5nZURlZmluaXRpb25bXSB7XG4gICAgaWYgKCF0aGlzLnJ1blN0YXRzLnVzZWRGb2N1cykge1xuICAgICAgdGhpcy5ydW5TdGF0cy5zaGFyZHNXaXRob3V0Rm9jdXMgKz0gYW1vdW50O1xuICAgICAgcmV0dXJuIHRoaXMuZXZhbHVhdGUoKTtcbiAgICB9XG4gICAgcmV0dXJuIFtdO1xuICB9XG5cbiAgcHVibGljIHJlY29yZFZhdWx0KCk6IENoYWxsZW5nZURlZmluaXRpb25bXSB7XG4gICAgdGhpcy5ydW5TdGF0cy52YXVsdHMrKztcbiAgICByZXR1cm4gdGhpcy5ldmFsdWF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlY29yZEJpbGxib2FyZFNsaWRlKCk6IENoYWxsZW5nZURlZmluaXRpb25bXSB7XG4gICAgdGhpcy5ydW5TdGF0cy5iaWxsYm9hcmRTbGlkZXMrKztcbiAgICByZXR1cm4gdGhpcy5ldmFsdWF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlY29yZFR1cm4oKTogQ2hhbGxlbmdlRGVmaW5pdGlvbltdIHtcbiAgICB0aGlzLnJ1blN0YXRzLnR1cm5zKys7XG4gICAgcmV0dXJuIHRoaXMuZXZhbHVhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvcmROZWFyTWlzcygpOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10ge1xuICAgIHRoaXMucnVuU3RhdHMubmVhck1pc3NlcysrO1xuICAgIHJldHVybiB0aGlzLmV2YWx1YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVjb3JkRGFzaCgpOiBDaGFsbGVuZ2VEZWZpbml0aW9uW10ge1xuICAgIHRoaXMucnVuU3RhdHMuZGFzaGVzKys7XG4gICAgcmV0dXJuIHRoaXMuZXZhbHVhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvcmREaXN0YW5jZShkaXN0YW5jZTogbnVtYmVyLCBkaXN0cmljdDogRGlzdHJpY3RJZCk6IENoYWxsZW5nZURlZmluaXRpb25bXSB7XG4gICAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgICBpZiAoZGlzdGFuY2UgPiB0aGlzLnJ1blN0YXRzLmRpc3RhbmNlKSB7XG4gICAgICB0aGlzLnJ1blN0YXRzLmRpc3RhbmNlID0gZGlzdGFuY2U7XG4gICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnJ1blN0YXRzLnJlYWNoZWRJbmR1c3RyaWFsICYmIChkaXN0cmljdCA9PT0gJ2luZHVzdHJpYWwnIHx8IGRpc3RhbmNlID49IDQyMCkpIHtcbiAgICAgIHRoaXMucnVuU3RhdHMucmVhY2hlZEluZHVzdHJpYWwgPSB0cnVlO1xuICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgfVxuICAgIHJldHVybiBjaGFuZ2VkID8gdGhpcy5ldmFsdWF0ZSgpIDogW107XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRWYWx1ZShpZDogQ2hhbGxlbmdlSWQpOiBudW1iZXIge1xuICAgIHN3aXRjaCAoaWQpIHtcbiAgICAgIGNhc2UgJ3dhbGxydW5zX3J1bic6XG4gICAgICAgIHJldHVybiB0aGlzLnJ1blN0YXRzLndhbGxSdW5zO1xuICAgICAgY2FzZSAnY29tYm9feDQnOlxuICAgICAgICByZXR1cm4gdGhpcy5ydW5TdGF0cy5tYXhDb21ib011bHRpcGxpZXI7XG4gICAgICBjYXNlICdzaGFyZHNfbm9fZm9jdXMnOlxuICAgICAgICByZXR1cm4gdGhpcy5ydW5TdGF0cy5zaGFyZHNXaXRob3V0Rm9jdXM7XG4gICAgICBjYXNlICd2YXVsdHNfcnVuJzpcbiAgICAgICAgcmV0dXJuIHRoaXMucnVuU3RhdHMudmF1bHRzO1xuICAgICAgY2FzZSAnYmlsbGJvYXJkX3NsaWRlcyc6XG4gICAgICAgIHJldHVybiB0aGlzLnJ1blN0YXRzLmJpbGxib2FyZFNsaWRlcztcbiAgICAgIGNhc2UgJ2NhcnZlX3R1cm5zJzpcbiAgICAgICAgcmV0dXJuIHRoaXMucnVuU3RhdHMudHVybnM7XG4gICAgICBjYXNlICduZWFyX21pc3Nlcyc6XG4gICAgICAgIHJldHVybiB0aGlzLnJ1blN0YXRzLm5lYXJNaXNzZXM7XG4gICAgICBjYXNlICdkaXN0YW5jZV80NTAnOlxuICAgICAgICByZXR1cm4gdGhpcy5ydW5TdGF0cy5kaXN0YW5jZTtcbiAgICAgIGNhc2UgJ3JlYWNoX2luZHVzdHJpYWwnOlxuICAgICAgICByZXR1cm4gdGhpcy5ydW5TdGF0cy5yZWFjaGVkSW5kdXN0cmlhbCA/IDEgOiAwO1xuICAgICAgY2FzZSAnZG91YmxlX2Rhc2hlcyc6XG4gICAgICAgIHJldHVybiB0aGlzLnJ1blN0YXRzLmRhc2hlcztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlKCk6IENoYWxsZW5nZURlZmluaXRpb25bXSB7XG4gICAgY29uc3QgbmV3bHlDb21wbGV0ZWQ6IENoYWxsZW5nZURlZmluaXRpb25bXSA9IFtdO1xuICAgIGZvciAoY29uc3QgY2ggb2YgdGhpcy5hY3RpdmVTZXQpIHtcbiAgICAgIGlmICh0aGlzLmNvbXBsZXRlZElkcy5oYXMoY2guaWQpKSBjb250aW51ZTtcbiAgICAgIGlmIChjaC5pZCA9PT0gJ3NoYXJkc19ub19mb2N1cycgJiYgdGhpcy5ydW5TdGF0cy51c2VkRm9jdXMpIGNvbnRpbnVlO1xuICAgICAgaWYgKHRoaXMuZ2V0Q3VycmVudFZhbHVlKGNoLmlkKSA+PSBjaC50YXJnZXQpIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZWRJZHMuYWRkKGNoLmlkKTtcbiAgICAgICAgdGhpcy5jb21wbGV0ZWRUaGlzUnVuLmFkZChjaC5pZCk7XG4gICAgICAgIG5ld2x5Q29tcGxldGVkLnB1c2goY2gpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbmV3bHlDb21wbGV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0Vmlld3MobGFuZzogTGFuZyk6IENoYWxsZW5nZVByb2dyZXNzVmlld1tdIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVTZXQubWFwKChjaCkgPT4ge1xuICAgICAgY29uc3QgZG9uZSA9IHRoaXMuY29tcGxldGVkSWRzLmhhcyhjaC5pZCk7XG4gICAgICBjb25zdCByYXcgPSBkb25lID8gY2gudGFyZ2V0IDogdGhpcy5nZXRDdXJyZW50VmFsdWUoY2guaWQpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6IGNoLmlkLFxuICAgICAgICB0aXRsZTogY2gudGl0bGVbbGFuZ10sXG4gICAgICAgIHNob3J0OiBjaC5zaG9ydFtsYW5nXSxcbiAgICAgICAgY3VycmVudDogTWF0aC5taW4oY2gudGFyZ2V0LCByYXcpLFxuICAgICAgICB0YXJnZXQ6IGNoLnRhcmdldCxcbiAgICAgICAgcmV3YXJkU2hhcmRzOiBjaC5yZXdhcmRTaGFyZHMsXG4gICAgICAgIGNvbXBsZXRlZDogZG9uZSxcbiAgICAgICAgZmFpbGVkRm9yUnVuOiAhZG9uZSAmJiBjaC5pZCA9PT0gJ3NoYXJkc19ub19mb2N1cycgJiYgdGhpcy5ydW5TdGF0cy51c2VkRm9jdXMsXG4gICAgICB9O1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgaXNWYWxpZE91dGZpdElkLCB0eXBlIE91dGZpdElkIH0gZnJvbSAnLi4vd29ybGQvb3V0Zml0cyc7XG5pbXBvcnQgeyBnZXRUb2RheURhdGVLZXkgfSBmcm9tICcuL2NoYWxsZW5nZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIExlYWRlcmJvYXJkRW50cnkge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiBzdHJpbmc7XG4gIGRpc3RhbmNlOiBudW1iZXI7XG4gIHNoYXJkczogbnVtYmVyO1xuICBtYXhDb21ibzogbnVtYmVyO1xuICBvdXRmaXQ6IE91dGZpdElkO1xuICBkYXRlOiBzdHJpbmc7XG4gIGlzUGxheWVyOiBib29sZWFuO1xufVxuXG5leHBvcnQgY29uc3QgTUFYX0xFQURFUkJPQVJEX0VOVFJJRVMgPSAxMDtcblxuLy8gUHJlLXBvcHVsYXRlZCBmaWN0aW9uYWwgYXJjYWRlIHJpdmFscyAoY29tcGxldGVseSBvcmlnaW5hbCBoYW5kbGVzLCB6ZXJvIHJlYWwtd29ybGQgbmFtZXMgb3IgUElJKVxuZXhwb3J0IGNvbnN0IERFRkFVTFRfUklWQUxTOiBMZWFkZXJib2FyZEVudHJ5W10gPSBbXG4gIHtcbiAgICBpZDogJ3JpdmFsX2t1cm9nYW5lJyxcbiAgICBuYW1lOiAnS3Vyb2dhbmUnLFxuICAgIGRpc3RhbmNlOiAxNDIwLFxuICAgIHNoYXJkczogOTQsXG4gICAgbWF4Q29tYm86IDUsXG4gICAgb3V0Zml0OiAnY3JpbXNvbicsXG4gICAgZGF0ZTogJzIwMjYtMTItMDEnLFxuICAgIGlzUGxheWVyOiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIGlkOiAncml2YWxfbm92YScsXG4gICAgbmFtZTogJ05vdmEnLFxuICAgIGRpc3RhbmNlOiAxMDgwLFxuICAgIHNoYXJkczogNzIsXG4gICAgbWF4Q29tYm86IDQsXG4gICAgb3V0Zml0OiAnbW9vbmxpZ2h0JyxcbiAgICBkYXRlOiAnMjAyNi0xMi0wMycsXG4gICAgaXNQbGF5ZXI6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaXZhbF92ZXgnLFxuICAgIG5hbWU6ICdWZXgnLFxuICAgIGRpc3RhbmNlOiA3NjAsXG4gICAgc2hhcmRzOiA1MSxcbiAgICBtYXhDb21ibzogNCxcbiAgICBvdXRmaXQ6ICd2b2x0JyxcbiAgICBkYXRlOiAnMjAyNi0xMi0wNScsXG4gICAgaXNQbGF5ZXI6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaXZhbF9zb3JhJyxcbiAgICBuYW1lOiAnU29yYScsXG4gICAgZGlzdGFuY2U6IDUyMCxcbiAgICBzaGFyZHM6IDM0LFxuICAgIG1heENvbWJvOiAzLFxuICAgIG91dGZpdDogJ2NsYXNzaWMnLFxuICAgIGRhdGU6ICcyMDI2LTEyLTA3JyxcbiAgICBpc1BsYXllcjogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JpdmFsX2tpcmEwOScsXG4gICAgbmFtZTogJ0tpcmEtMDknLFxuICAgIGRpc3RhbmNlOiAzMTAsXG4gICAgc2hhcmRzOiAyMCxcbiAgICBtYXhDb21ibzogMixcbiAgICBvdXRmaXQ6ICdjcmltc29uJyxcbiAgICBkYXRlOiAnMjAyNi0xMi0wOScsXG4gICAgaXNQbGF5ZXI6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaXZhbF9yZW4nLFxuICAgIG5hbWU6ICdSZW4nLFxuICAgIGRpc3RhbmNlOiAxNjAsXG4gICAgc2hhcmRzOiAxMSxcbiAgICBtYXhDb21ibzogMixcbiAgICBvdXRmaXQ6ICdjbGFzc2ljJyxcbiAgICBkYXRlOiAnMjAyNi0xMi0xMCcsXG4gICAgaXNQbGF5ZXI6IGZhbHNlLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHNhbml0aXplQXJjYWRlSGFuZGxlKHJhdzogc3RyaW5nLCBmYWxsYmFjazogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgY2xlYW5lZCA9IHJhd1xuICAgIC5yZXBsYWNlKC9bXlxccHtMfVxccHtOfVxccy5fLV0vZ3UsICcnKVxuICAgIC50cmltKClcbiAgICAuc2xpY2UoMCwgMTQpO1xuICByZXR1cm4gY2xlYW5lZC5sZW5ndGggPiAwID8gY2xlYW5lZCA6IGZhbGxiYWNrO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc29ydExlYWRlcmJvYXJkKGVudHJpZXM6IExlYWRlcmJvYXJkRW50cnlbXSk6IExlYWRlcmJvYXJkRW50cnlbXSB7XG4gIHJldHVybiBbLi4uZW50cmllc11cbiAgICAuc29ydCgoYSwgYikgPT4ge1xuICAgICAgaWYgKGIuZGlzdGFuY2UgIT09IGEuZGlzdGFuY2UpIHJldHVybiBiLmRpc3RhbmNlIC0gYS5kaXN0YW5jZTtcbiAgICAgIGlmIChiLnNoYXJkcyAhPT0gYS5zaGFyZHMpIHJldHVybiBiLnNoYXJkcyAtIGEuc2hhcmRzO1xuICAgICAgcmV0dXJuIGIubWF4Q29tYm8gLSBhLm1heENvbWJvO1xuICAgIH0pXG4gICAgLnNsaWNlKDAsIE1BWF9MRUFERVJCT0FSRF9FTlRSSUVTKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG5vcm1hbGl6ZUxlYWRlcmJvYXJkKHJhdzogdW5rbm93bik6IExlYWRlcmJvYXJkRW50cnlbXSB7XG4gIGlmICghQXJyYXkuaXNBcnJheShyYXcpIHx8IHJhdy5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gc29ydExlYWRlcmJvYXJkKERFRkFVTFRfUklWQUxTLm1hcCgoZSkgPT4gKHsgLi4uZSB9KSkpO1xuICB9XG5cbiAgY29uc3QgdmFsaWQ6IExlYWRlcmJvYXJkRW50cnlbXSA9IFtdO1xuICBmb3IgKGNvbnN0IGl0ZW0gb2YgcmF3KSB7XG4gICAgaWYgKCFpdGVtIHx8IHR5cGVvZiBpdGVtICE9PSAnb2JqZWN0JykgY29udGludWU7XG4gICAgY29uc3Qgb2JqID0gaXRlbSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgICBjb25zdCBkaXN0YW5jZSA9IE51bWJlci5pc0Zpbml0ZShvYmouZGlzdGFuY2UpID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihvYmouZGlzdGFuY2UgYXMgbnVtYmVyKSkgOiAwO1xuICAgIGNvbnN0IHNoYXJkcyA9IE51bWJlci5pc0Zpbml0ZShvYmouc2hhcmRzKSA/IE1hdGgubWF4KDAsIE1hdGguZmxvb3Iob2JqLnNoYXJkcyBhcyBudW1iZXIpKSA6IDA7XG4gICAgY29uc3QgbWF4Q29tYm8gPSBOdW1iZXIuaXNGaW5pdGUob2JqLm1heENvbWJvKSA/IE1hdGgubWF4KDEsIE1hdGgubWluKDUsIE1hdGguZmxvb3Iob2JqLm1heENvbWJvIGFzIG51bWJlcikpKSA6IDE7XG4gICAgY29uc3Qgb3V0Zml0OiBPdXRmaXRJZCA9IGlzVmFsaWRPdXRmaXRJZChvYmoub3V0Zml0KSA/IG9iai5vdXRmaXQgOiAnY2xhc3NpYyc7XG4gICAgY29uc3QgbmFtZSA9IHR5cGVvZiBvYmoubmFtZSA9PT0gJ3N0cmluZycgJiYgb2JqLm5hbWUudHJpbSgpID8gb2JqLm5hbWUudHJpbSgpLnNsaWNlKDAsIDE0KSA6ICdSdW5uZXInO1xuICAgIGNvbnN0IGRhdGUgPSB0eXBlb2Ygb2JqLmRhdGUgPT09ICdzdHJpbmcnICYmIG9iai5kYXRlLmxlbmd0aCA+PSA0ID8gb2JqLmRhdGUuc2xpY2UoMCwgMTApIDogZ2V0VG9kYXlEYXRlS2V5KCk7XG4gICAgY29uc3QgaWQgPSB0eXBlb2Ygb2JqLmlkID09PSAnc3RyaW5nJyAmJiBvYmouaWQgPyBvYmouaWQgOiBgZW50cnlfJHt2YWxpZC5sZW5ndGh9YDtcbiAgICB2YWxpZC5wdXNoKHtcbiAgICAgIGlkLFxuICAgICAgbmFtZSxcbiAgICAgIGRpc3RhbmNlLFxuICAgICAgc2hhcmRzLFxuICAgICAgbWF4Q29tYm8sXG4gICAgICBvdXRmaXQsXG4gICAgICBkYXRlLFxuICAgICAgaXNQbGF5ZXI6IEJvb2xlYW4ob2JqLmlzUGxheWVyKSxcbiAgICB9KTtcbiAgfVxuXG4gIGlmICh2YWxpZC5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gc29ydExlYWRlcmJvYXJkKERFRkFVTFRfUklWQUxTLm1hcCgoZSkgPT4gKHsgLi4uZSB9KSkpO1xuICB9XG4gIHJldHVybiBzb3J0TGVhZGVyYm9hcmQodmFsaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcXVhbGlmaWVzRm9yTGVhZGVyYm9hcmQoZW50cmllczogTGVhZGVyYm9hcmRFbnRyeVtdLCBkaXN0YW5jZTogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChkaXN0YW5jZSA8PSAwKSByZXR1cm4gZmFsc2U7XG4gIGlmIChlbnRyaWVzLmxlbmd0aCA8IE1BWF9MRUFERVJCT0FSRF9FTlRSSUVTKSByZXR1cm4gdHJ1ZTtcbiAgY29uc3QgbG93ZXN0ID0gZW50cmllc1tlbnRyaWVzLmxlbmd0aCAtIDFdO1xuICByZXR1cm4gZGlzdGFuY2UgPiBsb3dlc3QuZGlzdGFuY2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cHNlcnRMZWFkZXJib2FyZFJ1bihcbiAgZW50cmllczogTGVhZGVyYm9hcmRFbnRyeVtdLFxuICBydW46IE9taXQ8TGVhZGVyYm9hcmRFbnRyeSwgJ2lzUGxheWVyJz5cbik6IHsgZW50cmllczogTGVhZGVyYm9hcmRFbnRyeVtdOyByYW5rOiBudW1iZXIgfSB7XG4gIGNvbnN0IHdpdGhvdXRTYW1lSWQgPSBlbnRyaWVzLmZpbHRlcigoZSkgPT4gZS5pZCAhPT0gcnVuLmlkKTtcbiAgY29uc3QgbmV4dEVudHJ5OiBMZWFkZXJib2FyZEVudHJ5ID0geyAuLi5ydW4sIGlzUGxheWVyOiB0cnVlIH07XG4gIGNvbnN0IHNvcnRlZCA9IHNvcnRMZWFkZXJib2FyZChbLi4ud2l0aG91dFNhbWVJZCwgbmV4dEVudHJ5XSk7XG4gIGNvbnN0IGlkeCA9IHNvcnRlZC5maW5kSW5kZXgoKGUpID0+IGUuaWQgPT09IHJ1bi5pZCk7XG4gIHJldHVybiB7IGVudHJpZXM6IHNvcnRlZCwgcmFuazogaWR4ID49IDAgPyBpZHggKyAxIDogLTEgfTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IExhbmcgfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHsgaXNWYWxpZE91dGZpdElkLCB0eXBlIE91dGZpdElkIH0gZnJvbSAnLi93b3JsZC9vdXRmaXRzJztcbmltcG9ydCB0eXBlIHsgUGVyc2lzdGVkQ2hhbGxlbmdlU3RhdGUgfSBmcm9tICcuL3N5c3RlbXMvY2hhbGxlbmdlcyc7XG5pbXBvcnQgeyBub3JtYWxpemVMZWFkZXJib2FyZCwgdHlwZSBMZWFkZXJib2FyZEVudHJ5IH0gZnJvbSAnLi9zeXN0ZW1zL2xlYWRlcmJvYXJkJztcblxuY29uc3QgbWVtb3J5RmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgdW5rbm93bj4oKTtcblxuZnVuY3Rpb24gc2FmZUxvY2FsR2V0PFQ+KGtleTogc3RyaW5nLCBmYWxsYmFjazogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShgbmVvbl9jYXRpXyR7a2V5fWApO1xuICAgIGlmIChyYXcgIT09IG51bGwpIHtcbiAgICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgXHUyMDE0IHVzZSBtZW1vcnkgZmFsbGJhY2tcbiAgfVxuICByZXR1cm4gbWVtb3J5RmFsbGJhY2suaGFzKGtleSkgPyAobWVtb3J5RmFsbGJhY2suZ2V0KGtleSkgYXMgVCkgOiBmYWxsYmFjaztcbn1cblxuZnVuY3Rpb24gc2FmZUxvY2FsU2V0KGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICBtZW1vcnlGYWxsYmFjay5zZXQoa2V5LCB2YWx1ZSk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGBuZW9uX2NhdGlfJHtrZXl9YCwgSlNPTi5zdHJpbmdpZnkodmFsdWUpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIFNlY3VyaXR5RXJyb3IgaW4gc2FuZGJveGVkIGlmcmFtZXNcbiAgfVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBlcnNpc3RlZFJlY29yZHMge1xuICBiZXN0RGlzdGFuY2U6IG51bWJlcjtcbiAgYmVzdFNoYXJkczogbnVtYmVyO1xuICB0b3RhbFNoYXJkczogbnVtYmVyO1xuICBtdXRlZDogYm9vbGVhbjtcbiAgbGFuZzogTGFuZztcbiAgb3V0Zml0OiBPdXRmaXRJZDtcbiAgcGxheWVyTmFtZTogc3RyaW5nO1xuICBjaGFsbGVuZ2VzOiBQZXJzaXN0ZWRDaGFsbGVuZ2VTdGF0ZSB8IG51bGw7XG4gIGxlYWRlcmJvYXJkOiBMZWFkZXJib2FyZEVudHJ5W107XG59XG5cbmNvbnN0IERFRkFVTFRfUkVDT1JEUzogUGVyc2lzdGVkUmVjb3JkcyA9IHtcbiAgYmVzdERpc3RhbmNlOiAwLFxuICBiZXN0U2hhcmRzOiAwLFxuICB0b3RhbFNoYXJkczogMCxcbiAgbXV0ZWQ6IGZhbHNlLFxuICBsYW5nOiAndHInLFxuICBvdXRmaXQ6ICdjbGFzc2ljJyxcbiAgcGxheWVyTmFtZTogJycsXG4gIGNoYWxsZW5nZXM6IG51bGwsXG4gIGxlYWRlcmJvYXJkOiBub3JtYWxpemVMZWFkZXJib2FyZChudWxsKSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2FkU2F2ZWRMYW5nU3luYygpOiBMYW5nIHtcbiAgY29uc3Qgc2F2ZWQgPSBzYWZlTG9jYWxHZXQ8c3RyaW5nPignbGFuZycsICd0cicpO1xuICByZXR1cm4gc2F2ZWQgPT09ICdlbicgPyAnZW4nIDogJ3RyJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVMYW5nU3luYyhsYW5nOiBMYW5nKTogdm9pZCB7XG4gIHNhZmVMb2NhbFNldCgnbGFuZycsIGxhbmcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZFNhdmVkT3V0Zml0U3luYygpOiBPdXRmaXRJZCB7XG4gIGNvbnN0IHNhdmVkID0gc2FmZUxvY2FsR2V0PHVua25vd24+KCdvdXRmaXQnLCAnY2xhc3NpYycpO1xuICByZXR1cm4gaXNWYWxpZE91dGZpdElkKHNhdmVkKSA/IHNhdmVkIDogJ2NsYXNzaWMnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZU91dGZpdFN5bmMob3V0Zml0OiBPdXRmaXRJZCk6IHZvaWQge1xuICBzYWZlTG9jYWxTZXQoJ291dGZpdCcsIG91dGZpdCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2FkU2F2ZWRQbGF5ZXJOYW1lU3luYygpOiBzdHJpbmcge1xuICBjb25zdCBzYXZlZCA9IHNhZmVMb2NhbEdldDx1bmtub3duPigncGxheWVyX25hbWUnLCAnJyk7XG4gIHJldHVybiB0eXBlb2Ygc2F2ZWQgPT09ICdzdHJpbmcnID8gc2F2ZWQuc2xpY2UoMCwgMTQpIDogJyc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlUGxheWVyTmFtZVN5bmMobmFtZTogc3RyaW5nKTogdm9pZCB7XG4gIHNhZmVMb2NhbFNldCgncGxheWVyX25hbWUnLCBuYW1lLnNsaWNlKDAsIDE0KSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2FkTGVhZGVyYm9hcmRTeW5jKCk6IExlYWRlcmJvYXJkRW50cnlbXSB7XG4gIGNvbnN0IHNhdmVkID0gc2FmZUxvY2FsR2V0PHVua25vd24+KCdsZWFkZXJib2FyZF92MScsIG51bGwpO1xuICByZXR1cm4gbm9ybWFsaXplTGVhZGVyYm9hcmQoc2F2ZWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZUxlYWRlcmJvYXJkU3luYyhlbnRyaWVzOiBMZWFkZXJib2FyZEVudHJ5W10pOiB2b2lkIHtcbiAgc2FmZUxvY2FsU2V0KCdsZWFkZXJib2FyZF92MScsIGVudHJpZXMpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZENoYWxsZW5nZXNTeW5jKCk6IFBlcnNpc3RlZENoYWxsZW5nZVN0YXRlIHwgbnVsbCB7XG4gIGNvbnN0IHNhdmVkID0gc2FmZUxvY2FsR2V0PFBlcnNpc3RlZENoYWxsZW5nZVN0YXRlIHwgbnVsbD4oJ2NoYWxsZW5nZXNfdjEnLCBudWxsKTtcbiAgcmV0dXJuIHNhdmVkICYmIHR5cGVvZiBzYXZlZCA9PT0gJ29iamVjdCcgPyBzYXZlZCA6IG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlQ2hhbGxlbmdlc1N5bmMoc3RhdGU6IFBlcnNpc3RlZENoYWxsZW5nZVN0YXRlKTogdm9pZCB7XG4gIHNhZmVMb2NhbFNldCgnY2hhbGxlbmdlc192MScsIHN0YXRlKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRSZWNvcmRzKCk6IFByb21pc2U8UGVyc2lzdGVkUmVjb3Jkcz4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGNvbnN0IGxvY2FsTGFuZyA9IGxvYWRTYXZlZExhbmdTeW5jKCk7XG4gIGNvbnN0IGxvY2FsT3V0Zml0ID0gbG9hZFNhdmVkT3V0Zml0U3luYygpO1xuICBjb25zdCBsb2NhbE5hbWUgPSBsb2FkU2F2ZWRQbGF5ZXJOYW1lU3luYygpO1xuICBjb25zdCBsb2NhbExlYWRlcmJvYXJkID0gbG9hZExlYWRlcmJvYXJkU3luYygpO1xuICBjb25zdCBsb2NhbENoYWxsZW5nZXMgPSBsb2FkQ2hhbGxlbmdlc1N5bmMoKTtcbiAgY29uc3QgbG9jYWxSZWMgPSBzYWZlTG9jYWxHZXQ8UGFydGlhbDxQZXJzaXN0ZWRSZWNvcmRzPiB8IG51bGw+KCdyZWNvcmRzX3YxJywgbnVsbCk7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gc3RvcmFnZVxuICAgICAgPyBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICAgIHN0b3JhZ2UuZ2V0PFBhcnRpYWw8UGVyc2lzdGVkUmVjb3Jkcz4gfCBudWxsPigncmVjb3Jkc192MScsIG51bGwpLFxuICAgICAgICAgIG5ldyBQcm9taXNlPG51bGw+KChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KCgpID0+IHJlc29sdmUobnVsbCksIDYwMCkpLFxuICAgICAgICBdKVxuICAgICAgOiBsb2NhbFJlYztcblxuICAgIGNvbnN0IHNyYyA9IHJhdyAmJiB0eXBlb2YgcmF3ID09PSAnb2JqZWN0JyA/IHJhdyA6IGxvY2FsUmVjO1xuICAgIGlmICghc3JjIHx8IHR5cGVvZiBzcmMgIT09ICdvYmplY3QnKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5ERUZBVUxUX1JFQ09SRFMsXG4gICAgICAgIGxhbmc6IGxvY2FsTGFuZyxcbiAgICAgICAgb3V0Zml0OiBsb2NhbE91dGZpdCxcbiAgICAgICAgcGxheWVyTmFtZTogbG9jYWxOYW1lLFxuICAgICAgICBjaGFsbGVuZ2VzOiBsb2NhbENoYWxsZW5nZXMsXG4gICAgICAgIGxlYWRlcmJvYXJkOiBsb2NhbExlYWRlcmJvYXJkLFxuICAgICAgfTtcbiAgICB9XG4gICAgY29uc3QgcmVzb2x2ZWRMYW5nOiBMYW5nID1cbiAgICAgIHNyYy5sYW5nID09PSAnZW4nIHx8IHNyYy5sYW5nID09PSAndHInID8gc3JjLmxhbmcgOiBsb2NhbExhbmc7XG4gICAgY29uc3QgcmVzb2x2ZWRPdXRmaXQ6IE91dGZpdElkID0gaXNWYWxpZE91dGZpdElkKHNyYy5vdXRmaXQpID8gc3JjLm91dGZpdCA6IGxvY2FsT3V0Zml0O1xuICAgIGNvbnN0IHJlc29sdmVkTmFtZSA9XG4gICAgICB0eXBlb2Ygc3JjLnBsYXllck5hbWUgPT09ICdzdHJpbmcnICYmIHNyYy5wbGF5ZXJOYW1lLnRyaW0oKVxuICAgICAgICA/IHNyYy5wbGF5ZXJOYW1lLnRyaW0oKS5zbGljZSgwLCAxNClcbiAgICAgICAgOiBsb2NhbE5hbWU7XG4gICAgY29uc3QgcmVzb2x2ZWRMZWFkZXJib2FyZCA9IEFycmF5LmlzQXJyYXkoc3JjLmxlYWRlcmJvYXJkKSAmJiBzcmMubGVhZGVyYm9hcmQubGVuZ3RoID4gMFxuICAgICAgPyBub3JtYWxpemVMZWFkZXJib2FyZChzcmMubGVhZGVyYm9hcmQpXG4gICAgICA6IGxvY2FsTGVhZGVyYm9hcmQ7XG4gICAgY29uc3QgcmVzb2x2ZWRDaGFsbGVuZ2VzID1cbiAgICAgIHNyYy5jaGFsbGVuZ2VzICYmIHR5cGVvZiBzcmMuY2hhbGxlbmdlcyA9PT0gJ29iamVjdCdcbiAgICAgICAgPyBzcmMuY2hhbGxlbmdlc1xuICAgICAgICA6IGxvY2FsQ2hhbGxlbmdlcztcbiAgICByZXR1cm4ge1xuICAgICAgYmVzdERpc3RhbmNlOlxuICAgICAgICBOdW1iZXIuaXNGaW5pdGUoc3JjLmJlc3REaXN0YW5jZSkgJiYgKHNyYy5iZXN0RGlzdGFuY2UgYXMgbnVtYmVyKSA+PSAwXG4gICAgICAgICAgPyBNYXRoLmZsb29yKHNyYy5iZXN0RGlzdGFuY2UgYXMgbnVtYmVyKVxuICAgICAgICAgIDogMCxcbiAgICAgIGJlc3RTaGFyZHM6XG4gICAgICAgIE51bWJlci5pc0Zpbml0ZShzcmMuYmVzdFNoYXJkcykgJiYgKHNyYy5iZXN0U2hhcmRzIGFzIG51bWJlcikgPj0gMFxuICAgICAgICAgID8gTWF0aC5mbG9vcihzcmMuYmVzdFNoYXJkcyBhcyBudW1iZXIpXG4gICAgICAgICAgOiAwLFxuICAgICAgdG90YWxTaGFyZHM6XG4gICAgICAgIE51bWJlci5pc0Zpbml0ZShzcmMudG90YWxTaGFyZHMpICYmIChzcmMudG90YWxTaGFyZHMgYXMgbnVtYmVyKSA+PSAwXG4gICAgICAgICAgPyBNYXRoLmZsb29yKHNyYy50b3RhbFNoYXJkcyBhcyBudW1iZXIpXG4gICAgICAgICAgOiAwLFxuICAgICAgbXV0ZWQ6IEJvb2xlYW4oc3JjLm11dGVkKSxcbiAgICAgIGxhbmc6IHJlc29sdmVkTGFuZyxcbiAgICAgIG91dGZpdDogcmVzb2x2ZWRPdXRmaXQsXG4gICAgICBwbGF5ZXJOYW1lOiByZXNvbHZlZE5hbWUsXG4gICAgICBjaGFsbGVuZ2VzOiByZXNvbHZlZENoYWxsZW5nZXMsXG4gICAgICBsZWFkZXJib2FyZDogcmVzb2x2ZWRMZWFkZXJib2FyZCxcbiAgICB9O1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4ge1xuICAgICAgLi4uREVGQVVMVF9SRUNPUkRTLFxuICAgICAgbGFuZzogbG9jYWxMYW5nLFxuICAgICAgb3V0Zml0OiBsb2NhbE91dGZpdCxcbiAgICAgIHBsYXllck5hbWU6IGxvY2FsTmFtZSxcbiAgICAgIGNoYWxsZW5nZXM6IGxvY2FsQ2hhbGxlbmdlcyxcbiAgICAgIGxlYWRlcmJvYXJkOiBsb2NhbExlYWRlcmJvYXJkLFxuICAgIH07XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVSZWNvcmRzKHJlY29yZHM6IFBlcnNpc3RlZFJlY29yZHMpOiB2b2lkIHtcbiAgc2FmZUxvY2FsU2V0KCdyZWNvcmRzX3YxJywgcmVjb3Jkcyk7XG4gIHNhZmVMb2NhbFNldCgnbGFuZycsIHJlY29yZHMubGFuZyk7XG4gIHNhZmVMb2NhbFNldCgnb3V0Zml0JywgcmVjb3Jkcy5vdXRmaXQpO1xuICBzYWZlTG9jYWxTZXQoJ3BsYXllcl9uYW1lJywgcmVjb3Jkcy5wbGF5ZXJOYW1lKTtcbiAgc2FmZUxvY2FsU2V0KCdsZWFkZXJib2FyZF92MScsIHJlY29yZHMubGVhZGVyYm9hcmQpO1xuICBpZiAocmVjb3Jkcy5jaGFsbGVuZ2VzKSB7XG4gICAgc2FmZUxvY2FsU2V0KCdjaGFsbGVuZ2VzX3YxJywgcmVjb3Jkcy5jaGFsbGVuZ2VzKTtcbiAgfVxuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgc3RvcmFnZS5zZXQoJ3JlY29yZHNfdjEnLCByZWNvcmRzKS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoZ2V0UmVjb3JkczogKCkgPT4gUGVyc2lzdGVkUmVjb3Jkcyk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShcbiAgICAgICgpID0+ICh7XG4gICAgICAgIHJlY29yZHNfdjE6IGdldFJlY29yZHMoKSxcbiAgICAgIH0pLFxuICAgICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICAgKTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0NvYXJzZVBvaW50ZXIoKTogYm9vbGVhbiB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcHVsc2VIYXB0aWMobXMgPSAxNCk6IHZvaWQge1xuICB0cnkge1xuICAgIG5hdmlnYXRvci52aWJyYXRlPy4obXMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgb24gdW5zdXBwb3J0ZWQgYnJvd3NlcnNcbiAgfVxufVxuIiwgImV4cG9ydCBjbGFzcyBBdWRpb01hbmFnZXIge1xuICBwcml2YXRlIGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBiZ21FbDogSFRNTEF1ZGlvRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG11dGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBmYWxsYmFja1RpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmYWxsYmFja1N0ZXAgPSAwO1xuXG4gIC8vIER5bmFtaWMgdGltZS1zY2FsZSAoRm9jdXMgTW9kZSkgJiByYWluIGFtYmllbmNlIG5vZGVzXG4gIHByaXZhdGUgdGltZVNjYWxlID0gMS4wO1xuICBwcml2YXRlIHJhaW5JbnRlbnNpdHkgPSAwLjQ1O1xuICBwcml2YXRlIHJhaW5HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJhaW5GaWx0ZXI6IEJpcXVhZEZpbHRlck5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByYWluU3JjOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGUgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsTXV0ZWQgPSBmYWxzZSkge1xuICAgIHRoaXMubXV0ZWQgPSBpbml0aWFsTXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtdXRlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG11dGU7XG4gICAgaWYgKHRoaXMubWFzdGVyR2FpbiAmJiB0aGlzLmN0eCkge1xuICAgICAgdGhpcy5tYXN0ZXJHYWluLmdhaW4uc2V0VGFyZ2V0QXRUaW1lKG11dGUgPyAwIDogMC44NSwgdGhpcy5jdHguY3VycmVudFRpbWUsIDAuMDMpO1xuICAgIH1cbiAgICBpZiAodGhpcy5iZ21FbCkge1xuICAgICAgdGhpcy5iZ21FbC5tdXRlZCA9IG11dGU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5zZXRNdXRlZCghdGhpcy5tdXRlZCk7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwcml2YXRlIGdldFBpdGNoU2NhbGUoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gMC41OCArIDAuNDIgKiBNYXRoLm1heCgwLjM1LCBNYXRoLm1pbigxLjAsIHRoaXMudGltZVNjYWxlKSk7XG4gIH1cblxuICBwcml2YXRlIGdldER1clNjYWxlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIDEgLyBNYXRoLm1heCgwLjU1LCB0aGlzLmdldFBpdGNoU2NhbGUoKSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnVubG9ja2VkKSB7XG4gICAgICBpZiAodGhpcy5jdHggJiYgdGhpcy5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmJnbUVsICYmIHRoaXMuYmdtRWwucGF1c2VkICYmICF0aGlzLm11dGVkKSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICB3aW5kb3cuQXVkaW9Db250ZXh0IHx8XG4gICAgICAgICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dDogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICBpZiAoQXVkaW9DdHgpIHtcbiAgICAgICAgdGhpcy5jdHggPSBuZXcgQXVkaW9DdHgoKTtcbiAgICAgICAgdGhpcy5tYXN0ZXJHYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICB0aGlzLm1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IHRoaXMubXV0ZWQgPyAwIDogMC44NTtcbiAgICAgICAgdGhpcy5tYXN0ZXJHYWluLmNvbm5lY3QodGhpcy5jdHguZGVzdGluYXRpb24pO1xuICAgICAgICBpZiAodGhpcy5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgICAgdGhpcy5jdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3RhcnRSYWluQW1iaWVuY2UoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFdlYkF1ZGlvIHVuYXZhaWxhYmxlXG4gICAgfVxuXG4gICAgLy8gU3RhcnQgbG9jYWwgZ2VuZXJhdGVkIHN5bnRod2F2ZS9sby1maSBCR00gbG9vcCwgd2l0aCBXZWJBdWRpbyBzeW50aCBmYWxsYmFja1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbygnYXNzZXRzL2F1ZGlvL2JnbS5tcDMnKTtcbiAgICAgIGF1ZGlvLmxvb3AgPSB0cnVlO1xuICAgICAgYXVkaW8udm9sdW1lID0gMC40O1xuICAgICAgYXVkaW8ubXV0ZWQgPSB0aGlzLm11dGVkO1xuICAgICAgdGhpcy5iZ21FbCA9IGF1ZGlvO1xuICAgICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHtcbiAgICAgICAgdGhpcy5zdGFydFN5bnRoQmdtRmFsbGJhY2soKTtcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5zdGFydFN5bnRoQmdtRmFsbGJhY2soKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0UmFpbkFtYmllbmNlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLnJhaW5TcmMpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc3IgPSB0aGlzLmN0eC5zYW1wbGVSYXRlO1xuICAgICAgY29uc3QgbGVuID0gc3IgKiAzO1xuICAgICAgY29uc3QgYnVmID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgc3IpO1xuICAgICAgY29uc3QgZGF0YSA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICAgIC8vIFBpbmstaXNoIG5vaXNlIGZvciB3YXJtIHJhaW4gYW1iaWVuY2VcbiAgICAgIGxldCBiMCA9IDA7XG4gICAgICBsZXQgYjEgPSAwO1xuICAgICAgbGV0IGIyID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgY29uc3Qgd2hpdGUgPSBNYXRoLnJhbmRvbSgpICogMiAtIDE7XG4gICAgICAgIGIwID0gMC45OTcgKiBiMCArIHdoaXRlICogMC4wMjk7XG4gICAgICAgIGIxID0gMC45ODUgKiBiMSArIHdoaXRlICogMC4wMzI7XG4gICAgICAgIGIyID0gMC45NSAqIGIyICsgd2hpdGUgKiAwLjA0ODtcbiAgICAgICAgZGF0YVtpXSA9IChiMCArIGIxICsgYjIgKyB3aGl0ZSAqIDAuMTQpICogMC41NTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzcmMuYnVmZmVyID0gYnVmO1xuICAgICAgc3JjLmxvb3AgPSB0cnVlO1xuXG4gICAgICBjb25zdCBoaWdocGFzcyA9IHRoaXMuY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgaGlnaHBhc3MudHlwZSA9ICdoaWdocGFzcyc7XG4gICAgICBoaWdocGFzcy5mcmVxdWVuY3kudmFsdWUgPSAzMjA7XG5cbiAgICAgIGNvbnN0IGxvd3Bhc3MgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGxvd3Bhc3MudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgIGxvd3Bhc3MuZnJlcXVlbmN5LnZhbHVlID0gMTUwMDtcbiAgICAgIGxvd3Bhc3MuUS52YWx1ZSA9IDAuNjtcblxuICAgICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IDAuMDU7XG5cbiAgICAgIHNyYy5jb25uZWN0KGhpZ2hwYXNzKS5jb25uZWN0KGxvd3Bhc3MpLmNvbm5lY3QoZ2FpbikuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgICAgc3JjLnN0YXJ0KCk7XG5cbiAgICAgIHRoaXMucmFpblNyYyA9IHNyYztcbiAgICAgIHRoaXMucmFpbkZpbHRlciA9IGxvd3Bhc3M7XG4gICAgICB0aGlzLnJhaW5HYWluID0gZ2FpbjtcbiAgICAgIHRoaXMuYXBwbHlSYWluQW1iaWVuY2VQYXJhbXMoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSByYWluIGFtYmllbmNlIHNldHVwIGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSYWluQW1iaWVuY2VQYXJhbXMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5yYWluR2FpbiB8fCAhdGhpcy5yYWluRmlsdGVyKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgciA9IE1hdGgubWF4KDAuMSwgTWF0aC5taW4oMS4wLCB0aGlzLnJhaW5JbnRlbnNpdHkpKTtcbiAgICBjb25zdCB0cyA9IE1hdGgubWF4KDAuNCwgTWF0aC5taW4oMS4wLCB0aGlzLnRpbWVTY2FsZSkpO1xuICAgIC8vIEdhaW4gc2NhbGVzIGZyb20gc29mdCBkcml6emxlICgwLjAyNCkgdG8gaGVhdnkgZG93bnBvdXIgKDAuMTQ1KVxuICAgIGNvbnN0IHRhcmdldEdhaW4gPSAoMC4wMjIgKyByICogciAqIDAuMTIpICogKDAuNyArIDAuMyAqIHRzKTtcbiAgICBjb25zdCB0YXJnZXRGcmVxID0gKDg1MCArIHIgKiAxOTUwKSAqICgwLjU1ICsgMC40NSAqIHRzKTtcbiAgICB0aGlzLnJhaW5HYWluLmdhaW4uc2V0VGFyZ2V0QXRUaW1lKHRhcmdldEdhaW4sIG5vdywgMC4xOCk7XG4gICAgdGhpcy5yYWluRmlsdGVyLmZyZXF1ZW5jeS5zZXRUYXJnZXRBdFRpbWUodGFyZ2V0RnJlcSwgbm93LCAwLjE4KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRSYWluSW50ZW5zaXR5KGludGVuc2l0eTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAuMSwgTWF0aC5taW4oMS4wLCBpbnRlbnNpdHkpKTtcbiAgICBpZiAoTWF0aC5hYnMoY2xhbXBlZCAtIHRoaXMucmFpbkludGVuc2l0eSkgPiAwLjAxNSkge1xuICAgICAgdGhpcy5yYWluSW50ZW5zaXR5ID0gY2xhbXBlZDtcbiAgICAgIHRoaXMuYXBwbHlSYWluQW1iaWVuY2VQYXJhbXMoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVRodW5kZXIoZGVsYXlTZWMgPSAwLjc1LCBzdHJlbmd0aCA9IDAuODUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lICsgTWF0aC5tYXgoMC4wNSwgZGVsYXlTZWMpO1xuICAgIGNvbnN0IHMgPSBNYXRoLm1heCgwLjQsIE1hdGgubWluKDEuMiwgc3RyZW5ndGgpKTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIGNvbnN0IGR1cmF0aW9uID0gKDIuNCArIE1hdGgucmFuZG9tKCkgKiAxLjEpICogdGhpcy5nZXREdXJTY2FsZSgpO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNyID0gdGhpcy5jdHguc2FtcGxlUmF0ZTtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3Ioc3IgKiBkdXJhdGlvbikpO1xuICAgICAgY29uc3QgYnVmID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgc3IpO1xuICAgICAgY29uc3QgZGF0YSA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcblxuICAgICAgLy8gUm9sbGluZyB0aHVuZGVyIG5vaXNlIHdpdGggZG91YmxlLXBlYWsgcnVtYmxlIGVudmVsb3BlXG4gICAgICBsZXQgYnJvd24gPSAwO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gaSAvIGxlbjtcbiAgICAgICAgY29uc3Qgd2hpdGUgPSBNYXRoLnJhbmRvbSgpICogMiAtIDE7XG4gICAgICAgIGJyb3duID0gKGJyb3duICsgMC4wNDUgKiB3aGl0ZSkgLyAxLjA0NTtcbiAgICAgICAgY29uc3QgZW52ID1cbiAgICAgICAgICBNYXRoLnBvdygxIC0gdCwgMS4zNSkgKlxuICAgICAgICAgICgwLjY1ICsgMC4zNSAqIE1hdGguc2luKHQgKiBNYXRoLlBJICogNS4yICsgMC42KSkgKlxuICAgICAgICAgIE1hdGgubWluKDEsIHQgKiAxNCk7XG4gICAgICAgIGRhdGFbaV0gPSAoYnJvd24gKiAyLjggKyB3aGl0ZSAqIDAuMTgpICogZW52O1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzcmMgPSB0aGlzLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNyYy5idWZmZXIgPSBidWY7XG5cbiAgICAgIGNvbnN0IGZpbHRlciA9IHRoaXMuY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDI4MCAqIHBzLCBub3cpO1xuICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDc4ICogcHMsIG5vdyArIGR1cmF0aW9uKTtcbiAgICAgIGZpbHRlci5RLnZhbHVlID0gMS4yO1xuXG4gICAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMzIgKiBzLCBub3cgKyAwLjEyKTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBkdXJhdGlvbik7XG5cbiAgICAgIHNyYy5jb25uZWN0KGZpbHRlcikuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgICBzcmMuc3RhcnQobm93KTtcbiAgICAgIHNyYy5zdG9wKG5vdyArIGR1cmF0aW9uICsgMC4wNSk7XG5cbiAgICAgIC8vIERlZXAgc3ViLWJhc3MgYm9vbSBvbiBpbml0aWFsIHRodW5kZXIgY2xhcFxuICAgICAgY29uc3Qgc3ViID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3Qgc2cgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzdWIudHlwZSA9ICdzaW5lJztcbiAgICAgIHN1Yi5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNzIgKiBwcywgbm93KTtcbiAgICAgIHN1Yi5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgzMiAqIHBzLCBub3cgKyAwLjg1ICogdGhpcy5nZXREdXJTY2FsZSgpKTtcbiAgICAgIHNnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xOCAqIHMsIG5vdyk7XG4gICAgICBzZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuOSAqIHRoaXMuZ2V0RHVyU2NhbGUoKSk7XG4gICAgICBzdWIuY29ubmVjdChzZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgICAgc3ViLnN0YXJ0KG5vdyk7XG4gICAgICBzdWIuc3RvcChub3cgKyAwLjk1ICogdGhpcy5nZXREdXJTY2FsZSgpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyBlcnJvcnNcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0U3ludGhCZ21GYWxsYmFjaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mYWxsYmFja1RpbWVyICE9PSBudWxsIHx8ICF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIC8vIFNvZnQgbG8tZmkgc3ludGh3YXZlIGNob3JkL2Jhc3MgYXJwZWdnaW8gZmFsbGJhY2sgYXQgMTIwIEJQTSAoZWlnaHRoIG5vdGVzID0gMjUwbXMpXG4gICAgY29uc3QgYmFzc05vdGVzID0gWzExMCwgMTEwLCAxMzAuODEsIDE0Ni44MywgOTgsIDk4LCAxMjMuNDcsIDEzMC44MV07XG4gICAgY29uc3QgYXJwTm90ZXMgPSBbNDQwLCA1MjMuMjUsIDY1OS4yNSwgNTIzLjI1LCAzOTIsIDQ5My44OCwgNTg3LjMzLCA0OTMuODhdO1xuICAgIHRoaXMuZmFsbGJhY2tUaW1lciA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLmN0eC5zdGF0ZSAhPT0gJ3J1bm5pbmcnKSByZXR1cm47XG4gICAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICAgIGNvbnN0IGlkeCA9IHRoaXMuZmFsbGJhY2tTdGVwICUgYmFzc05vdGVzLmxlbmd0aDtcbiAgICAgIHRoaXMuZmFsbGJhY2tTdGVwKys7XG4gICAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuXG4gICAgICAvLyBXYXJtIGJhc3MgcHVsc2VcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGJhc3NOb3Rlc1tpZHhdICogcHMsIG5vdyk7XG4gICAgICBjb25zdCBmaWx0ZXIgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgzNDAgKiBwcywgbm93KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjA2LCBub3cpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMjIpO1xuICAgICAgb3NjLmNvbm5lY3QoZmlsdGVyKS5jb25uZWN0KGdhaW4pLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICAgIG9zYy5zdGFydChub3cpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgMC4yMyk7XG5cbiAgICAgIC8vIFNoaW1tZXJpbmcgc3ludGggYXJwXG4gICAgICBjb25zdCBhcnAgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBhZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGFycC50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIGFycC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoYXJwTm90ZXNbaWR4XSAqIHBzLCBub3cpO1xuICAgICAgYWcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAzNSwgbm93KTtcbiAgICAgIGFnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4yKTtcbiAgICAgIGFycC5jb25uZWN0KGFnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgICBhcnAuc3RhcnQobm93KTtcbiAgICAgIGFycC5zdG9wKG5vdyArIDAuMjEpO1xuICAgIH0sIDI1MCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjIwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg5ODAsIG5vdyArIDAuMDYpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE0LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjA4KTtcbiAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4wOSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUZvb3RzdGVwKHdldCA9IGZhbHNlLCByYWluSW50ZW5zaXR5ID0gdGhpcy5yYWluSW50ZW5zaXR5KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIGNvbnN0IGppdHRlciA9IDAuOTIgKyBNYXRoLnJhbmRvbSgpICogMC4xNjtcblxuICAgIC8vIFNuZWFrZXIgcnViYmVyL2NvbmNyZXRlIGxvdyB0YXBcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKCh3ZXQgPyAxMzggOiAxMTIpICogcHMgKiBqaXR0ZXIsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDQyICogcHMsIG5vdyArIDAuMDU1KTtcbiAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUod2V0ID8gMC4xMiA6IDAuMDg1LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjA2Mik7XG4gICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMDY4KTtcblxuICAgIC8vIFdldCByb29mdG9wIHN1cmZhY2Ugc3BsYXNoIHNjYWxlcyB3aXRoIHB1ZGRsZSBvciBjdXJyZW50IHJhaW4gaW50ZW5zaXR5XG4gICAgY29uc3Qgc3BsYXNoVm9sID0gd2V0ID8gMC4wODUgOiAwLjAyNSArIHJhaW5JbnRlbnNpdHkgKiAwLjA0NTtcbiAgICB0aGlzLnBsYXlOb2lzZUJ1cnN0KDAuMDQ4LCAod2V0ID8gMjUwMCA6IDE5MDApICogcHMgKiBqaXR0ZXIsIHNwbGFzaFZvbCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVdhbGxSdW5TdGVwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcHMgPSB0aGlzLmdldFBpdGNoU2NhbGUoKTtcbiAgICBjb25zdCBqaXR0ZXIgPSAwLjk0ICsgTWF0aC5yYW5kb20oKSAqIDAuMTQ7XG4gICAgLy8gQ3Jpc3AgaGlnaC10cmFjdGlvbiBnbGFzcy9zdGVlbCBwYW5lbCBmb290IHRhcFxuICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDIxNSAqIHBzICogaml0dGVyLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg4OCAqIHBzLCBub3cgKyAwLjA0OCk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDk1LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjA1NCk7XG4gICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMDYpO1xuICAgIHRoaXMucGxheU5vaXNlQnVyc3QoMC4wNCwgMjgwMCAqIHBzLCAwLjA0OCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUxhbmQoaW1wYWN0U3BlZWQgPSAxMCwgd2V0ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IHBzID0gdGhpcy5nZXRQaXRjaFNjYWxlKCk7XG4gICAgY29uc3QgaW50ZW5zaXR5ID0gTWF0aC5tYXgoMC4zNSwgTWF0aC5taW4oMS4yNSwgaW1wYWN0U3BlZWQgLyAxNCkpO1xuXG4gICAgLy8gSGVhdnkgbGFuZGluZyB0aHVkIChzdWItYmFzcyBjb25jcmV0ZSBpbXBhY3QpXG4gICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxMTggKiBwcywgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzQgKiBwcywgbm93ICsgMC4xMyk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjIgKiBpbnRlbnNpdHksIG5vdyk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTUpO1xuICAgIG9zYy5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjE2KTtcblxuICAgIC8vIFdldCByb29mdG9wIGltcGFjdCBzbGFwICsgc3BsYXNoXG4gICAgdGhpcy5wbGF5Tm9pc2VCdXJzdCgwLjExLCAod2V0ID8gMTg1MCA6IDEyMDApICogcHMsIDAuMTEgKiBpbnRlbnNpdHkpO1xuICB9XG5cbiAgcHVibGljIHBsYXlKdW1wKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcHMgPSB0aGlzLmdldFBpdGNoU2NhbGUoKTtcbiAgICBjb25zdCBkcyA9IHRoaXMuZ2V0RHVyU2NhbGUoKTtcblxuICAgIC8vIEVuZXJnZXRpYyBwdXNoLW9mZiBzcHJpbmcgdG9uZVxuICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMjA1ICogcHMsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDU2MCAqIHBzLCBub3cgKyAwLjE0ICogZHMpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE2LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjE2ICogZHMpO1xuICAgIG9zYy5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjE3ICogZHMpO1xuXG4gICAgLy8gVXB3YXJkIGFpciB3aG9vc2hcbiAgICB0aGlzLnBsYXlTd2VwdE5vaXNlKDAuMTUgKiBkcywgNzIwICogcHMsIDI0MDAgKiBwcywgMC4wODUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlWYXVsdChpc0JpbGxib2FyZCA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIGNvbnN0IGRzID0gdGhpcy5nZXREdXJTY2FsZSgpO1xuXG4gICAgLy8gSGFuZC1zbGFwIHZhdWx0IHRyYW5zaWVudFxuICAgIHRoaXMucGxheU5vaXNlQnVyc3QoMC4wNiwgKGlzQmlsbGJvYXJkID8gMjYwMCA6IDE3MDApICogcHMsIDAuMTIpO1xuXG4gICAgLy8gTWV0YWxsaWMvbmVvbiByZXNvbmFuY2UgKyB1cHdhcmQgcGFya291ciBzcHJpbmdcbiAgICBjb25zdCBmcmVxcyA9IGlzQmlsbGJvYXJkID8gWzMyMCwgNjQwXSA6IFsyNTAsIDQ2MF07XG4gICAgZnJlcXMuZm9yRWFjaCgoZiwgaWR4KSA9PiB7XG4gICAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9IGlkeCA9PT0gMCA/ICd0cmlhbmdsZScgOiAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGYgKiBwcywgbm93KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmICogMS42NSAqIHBzLCBub3cgKyAwLjE2ICogZHMpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKGlkeCA9PT0gMCA/IDAuMTQgOiAwLjA5LCBub3cpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTkgKiBkcyk7XG4gICAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgICBvc2Muc3RhcnQobm93KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIDAuMjEgKiBkcyk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheURvdWJsZURhc2goKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIGNvbnN0IGRzID0gdGhpcy5nZXREdXJTY2FsZSgpO1xuXG4gICAgLy8gUHVuY2h5IHN1Yi1raWNrIGFpciBidXJzdFxuICAgIGNvbnN0IHN1YiA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBzZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBzdWIudHlwZSA9ICdzaW5lJztcbiAgICBzdWIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE1MCAqIHBzLCBub3cpO1xuICAgIHN1Yi5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg0OCAqIHBzLCBub3cgKyAwLjE2ICogZHMpO1xuICAgIHNnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xOCwgbm93KTtcbiAgICBzZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTggKiBkcyk7XG4gICAgc3ViLmNvbm5lY3Qoc2cpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBzdWIuc3RhcnQobm93KTtcbiAgICBzdWIuc3RvcChub3cgKyAwLjE5ICogZHMpO1xuXG4gICAgLy8gTmVvbiBzeW50aCBjaG9yZCBidXJzdFxuICAgIFs0NDAsIDY1OS4yNSwgODgwXS5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9IGkgPT09IDAgPyAnc2F3dG9vdGgnIDogJ3RyaWFuZ2xlJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSAqIDAuODUgKiBwcywgbm93KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmcmVxICogMS40OCAqIHBzLCBub3cgKyAwLjIyICogZHMpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMSwgbm93KTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjI4ICogZHMpO1xuICAgICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICBvc2Muc3RvcChub3cgKyAwLjMgKiBkcyk7XG4gICAgfSk7XG4gICAgdGhpcy5wbGF5U3dlcHROb2lzZSgwLjIyICogZHMsIDEyMDAgKiBwcywgMzYwMCAqIHBzLCAwLjEzKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2xpZGUod2V0ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHBzID0gdGhpcy5nZXRQaXRjaFNjYWxlKCk7XG4gICAgY29uc3QgZHMgPSB0aGlzLmdldER1clNjYWxlKCk7XG4gICAgLy8gU3VzdGFpbmVkIGdyaXR0eSB3ZXQtY29uY3JldGUgZnJpY3Rpb24gc2xpZGUgc3dlZXBcbiAgICB0aGlzLnBsYXlTd2VwdE5vaXNlKDAuMzggKiBkcywgKHdldCA/IDIyMDAgOiAxNDUwKSAqIHBzLCA0ODAgKiBwcywgd2V0ID8gMC4xNiA6IDAuMTQpO1xuICB9XG5cbiAgcHVibGljIHBsYXlXYWxsUnVuKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcHMgPSB0aGlzLmdldFBpdGNoU2NhbGUoKTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyODAgKiBwcywgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNDQwICogcHMsIG5vdyArIDAuMSk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIG5vdyk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTMpO1xuICAgIG9zYy5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjE0KTtcbiAgICB0aGlzLnBsYXlOb2lzZUJ1cnN0KDAuMDgsIDIyMDAgKiBwcywgMC4wOCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNoYXJkKGNvbWJvID0gMCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcHMgPSB0aGlzLmdldFBpdGNoU2NhbGUoKTtcbiAgICBjb25zdCBzY2FsZSA9IFs1MjMuMjUsIDU4Ny4zMywgNjU5LjI1LCA3ODMuOTksIDg4MCwgMTA0Ni41LCAxMTc0LjY2XTtcbiAgICBjb25zdCBiYXNlID0gc2NhbGVbY29tYm8gJSBzY2FsZS5sZW5ndGhdICogcHM7XG5cbiAgICBbYmFzZSwgYmFzZSAqIDEuNV0uZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIG5vdyArIGkgKiAwLjAzKTtcbiAgICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE1LCBub3cgKyBpICogMC4wMyk7XG4gICAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4yOCArIGkgKiAwLjA1KTtcbiAgICAgIG9zYy5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpICogMC4wMyk7XG4gICAgICBvc2Muc3RvcChub3cgKyAwLjM0ICsgaSAqIDAuMDUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlXZXRCb29zdCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IHBzID0gdGhpcy5nZXRQaXRjaFNjYWxlKCk7XG4gICAgdGhpcy5wbGF5U3dlcHROb2lzZSgwLjI0LCAxODAwICogcHMsIDM0MDAgKiBwcywgMC4xMyk7XG4gICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgzMjAgKiBwcywgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNzYwICogcHMsIG5vdyArIDAuMjIpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEyLCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjI0KTtcbiAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4yNSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNhcnZlVHVybigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IHBzID0gdGhpcy5nZXRQaXRjaFNjYWxlKCk7XG4gICAgLy8gQ3Jpc3Agc2thdGUtY2FydmUgZWRnZSBzY3JhcGUgKyByaXNpbmcgbmVvbiB3aG9vc2hcbiAgICB0aGlzLnBsYXlTd2VwdE5vaXNlKDAuMjQsIDE0MDAgKiBwcywgMjYwMCAqIHBzLCAwLjE0KTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNDAgKiBwcywgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNjIwICogcHMsIG5vdyArIDAuMTgpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE0LCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjIyKTtcbiAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4yNCk7XG4gIH1cblxuICBwdWJsaWMgcGxheURpc3RyaWN0U2hpZnQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIFszOTIsIDUyMy4yNSwgNjU5LjI1XS5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSAqIHBzLCBub3cgKyBpICogMC4wNyk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xLCBub3cgKyBpICogMC4wNyk7XG4gICAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaSAqIDAuMDcgKyAwLjU1KTtcbiAgICAgIG9zYy5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpICogMC4wNyk7XG4gICAgICBvc2Muc3RvcChub3cgKyBpICogMC4wNyArIDAuNTgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFRpbWVTY2FsZShzY2FsZTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAuMzUsIE1hdGgubWluKDEuMCwgc2NhbGUpKTtcbiAgICBpZiAoTWF0aC5hYnMoY2xhbXBlZCAtIHRoaXMudGltZVNjYWxlKSA+IDAuMDEpIHtcbiAgICAgIHRoaXMudGltZVNjYWxlID0gY2xhbXBlZDtcbiAgICAgIHRoaXMuYXBwbHlSYWluQW1iaWVuY2VQYXJhbXMoKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYmdtRWwpIHtcbiAgICAgIGNvbnN0IHRhcmdldFJhdGUgPSBNYXRoLm1heCgwLjcsIE1hdGgubWluKDEuMCwgMC43MiArIGNsYW1wZWQgKiAwLjI4KSk7XG4gICAgICBpZiAoTWF0aC5hYnModGhpcy5iZ21FbC5wbGF5YmFja1JhdGUgLSB0YXJnZXRSYXRlKSA+IDAuMDEpIHtcbiAgICAgICAgdGhpcy5iZ21FbC5wbGF5YmFja1JhdGUgPSB0YXJnZXRSYXRlO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBSZXR1cm5zIGEgc21vb3RoIDAuLjEgc3ludGh3YXZlIGJlYXQgcHVsc2Ugc3luY2VkIHRvIHRoZSBCR00gcGxheWJhY2sgcG9zaXRpb25cbiAgICogYXQgMTIwIEJQTSAoMiBiZWF0cy9zZWMpLCBjbGVhbmx5IGZhbGxpbmcgYmFjayB0byBlbGFwc2VkIHRpbWUgd2hlbiBCR00gaXMgaW5hY3RpdmUuXG4gICAqL1xuICBwdWJsaWMgZ2V0QmVhdFB1bHNlKGVsYXBzZWQ6IG51bWJlcik6IG51bWJlciB7XG4gICAgY29uc3QgYnBtID0gMTIwO1xuICAgIGNvbnN0IGJlYXRzUGVyU2VjID0gYnBtIC8gNjA7XG4gICAgY29uc3QgdCA9XG4gICAgICB0aGlzLmJnbUVsICYmXG4gICAgICAhdGhpcy5iZ21FbC5wYXVzZWQgJiZcbiAgICAgIE51bWJlci5pc0Zpbml0ZSh0aGlzLmJnbUVsLmN1cnJlbnRUaW1lKSAmJlxuICAgICAgdGhpcy5iZ21FbC5jdXJyZW50VGltZSA+IDBcbiAgICAgICAgPyB0aGlzLmJnbUVsLmN1cnJlbnRUaW1lXG4gICAgICAgIDogZWxhcHNlZDtcbiAgICBjb25zdCBwaGFzZSA9ICh0ICogYmVhdHNQZXJTZWMpICUgMTtcbiAgICByZXR1cm4gTWF0aC5wb3coMSAtIHBoYXNlLCAyLjIpO1xuICB9XG5cbiAgcHVibGljIHBsYXlOZXdSZWNvcmQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5LCAxMDQ2LjUsIDEzMTguNTFdO1xuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbikgcmV0dXJuO1xuICAgICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gaSAlIDIgPT09IDAgPyAndHJpYW5nbGUnIDogJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cgKyBpICogMC4wNTUpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIG5vdyArIGkgKiAwLjA1NSk7XG4gICAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaSAqIDAuMDU1ICsgMC40Mik7XG4gICAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgICBvc2Muc3RhcnQobm93ICsgaSAqIDAuMDU1KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIGkgKiAwLjA1NSArIDAuNDUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlGb2N1c1N0YXJ0KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg1MjAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDExNSwgbm93ICsgMC4zNik7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMiwgbm93KTtcbiAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC40Mik7XG4gICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuNDQpO1xuXG4gICAgY29uc3Qgc2hpbW1lciA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBzZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBzaGltbWVyLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIHNoaW1tZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDg4MCwgbm93KTtcbiAgICBzaGltbWVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDQ0MCwgbm93ICsgMC4zMik7XG4gICAgc2cuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjA4LCBub3cpO1xuICAgIHNnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4zNCk7XG4gICAgc2hpbW1lci5jb25uZWN0KHNnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgc2hpbW1lci5zdGFydChub3cpO1xuICAgIHNoaW1tZXIuc3RvcChub3cgKyAwLjM2KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Rm9jdXNFbmQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNDYwLCBub3cgKyAwLjIpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjExLCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjIyKTtcbiAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4yNCk7XG4gIH1cblxuICBwdWJsaWMgcGxheU1hZ25ldFN0YXJ0KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcHMgPSB0aGlzLmdldFBpdGNoU2NhbGUoKTtcbiAgICBbNTIzLjI1LCA2NTkuMjUsIDc4My45OSwgMTA0Ni41XS5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEgKiBwcywgbm93ICsgaSAqIDAuMDQ1KTtcbiAgICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEzLCBub3cgKyBpICogMC4wNDUpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGkgKiAwLjA0NSArIDAuMjgpO1xuICAgICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIGkgKiAwLjA0NSk7XG4gICAgICBvc2Muc3RvcChub3cgKyBpICogMC4wNDUgKyAwLjMpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlXaW5nT3JiKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcHMgPSB0aGlzLmdldFBpdGNoU2NhbGUoKTtcbiAgICBbNTg3LjMzLCA4ODAsIDExNzQuNjYsIDE0NzkuOThdLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbikgcmV0dXJuO1xuICAgICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gaSAlIDIgPT09IDAgPyAnc2luZScgOiAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogcHMsIG5vdyArIGkgKiAwLjA0KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmcmVxICogMS4wNiAqIHBzLCBub3cgKyBpICogMC4wNCArIDAuMzYpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTMsIG5vdyArIGkgKiAwLjA0KTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpICogMC4wNCArIDAuNDIpO1xuICAgICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIGkgKiAwLjA0KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIGkgKiAwLjA0ICsgMC40NCk7XG4gICAgfSk7XG4gICAgdGhpcy5wbGF5U3dlcHROb2lzZSgwLjI0LCAxNjAwICogcHMsIDM4MDAgKiBwcywgMC4wODUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlXaW5nQm9vc3QoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIGNvbnN0IGRzID0gdGhpcy5nZXREdXJTY2FsZSgpO1xuICAgIFs1MjMuMjUsIDc4My45OSwgMTA0Ni41XS5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9IGkgPT09IDAgPyAndHJpYW5nbGUnIDogJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogMC45ICogcHMsIG5vdyk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoZnJlcSAqIDEuNTUgKiBwcywgbm93ICsgMC4yOCAqIGRzKTtcbiAgICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEyLCBub3cpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMzQgKiBkcyk7XG4gICAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgICBvc2Muc3RhcnQobm93KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIDAuMzYgKiBkcyk7XG4gICAgfSk7XG4gICAgdGhpcy5wbGF5U3dlcHROb2lzZSgwLjI2ICogZHMsIDEyMDAgKiBwcywgMzIwMCAqIHBzLCAwLjEyKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5TmVhck1pc3MoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBwcyA9IHRoaXMuZ2V0UGl0Y2hTY2FsZSgpO1xuICAgIC8vIENyaXNwIGhpZ2gtc3BlZWQgRG9wcGxlciBhaXIgd2hvb3NoICsgc2hhcnAgbmVvbiBwaW5nXG4gICAgdGhpcy5wbGF5U3dlcHROb2lzZSgwLjE4LCAyODAwICogcHMsIDY4MCAqIHBzLCAwLjE0KTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDc0MCAqIHBzLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxMTgwICogcHMsIG5vdyArIDAuMTEpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjExLCBub3cpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjE0KTtcbiAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4xNSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNoYWxsZW5nZUNvbXBsZXRlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbiB8fCB0aGlzLm11dGVkKSByZXR1cm47XG4gICAgY29uc3Qgbm93ID0gdGhpcy5jdHguY3VycmVudFRpbWU7XG4gICAgLy8gQ2VsZWJyYXRvcnkgbWlkbmlnaHQgc3ludGh3YXZlIGFycGVnZ2lvIGZhbmZhcmVcbiAgICBjb25zdCBub3RlcyA9IFs1ODcuMzMsIDczOS45OSwgODgwLCAxMTc0LjY2LCAxNDc5Ljk4XTtcbiAgICBub3Rlcy5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9IGkgJSAyID09PSAwID8gJ3RyaWFuZ2xlJyA6ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgbm93ICsgaSAqIDAuMDYpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIG5vdyArIGkgKiAwLjA2KTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpICogMC4wNiArIDAuNDQpO1xuICAgICAgb3NjLmNvbm5lY3QoZykuY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIGkgKiAwLjA2KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIGkgKiAwLjA2ICsgMC40OCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUZhbGwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgY29uc3QgZmlsdGVyID0gdGhpcy5jdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg5MDAsIG5vdyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDE0MCwgbm93ICsgMC45KTtcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDI0MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNTIsIG5vdyArIDAuOTUpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjIsIG5vdyk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDEuMCk7XG4gICAgb3NjLmNvbm5lY3QoZmlsdGVyKS5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAxLjA1KTtcbiAgICB0aGlzLnBsYXlOb2lzZUJ1cnN0KDAuNjUsIDUwMCwgMC4xMik7XG4gIH1cblxuICBwcml2YXRlIHBsYXlOb2lzZUJ1cnN0KGR1cmF0aW9uOiBudW1iZXIsIGZpbHRlckZyZXE6IG51bWJlciwgdm9sdW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICBjb25zdCBzYW1wbGVSYXRlID0gdGhpcy5jdHguc2FtcGxlUmF0ZTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNhbXBsZVJhdGUgKiBkdXJhdGlvbikpO1xuICAgIGNvbnN0IGJ1ZmZlciA9IHRoaXMuY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW4sIHNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgZGF0YVtpXSA9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogKDEgLSBpIC8gbGVuKTtcbiAgICB9XG4gICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICBjb25zdCBmaWx0ZXIgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS52YWx1ZSA9IE1hdGgubWF4KDEyMCwgZmlsdGVyRnJlcSk7XG4gICAgZmlsdGVyLlEudmFsdWUgPSAwLjk7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sdW1lLCB0aGlzLmN0eC5jdXJyZW50VGltZSk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHRoaXMuY3R4LmN1cnJlbnRUaW1lICsgZHVyYXRpb24pO1xuICAgIHNyYy5jb25uZWN0KGZpbHRlcikuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgc3JjLnN0YXJ0KCk7XG4gIH1cblxuICBwcml2YXRlIHBsYXlTd2VwdE5vaXNlKFxuICAgIGR1cmF0aW9uOiBudW1iZXIsXG4gICAgc3RhcnRGcmVxOiBudW1iZXIsXG4gICAgZW5kRnJlcTogbnVtYmVyLFxuICAgIHZvbHVtZTogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbikgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IHNhbXBsZVJhdGUgPSB0aGlzLmN0eC5zYW1wbGVSYXRlO1xuICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3Ioc2FtcGxlUmF0ZSAqIGR1cmF0aW9uKSk7XG4gICAgY29uc3QgYnVmZmVyID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgc2FtcGxlUmF0ZSk7XG4gICAgY29uc3QgZGF0YSA9IGJ1ZmZlci5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIGxlbjtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIE1hdGguc2luKE1hdGgubWluKDEsIHQgKiA4KSAqIChNYXRoLlBJICogMC41KSkgKiAoMSAtIHQpO1xuICAgIH1cbiAgICBjb25zdCBzcmMgPSB0aGlzLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gYnVmZmVyO1xuICAgIGNvbnN0IGZpbHRlciA9IHRoaXMuY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKE1hdGgubWF4KDEyMCwgc3RhcnRGcmVxKSwgbm93KTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoTWF0aC5tYXgoMTIwLCBlbmRGcmVxKSwgbm93ICsgZHVyYXRpb24pO1xuICAgIGZpbHRlci5RLnZhbHVlID0gMS4xO1xuICAgIGNvbnN0IGcgPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKHZvbHVtZSwgbm93KTtcbiAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgZHVyYXRpb24pO1xuICAgIHNyYy5jb25uZWN0KGZpbHRlcikuY29ubmVjdChnKS5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgc3JjLnN0YXJ0KG5vdyk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mYWxsYmFja1RpbWVyICE9PSBudWxsKSB7XG4gICAgICBjbGVhckludGVydmFsKHRoaXMuZmFsbGJhY2tUaW1lcik7XG4gICAgICB0aGlzLmZhbGxiYWNrVGltZXIgPSBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy5yYWluU3JjKSB7XG4gICAgICB0cnkge1xuICAgICAgICB0aGlzLnJhaW5TcmMuc3RvcCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgICAgdGhpcy5yYWluU3JjID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMuYmdtRWwpIHtcbiAgICAgIHRoaXMuYmdtRWwucGF1c2UoKTtcbiAgICAgIHRoaXMuYmdtRWwgPSBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy5jdHgpIHtcbiAgICAgIHRoaXMuY3R4LmNsb3NlKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgdGhpcy5jdHggPSBudWxsO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IGlzQ29hcnNlUG9pbnRlciB9IGZyb20gJy4uL3BsYXRmb3JtJztcblxuZXhwb3J0IGludGVyZmFjZSBJbnB1dFN0YXRlIHtcbiAgc3RlZXI6IG51bWJlcjsgICAgICAgICAgICAvLyAtMSAobGVmdCkgdG8gKzEgKHJpZ2h0KVxuICB0dXJuTGVmdFByZXNzZWQ6IGJvb2xlYW47IC8vIGVkZ2UtdHJpZ2dlcmVkIEEgLyBMZWZ0IC8gc3dpcGUgbGVmdFxuICB0dXJuUmlnaHRQcmVzc2VkOiBib29sZWFuOy8vIGVkZ2UtdHJpZ2dlcmVkIEQgLyBSaWdodCAvIHN3aXBlIHJpZ2h0XG4gIGp1bXBQcmVzc2VkOiBib29sZWFuOyAgICAgLy8gZWRnZS10cmlnZ2VyZWRcbiAganVtcEhlbGQ6IGJvb2xlYW47ICAgICAgICAvLyBoZWxkIGZvciBtaWQtYWlyIGdsaWRlIHdoZW4gV2luZyBPcmIgaXMgYWN0aXZlXG4gIHNsaWRlUHJlc3NlZDogYm9vbGVhbjsgICAgLy8gZWRnZS10cmlnZ2VyZWRcbiAgc2xpZGVIZWxkOiBib29sZWFuO1xuICBmb2N1c1ByZXNzZWQ6IGJvb2xlYW47ICAgIC8vIFEgLSBUaW1lLVNsb3cgKE9kYWsgTW9kdSB0b2dnbGUpXG4gIG1hZ25ldFByZXNzZWQ6IGJvb2xlYW47ICAgLy8gRSAtIFN0YXIgTWFnbmV0IChZXHUwMTMxbGRcdTAxMzF6IE1cdTAxMzFrbmF0XHUwMTMxc1x1MDEzMSlcbn1cblxuY29uc3QgU1dJUEVfVkVSVElDQUxfVEhSRVNIT0xEID0gMjA7XG5jb25zdCBTV0lQRV9IT1JJWk9OVEFMX1RIUkVTSE9MRCA9IDE4O1xuY29uc3QgU1dJUEVfVFVSTl9USFJFU0hPTEQgPSAyNjtcbmNvbnN0IFRBUF9NQVhfRFVSQVRJT05fTVMgPSAyNjA7XG5cbmV4cG9ydCBjbGFzcyBJbnB1dENvbnRyb2xsZXIge1xuICBwcml2YXRlIGtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBqdW1wUXVldWVkID0gZmFsc2U7XG4gIHByaXZhdGUgc2xpZGVRdWV1ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBmb2N1c1F1ZXVlZCA9IGZhbHNlO1xuICBwcml2YXRlIG1hZ25ldFF1ZXVlZCA9IGZhbHNlO1xuICBwcml2YXRlIHR1cm5MZWZ0UXVldWVkID0gZmFsc2U7XG4gIHByaXZhdGUgdHVyblJpZ2h0UXVldWVkID0gZmFsc2U7XG5cbiAgLy8gVG91Y2ggZ2VzdHVyZSBzdGF0ZSAodHJhY2tlZCBwZXIgYWN0aXZlIGZpbmdlciBJRCBmb3IgbXVsdGktdG91Y2ggc2FmZXR5KVxuICBwcml2YXRlIGFjdGl2ZVRvdWNoSWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRvdWNoU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSB0b3VjaFN0YXJ0WSA9IDA7XG4gIHByaXZhdGUgdG91Y2hTdGFydFRpbWUgPSAwO1xuICBwcml2YXRlIHRvdWNoQWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgdG91Y2hNb3ZlZCA9IGZhbHNlO1xuICBwcml2YXRlIHRvdWNoVmVydGljYWxGaXJlZCA9IGZhbHNlO1xuICBwcml2YXRlIHRvdWNoSG9sZGluZ0p1bXAgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b3VjaEhvbGRpbmdTbGlkZSA9IGZhbHNlO1xuICBwcml2YXRlIHRvdWNoU3dpcGVUdXJuRGlyOiAtMSB8IDAgfCAxID0gMDtcbiAgcHJpdmF0ZSB0b3VjaFN0ZWVyID0gMDtcbiAgcHJpdmF0ZSB0b3VjaFN0ZWVyVGltZXIgPSAwO1xuXG4gIHByaXZhdGUgdG91Y2hNb2RlID0gaXNDb2Fyc2VQb2ludGVyKCk7XG5cbiAgcHJpdmF0ZSBwcmV2R3BKdW1wID0gZmFsc2U7XG4gIHByaXZhdGUgcHJldkdwU2xpZGUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwcmV2R3BGb2N1cyA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZHcE1hZ25ldCA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZHcExlZnQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwcmV2R3BSaWdodCA9IGZhbHNlO1xuICBwcml2YXRlIG9uQW55QWN0aW9uPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbklucHV0TW9kZUNoYW5nZT86IChpc1RvdWNoOiBib29sZWFuKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgaGFuZGxlS2V5RG93bjogKGU6IEtleWJvYXJkRXZlbnQpID0+IHZvaWQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgaGFuZGxlS2V5VXA6IChlOiBLZXlib2FyZEV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIHJlYWRvbmx5IGhhbmRsZVRvdWNoU3RhcnQ6IChlOiBUb3VjaEV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIHJlYWRvbmx5IGhhbmRsZVRvdWNoTW92ZTogKGU6IFRvdWNoRXZlbnQpID0+IHZvaWQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgaGFuZGxlVG91Y2hFbmQ6IChlOiBUb3VjaEV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIHJlYWRvbmx5IGhhbmRsZVRvdWNoQ2FuY2VsOiAoZTogVG91Y2hFdmVudCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSByZWFkb25seSBoYW5kbGVXaW5kb3dUb3VjaERldGVjdDogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIHJlYWRvbmx5IGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsXG4gICAgb25BbnlBY3Rpb24/OiAoKSA9PiB2b2lkLFxuICAgIG9uSW5wdXRNb2RlQ2hhbmdlPzogKGlzVG91Y2g6IGJvb2xlYW4pID0+IHZvaWRcbiAgKSB7XG4gICAgdGhpcy5vbkFueUFjdGlvbiA9IG9uQW55QWN0aW9uO1xuICAgIHRoaXMub25JbnB1dE1vZGVDaGFuZ2UgPSBvbklucHV0TW9kZUNoYW5nZTtcblxuICAgIHRoaXMuaGFuZGxlV2luZG93VG91Y2hEZXRlY3QgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNldFRvdWNoTW9kZSh0cnVlKTtcbiAgICB9O1xuXG4gICAgdGhpcy5oYW5kbGVLZXlEb3duID0gKGU6IEtleWJvYXJkRXZlbnQpID0+IHtcbiAgICAgIGlmIChbJ0Fycm93TGVmdCcsICdBcnJvd1JpZ2h0JywgJ0Fycm93VXAnLCAnQXJyb3dEb3duJywgJ1NwYWNlJ10uaW5jbHVkZXMoZS5jb2RlKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9XG4gICAgICBpZiAoXG4gICAgICAgIFtcbiAgICAgICAgICAnQXJyb3dMZWZ0JyxcbiAgICAgICAgICAnQXJyb3dSaWdodCcsXG4gICAgICAgICAgJ0Fycm93VXAnLFxuICAgICAgICAgICdBcnJvd0Rvd24nLFxuICAgICAgICAgICdLZXlBJyxcbiAgICAgICAgICAnS2V5RCcsXG4gICAgICAgICAgJ0tleVcnLFxuICAgICAgICAgICdLZXlTJyxcbiAgICAgICAgICAnU3BhY2UnLFxuICAgICAgICAgICdLZXlRJyxcbiAgICAgICAgICAnS2V5RScsXG4gICAgICAgIF0uaW5jbHVkZXMoZS5jb2RlKVxuICAgICAgKSB7XG4gICAgICAgIHRoaXMuc2V0VG91Y2hNb2RlKGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIGlmICghdGhpcy5rZXlzLmhhcyhlLmNvZGUpKSB7XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdBcnJvd0xlZnQnIHx8IGUuY29kZSA9PT0gJ0tleUEnKSB7XG4gICAgICAgICAgdGhpcy50dXJuTGVmdFF1ZXVlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5vbkFueUFjdGlvbj8uKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGUuY29kZSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUuY29kZSA9PT0gJ0tleUQnKSB7XG4gICAgICAgICAgdGhpcy50dXJuUmlnaHRRdWV1ZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMub25BbnlBY3Rpb24/LigpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnQXJyb3dVcCcgfHwgZS5jb2RlID09PSAnS2V5VycpIHtcbiAgICAgICAgICB0aGlzLmp1bXBRdWV1ZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMub25BbnlBY3Rpb24/LigpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdBcnJvd0Rvd24nIHx8IGUuY29kZSA9PT0gJ0tleVMnIHx8IGUuY29kZSA9PT0gJ1NoaWZ0TGVmdCcgfHwgZS5jb2RlID09PSAnS2V5QycpIHtcbiAgICAgICAgICB0aGlzLnNsaWRlUXVldWVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLm9uQW55QWN0aW9uPy4oKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZS5jb2RlID09PSAnS2V5UScpIHtcbiAgICAgICAgICB0aGlzLmZvY3VzUXVldWVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLm9uQW55QWN0aW9uPy4oKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZS5jb2RlID09PSAnS2V5RScpIHtcbiAgICAgICAgICB0aGlzLm1hZ25ldFF1ZXVlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5vbkFueUFjdGlvbj8uKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMua2V5cy5hZGQoZS5jb2RlKTtcbiAgICB9O1xuXG4gICAgdGhpcy5oYW5kbGVLZXlVcCA9IChlOiBLZXlib2FyZEV2ZW50KSA9PiB7XG4gICAgICB0aGlzLmtleXMuZGVsZXRlKGUuY29kZSk7XG4gICAgfTtcblxuICAgIHRoaXMuaGFuZGxlVG91Y2hTdGFydCA9IChlOiBUb3VjaEV2ZW50KSA9PiB7XG4gICAgICBpZiAoZS5jYW5jZWxhYmxlKSBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB0aGlzLnNldFRvdWNoTW9kZSh0cnVlKTtcbiAgICAgIHRoaXMub25BbnlBY3Rpb24/LigpO1xuXG4gICAgICBpZiAodGhpcy5hY3RpdmVUb3VjaElkICE9PSBudWxsIHx8IGUuY2hhbmdlZFRvdWNoZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgICBjb25zdCB0ID0gZS5jaGFuZ2VkVG91Y2hlc1swXTtcbiAgICAgIHRoaXMuYWN0aXZlVG91Y2hJZCA9IHQuaWRlbnRpZmllcjtcbiAgICAgIHRoaXMudG91Y2hTdGFydFggPSB0LmNsaWVudFg7XG4gICAgICB0aGlzLnRvdWNoU3RhcnRZID0gdC5jbGllbnRZO1xuICAgICAgdGhpcy50b3VjaFN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgICAgdGhpcy50b3VjaEFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnRvdWNoTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMudG91Y2hWZXJ0aWNhbEZpcmVkID0gZmFsc2U7XG4gICAgICB0aGlzLnRvdWNoSG9sZGluZ0p1bXAgPSBmYWxzZTtcbiAgICAgIHRoaXMudG91Y2hIb2xkaW5nU2xpZGUgPSBmYWxzZTtcbiAgICAgIHRoaXMudG91Y2hTd2lwZVR1cm5EaXIgPSAwO1xuICAgIH07XG5cbiAgICB0aGlzLmhhbmRsZVRvdWNoTW92ZSA9IChlOiBUb3VjaEV2ZW50KSA9PiB7XG4gICAgICBpZiAoZS5jYW5jZWxhYmxlKSBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBpZiAoIXRoaXMudG91Y2hBY3RpdmUgfHwgdGhpcy5hY3RpdmVUb3VjaElkID09PSBudWxsKSByZXR1cm47XG4gICAgICBjb25zdCB0ID0gdGhpcy5maW5kVG91Y2hCeUlkKGUudG91Y2hlcywgdGhpcy5hY3RpdmVUb3VjaElkKTtcbiAgICAgIGlmICghdCkgcmV0dXJuO1xuXG4gICAgICBjb25zdCBkeCA9IHQuY2xpZW50WCAtIHRoaXMudG91Y2hTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHQuY2xpZW50WSAtIHRoaXMudG91Y2hTdGFydFk7XG4gICAgICBjb25zdCBhYnNEeCA9IE1hdGguYWJzKGR4KTtcbiAgICAgIGNvbnN0IGFic0R5ID0gTWF0aC5hYnMoZHkpO1xuXG4gICAgICAvLyBWZXJ0aWNhbCBzd2lwZSAoVXAgPSBKdW1wL0Rhc2ggKyBvcHRpb25hbCBob2xkLXRvLWdsaWRlLCBEb3duID0gSW5zdGFudCBTbGlkZSAvIEZhc3QtRmFsbClcbiAgICAgIGlmICghdGhpcy50b3VjaFZlcnRpY2FsRmlyZWQgJiYgYWJzRHkgPj0gU1dJUEVfVkVSVElDQUxfVEhSRVNIT0xEICYmIGFic0R5ID4gYWJzRHggKiAxLjA1KSB7XG4gICAgICAgIHRoaXMudG91Y2hNb3ZlZCA9IHRydWU7XG4gICAgICAgIHRoaXMudG91Y2hWZXJ0aWNhbEZpcmVkID0gdHJ1ZTtcbiAgICAgICAgaWYgKGR5IDwgMCkge1xuICAgICAgICAgIHRoaXMuanVtcFF1ZXVlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy50b3VjaEhvbGRpbmdKdW1wID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLnRvdWNoSG9sZGluZ1NsaWRlID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zbGlkZVF1ZXVlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy50b3VjaEhvbGRpbmdTbGlkZSA9IHRydWU7XG4gICAgICAgICAgdGhpcy50b3VjaEhvbGRpbmdKdW1wID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBIb3Jpem9udGFsIHN3aXBlIC8gZHJhZyAoTGVmdCAvIFJpZ2h0IGxhbmUgc3dpdGNoaW5nICYgOTBcdTAwQjAgdHVybiBjYXJ2aW5nKVxuICAgICAgaWYgKGFic0R4ID49IFNXSVBFX0hPUklaT05UQUxfVEhSRVNIT0xEICYmIGFic0R4ID49IGFic0R5ICogMC44NSkge1xuICAgICAgICB0aGlzLnRvdWNoTW92ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnRvdWNoU3RlZXIgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgZHggLyA1OCkpO1xuICAgICAgICB0aGlzLnRvdWNoU3RlZXJUaW1lciA9IDAuMjQ7XG5cbiAgICAgICAgaWYgKGFic0R4ID49IFNXSVBFX1RVUk5fVEhSRVNIT0xEKSB7XG4gICAgICAgICAgY29uc3QgZGlyOiAtMSB8IDEgPSBkeCA8IDAgPyAtMSA6IDE7XG4gICAgICAgICAgaWYgKHRoaXMudG91Y2hTd2lwZVR1cm5EaXIgIT09IGRpcikge1xuICAgICAgICAgICAgdGhpcy50b3VjaFN3aXBlVHVybkRpciA9IGRpcjtcbiAgICAgICAgICAgIGlmIChkaXIgPCAwKSB0aGlzLnR1cm5MZWZ0UXVldWVkID0gdHJ1ZTtcbiAgICAgICAgICAgIGVsc2UgdGhpcy50dXJuUmlnaHRRdWV1ZWQgPSB0cnVlO1xuICAgICAgICAgICAgLy8gUmUtYW5jaG9yIGhvcml6b250YWwgc3RhcnQgc28gcGxheWVyIGNhbiBxdWlja2x5IGZsaWNrIHRoZSBvcHBvc2l0ZSB3YXkgaWYgbmVlZGVkXG4gICAgICAgICAgICB0aGlzLnRvdWNoU3RhcnRYID0gdC5jbGllbnRYO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH07XG5cbiAgICB0aGlzLmhhbmRsZVRvdWNoRW5kID0gKGU6IFRvdWNoRXZlbnQpID0+IHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZVRvdWNoSWQgPT09IG51bGwpIHJldHVybjtcbiAgICAgIGNvbnN0IGVuZGVkID0gdGhpcy5maW5kVG91Y2hCeUlkKGUuY2hhbmdlZFRvdWNoZXMsIHRoaXMuYWN0aXZlVG91Y2hJZCk7XG4gICAgICBpZiAoIWVuZGVkKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IGVsYXBzZWRNcyA9IHBlcmZvcm1hbmNlLm5vdygpIC0gdGhpcy50b3VjaFN0YXJ0VGltZTtcbiAgICAgIC8vIENyaXNwIHRhcCB0cmlnZ2VycyBKdW1wIC8gRG91YmxlLUp1bXAgRGFzaCAvIFdpbmcgT3JiIERhc2guXG4gICAgICAvLyBIb2xkaW5nIGxvbmdlciAoZS5nLiBhaXJib3JuZSBnbGlkZSkgcmVsZWFzZXMgY2xlYW5seSB3aXRob3V0IHRyaWdnZXJpbmcgYW4gYWNjaWRlbnRhbCBleHRyYSBkYXNoLlxuICAgICAgaWYgKHRoaXMudG91Y2hBY3RpdmUgJiYgIXRoaXMudG91Y2hNb3ZlZCAmJiBlbGFwc2VkTXMgPCBUQVBfTUFYX0RVUkFUSU9OX01TKSB7XG4gICAgICAgIHRoaXMuanVtcFF1ZXVlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICB0aGlzLnJlc2V0VG91Y2hTdGF0ZSgpO1xuICAgIH07XG5cbiAgICB0aGlzLmhhbmRsZVRvdWNoQ2FuY2VsID0gKGU6IFRvdWNoRXZlbnQpID0+IHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZVRvdWNoSWQgPT09IG51bGwpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLmZpbmRUb3VjaEJ5SWQoZS5jaGFuZ2VkVG91Y2hlcywgdGhpcy5hY3RpdmVUb3VjaElkKSkge1xuICAgICAgICB0aGlzLnJlc2V0VG91Y2hTdGF0ZSgpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHRoaXMuaGFuZGxlS2V5RG93biwgeyBwYXNzaXZlOiBmYWxzZSB9KTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVVwKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHRoaXMuaGFuZGxlV2luZG93VG91Y2hEZXRlY3QsIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0JywgdGhpcy5oYW5kbGVUb3VjaFN0YXJ0LCB7IHBhc3NpdmU6IGZhbHNlIH0pO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNobW92ZScsIHRoaXMuaGFuZGxlVG91Y2hNb3ZlLCB7IHBhc3NpdmU6IGZhbHNlIH0pO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgdGhpcy5oYW5kbGVUb3VjaEVuZCwgeyBwYXNzaXZlOiB0cnVlIH0pO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoY2FuY2VsJywgdGhpcy5oYW5kbGVUb3VjaENhbmNlbCwgeyBwYXNzaXZlOiB0cnVlIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kVG91Y2hCeUlkKGxpc3Q6IFRvdWNoTGlzdCwgaWQ6IG51bWJlcik6IFRvdWNoIHwgbnVsbCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdFtpXS5pZGVudGlmaWVyID09PSBpZCkgcmV0dXJuIGxpc3RbaV07XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldFRvdWNoU3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVUb3VjaElkID0gbnVsbDtcbiAgICB0aGlzLnRvdWNoQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50b3VjaE1vdmVkID0gZmFsc2U7XG4gICAgdGhpcy50b3VjaFZlcnRpY2FsRmlyZWQgPSBmYWxzZTtcbiAgICB0aGlzLnRvdWNoSG9sZGluZ0p1bXAgPSBmYWxzZTtcbiAgICB0aGlzLnRvdWNoSG9sZGluZ1NsaWRlID0gZmFsc2U7XG4gICAgdGhpcy50b3VjaFN3aXBlVHVybkRpciA9IDA7XG4gIH1cblxuICBwcml2YXRlIHNldFRvdWNoTW9kZShpc1RvdWNoOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudG91Y2hNb2RlID09PSBpc1RvdWNoKSByZXR1cm47XG4gICAgdGhpcy50b3VjaE1vZGUgPSBpc1RvdWNoO1xuICAgIHRoaXMub25JbnB1dE1vZGVDaGFuZ2U/Lihpc1RvdWNoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc1RvdWNoTW9kZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy50b3VjaE1vZGU7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckZvY3VzKCk6IHZvaWQge1xuICAgIHRoaXMuZm9jdXNRdWV1ZWQgPSB0cnVlO1xuICAgIHRoaXMub25BbnlBY3Rpb24/LigpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJNYWduZXQoKTogdm9pZCB7XG4gICAgdGhpcy5tYWduZXRRdWV1ZWQgPSB0cnVlO1xuICAgIHRoaXMub25BbnlBY3Rpb24/LigpO1xuICB9XG5cbiAgcHVibGljIHBvbGwoZHQ6IG51bWJlcik6IElucHV0U3RhdGUge1xuICAgIGxldCBzdGVlciA9IDA7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0Fycm93TGVmdCcpIHx8IHRoaXMua2V5cy5oYXMoJ0tleUEnKSkgc3RlZXIgLT0gMTtcbiAgICBpZiAodGhpcy5rZXlzLmhhcygnQXJyb3dSaWdodCcpIHx8IHRoaXMua2V5cy5oYXMoJ0tleUQnKSkgc3RlZXIgKz0gMTtcblxuICAgIGlmICh0aGlzLnRvdWNoU3RlZXJUaW1lciA+IDApIHtcbiAgICAgIHRoaXMudG91Y2hTdGVlclRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy50b3VjaFN0ZWVyVGltZXIgLSBkdCk7XG4gICAgICBpZiAoc3RlZXIgPT09IDApIHN0ZWVyID0gdGhpcy50b3VjaFN0ZWVyO1xuICAgIH1cblxuICAgIGxldCBqdW1wSGVsZCA9XG4gICAgICB0aGlzLmtleXMuaGFzKCdTcGFjZScpIHx8XG4gICAgICB0aGlzLmtleXMuaGFzKCdBcnJvd1VwJykgfHxcbiAgICAgIHRoaXMua2V5cy5oYXMoJ0tleVcnKSB8fFxuICAgICAgKHRoaXMudG91Y2hBY3RpdmUgJiYgKCF0aGlzLnRvdWNoTW92ZWQgfHwgdGhpcy50b3VjaEhvbGRpbmdKdW1wKSk7XG5cbiAgICBsZXQgc2xpZGVIZWxkID1cbiAgICAgIHRoaXMua2V5cy5oYXMoJ0Fycm93RG93bicpIHx8XG4gICAgICB0aGlzLmtleXMuaGFzKCdLZXlTJykgfHxcbiAgICAgIHRoaXMua2V5cy5oYXMoJ1NoaWZ0TGVmdCcpIHx8XG4gICAgICB0aGlzLmtleXMuaGFzKCdLZXlDJykgfHxcbiAgICAgICh0aGlzLnRvdWNoQWN0aXZlICYmIHRoaXMudG91Y2hIb2xkaW5nU2xpZGUpO1xuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgICAgZm9yIChjb25zdCBwYWQgb2YgcGFkcykge1xuICAgICAgICBpZiAoIXBhZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGF4aXNYID0gcGFkLmF4ZXNbMF0gPz8gMDtcbiAgICAgICAgaWYgKE1hdGguYWJzKGF4aXNYKSA+IDAuMikge1xuICAgICAgICAgIHN0ZWVyID0gTWF0aC5tYXgoLTEsIE1hdGgubWluKDEsIGF4aXNYKSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHBhZC5idXR0b25zWzE0XT8ucHJlc3NlZCkgc3RlZXIgPSAtMTtcbiAgICAgICAgaWYgKHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZCkgc3RlZXIgPSAxO1xuXG4gICAgICAgIGNvbnN0IGdwTGVmdCA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkIHx8IGF4aXNYIDwgLTAuNTUpO1xuICAgICAgICBjb25zdCBncFJpZ2h0ID0gQm9vbGVhbihwYWQuYnV0dG9uc1sxNV0/LnByZXNzZWQgfHwgYXhpc1ggPiAwLjU1KTtcbiAgICAgICAgY29uc3QgZ3BKdW1wID0gQm9vbGVhbihwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1sxMl0/LnByZXNzZWQpO1xuICAgICAgICBjb25zdCBncFNsaWRlID0gQm9vbGVhbihwYWQuYnV0dG9uc1sxXT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1sxM10/LnByZXNzZWQpO1xuICAgICAgICBjb25zdCBncEZvY3VzID0gQm9vbGVhbihwYWQuYnV0dG9uc1s0XT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1syXT8ucHJlc3NlZCk7XG4gICAgICAgIGNvbnN0IGdwTWFnbmV0ID0gQm9vbGVhbihwYWQuYnV0dG9uc1s1XT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1szXT8ucHJlc3NlZCk7XG4gICAgICAgIGlmIChncExlZnQgJiYgIXRoaXMucHJldkdwTGVmdCkgdGhpcy50dXJuTGVmdFF1ZXVlZCA9IHRydWU7XG4gICAgICAgIGlmIChncFJpZ2h0ICYmICF0aGlzLnByZXZHcFJpZ2h0KSB0aGlzLnR1cm5SaWdodFF1ZXVlZCA9IHRydWU7XG4gICAgICAgIGlmIChncEp1bXAgJiYgIXRoaXMucHJldkdwSnVtcCkgdGhpcy5qdW1wUXVldWVkID0gdHJ1ZTtcbiAgICAgICAgaWYgKGdwU2xpZGUgJiYgIXRoaXMucHJldkdwU2xpZGUpIHRoaXMuc2xpZGVRdWV1ZWQgPSB0cnVlO1xuICAgICAgICBpZiAoZ3BGb2N1cyAmJiAhdGhpcy5wcmV2R3BGb2N1cykgdGhpcy5mb2N1c1F1ZXVlZCA9IHRydWU7XG4gICAgICAgIGlmIChncE1hZ25ldCAmJiAhdGhpcy5wcmV2R3BNYWduZXQpIHRoaXMubWFnbmV0UXVldWVkID0gdHJ1ZTtcbiAgICAgICAgaWYgKGdwSnVtcCkganVtcEhlbGQgPSB0cnVlO1xuICAgICAgICBpZiAoZ3BTbGlkZSkgc2xpZGVIZWxkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5wcmV2R3BMZWZ0ID0gZ3BMZWZ0O1xuICAgICAgICB0aGlzLnByZXZHcFJpZ2h0ID0gZ3BSaWdodDtcbiAgICAgICAgdGhpcy5wcmV2R3BKdW1wID0gZ3BKdW1wO1xuICAgICAgICB0aGlzLnByZXZHcFNsaWRlID0gZ3BTbGlkZTtcbiAgICAgICAgdGhpcy5wcmV2R3BGb2N1cyA9IGdwRm9jdXM7XG4gICAgICAgIHRoaXMucHJldkdwTWFnbmV0ID0gZ3BNYWduZXQ7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGdhbWVwYWQgZXJyb3JzXG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdGU6IElucHV0U3RhdGUgPSB7XG4gICAgICBzdGVlcixcbiAgICAgIHR1cm5MZWZ0UHJlc3NlZDogdGhpcy50dXJuTGVmdFF1ZXVlZCxcbiAgICAgIHR1cm5SaWdodFByZXNzZWQ6IHRoaXMudHVyblJpZ2h0UXVldWVkLFxuICAgICAganVtcFByZXNzZWQ6IHRoaXMuanVtcFF1ZXVlZCxcbiAgICAgIGp1bXBIZWxkLFxuICAgICAgc2xpZGVQcmVzc2VkOiB0aGlzLnNsaWRlUXVldWVkLFxuICAgICAgc2xpZGVIZWxkLFxuICAgICAgZm9jdXNQcmVzc2VkOiB0aGlzLmZvY3VzUXVldWVkLFxuICAgICAgbWFnbmV0UHJlc3NlZDogdGhpcy5tYWduZXRRdWV1ZWQsXG4gICAgfTtcbiAgICB0aGlzLmp1bXBRdWV1ZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNsaWRlUXVldWVkID0gZmFsc2U7XG4gICAgdGhpcy5mb2N1c1F1ZXVlZCA9IGZhbHNlO1xuICAgIHRoaXMubWFnbmV0UXVldWVkID0gZmFsc2U7XG4gICAgdGhpcy50dXJuTGVmdFF1ZXVlZCA9IGZhbHNlO1xuICAgIHRoaXMudHVyblJpZ2h0UXVldWVkID0gZmFsc2U7XG4gICAgcmV0dXJuIHN0YXRlO1xuICB9XG5cbiAgcHVibGljIGNsZWFyUXVldWVkKCk6IHZvaWQge1xuICAgIHRoaXMuanVtcFF1ZXVlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2xpZGVRdWV1ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmZvY3VzUXVldWVkID0gZmFsc2U7XG4gICAgdGhpcy5tYWduZXRRdWV1ZWQgPSBmYWxzZTtcbiAgICB0aGlzLnR1cm5MZWZ0UXVldWVkID0gZmFsc2U7XG4gICAgdGhpcy50dXJuUmlnaHRRdWV1ZWQgPSBmYWxzZTtcbiAgICB0aGlzLnRvdWNoU3RlZXIgPSAwO1xuICAgIHRoaXMudG91Y2hTdGVlclRpbWVyID0gMDtcbiAgICB0aGlzLnJlc2V0VG91Y2hTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLmhhbmRsZUtleURvd24pO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIHRoaXMuaGFuZGxlS2V5VXApO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0JywgdGhpcy5oYW5kbGVXaW5kb3dUb3VjaERldGVjdCk7XG4gICAgdGhpcy5jYW52YXMucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHRoaXMuaGFuZGxlVG91Y2hTdGFydCk7XG4gICAgdGhpcy5jYW52YXMucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2htb3ZlJywgdGhpcy5oYW5kbGVUb3VjaE1vdmUpO1xuICAgIHRoaXMuY2FudmFzLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgdGhpcy5oYW5kbGVUb3VjaEVuZCk7XG4gICAgdGhpcy5jYW52YXMucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hjYW5jZWwnLCB0aGlzLmhhbmRsZVRvdWNoQ2FuY2VsKTtcbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB0eXBlIHsgV2VhdGhlclBoYXNlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgRElTVFJJQ1RTLCB0eXBlIERpc3RyaWN0VGhlbWUgfSBmcm9tICcuL2Rpc3RyaWN0cyc7XG5cbmNvbnN0IFdFQVRIRVJfU0VRVUVOQ0U6IHsgcGhhc2U6IFdlYXRoZXJQaGFzZTsgaW50ZW5zaXR5OiBudW1iZXI7IGR1cmF0aW9uOiBudW1iZXIgfVtdID0gW1xuICB7IHBoYXNlOiAnZHJpenpsZScsIGludGVuc2l0eTogMC4yOCwgZHVyYXRpb246IDIwIH0sXG4gIHsgcGhhc2U6ICdzdGVhZHknLCBpbnRlbnNpdHk6IDAuNjIsIGR1cmF0aW9uOiAyNCB9LFxuICB7IHBoYXNlOiAnZG93bnBvdXInLCBpbnRlbnNpdHk6IDEuMCwgZHVyYXRpb246IDI2IH0sXG4gIHsgcGhhc2U6ICdjbGVhcmluZycsIGludGVuc2l0eTogMC4xOCwgZHVyYXRpb246IDE4IH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIEF0bW9zcGhlcmVTdGVwUmVzdWx0IHtcbiAgcmFpbkludGVuc2l0eTogbnVtYmVyO1xuICB3ZWF0aGVyUGhhc2U6IFdlYXRoZXJQaGFzZTtcbiAgbGlnaHRuaW5nRmxhc2g6IG51bWJlcjtcbiAgdGh1bmRlckRlbGF5OiBudW1iZXIgfCBudWxsO1xuICB0aHVuZGVyU3RyZW5ndGg6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE5pZ2h0QXRtb3NwaGVyZSB7XG4gIHB1YmxpYyByZWFkb25seSBza3lHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHJlYWRvbmx5IHNjZW5lOiBUSFJFRS5TY2VuZTtcbiAgcHJpdmF0ZSByZWFkb25seSBza3lNYXQ6IFRIUkVFLlNoYWRlck1hdGVyaWFsO1xuICBwcml2YXRlIHJlYWRvbmx5IHJhaW5MaW5lczogVEhSRUUuTGluZVNlZ21lbnRzO1xuICBwcml2YXRlIHJlYWRvbmx5IHJhaW5NYXQ6IFRIUkVFLkxpbmVCYXNpY01hdGVyaWFsO1xuICBwcml2YXRlIHJlYWRvbmx5IHJhaW5Qb3NpdGlvbnM6IEZsb2F0MzJBcnJheTtcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhSYWluQ291bnQgPSAxMTAwO1xuICBwcml2YXRlIHJlYWRvbmx5IHNreWxpbmVHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHJlYWRvbmx5IG1vb25NZXNoOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIHJlYWRvbmx5IG1vb25IYWxvOiBUSFJFRS5TcHJpdGU7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3RhclBvaW50czogVEhSRUUuUG9pbnRzO1xuXG4gIC8vIER5bmFtaWMgd2VhdGhlciBzdGF0ZVxuICBwcml2YXRlIHdlYXRoZXJUaW1lID0gMTQ7IC8vIFN0YXJ0IG1pZC13YXkgaW50byBkcml6emxlIHRyYW5zaXRpb25pbmcgaW50byBzdGVhZHkgcmFpblxuICBwcml2YXRlIHdlYXRoZXJQaGFzZTogV2VhdGhlclBoYXNlID0gJ2RyaXp6bGUnO1xuICBwcml2YXRlIHJhaW5JbnRlbnNpdHkgPSAwLjQyO1xuICBwcml2YXRlIHJhaW5PdmVycmlkZTogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gTGlnaHRuaW5nIGJvbHQgJiBmbGFzaCBzdGF0ZVxuICBwcml2YXRlIHJlYWRvbmx5IGxpZ2h0bmluZ0JvbHQ6IFRIUkVFLkxpbmVTZWdtZW50cztcbiAgcHJpdmF0ZSByZWFkb25seSBsaWdodG5pbmdNYXQ6IFRIUkVFLkxpbmVCYXNpY01hdGVyaWFsO1xuICBwcml2YXRlIHJlYWRvbmx5IGxpZ2h0bmluZ1Bvc2l0aW9uczogRmxvYXQzMkFycmF5O1xuICBwcml2YXRlIHJlYWRvbmx5IGxpZ2h0bmluZ01heFNlZ21lbnRzID0gMjg7XG4gIHByaXZhdGUgbGlnaHRuaW5nQ29vbGRvd24gPSA5LjA7XG4gIHByaXZhdGUgbGlnaHRuaW5nQWdlID0gOTk7XG4gIHByaXZhdGUgbGlnaHRuaW5nRHVyYXRpb24gPSAwLjM2O1xuICBwcml2YXRlIGxpZ2h0bmluZ0ZsYXNoID0gMDtcblxuICAvLyBEaXN0cmljdCB0aGVtZSBibGVuZGluZyB0YXJnZXRzXG4gIHByaXZhdGUgdGFyZ2V0VGhlbWU6IERpc3RyaWN0VGhlbWUgPSBESVNUUklDVFMuZG93bnRvd247XG4gIHByaXZhdGUgcmVhZG9ubHkgYmFzZUJnQ29sb3IgPSBuZXcgVEhSRUUuQ29sb3IoRElTVFJJQ1RTLmRvd250b3duLmJnQ29sb3IpO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhc2VGb2dDb2xvciA9IG5ldyBUSFJFRS5Db2xvcihESVNUUklDVFMuZG93bnRvd24uZm9nQ29sb3IpO1xuICBwcml2YXRlIHJlYWRvbmx5IGZsYXNoVGludENvbG9yID0gbmV3IFRIUkVFLkNvbG9yKDB4OWVjYWZmKTtcbiAgcHJpdmF0ZSByZWFkb25seSB0bXBDb2xvciA9IG5ldyBUSFJFRS5Db2xvcigpO1xuXG4gIGNvbnN0cnVjdG9yKHNjZW5lOiBUSFJFRS5TY2VuZSwgd2luZG93VGV4dHVyZTogVEhSRUUuVGV4dHVyZSkge1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICBzY2VuZS5iYWNrZ3JvdW5kID0gbmV3IFRIUkVFLkNvbG9yKERJU1RSSUNUUy5kb3dudG93bi5iZ0NvbG9yKTtcbiAgICBzY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nRXhwMihESVNUUklDVFMuZG93bnRvd24uZm9nQ29sb3IsIERJU1RSSUNUUy5kb3dudG93bi5mb2dEZW5zaXR5KTtcblxuICAgIC8vIDEuIFNreSBEb21lIHdpdGggdmVydGljYWwgbWlkbmlnaHQgZ3JhZGllbnQgKyBkeW5hbWljIGxpZ2h0bmluZyBmbGFzaCB1bmlmb3JtXG4gICAgY29uc3Qgc2t5R2VvID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDI4MCwgMjQsIDE2KTtcbiAgICB0aGlzLnNreU1hdCA9IG5ldyBUSFJFRS5TaGFkZXJNYXRlcmlhbCh7XG4gICAgICBzaWRlOiBUSFJFRS5CYWNrU2lkZSxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgdW5pZm9ybXM6IHtcbiAgICAgICAgdG9wQ29sb3I6IHsgdmFsdWU6IG5ldyBUSFJFRS5Db2xvcihESVNUUklDVFMuZG93bnRvd24uc2t5VG9wKSB9LFxuICAgICAgICBtaWRDb2xvcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKERJU1RSSUNUUy5kb3dudG93bi5za3lNaWQpIH0sXG4gICAgICAgIGhvcml6b25Db2xvcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKERJU1RSSUNUUy5kb3dudG93bi5za3lIb3Jpem9uKSB9LFxuICAgICAgICBmbGFzaEFtb3VudDogeyB2YWx1ZTogMC4wIH0sXG4gICAgICB9LFxuICAgICAgdmVydGV4U2hhZGVyOiBgXG4gICAgICAgIHZhcnlpbmcgdmVjMyB2V29ybGRQb3M7XG4gICAgICAgIHZvaWQgbWFpbigpIHtcbiAgICAgICAgICB2ZWM0IHdwID0gbW9kZWxNYXRyaXggKiB2ZWM0KHBvc2l0aW9uLCAxLjApO1xuICAgICAgICAgIHZXb3JsZFBvcyA9IG5vcm1hbGl6ZShwb3NpdGlvbik7XG4gICAgICAgICAgZ2xfUG9zaXRpb24gPSBwcm9qZWN0aW9uTWF0cml4ICogdmlld01hdHJpeCAqIHdwO1xuICAgICAgICB9XG4gICAgICBgLFxuICAgICAgZnJhZ21lbnRTaGFkZXI6IGBcbiAgICAgICAgdW5pZm9ybSB2ZWMzIHRvcENvbG9yO1xuICAgICAgICB1bmlmb3JtIHZlYzMgbWlkQ29sb3I7XG4gICAgICAgIHVuaWZvcm0gdmVjMyBob3Jpem9uQ29sb3I7XG4gICAgICAgIHVuaWZvcm0gZmxvYXQgZmxhc2hBbW91bnQ7XG4gICAgICAgIHZhcnlpbmcgdmVjMyB2V29ybGRQb3M7XG4gICAgICAgIHZvaWQgbWFpbigpIHtcbiAgICAgICAgICBmbG9hdCBoID0gY2xhbXAodldvcmxkUG9zLnksIC0wLjIsIDEuMCk7XG4gICAgICAgICAgdmVjMyBjb2wgPSBtaXgoaG9yaXpvbkNvbG9yLCBtaWRDb2xvciwgc21vb3Roc3RlcCgtMC4wNSwgMC4zMiwgaCkpO1xuICAgICAgICAgIGNvbCA9IG1peChjb2wsIHRvcENvbG9yLCBzbW9vdGhzdGVwKDAuMjgsIDAuODUsIGgpKTtcbiAgICAgICAgICB2ZWMzIGZsYXNoQ29sID0gdmVjMygwLjc2LCAwLjg5LCAxLjApO1xuICAgICAgICAgIGNvbCA9IG1peChjb2wsIGZsYXNoQ29sLCBjbGFtcChmbGFzaEFtb3VudCAqICgwLjM1ICsgMC40NSAqIHNtb290aHN0ZXAoMC4wLCAwLjcsIGgpKSwgMC4wLCAwLjc4KSk7XG4gICAgICAgICAgZ2xfRnJhZ0NvbG9yID0gdmVjNChjb2wsIDEuMCk7XG4gICAgICAgIH1cbiAgICAgIGAsXG4gICAgfSk7XG4gICAgY29uc3Qgc2t5RG9tZSA9IG5ldyBUSFJFRS5NZXNoKHNreUdlbywgdGhpcy5za3lNYXQpO1xuICAgIHRoaXMuc2t5R3JvdXAuYWRkKHNreURvbWUpO1xuXG4gICAgLy8gMi4gVHdpbmtsaW5nIFN0YXJmaWVsZFxuICAgIGNvbnN0IHN0YXJDb3VudCA9IDQ4MDtcbiAgICBjb25zdCBzdGFyUG9zID0gbmV3IEZsb2F0MzJBcnJheShzdGFyQ291bnQgKiAzKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0YXJDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCB0aGV0YSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHBoaSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMC40NDtcbiAgICAgIGNvbnN0IHIgPSAyMTUgKyBNYXRoLnJhbmRvbSgpICogMjU7XG4gICAgICBzdGFyUG9zW2kgKiAzXSA9IE1hdGguc2luKHBoaSkgKiBNYXRoLmNvcyh0aGV0YSkgKiByO1xuICAgICAgc3RhclBvc1tpICogMyArIDFdID0gTWF0aC5jb3MocGhpKSAqIHI7XG4gICAgICBzdGFyUG9zW2kgKiAzICsgMl0gPSBNYXRoLnNpbihwaGkpICogTWF0aC5zaW4odGhldGEpICogcjtcbiAgICB9XG4gICAgY29uc3Qgc3RhckdlbyA9IG5ldyBUSFJFRS5CdWZmZXJHZW9tZXRyeSgpO1xuICAgIHN0YXJHZW8uc2V0QXR0cmlidXRlKCdwb3NpdGlvbicsIG5ldyBUSFJFRS5CdWZmZXJBdHRyaWJ1dGUoc3RhclBvcywgMykpO1xuICAgIGNvbnN0IHN0YXJNYXQgPSBuZXcgVEhSRUUuUG9pbnRzTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZDhlY2ZmLFxuICAgICAgc2l6ZTogMS40NSxcbiAgICAgIHNpemVBdHRlbnVhdGlvbjogdHJ1ZSxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC44OCxcbiAgICAgIGZvZzogZmFsc2UsXG4gICAgfSk7XG4gICAgdGhpcy5zdGFyUG9pbnRzID0gbmV3IFRIUkVFLlBvaW50cyhzdGFyR2VvLCBzdGFyTWF0KTtcbiAgICB0aGlzLnNreUdyb3VwLmFkZCh0aGlzLnN0YXJQb2ludHMpO1xuXG4gICAgLy8gMy4gR2xvd2luZyBGdWxsIE1vb25cbiAgICBjb25zdCBtb29uQ2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgbW9vbkNhbnZhcy53aWR0aCA9IDI1NjtcbiAgICBtb29uQ2FudmFzLmhlaWdodCA9IDI1NjtcbiAgICBjb25zdCBtY3R4ID0gbW9vbkNhbnZhcy5nZXRDb250ZXh0KCcyZCcpITtcbiAgICBjb25zdCBncmFkID0gbWN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgxMjgsIDEyOCwgMTIsIDEyOCwgMTI4LCAxMjQpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICcjZmZmZmZmJyk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMC43NSwgJyNkY2VlZmYnKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAnIzlmYzhmMCcpO1xuICAgIG1jdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBtY3R4LmZpbGxSZWN0KDAsIDAsIDI1NiwgMjU2KTtcbiAgICBtY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDEzMCwgMTY1LCAyMDUsIDAuMjUpJztcbiAgICBjb25zdCBjcmF0ZXJzID0gW1xuICAgICAgWzk2LCA4NiwgMjZdLFxuICAgICAgWzE1NCwgMTE4LCAzMl0sXG4gICAgICBbMTEyLCAxNjIsIDIyXSxcbiAgICAgIFsxNjYsIDc0LCAxNl0sXG4gICAgICBbODIsIDEzOCwgMThdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbY3gsIGN5LCBjcl0gb2YgY3JhdGVycykge1xuICAgICAgbWN0eC5iZWdpblBhdGgoKTtcbiAgICAgIG1jdHguYXJjKGN4LCBjeSwgY3IsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIG1jdHguZmlsbCgpO1xuICAgIH1cbiAgICBjb25zdCBtb29uVGV4ID0gbmV3IFRIUkVFLkNhbnZhc1RleHR1cmUobW9vbkNhbnZhcyk7XG4gICAgbW9vblRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG5cbiAgICB0aGlzLm1vb25NZXNoID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMTQuNSwgMjQsIDI0KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IG1hcDogbW9vblRleCwgZm9nOiBmYWxzZSB9KVxuICAgICk7XG4gICAgdGhpcy5tb29uTWVzaC5wb3NpdGlvbi5zZXQoNDQsIDcyLCAtMTY1KTtcbiAgICB0aGlzLnNreUdyb3VwLmFkZCh0aGlzLm1vb25NZXNoKTtcblxuICAgIC8vIFNvZnQgTW9vbiBIYWxvIFNwcml0ZVxuICAgIGNvbnN0IGhhbG9DYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICBoYWxvQ2FudmFzLndpZHRoID0gMjU2O1xuICAgIGhhbG9DYW52YXMuaGVpZ2h0ID0gMjU2O1xuICAgIGNvbnN0IGhjdHggPSBoYWxvQ2FudmFzLmdldENvbnRleHQoJzJkJykhO1xuICAgIGNvbnN0IGhncmFkID0gaGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgxMjgsIDEyOCwgMTgsIDEyOCwgMTI4LCAxMjYpO1xuICAgIGhncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyMTAsIDIzOCwgMjU1LCAwLjY1KScpO1xuICAgIGhncmFkLmFkZENvbG9yU3RvcCgwLjM1LCAncmdiYSgxMTAsIDE4NSwgMjU1LCAwLjI0KScpO1xuICAgIGhncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSg0MCwgMTAwLCAyMDAsIDAuMCknKTtcbiAgICBoY3R4LmZpbGxTdHlsZSA9IGhncmFkO1xuICAgIGhjdHguZmlsbFJlY3QoMCwgMCwgMjU2LCAyNTYpO1xuICAgIGNvbnN0IGhhbG9UZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShoYWxvQ2FudmFzKTtcbiAgICB0aGlzLm1vb25IYWxvID0gbmV3IFRIUkVFLlNwcml0ZShcbiAgICAgIG5ldyBUSFJFRS5TcHJpdGVNYXRlcmlhbCh7XG4gICAgICAgIG1hcDogaGFsb1RleCxcbiAgICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICAgIGJsZW5kaW5nOiBUSFJFRS5BZGRpdGl2ZUJsZW5kaW5nLFxuICAgICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgICAgZm9nOiBmYWxzZSxcbiAgICAgIH0pXG4gICAgKTtcbiAgICB0aGlzLm1vb25IYWxvLnBvc2l0aW9uLmNvcHkodGhpcy5tb29uTWVzaC5wb3NpdGlvbik7XG4gICAgdGhpcy5tb29uSGFsby5zY2FsZS5zZXQoODYsIDg2LCAxKTtcbiAgICB0aGlzLnNreUdyb3VwLmFkZCh0aGlzLm1vb25IYWxvKTtcblxuICAgIC8vIDQuIERpc3RhbnQgSmFnZ2VkIFNreSBMaWdodG5pbmcgQm9sdFxuICAgIHRoaXMubGlnaHRuaW5nUG9zaXRpb25zID0gbmV3IEZsb2F0MzJBcnJheSh0aGlzLmxpZ2h0bmluZ01heFNlZ21lbnRzICogNik7XG4gICAgY29uc3QgYm9sdEdlbyA9IG5ldyBUSFJFRS5CdWZmZXJHZW9tZXRyeSgpO1xuICAgIGJvbHRHZW8uc2V0QXR0cmlidXRlKCdwb3NpdGlvbicsIG5ldyBUSFJFRS5CdWZmZXJBdHRyaWJ1dGUodGhpcy5saWdodG5pbmdQb3NpdGlvbnMsIDMpKTtcbiAgICB0aGlzLmxpZ2h0bmluZ01hdCA9IG5ldyBUSFJFRS5MaW5lQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhlYWY4ZmYsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgZm9nOiBmYWxzZSxcbiAgICB9KTtcbiAgICB0aGlzLmxpZ2h0bmluZ0JvbHQgPSBuZXcgVEhSRUUuTGluZVNlZ21lbnRzKGJvbHRHZW8sIHRoaXMubGlnaHRuaW5nTWF0KTtcbiAgICB0aGlzLmxpZ2h0bmluZ0JvbHQuZnJ1c3R1bUN1bGxlZCA9IGZhbHNlO1xuICAgIHRoaXMubGlnaHRuaW5nQm9sdC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5za3lHcm91cC5hZGQodGhpcy5saWdodG5pbmdCb2x0KTtcblxuICAgIC8vIDUuIERpc3RhbnQgQ2l0eSBTa3lsaW5lXG4gICAgdGhpcy5idWlsZERpc3RhbnRTa3lsaW5lKHdpbmRvd1RleHR1cmUpO1xuICAgIHRoaXMuc2t5R3JvdXAuYWRkKHRoaXMuc2t5bGluZUdyb3VwKTtcbiAgICBzY2VuZS5hZGQodGhpcy5za3lHcm91cCk7XG5cbiAgICAvLyA2LiBEeW5hbWljIDNEIFJhaW4gU3RyZWFrcyBhcm91bmQgdGhlIHJ1bm5lciAoc2NhbGVzIGFjdGl2ZSBkcmF3IHJhbmdlIHdpdGggcmFpbkludGVuc2l0eSlcbiAgICB0aGlzLnJhaW5Qb3NpdGlvbnMgPSBuZXcgRmxvYXQzMkFycmF5KHRoaXMubWF4UmFpbkNvdW50ICogNik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm1heFJhaW5Db3VudDsgaSsrKSB7XG4gICAgICB0aGlzLnJlc2V0RHJvcChpLCAwLCAwLCB0cnVlKTtcbiAgICB9XG4gICAgY29uc3QgcmFpbkdlbyA9IG5ldyBUSFJFRS5CdWZmZXJHZW9tZXRyeSgpO1xuICAgIHJhaW5HZW8uc2V0QXR0cmlidXRlKCdwb3NpdGlvbicsIG5ldyBUSFJFRS5CdWZmZXJBdHRyaWJ1dGUodGhpcy5yYWluUG9zaXRpb25zLCAzKSk7XG4gICAgdGhpcy5yYWluTWF0ID0gbmV3IFRIUkVFLkxpbmVCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGFhZDhmZixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC4zNCxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgIH0pO1xuICAgIHRoaXMucmFpbkxpbmVzID0gbmV3IFRIUkVFLkxpbmVTZWdtZW50cyhyYWluR2VvLCB0aGlzLnJhaW5NYXQpO1xuICAgIHRoaXMucmFpbkxpbmVzLmZydXN0dW1DdWxsZWQgPSBmYWxzZTtcbiAgICBzY2VuZS5hZGQodGhpcy5yYWluTGluZXMpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZERpc3RhbnRTa3lsaW5lKHdpbmRvd1RleHR1cmU6IFRIUkVFLlRleHR1cmUpOiB2b2lkIHtcbiAgICBjb25zdCBmYWNhZGVUZXggPSB3aW5kb3dUZXh0dXJlLmNsb25lKCk7XG4gICAgZmFjYWRlVGV4Lm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICBmYWNhZGVUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBmYWNhZGVUZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBmYWNhZGVUZXgucmVwZWF0LnNldCgyLCA1KTtcbiAgICBmYWNhZGVUZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuXG4gICAgY29uc3QgdG93ZXJNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4MjYzODVjLFxuICAgICAgbWFwOiBmYWNhZGVUZXgsXG4gICAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKDB4MWIzYTY2KSxcbiAgICAgIGVtaXNzaXZlTWFwOiBmYWNhZGVUZXgsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC44NSxcbiAgICAgIHJvdWdobmVzczogMC42NSxcbiAgICAgIG1ldGFsbmVzczogMC4yNSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHNwaXJlTGlnaHRDeWFuID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4NTJlOGZmIH0pO1xuICAgIGNvbnN0IHNwaXJlTGlnaHRQaW5rID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZmY1MmI4IH0pO1xuICAgIGNvbnN0IHNwaXJlTGlnaHRXYXJtID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZmZjZjcwIH0pO1xuXG4gICAgY29uc3QgdG93ZXJDb3VudCA9IDQ0O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdG93ZXJDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IChpIC8gdG93ZXJDb3VudCkgKiBNYXRoLlBJICogMiArIChpICUgMykgKiAwLjA0O1xuICAgICAgY29uc3QgcmFkaXVzID0gMTA4ICsgKGkgJSA0KSAqIDE4ICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgICAgY29uc3QgZGlzdFggPSBNYXRoLmNvcyhhbmdsZSkgKiByYWRpdXM7XG4gICAgICBjb25zdCB6ID0gTWF0aC5zaW4oYW5nbGUpICogcmFkaXVzO1xuICAgICAgY29uc3QgdyA9IDEyICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgICAgY29uc3QgZCA9IDEyICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgICAgY29uc3QgbmVhck1vb24gPSBkaXN0WCA+IDE1ICYmIHogPCAtNjA7XG4gICAgICBjb25zdCBtYXhIID0gbmVhck1vb24gPyA0NiA6IDY4O1xuICAgICAgY29uc3QgaCA9IDM4ICsgTWF0aC5yYW5kb20oKSAqIG1heEg7XG5cbiAgICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkodywgaCwgZCksIHRvd2VyTWF0KTtcbiAgICAgIG1lc2gucG9zaXRpb24uc2V0KGRpc3RYLCBoICogMC41IC0gNDQsIHopO1xuICAgICAgdGhpcy5za3lsaW5lR3JvdXAuYWRkKG1lc2gpO1xuXG4gICAgICBpZiAoaSAlIDMgPT09IDApIHtcbiAgICAgICAgY29uc3QgYmVhY29uID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KHcgKiAwLjg4LCAwLjc1LCBkICogMC44OCksXG4gICAgICAgICAgaSAlIDYgPT09IDAgPyBzcGlyZUxpZ2h0UGluayA6IHNwaXJlTGlnaHRDeWFuXG4gICAgICAgICk7XG4gICAgICAgIGJlYWNvbi5wb3NpdGlvbi5zZXQoZGlzdFgsIGggLSA0My42LCB6KTtcbiAgICAgICAgdGhpcy5za3lsaW5lR3JvdXAuYWRkKGJlYWNvbik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSWNvbmljIHRhbGwgaWxsdW1pbmF0ZWQgYnJvYWRjYXN0IHNwaXJlXG4gICAgY29uc3Qgc3BpcmVHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGNvbnN0IGJhc2VDb25lID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgxLjQsIDUuMiwgNzYsIDgpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IDB4MjQzNDUyLFxuICAgICAgICBlbWlzc2l2ZTogMHgxYTNiNjgsXG4gICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjc1LFxuICAgICAgICByb3VnaG5lc3M6IDAuNCxcbiAgICAgICAgbWV0YWxuZXNzOiAwLjYsXG4gICAgICB9KVxuICAgICk7XG4gICAgYmFzZUNvbmUucG9zaXRpb24ueSA9IDE0O1xuICAgIHNwaXJlR3JvdXAuYWRkKGJhc2VDb25lKTtcblxuICAgIGNvbnN0IGRlY2sxID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoNC40LCAzLjgsIDMuMiwgMTIpLCBzcGlyZUxpZ2h0Q3lhbik7XG4gICAgZGVjazEucG9zaXRpb24ueSA9IDM0O1xuICAgIHNwaXJlR3JvdXAuYWRkKGRlY2sxKTtcblxuICAgIGNvbnN0IGRlY2syID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMi42LCAyLjIsIDIuNCwgMTIpLCBzcGlyZUxpZ2h0V2FybSk7XG4gICAgZGVjazIucG9zaXRpb24ueSA9IDQ4O1xuICAgIHNwaXJlR3JvdXAuYWRkKGRlY2syKTtcblxuICAgIGNvbnN0IGFudGVubmEgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjI1LCAwLjksIDI2LCA4KSwgc3BpcmVMaWdodEN5YW4pO1xuICAgIGFudGVubmEucG9zaXRpb24ueSA9IDYzO1xuICAgIHNwaXJlR3JvdXAuYWRkKGFudGVubmEpO1xuXG4gICAgc3BpcmVHcm91cC5wb3NpdGlvbi5zZXQoMjQsIC0yMiwgLTE2Mik7XG4gICAgdGhpcy5za3lsaW5lR3JvdXAuYWRkKHNwaXJlR3JvdXApO1xuICB9XG5cbiAgcHVibGljIHNldERpc3RyaWN0VGhlbWUodGhlbWU6IERpc3RyaWN0VGhlbWUpOiB2b2lkIHtcbiAgICB0aGlzLnRhcmdldFRoZW1lID0gdGhlbWU7XG4gIH1cblxuICBwdWJsaWMgc2V0UmFpbkludGVuc2l0eU92ZXJyaWRlKGludGVuc2l0eTogbnVtYmVyIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMucmFpbk92ZXJyaWRlID0gaW50ZW5zaXR5ID09PSBudWxsID8gbnVsbCA6IE1hdGgubWF4KDAuMSwgTWF0aC5taW4oMS4wLCBpbnRlbnNpdHkpKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSYWluSW50ZW5zaXR5KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMucmFpbkludGVuc2l0eTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRXZWF0aGVyUGhhc2UoKTogV2VhdGhlclBoYXNlIHtcbiAgICByZXR1cm4gdGhpcy53ZWF0aGVyUGhhc2U7XG4gIH1cblxuICBwdWJsaWMgZ2V0TGlnaHRuaW5nRmxhc2goKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5saWdodG5pbmdGbGFzaDtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyTGlnaHRuaW5nKHlhdyA9IDApOiB7IHRodW5kZXJEZWxheTogbnVtYmVyOyB0aHVuZGVyU3RyZW5ndGg6IG51bWJlciB9IHtcbiAgICB0aGlzLmxpZ2h0bmluZ0FnZSA9IDA7XG4gICAgdGhpcy5saWdodG5pbmdEdXJhdGlvbiA9IDAuMzQgKyBNYXRoLnJhbmRvbSgpICogMC4xNDtcbiAgICB0aGlzLmJ1aWxkSmFnZ2VkQm9sdCh5YXcpO1xuICAgIHRoaXMubGlnaHRuaW5nQm9sdC52aXNpYmxlID0gdHJ1ZTtcbiAgICAvLyBSZXNldCBuZXh0IHN0b3JtIGNvb2xkb3duIGJhc2VkIG9uIHJhaW4gaW50ZW5zaXR5XG4gICAgdGhpcy5saWdodG5pbmdDb29sZG93biA9IHRoaXMucmFpbkludGVuc2l0eSA+IDAuNzUgPyA1LjUgKyBNYXRoLnJhbmRvbSgpICogNS41IDogMTEgKyBNYXRoLnJhbmRvbSgpICogOTtcbiAgICByZXR1cm4ge1xuICAgICAgdGh1bmRlckRlbGF5OiAwLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuNzUsXG4gICAgICB0aHVuZGVyU3RyZW5ndGg6IDAuNjUgKyB0aGlzLnJhaW5JbnRlbnNpdHkgKiAwLjUsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRKYWdnZWRCb2x0KHlhdzogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gUGxhY2UgYm9sdCBpbiB0aGUgZm9yd2FyZCBza3kgY29uZSByZWxhdGl2ZSB0byB0aGUgcnVubmVyJ3MgZmFjaW5nIHlhd1xuICAgIGNvbnN0IGZ3ZFggPSAtTWF0aC5zaW4oeWF3KTtcbiAgICBjb25zdCBmd2RaID0gLU1hdGguY29zKHlhdyk7XG4gICAgY29uc3QgcmlnaHRYID0gTWF0aC5jb3MoeWF3KTtcbiAgICBjb25zdCByaWdodFogPSAtTWF0aC5zaW4oeWF3KTtcblxuICAgIGNvbnN0IHNpZGVPZmZzZXQgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxNTA7XG4gICAgY29uc3QgZGlzdCA9IDE2NSArIE1hdGgucmFuZG9tKCkgKiAzNTtcbiAgICBsZXQgY3ggPSBmd2RYICogZGlzdCArIHJpZ2h0WCAqIHNpZGVPZmZzZXQ7XG4gICAgbGV0IGN5ID0gMTI4ICsgTWF0aC5yYW5kb20oKSAqIDI0O1xuICAgIGxldCBjeiA9IGZ3ZFogKiBkaXN0ICsgcmlnaHRaICogc2lkZU9mZnNldDtcblxuICAgIGxldCBzZWdJZHggPSAwO1xuICAgIGNvbnN0IHdyaXRlU2VnID0gKHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHoxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIsIHoyOiBudW1iZXIpID0+IHtcbiAgICAgIGlmIChzZWdJZHggPj0gdGhpcy5saWdodG5pbmdNYXhTZWdtZW50cykgcmV0dXJuO1xuICAgICAgY29uc3QgbyA9IHNlZ0lkeCAqIDY7XG4gICAgICB0aGlzLmxpZ2h0bmluZ1Bvc2l0aW9uc1tvXSA9IHgxO1xuICAgICAgdGhpcy5saWdodG5pbmdQb3NpdGlvbnNbbyArIDFdID0geTE7XG4gICAgICB0aGlzLmxpZ2h0bmluZ1Bvc2l0aW9uc1tvICsgMl0gPSB6MTtcbiAgICAgIHRoaXMubGlnaHRuaW5nUG9zaXRpb25zW28gKyAzXSA9IHgyO1xuICAgICAgdGhpcy5saWdodG5pbmdQb3NpdGlvbnNbbyArIDRdID0geTI7XG4gICAgICB0aGlzLmxpZ2h0bmluZ1Bvc2l0aW9uc1tvICsgNV0gPSB6MjtcbiAgICAgIHNlZ0lkeCsrO1xuICAgIH07XG5cbiAgICBjb25zdCBtYWluU3RlcHMgPSAxNjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1haW5TdGVwczsgaSsrKSB7XG4gICAgICBjb25zdCBueCA9IGN4ICsgcmlnaHRYICogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTYgKyBmd2RYICogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNjtcbiAgICAgIGNvbnN0IG55ID0gY3kgLSAoNi44ICsgTWF0aC5yYW5kb20oKSAqIDMuNCk7XG4gICAgICBjb25zdCBueiA9IGN6ICsgcmlnaHRaICogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTYgKyBmd2RaICogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNjtcbiAgICAgIHdyaXRlU2VnKGN4LCBjeSwgY3osIG54LCBueSwgbnopO1xuXG4gICAgICAvLyBPY2Nhc2lvbmFsIGphZ2dlZCBmb3JrIGJyYW5jaFxuICAgICAgaWYgKChpID09PSA0IHx8IGkgPT09IDggfHwgaSA9PT0gMTEpICYmIHNlZ0lkeCArIDMgPCB0aGlzLmxpZ2h0bmluZ01heFNlZ21lbnRzKSB7XG4gICAgICAgIGxldCBieCA9IG54O1xuICAgICAgICBsZXQgYnkgPSBueTtcbiAgICAgICAgbGV0IGJ6ID0gbno7XG4gICAgICAgIGNvbnN0IGZvcmtEaXIgPSBNYXRoLnJhbmRvbSgpIDwgMC41ID8gLTEgOiAxO1xuICAgICAgICBmb3IgKGxldCBiID0gMDsgYiA8IDM7IGIrKykge1xuICAgICAgICAgIGNvbnN0IGJueCA9IGJ4ICsgcmlnaHRYICogZm9ya0RpciAqICg0LjUgKyBNYXRoLnJhbmRvbSgpICogNik7XG4gICAgICAgICAgY29uc3QgYm55ID0gYnkgLSAoNS4yICsgTWF0aC5yYW5kb20oKSAqIDMuMik7XG4gICAgICAgICAgY29uc3QgYm56ID0gYnogKyByaWdodFogKiBmb3JrRGlyICogKDQuNSArIE1hdGgucmFuZG9tKCkgKiA2KTtcbiAgICAgICAgICB3cml0ZVNlZyhieCwgYnksIGJ6LCBibngsIGJueSwgYm56KTtcbiAgICAgICAgICBieCA9IGJueDtcbiAgICAgICAgICBieSA9IGJueTtcbiAgICAgICAgICBieiA9IGJuejtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjeCA9IG54O1xuICAgICAgY3kgPSBueTtcbiAgICAgIGN6ID0gbno7XG4gICAgfVxuXG4gICAgdGhpcy5saWdodG5pbmdCb2x0Lmdlb21ldHJ5LnNldERyYXdSYW5nZSgwLCBzZWdJZHggKiAyKTtcbiAgICAodGhpcy5saWdodG5pbmdCb2x0Lmdlb21ldHJ5LmF0dHJpYnV0ZXMucG9zaXRpb24gYXMgVEhSRUUuQnVmZmVyQXR0cmlidXRlKS5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0RHJvcChpOiBudW1iZXIsIGNlbnRlclg6IG51bWJlciwgY2VudGVyWjogbnVtYmVyLCByYW5kb21ZOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgeCA9IGNlbnRlclggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0NDtcbiAgICBjb25zdCB5ID0gcmFuZG9tWSA/IE1hdGgucmFuZG9tKCkgKiAyMiAtIDIgOiAxOCArIE1hdGgucmFuZG9tKCkgKiA2O1xuICAgIGNvbnN0IHogPSBjZW50ZXJaICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNDQ7XG4gICAgY29uc3QgaWR4ID0gaSAqIDY7XG4gICAgdGhpcy5yYWluUG9zaXRpb25zW2lkeF0gPSB4O1xuICAgIHRoaXMucmFpblBvc2l0aW9uc1tpZHggKyAxXSA9IHk7XG4gICAgdGhpcy5yYWluUG9zaXRpb25zW2lkeCArIDJdID0gejtcbiAgICB0aGlzLnJhaW5Qb3NpdGlvbnNbaWR4ICsgM10gPSB4IC0gMC4xNDtcbiAgICB0aGlzLnJhaW5Qb3NpdGlvbnNbaWR4ICsgNF0gPSB5IC0gMS4xNTtcbiAgICB0aGlzLnJhaW5Qb3NpdGlvbnNbaWR4ICsgNV0gPSB6ICsgMC4xODtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoXG4gICAgZHQ6IG51bWJlcixcbiAgICBmb2N1c1g6IG51bWJlcixcbiAgICBmb2N1c1k6IG51bWJlcixcbiAgICBmb2N1c1o6IG51bWJlcixcbiAgICBzcGVlZDogbnVtYmVyLFxuICAgIHlhdyA9IDAsXG4gICAgZGlzdGFuY2VNZXRlcnMgPSAwXG4gICk6IEF0bW9zcGhlcmVTdGVwUmVzdWx0IHtcbiAgICAvLyAxLiBEeW5hbWljIHdlYXRoZXIgY3ljbGUgb3ZlciB0aW1lICsgZGlzdGFuY2VcbiAgICB0aGlzLndlYXRoZXJUaW1lICs9IGR0O1xuICAgIGNvbnN0IHRvdGFsQ3ljbGUgPSBXRUFUSEVSX1NFUVVFTkNFLnJlZHVjZSgoYWNjLCBzKSA9PiBhY2MgKyBzLmR1cmF0aW9uLCAwKTtcbiAgICAvLyBDb21iaW5lIGVsYXBzZWQgdGltZSB3aXRoIGRpc3RhbmNlIHByb2dyZXNzIHNvIGxvbmdlciBydW5zIG5hdHVyYWxseSBjeWNsZSB0aHJvdWdoIHN0b3Jtc1xuICAgIGNvbnN0IGN5Y2xlUG9zID0gKHRoaXMud2VhdGhlclRpbWUgKyBkaXN0YW5jZU1ldGVycyAqIDAuMDQ1KSAlIHRvdGFsQ3ljbGU7XG4gICAgbGV0IGFjY3VtID0gMDtcbiAgICBsZXQgdGFyZ2V0SW50ZW5zaXR5ID0gMC41O1xuICAgIGxldCBwaGFzZTogV2VhdGhlclBoYXNlID0gJ3N0ZWFkeSc7XG4gICAgZm9yIChjb25zdCBzdGVwIG9mIFdFQVRIRVJfU0VRVUVOQ0UpIHtcbiAgICAgIGlmIChjeWNsZVBvcyA8IGFjY3VtICsgc3RlcC5kdXJhdGlvbikge1xuICAgICAgICBwaGFzZSA9IHN0ZXAucGhhc2U7XG4gICAgICAgIHRhcmdldEludGVuc2l0eSA9IHN0ZXAuaW50ZW5zaXR5O1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGFjY3VtICs9IHN0ZXAuZHVyYXRpb247XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucmFpbk92ZXJyaWRlICE9PSBudWxsKSB7XG4gICAgICB0YXJnZXRJbnRlbnNpdHkgPSB0aGlzLnJhaW5PdmVycmlkZTtcbiAgICAgIHBoYXNlID1cbiAgICAgICAgdGFyZ2V0SW50ZW5zaXR5ID4gMC44XG4gICAgICAgICAgPyAnZG93bnBvdXInXG4gICAgICAgICAgOiB0YXJnZXRJbnRlbnNpdHkgPiAwLjQ1XG4gICAgICAgICAgICA/ICdzdGVhZHknXG4gICAgICAgICAgICA6IHRhcmdldEludGVuc2l0eSA+IDAuMjRcbiAgICAgICAgICAgICAgPyAnZHJpenpsZSdcbiAgICAgICAgICAgICAgOiAnY2xlYXJpbmcnO1xuICAgIH1cbiAgICB0aGlzLndlYXRoZXJQaGFzZSA9IHBoYXNlO1xuICAgIHRoaXMucmFpbkludGVuc2l0eSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKFxuICAgICAgdGhpcy5yYWluSW50ZW5zaXR5LFxuICAgICAgdGFyZ2V0SW50ZW5zaXR5LFxuICAgICAgTWF0aC5taW4oMSwgZHQgKiAwLjQ1KVxuICAgICk7XG5cbiAgICAvLyAyLiBBdG1vc3BoZXJpYyBMaWdodG5pbmcgRmxhc2ggJiBEZWxheWVkIFRodW5kZXIgVHJpZ2dlclxuICAgIGxldCB0aHVuZGVyRGVsYXk6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICAgIGxldCB0aHVuZGVyU3RyZW5ndGggPSAwO1xuICAgIHRoaXMubGlnaHRuaW5nQ29vbGRvd24gLT0gZHQgKiAoMC40NSArIHRoaXMucmFpbkludGVuc2l0eSAqIDEuMTUpO1xuICAgIGlmICh0aGlzLmxpZ2h0bmluZ0Nvb2xkb3duIDw9IDAgJiYgdGhpcy5yYWluSW50ZW5zaXR5ID49IDAuMzUpIHtcbiAgICAgIGNvbnN0IHJlcyA9IHRoaXMudHJpZ2dlckxpZ2h0bmluZyh5YXcpO1xuICAgICAgdGh1bmRlckRlbGF5ID0gcmVzLnRodW5kZXJEZWxheTtcbiAgICAgIHRodW5kZXJTdHJlbmd0aCA9IHJlcy50aHVuZGVyU3RyZW5ndGg7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubGlnaHRuaW5nQWdlIDwgdGhpcy5saWdodG5pbmdEdXJhdGlvbikge1xuICAgICAgdGhpcy5saWdodG5pbmdBZ2UgKz0gZHQ7XG4gICAgICBjb25zdCB0ID0gdGhpcy5saWdodG5pbmdBZ2UgLyB0aGlzLmxpZ2h0bmluZ0R1cmF0aW9uO1xuICAgICAgLy8gQ3Jpc3AgZG91YmxlLWZsaWNrZXIgZW52ZWxvcGU6IHNoYXJwIGluaXRpYWwgc3RyaWtlIC0+IGJyaWVmIGRpcCAtPiBzZWNvbmRhcnkgZmxhc2ggLT4gZmFkZVxuICAgICAgaWYgKHQgPCAwLjE2KSB7XG4gICAgICAgIHRoaXMubGlnaHRuaW5nRmxhc2ggPSBNYXRoLnNpbigodCAvIDAuMTYpICogTWF0aC5QSSAqIDAuNSk7XG4gICAgICB9IGVsc2UgaWYgKHQgPCAwLjM0KSB7XG4gICAgICAgIHRoaXMubGlnaHRuaW5nRmxhc2ggPSBUSFJFRS5NYXRoVXRpbHMubGVycCgxLjAsIDAuMjgsICh0IC0gMC4xNikgLyAwLjE4KTtcbiAgICAgIH0gZWxzZSBpZiAodCA8IDAuNTIpIHtcbiAgICAgICAgdGhpcy5saWdodG5pbmdGbGFzaCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKDAuMjgsIDAuOTIsICh0IC0gMC4zNCkgLyAwLjE4KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubGlnaHRuaW5nRmxhc2ggPSBNYXRoLm1heCgwLCAwLjkyICogTWF0aC5wb3coMSAtICh0IC0gMC41MikgLyAwLjQ4LCAxLjgpKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGlnaHRuaW5nTWF0Lm9wYWNpdHkgPSBNYXRoLm1pbigxLCB0aGlzLmxpZ2h0bmluZ0ZsYXNoICogMS4xNSk7XG4gICAgICB0aGlzLmxpZ2h0bmluZ0JvbHQudmlzaWJsZSA9IHRoaXMubGlnaHRuaW5nRmxhc2ggPiAwLjAzO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxpZ2h0bmluZ0ZsYXNoID0gMDtcbiAgICAgIHRoaXMubGlnaHRuaW5nQm9sdC52aXNpYmxlID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gMy4gU21vb3RobHkgYmxlbmQgc2t5IGRvbWUsIGZvZywgYW5kIGJhY2tncm91bmQgdG93YXJkIGN1cnJlbnQgZGlzdHJpY3QgKyBsaWdodG5pbmcgZmxhc2hcbiAgICBjb25zdCBibGVuZCA9IE1hdGgubWluKDEsIGR0ICogMS40KTtcbiAgICBjb25zdCB0ID0gdGhpcy50YXJnZXRUaGVtZTtcbiAgICB0aGlzLmJhc2VCZ0NvbG9yLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodC5iZ0NvbG9yKSwgYmxlbmQpO1xuICAgIHRoaXMuYmFzZUZvZ0NvbG9yLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodC5mb2dDb2xvciksIGJsZW5kKTtcbiAgICAodGhpcy5za3lNYXQudW5pZm9ybXMudG9wQ29sb3IudmFsdWUgYXMgVEhSRUUuQ29sb3IpLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodC5za3lUb3ApLCBibGVuZCk7XG4gICAgKHRoaXMuc2t5TWF0LnVuaWZvcm1zLm1pZENvbG9yLnZhbHVlIGFzIFRIUkVFLkNvbG9yKS5sZXJwKHRoaXMudG1wQ29sb3Iuc2V0SGV4KHQuc2t5TWlkKSwgYmxlbmQpO1xuICAgICh0aGlzLnNreU1hdC51bmlmb3Jtcy5ob3Jpem9uQ29sb3IudmFsdWUgYXMgVEhSRUUuQ29sb3IpLmxlcnAoXG4gICAgICB0aGlzLnRtcENvbG9yLnNldEhleCh0LnNreUhvcml6b24pLFxuICAgICAgYmxlbmRcbiAgICApO1xuICAgIHRoaXMuc2t5TWF0LnVuaWZvcm1zLmZsYXNoQW1vdW50LnZhbHVlID0gdGhpcy5saWdodG5pbmdGbGFzaDtcblxuICAgIGlmICh0aGlzLnNjZW5lLmJhY2tncm91bmQgaW5zdGFuY2VvZiBUSFJFRS5Db2xvcikge1xuICAgICAgdGhpcy5zY2VuZS5iYWNrZ3JvdW5kLmNvcHkodGhpcy5iYXNlQmdDb2xvcikubGVycCh0aGlzLmZsYXNoVGludENvbG9yLCB0aGlzLmxpZ2h0bmluZ0ZsYXNoICogMC41NSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNjZW5lLmZvZyBpbnN0YW5jZW9mIFRIUkVFLkZvZ0V4cDIpIHtcbiAgICAgIHRoaXMuc2NlbmUuZm9nLmNvbG9yLmNvcHkodGhpcy5iYXNlRm9nQ29sb3IpLmxlcnAodGhpcy5mbGFzaFRpbnRDb2xvciwgdGhpcy5saWdodG5pbmdGbGFzaCAqIDAuNDgpO1xuICAgICAgY29uc3QgcmFpbkZvZ0Jvb3N0ID0gdGhpcy5yYWluSW50ZW5zaXR5ICogMC4wMDE0O1xuICAgICAgdGhpcy5zY2VuZS5mb2cuZGVuc2l0eSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKFxuICAgICAgICB0aGlzLnNjZW5lLmZvZy5kZW5zaXR5LFxuICAgICAgICB0LmZvZ0RlbnNpdHkgKyByYWluRm9nQm9vc3QsXG4gICAgICAgIGJsZW5kXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIERpbSBzdGFycyBzbGlnaHRseSBkdXJpbmcgaGVhdnkgZG93bnBvdXJcbiAgICBjb25zdCBzdGFyTWF0ID0gdGhpcy5zdGFyUG9pbnRzLm1hdGVyaWFsIGFzIFRIUkVFLlBvaW50c01hdGVyaWFsO1xuICAgIHN0YXJNYXQub3BhY2l0eSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKDAuOTIsIDAuMzUsIHRoaXMucmFpbkludGVuc2l0eSk7XG5cbiAgICAvLyBLZWVwIHNreSBkb21lLCBtb29uLCBzdGFycywgbGlnaHRuaW5nLCBhbmQgMzYwLWRlZ3JlZSBza3lsaW5lIGFuY2hvcmVkIGFyb3VuZCBydW5uZXJcbiAgICB0aGlzLnNreUdyb3VwLnBvc2l0aW9uLnNldChmb2N1c1gsIDAsIGZvY3VzWik7XG5cbiAgICAvLyA0LiBBbmltYXRlIGR5bmFtaWMgcmFpbiBzdHJlYWtzIChkZW5zaXR5LCBzcGVlZCwgd2luZCBzbGFudCwgc3RyZWFrIGxlbmd0aCBzY2FsZSB3aXRoIHJhaW5JbnRlbnNpdHkpXG4gICAgY29uc3QgYWN0aXZlRHJvcHMgPSBNYXRoLmZsb29yKDIyMCArIHRoaXMucmFpbkludGVuc2l0eSAqICh0aGlzLm1heFJhaW5Db3VudCAtIDIyMCkpO1xuICAgIHRoaXMucmFpbkxpbmVzLmdlb21ldHJ5LnNldERyYXdSYW5nZSgwLCBhY3RpdmVEcm9wcyAqIDIpO1xuICAgIHRoaXMucmFpbk1hdC5vcGFjaXR5ID0gTWF0aC5taW4oMC44MiwgMC4xNiArIHRoaXMucmFpbkludGVuc2l0eSAqIDAuMzggKyB0aGlzLmxpZ2h0bmluZ0ZsYXNoICogMC4yNSk7XG5cbiAgICBjb25zdCBmYWxsU3BlZWQgPSAoMjIgKyB0aGlzLnJhaW5JbnRlbnNpdHkgKiAyMikgKyBzcGVlZCAqIDAuNDg7XG4gICAgY29uc3Qgd2luZFggPSAxLjYgKyB0aGlzLnJhaW5JbnRlbnNpdHkgKiAzLjg7XG4gICAgY29uc3Qgd2luZFogPSAxLjQgKyB0aGlzLnJhaW5JbnRlbnNpdHkgKiAyLjg7XG4gICAgY29uc3Qgc3RyZWFrTGVuID0gMC44NSArIHRoaXMucmFpbkludGVuc2l0eSAqIDAuOTU7XG4gICAgY29uc3Qgc3RyZWFrRHggPSAtMC4wOSAtIHRoaXMucmFpbkludGVuc2l0eSAqIDAuMTQ7XG4gICAgY29uc3Qgc3RyZWFrRHogPSAwLjEyICsgdGhpcy5yYWluSW50ZW5zaXR5ICogMC4xNjtcblxuICAgIGNvbnN0IHBvcyA9IHRoaXMucmFpblBvc2l0aW9ucztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFjdGl2ZURyb3BzOyBpKyspIHtcbiAgICAgIGNvbnN0IGlkeCA9IGkgKiA2O1xuICAgICAgcG9zW2lkeF0gLT0gd2luZFggKiBkdDtcbiAgICAgIHBvc1tpZHggKyAxXSAtPSBmYWxsU3BlZWQgKiBkdDtcbiAgICAgIHBvc1tpZHggKyAyXSArPSB3aW5kWiAqIGR0O1xuICAgICAgcG9zW2lkeCArIDNdID0gcG9zW2lkeF0gKyBzdHJlYWtEeDtcbiAgICAgIHBvc1tpZHggKyA0XSA9IHBvc1tpZHggKyAxXSAtIHN0cmVha0xlbjtcbiAgICAgIHBvc1tpZHggKyA1XSA9IHBvc1tpZHggKyAyXSArIHN0cmVha0R6O1xuXG4gICAgICBpZiAoXG4gICAgICAgIHBvc1tpZHggKyAxXSA8IGZvY3VzWSAtIDUgfHxcbiAgICAgICAgTWF0aC5hYnMocG9zW2lkeF0gLSBmb2N1c1gpID4gMjUgfHxcbiAgICAgICAgTWF0aC5hYnMocG9zW2lkeCArIDJdIC0gZm9jdXNaKSA+IDI1XG4gICAgICApIHtcbiAgICAgICAgdGhpcy5yZXNldERyb3AoaSwgZm9jdXNYLCBmb2N1c1osIGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG4gICAgKHRoaXMucmFpbkxpbmVzLmdlb21ldHJ5LmF0dHJpYnV0ZXMucG9zaXRpb24gYXMgVEhSRUUuQnVmZmVyQXR0cmlidXRlKS5uZWVkc1VwZGF0ZSA9IHRydWU7XG5cbiAgICByZXR1cm4ge1xuICAgICAgcmFpbkludGVuc2l0eTogdGhpcy5yYWluSW50ZW5zaXR5LFxuICAgICAgd2VhdGhlclBoYXNlOiB0aGlzLndlYXRoZXJQaGFzZSxcbiAgICAgIGxpZ2h0bmluZ0ZsYXNoOiB0aGlzLmxpZ2h0bmluZ0ZsYXNoLFxuICAgICAgdGh1bmRlckRlbGF5LFxuICAgICAgdGh1bmRlclN0cmVuZ3RoLFxuICAgIH07XG4gIH1cbn1cbiIsICJleHBvcnQgdHlwZSBEaXN0cmljdElkID0gJ2Rvd250b3duJyB8ICdpbmR1c3RyaWFsJyB8ICdhdHJpdW1zJyB8ICdzcGlyZSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRGlzdHJpY3RUaGVtZSB7XG4gIGlkOiBEaXN0cmljdElkO1xuICBpbmRleDogbnVtYmVyO1xuICAvLyBTa3kgJiBhdG1vc3BoZXJpYyBmb2cgcGFsZXR0ZVxuICBiZ0NvbG9yOiBudW1iZXI7XG4gIGZvZ0NvbG9yOiBudW1iZXI7XG4gIGZvZ0RlbnNpdHk6IG51bWJlcjtcbiAgc2t5VG9wOiBudW1iZXI7XG4gIHNreU1pZDogbnVtYmVyO1xuICBza3lIb3Jpem9uOiBudW1iZXI7XG4gIG5lb25GaWxsQ29sb3I6IG51bWJlcjtcbiAgbmVvbkZpbGxJbnRlbnNpdHk6IG51bWJlcjtcbiAgLy8gUm9vZnRvcCB0cmltICYgYWNjZW50IHBhbGV0dGVcbiAgdHJpbVByaW1hcnlCYXNlOiBudW1iZXI7XG4gIHRyaW1QcmltYXJ5UGVhazogbnVtYmVyO1xuICB0cmltU2Vjb25kYXJ5QmFzZTogbnVtYmVyO1xuICB0cmltU2Vjb25kYXJ5UGVhazogbnVtYmVyO1xuICB3YWxsRW1pc3NpdmU6IG51bWJlcjtcbiAgZmFjYWRlRW1pc3NpdmU6IG51bWJlcjtcbiAgcm9vZnRvcFRpbnQ6IG51bWJlcjtcbiAgLy8gSFVEIGJhbm5lciBhY2NlbnQgQ1NTIGNvbG9yXG4gIGh1ZEFjY2VudDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgRElTVFJJQ1RfTEVOR1RIX01FVEVSUyA9IDQyMDtcblxuZXhwb3J0IGNvbnN0IERJU1RSSUNUX09SREVSOiBEaXN0cmljdElkW10gPSBbJ2Rvd250b3duJywgJ2luZHVzdHJpYWwnLCAnYXRyaXVtcycsICdzcGlyZSddO1xuXG5leHBvcnQgY29uc3QgRElTVFJJQ1RTOiBSZWNvcmQ8RGlzdHJpY3RJZCwgRGlzdHJpY3RUaGVtZT4gPSB7XG4gIGRvd250b3duOiB7XG4gICAgaWQ6ICdkb3dudG93bicsXG4gICAgaW5kZXg6IDAsXG4gICAgYmdDb2xvcjogMHgwNzBkMWUsXG4gICAgZm9nQ29sb3I6IDB4MDkxMzJhLFxuICAgIGZvZ0RlbnNpdHk6IDAuMDA2NCxcbiAgICBza3lUb3A6IDB4MDQwNzE0LFxuICAgIHNreU1pZDogMHgwZDFjM2QsXG4gICAgc2t5SG9yaXpvbjogMHgxNjJiNTQsXG4gICAgbmVvbkZpbGxDb2xvcjogMHhmZjUyYjgsXG4gICAgbmVvbkZpbGxJbnRlbnNpdHk6IDAuNzUsXG4gICAgdHJpbVByaW1hcnlCYXNlOiAweDNhZDZmNSxcbiAgICB0cmltUHJpbWFyeVBlYWs6IDB4OTZmYmZmLFxuICAgIHRyaW1TZWNvbmRhcnlCYXNlOiAweGU2M2ViNSxcbiAgICB0cmltU2Vjb25kYXJ5UGVhazogMHhmZjkyZTQsXG4gICAgd2FsbEVtaXNzaXZlOiAweDEzNGE3OCxcbiAgICBmYWNhZGVFbWlzc2l2ZTogMHgxZjNhNjYsXG4gICAgcm9vZnRvcFRpbnQ6IDB4OWNiOGQ4LFxuICAgIGh1ZEFjY2VudDogJyM0OGU1ZmYnLFxuICB9LFxuICBpbmR1c3RyaWFsOiB7XG4gICAgaWQ6ICdpbmR1c3RyaWFsJyxcbiAgICBpbmRleDogMSxcbiAgICBiZ0NvbG9yOiAweDEyMGQxYSxcbiAgICBmb2dDb2xvcjogMHgxZDE0MjQsXG4gICAgZm9nRGVuc2l0eTogMC4wMDcyLFxuICAgIHNreVRvcDogMHgwOTA2MGYsXG4gICAgc2t5TWlkOiAweDFlMTUyNixcbiAgICBza3lIb3Jpem9uOiAweDM2MjIyYyxcbiAgICBuZW9uRmlsbENvbG9yOiAweGZmOGMzOCxcbiAgICBuZW9uRmlsbEludGVuc2l0eTogMC45MixcbiAgICB0cmltUHJpbWFyeUJhc2U6IDB4ZmY5MjM0LFxuICAgIHRyaW1QcmltYXJ5UGVhazogMHhmZmNmNzgsXG4gICAgdHJpbVNlY29uZGFyeUJhc2U6IDB4MjZkOGI0LFxuICAgIHRyaW1TZWNvbmRhcnlQZWFrOiAweDhlZmZlOCxcbiAgICB3YWxsRW1pc3NpdmU6IDB4NWMyZTE0LFxuICAgIGZhY2FkZUVtaXNzaXZlOiAweDNjMjgyNCxcbiAgICByb29mdG9wVGludDogMHhiMmE2OWMsXG4gICAgaHVkQWNjZW50OiAnI2ZmOWMzOCcsXG4gIH0sXG4gIGF0cml1bXM6IHtcbiAgICBpZDogJ2F0cml1bXMnLFxuICAgIGluZGV4OiAyLFxuICAgIGJnQ29sb3I6IDB4MDcxMzI2LFxuICAgIGZvZ0NvbG9yOiAweDBkMWUzYixcbiAgICBmb2dEZW5zaXR5OiAwLjAwNTgsXG4gICAgc2t5VG9wOiAweDA0MGExYSxcbiAgICBza3lNaWQ6IDB4MTAyNDQ4LFxuICAgIHNreUhvcml6b246IDB4MWUzODY2LFxuICAgIG5lb25GaWxsQ29sb3I6IDB4YjQ2ZWZmLFxuICAgIG5lb25GaWxsSW50ZW5zaXR5OiAwLjg2LFxuICAgIHRyaW1QcmltYXJ5QmFzZTogMHg2MmYyZmYsXG4gICAgdHJpbVByaW1hcnlQZWFrOiAweGMyZmNmZixcbiAgICB0cmltU2Vjb25kYXJ5QmFzZTogMHhhODY0ZmYsXG4gICAgdHJpbVNlY29uZGFyeVBlYWs6IDB4ZGNiOGZmLFxuICAgIHdhbGxFbWlzc2l2ZTogMHgyNDNhNzgsXG4gICAgZmFjYWRlRW1pc3NpdmU6IDB4MjY0NDdhLFxuICAgIHJvb2Z0b3BUaW50OiAweGFhYzhlYSxcbiAgICBodWRBY2NlbnQ6ICcjYjg3YWZmJyxcbiAgfSxcbiAgc3BpcmU6IHtcbiAgICBpZDogJ3NwaXJlJyxcbiAgICBpbmRleDogMyxcbiAgICBiZ0NvbG9yOiAweDA2MDcxNCxcbiAgICBmb2dDb2xvcjogMHgxMjBmMjQsXG4gICAgZm9nRGVuc2l0eTogMC4wMDU2LFxuICAgIHNreVRvcDogMHgwMjAzMGEsXG4gICAgc2t5TWlkOiAweDEyMTIyYixcbiAgICBza3lIb3Jpem9uOiAweDJhMTgzNixcbiAgICBuZW9uRmlsbENvbG9yOiAweGZmNDY2OCxcbiAgICBuZW9uRmlsbEludGVuc2l0eTogMC45LFxuICAgIHRyaW1QcmltYXJ5QmFzZTogMHhmZmNmNDgsXG4gICAgdHJpbVByaW1hcnlQZWFrOiAweGZmZjBhNixcbiAgICB0cmltU2Vjb25kYXJ5QmFzZTogMHhmZjNiNmIsXG4gICAgdHJpbVNlY29uZGFyeVBlYWs6IDB4ZmY5OGIyLFxuICAgIHdhbGxFbWlzc2l2ZTogMHg0YzFiMzYsXG4gICAgZmFjYWRlRW1pc3NpdmU6IDB4MmEyMjQ4LFxuICAgIHJvb2Z0b3BUaW50OiAweDljYThjNixcbiAgICBodWRBY2NlbnQ6ICcjZmZkODY2JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXREaXN0cmljdEZvckRpc3RhbmNlKG1ldGVyczogbnVtYmVyKTogRGlzdHJpY3RUaGVtZSB7XG4gIGNvbnN0IGlkeCA9IE1hdGguZmxvb3IoTWF0aC5tYXgoMCwgbWV0ZXJzKSAvIERJU1RSSUNUX0xFTkdUSF9NRVRFUlMpICUgRElTVFJJQ1RfT1JERVIubGVuZ3RoO1xuICByZXR1cm4gRElTVFJJQ1RTW0RJU1RSSUNUX09SREVSW2lkeF1dO1xufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcblxuaW50ZXJmYWNlIFRyYWZmaWNDYXIge1xuICBheGlzOiAneCcgfCAneic7XG4gIGRpcjogMSB8IC0xO1xuICBsYW5lQ29vcmQ6IG51bWJlcjsgICAvLyBmaXhlZCByb2FkLWxhbmUgY29vcmRpbmF0ZSBwZXJwZW5kaWN1bGFyIHRvIHRyYXZlbCAob2Zmc2V0IGZyb20gZ3JpZClcbiAgZ3JpZEluZGV4OiBudW1iZXI7ICAgLy8gd2hpY2ggc3RyZWV0IGxpbmUgKC0yLi4rMilcbiAgcG9zQWxvbmc6IG51bWJlcjsgICAgLy8gY29vcmRpbmF0ZSBhbG9uZyB0cmF2ZWwgYXhpc1xuICBzcGVlZDogbnVtYmVyO1xuICBsZW5ndGg6IG51bWJlcjtcbiAgd2lkdGg6IG51bWJlcjtcbiAgaGVpZ2h0OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBQZWRlc3RyaWFuIHtcbiAgYXhpczogJ3gnIHwgJ3onO1xuICBkaXI6IDEgfCAtMTtcbiAgc2lkZXdhbGtPZmZzZXQ6IG51bWJlcjtcbiAgZ3JpZEluZGV4OiBudW1iZXI7XG4gIHBvc0Fsb25nOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmNvbnN0IFNUUkVFVF9ZID0gLTQ0O1xuY29uc3QgVElMRV9TSVpFID0gNDg7IC8vIERpc3RhbmNlIGJldHdlZW4gcGFyYWxsZWwgYXZlbnVlcyAobWF0Y2hlcyBjaXR5IGJsb2NrIHNjYWxlKVxuY29uc3QgUk9BRF9IQUxGX1cgPSA2LjI7XG5jb25zdCBTSURFV0FMS19FREdFID0gNy40O1xuXG5leHBvcnQgY2xhc3MgTGl2aW5nQ2l0eVN0cmVldCB7XG4gIHB1YmxpYyByZWFkb25seSByb290ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgc25hcHBlZEdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG5cbiAgLy8gSW5zdGFuY2VkIHRyYWZmaWMgbWVzaGVzXG4gIHByaXZhdGUgcmVhZG9ubHkgY2FyQ291bnQgPSA0ODtcbiAgcHJpdmF0ZSByZWFkb25seSBjYXJzOiBUcmFmZmljQ2FyW10gPSBbXTtcbiAgcHJpdmF0ZSByZWFkb25seSBjYXJCb2R5SW5zdDogVEhSRUUuSW5zdGFuY2VkTWVzaDtcbiAgcHJpdmF0ZSByZWFkb25seSBjYXJDYWJpbkluc3Q6IFRIUkVFLkluc3RhbmNlZE1lc2g7XG4gIHByaXZhdGUgcmVhZG9ubHkgaGVhZGxpZ2h0SW5zdDogVEhSRUUuSW5zdGFuY2VkTWVzaDtcbiAgcHJpdmF0ZSByZWFkb25seSBoZWFkbGlnaHRCZWFtSW5zdDogVEhSRUUuSW5zdGFuY2VkTWVzaDtcbiAgcHJpdmF0ZSByZWFkb25seSB0YWlsbGlnaHRJbnN0OiBUSFJFRS5JbnN0YW5jZWRNZXNoO1xuXG4gIC8vIEluc3RhbmNlZCBwZWRlc3RyaWFuIG1lc2hlc1xuICBwcml2YXRlIHJlYWRvbmx5IHBlZENvdW50ID0gNjQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGVkczogUGVkZXN0cmlhbltdID0gW107XG4gIHByaXZhdGUgcmVhZG9ubHkgcGVkQm9keUluc3Q6IFRIUkVFLkluc3RhbmNlZE1lc2g7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGVkSGVhZEluc3Q6IFRIUkVFLkluc3RhbmNlZE1lc2g7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBkdW1teSA9IG5ldyBUSFJFRS5PYmplY3QzRCgpO1xuICBwcml2YXRlIGxhc3RTbmFwWCA9IE51bWJlci5OYU47XG4gIHByaXZhdGUgbGFzdFNuYXBaID0gTnVtYmVyLk5hTjtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG5cbiAgY29uc3RydWN0b3Ioc2NlbmU6IFRIUkVFLlNjZW5lKSB7XG4gICAgdGhpcy5yb290LnBvc2l0aW9uLnkgPSBTVFJFRVRfWTtcbiAgICB0aGlzLnJvb3QuYWRkKHRoaXMuc25hcHBlZEdyb3VwKTtcblxuICAgIC8vIDEuIFRleHR1cmVkIGFzcGhhbHQgcm9hZCBuZXR3b3JrICsgc2lkZXdhbGtzICsgbGFuZSBtYXJraW5ncyArIGNyb3Nzd2Fsa3NcbiAgICBjb25zdCBzdHJlZXRUZXggPSB0aGlzLmNyZWF0ZUNpdHlCbG9ja1RleHR1cmUoKTtcbiAgICBzdHJlZXRUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBzdHJlZXRUZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBjb25zdCB0aWxlc0Fjcm9zcyA9IDc7XG4gICAgc3RyZWV0VGV4LnJlcGVhdC5zZXQodGlsZXNBY3Jvc3MsIHRpbGVzQWNyb3NzKTtcbiAgICBzdHJlZXRUZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuXG4gICAgY29uc3QgcGxhbmVTaXplID0gVElMRV9TSVpFICogdGlsZXNBY3Jvc3M7XG4gICAgY29uc3QgZ3JvdW5kTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogc3RyZWV0VGV4LFxuICAgICAgcm91Z2huZXNzOiAwLjQyLFxuICAgICAgbWV0YWxuZXNzOiAwLjE4LFxuICAgICAgZW1pc3NpdmU6IG5ldyBUSFJFRS5Db2xvcigweDEwMWMzNCksXG4gICAgICBlbWlzc2l2ZU1hcDogc3RyZWV0VGV4LFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNTUsXG4gICAgfSk7XG4gICAgY29uc3QgZ3JvdW5kID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkocGxhbmVTaXplLCBwbGFuZVNpemUpLCBncm91bmRNYXQpO1xuICAgIGdyb3VuZC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIHRoaXMuc25hcHBlZEdyb3VwLmFkZChncm91bmQpO1xuXG4gICAgLy8gMi4gSW5zdGFuY2VkIHN0cmVldCBsYW1wcyAmIGdsb3dpbmcgYXNwaGFsdCBsaWdodCBwb29scyBhbG9uZyB0aGUgc25hcHBlZCBncmlkXG4gICAgdGhpcy5idWlsZFN0cmVldExhbXBzKCk7XG5cbiAgICAvLyAzLiBJbnN0YW5jZWQgbW92aW5nIGNhcnMgKGJvZGllcywgY2FiaW5zLCBnbG93aW5nIGhlYWRsaWdodHMsIGhlYWRsaWdodCBncm91bmQgYmVhbXMsIHJlZCB0YWlsbGlnaHRzKVxuICAgIGNvbnN0IGJvZHlHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS45LCAwLjcyLCA0LjEpO1xuICAgIGNvbnN0IGJvZHlNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZmZmZmZmLFxuICAgICAgcm91Z2huZXNzOiAwLjMsXG4gICAgICBtZXRhbG5lc3M6IDAuNjUsXG4gICAgfSk7XG4gICAgdGhpcy5jYXJCb2R5SW5zdCA9IG5ldyBUSFJFRS5JbnN0YW5jZWRNZXNoKGJvZHlHZW8sIGJvZHlNYXQsIHRoaXMuY2FyQ291bnQpO1xuICAgIHRoaXMuY2FyQm9keUluc3QuZnJ1c3R1bUN1bGxlZCA9IGZhbHNlO1xuXG4gICAgY29uc3QgY2FiaW5HZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS42MiwgMC41NCwgMi4wNSk7XG4gICAgY29uc3QgY2FiaW5NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4MGMxNjI4LFxuICAgICAgcm91Z2huZXNzOiAwLjE1LFxuICAgICAgbWV0YWxuZXNzOiAwLjgsXG4gICAgfSk7XG4gICAgdGhpcy5jYXJDYWJpbkluc3QgPSBuZXcgVEhSRUUuSW5zdGFuY2VkTWVzaChjYWJpbkdlbywgY2FiaW5NYXQsIHRoaXMuY2FyQ291bnQpO1xuICAgIHRoaXMuY2FyQ2FiaW5JbnN0LmZydXN0dW1DdWxsZWQgPSBmYWxzZTtcblxuICAgIGNvbnN0IGxpZ2h0R2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNDIsIDAuMjQsIDAuMTgpO1xuICAgIGNvbnN0IGhlYWRNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmYzY2MgfSk7XG4gICAgY29uc3QgdGFpbE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmMjI0NCB9KTtcbiAgICAvLyAyIGhlYWRsaWdodHMgJiAyIHRhaWxsaWdodHMgcGVyIGNhclxuICAgIHRoaXMuaGVhZGxpZ2h0SW5zdCA9IG5ldyBUSFJFRS5JbnN0YW5jZWRNZXNoKGxpZ2h0R2VvLCBoZWFkTWF0LCB0aGlzLmNhckNvdW50ICogMik7XG4gICAgdGhpcy5oZWFkbGlnaHRJbnN0LmZydXN0dW1DdWxsZWQgPSBmYWxzZTtcbiAgICB0aGlzLnRhaWxsaWdodEluc3QgPSBuZXcgVEhSRUUuSW5zdGFuY2VkTWVzaChsaWdodEdlbywgdGFpbE1hdCwgdGhpcy5jYXJDb3VudCAqIDIpO1xuICAgIHRoaXMudGFpbGxpZ2h0SW5zdC5mcnVzdHVtQ3VsbGVkID0gZmFsc2U7XG5cbiAgICAvLyBTb2Z0IGFkZGl0aXZlIGhlYWRsaWdodCBjb25lIG9uIHdldCBhc3BoYWx0IGFoZWFkIG9mIGVhY2ggY2FyXG4gICAgY29uc3QgYmVhbVRleCA9IHRoaXMuY3JlYXRlSGVhZGxpZ2h0QmVhbVRleHR1cmUoKTtcbiAgICBjb25zdCBiZWFtR2VvID0gbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMy4yLCA3LjUpO1xuICAgIGJlYW1HZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGNvbnN0IGJlYW1NYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBiZWFtVGV4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjUyLFxuICAgICAgYmxlbmRpbmc6IFRIUkVFLkFkZGl0aXZlQmxlbmRpbmcsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICB9KTtcbiAgICB0aGlzLmhlYWRsaWdodEJlYW1JbnN0ID0gbmV3IFRIUkVFLkluc3RhbmNlZE1lc2goYmVhbUdlbywgYmVhbU1hdCwgdGhpcy5jYXJDb3VudCk7XG4gICAgdGhpcy5oZWFkbGlnaHRCZWFtSW5zdC5mcnVzdHVtQ3VsbGVkID0gZmFsc2U7XG5cbiAgICB0aGlzLnJvb3QuYWRkKFxuICAgICAgdGhpcy5jYXJCb2R5SW5zdCxcbiAgICAgIHRoaXMuY2FyQ2FiaW5JbnN0LFxuICAgICAgdGhpcy5oZWFkbGlnaHRJbnN0LFxuICAgICAgdGhpcy5oZWFkbGlnaHRCZWFtSW5zdCxcbiAgICAgIHRoaXMudGFpbGxpZ2h0SW5zdFxuICAgICk7XG5cbiAgICB0aGlzLmluaXRUcmFmZmljKCk7XG5cbiAgICAvLyA0LiBJbnN0YW5jZWQgc3R5bGl6ZWQgcGVkZXN0cmlhbnMgd2Fsa2luZyBhbG9uZyBzaWRld2Fsa3NcbiAgICBjb25zdCBwZWRCb2R5R2VvID0gbmV3IFRIUkVFLkNhcHN1bGVHZW9tZXRyeSgwLjI0LCAwLjcyLCA0LCA2KTtcbiAgICBjb25zdCBwZWRCb2R5TWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGZmZmZmZixcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgxODJhNDQpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsXG4gICAgICByb3VnaG5lc3M6IDAuNixcbiAgICB9KTtcbiAgICB0aGlzLnBlZEJvZHlJbnN0ID0gbmV3IFRIUkVFLkluc3RhbmNlZE1lc2gocGVkQm9keUdlbywgcGVkQm9keU1hdCwgdGhpcy5wZWRDb3VudCk7XG4gICAgdGhpcy5wZWRCb2R5SW5zdC5mcnVzdHVtQ3VsbGVkID0gZmFsc2U7XG5cbiAgICBjb25zdCBwZWRIZWFkR2VvID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDAuMiwgNiwgNik7XG4gICAgY29uc3QgcGVkSGVhZE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGU2ZDZjOCB9KTtcbiAgICB0aGlzLnBlZEhlYWRJbnN0ID0gbmV3IFRIUkVFLkluc3RhbmNlZE1lc2gocGVkSGVhZEdlbywgcGVkSGVhZE1hdCwgdGhpcy5wZWRDb3VudCk7XG4gICAgdGhpcy5wZWRIZWFkSW5zdC5mcnVzdHVtQ3VsbGVkID0gZmFsc2U7XG5cbiAgICB0aGlzLnJvb3QuYWRkKHRoaXMucGVkQm9keUluc3QsIHRoaXMucGVkSGVhZEluc3QpO1xuICAgIHRoaXMuaW5pdFBlZGVzdHJpYW5zKCk7XG5cbiAgICBzY2VuZS5hZGQodGhpcy5yb290KTtcbiAgICB0aGlzLnVwZGF0ZSgwLjAxNiwgMCwgMCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUNpdHlCbG9ja1RleHR1cmUoKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3Qgc2l6ZSA9IDEwMjQ7XG4gICAgY29uc3QgYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgIGMud2lkdGggPSBzaXplO1xuICAgIGMuaGVpZ2h0ID0gc2l6ZTtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuXG4gICAgLy8gQmFzZSBkYXJrIHVyYmFuIGNvdXJ0eWFyZCAvIGJ1aWxkaW5nIHBsaW50aFxuICAgIGN0eC5maWxsU3R5bGUgPSAnIzA5MGUxYyc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuXG4gICAgLy8gU3VidGxlIGNvbmNyZXRlIGJsb2NrIGdyaWQgb24gcGxhemFzXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNzAsIDExMCwgMTY1LCAwLjEyKSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzaXplOyBpICs9IDY0KSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGksIDApO1xuICAgICAgY3R4LmxpbmVUbyhpLCBzaXplKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMCwgaSk7XG4gICAgICBjdHgubGluZVRvKHNpemUsIGkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIFJvYWQgYmFuZCBydW5zIHRocm91Z2ggdGhlIGNlbnRlciAoMC41ICogc2l6ZSkgYWxvbmcgYm90aCBYIGFuZCBZIGF4ZXNcbiAgICBjb25zdCBjeCA9IHNpemUgKiAwLjU7XG4gICAgY29uc3Qgcm9hZEhhbGZQeCA9IChST0FEX0hBTEZfVyAvIFRJTEVfU0laRSkgKiBzaXplOyAgICAgIC8vIH4xMzJweFxuICAgIGNvbnN0IHdhbGtIYWxmUHggPSAoKFNJREVXQUxLX0VER0UgKyAxLjgpIC8gVElMRV9TSVpFKSAqIHNpemU7IC8vIH4xOTZweFxuXG4gICAgLy8gU2lkZXdhbGtzIChsaWdodGVyIGNvb2wgc2xhdGUgY29uY3JldGUpXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjMWIyNzNlJztcbiAgICBjdHguZmlsbFJlY3QoY3ggLSB3YWxrSGFsZlB4LCAwLCB3YWxrSGFsZlB4ICogMiwgc2l6ZSk7XG4gICAgY3R4LmZpbGxSZWN0KDAsIGN4IC0gd2Fsa0hhbGZQeCwgc2l6ZSwgd2Fsa0hhbGZQeCAqIDIpO1xuXG4gICAgLy8gU3VidGxlIHNpZGV3YWxrIGN1cmIgaGlnaGxpZ2h0XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTEwLCAxNzUsIDIzNSwgMC4yOCknO1xuICAgIGN0eC5saW5lV2lkdGggPSA0O1xuICAgIGN0eC5zdHJva2VSZWN0KGN4IC0gcm9hZEhhbGZQeCAtIDIsIDAsIHJvYWRIYWxmUHggKiAyICsgNCwgc2l6ZSk7XG4gICAgY3R4LnN0cm9rZVJlY3QoMCwgY3ggLSByb2FkSGFsZlB4IC0gMiwgc2l6ZSwgcm9hZEhhbGZQeCAqIDIgKyA0KTtcblxuICAgIC8vIERhcmsgd2V0IGFzcGhhbHQgcm9hZHNcbiAgICBjdHguZmlsbFN0eWxlID0gJyMwYjEwMWInO1xuICAgIGN0eC5maWxsUmVjdChjeCAtIHJvYWRIYWxmUHgsIDAsIHJvYWRIYWxmUHggKiAyLCBzaXplKTtcbiAgICBjdHguZmlsbFJlY3QoMCwgY3ggLSByb2FkSGFsZlB4LCBzaXplLCByb2FkSGFsZlB4ICogMik7XG5cbiAgICAvLyBTdWJ0bGUgd2V0IGFzcGhhbHQgc2hlZW4gc3RyZWFrc1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg2NSwgMTMwLCAyMTAsIDAuMDgpJztcbiAgICBjdHguZmlsbFJlY3QoY3ggLSByb2FkSGFsZlB4ICsgMTQsIDAsIDI2LCBzaXplKTtcbiAgICBjdHguZmlsbFJlY3QoY3ggKyByb2FkSGFsZlB4IC0gNDAsIDAsIDI2LCBzaXplKTtcbiAgICBjdHguZmlsbFJlY3QoMCwgY3ggLSByb2FkSGFsZlB4ICsgMTQsIHNpemUsIDI2KTtcbiAgICBjdHguZmlsbFJlY3QoMCwgY3ggKyByb2FkSGFsZlB4IC0gNDAsIHNpemUsIDI2KTtcblxuICAgIC8vIFllbGxvdy9hbWJlciBkb3VibGUgY2VudGVyIGRpdmlkZXIgbGluZXMgKHN0b3BwaW5nIGJlZm9yZSBpbnRlcnNlY3Rpb24pXG4gICAgY29uc3QgaW50ZXJNYXJnaW4gPSByb2FkSGFsZlB4ICsgMzI7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjZTViODRiJztcbiAgICBjb25zdCBkcmF3Q2VudGVyTGluZXMgPSAodmVydGljYWw6IGJvb2xlYW4pID0+IHtcbiAgICAgIGZvciAoY29uc3Qgb2ZmIG9mIFstNCwgNF0pIHtcbiAgICAgICAgaWYgKHZlcnRpY2FsKSB7XG4gICAgICAgICAgY3R4LmZpbGxSZWN0KGN4ICsgb2ZmIC0gMS41LCAwLCAzLCBjeCAtIGludGVyTWFyZ2luKTtcbiAgICAgICAgICBjdHguZmlsbFJlY3QoY3ggKyBvZmYgLSAxLjUsIGN4ICsgaW50ZXJNYXJnaW4sIDMsIHNpemUgLSAoY3ggKyBpbnRlck1hcmdpbikpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGN0eC5maWxsUmVjdCgwLCBjeCArIG9mZiAtIDEuNSwgY3ggLSBpbnRlck1hcmdpbiwgMyk7XG4gICAgICAgICAgY3R4LmZpbGxSZWN0KGN4ICsgaW50ZXJNYXJnaW4sIGN4ICsgb2ZmIC0gMS41LCBzaXplIC0gKGN4ICsgaW50ZXJNYXJnaW4pLCAzKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH07XG4gICAgZHJhd0NlbnRlckxpbmVzKHRydWUpO1xuICAgIGRyYXdDZW50ZXJMaW5lcyhmYWxzZSk7XG5cbiAgICAvLyBEYXNoZWQgd2hpdGUgbGFuZSBtYXJraW5ncyBvbiBvdXRlciBsYW5lc1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMDUsIDIzMCwgMjU1LCAwLjU1KSc7XG4gICAgY29uc3QgbGFuZU9mZiA9IHJvYWRIYWxmUHggKiAwLjUyO1xuICAgIGZvciAobGV0IHBvcyA9IDEyOyBwb3MgPCBzaXplOyBwb3MgKz0gNDQpIHtcbiAgICAgIGlmIChNYXRoLmFicyhwb3MgLSBjeCkgPCBpbnRlck1hcmdpbikgY29udGludWU7XG4gICAgICBjdHguZmlsbFJlY3QoY3ggLSBsYW5lT2ZmIC0gMS41LCBwb3MsIDMsIDIyKTtcbiAgICAgIGN0eC5maWxsUmVjdChjeCArIGxhbmVPZmYgLSAxLjUsIHBvcywgMywgMjIpO1xuICAgICAgY3R4LmZpbGxSZWN0KHBvcywgY3ggLSBsYW5lT2ZmIC0gMS41LCAyMiwgMyk7XG4gICAgICBjdHguZmlsbFJlY3QocG9zLCBjeCArIGxhbmVPZmYgLSAxLjUsIDIyLCAzKTtcbiAgICB9XG5cbiAgICAvLyBDcmlzcCBpbGx1bWluYXRlZCBjcm9zc3dhbGsgemVicmEgc3RyaXBlcyBhdCBhbGwgNCBzaWRlcyBvZiB0aGUgaW50ZXJzZWN0aW9uXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDIyMCwgMjQwLCAyNTUsIDAuNzIpJztcbiAgICBjb25zdCBzdHJpcGVDb3VudCA9IDc7XG4gICAgY29uc3Qgc3BhbiA9IHJvYWRIYWxmUHggKiAxLjcyO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RyaXBlQ291bnQ7IGkrKykge1xuICAgICAgY29uc3QgdCA9IC1zcGFuICogMC41ICsgKGkgLyAoc3RyaXBlQ291bnQgLSAxKSkgKiBzcGFuO1xuICAgICAgLy8gVG9wICYgYm90dG9tIGNyb3Nzd2Fsa3NcbiAgICAgIGN0eC5maWxsUmVjdChjeCArIHQgLSA3LCBjeCAtIHJvYWRIYWxmUHggLSAyNCwgMTQsIDIyKTtcbiAgICAgIGN0eC5maWxsUmVjdChjeCArIHQgLSA3LCBjeCArIHJvYWRIYWxmUHggKyAyLCAxNCwgMjIpO1xuICAgICAgLy8gTGVmdCAmIHJpZ2h0IGNyb3Nzd2Fsa3NcbiAgICAgIGN0eC5maWxsUmVjdChjeCAtIHJvYWRIYWxmUHggLSAyNCwgY3ggKyB0IC0gNywgMjIsIDE0KTtcbiAgICAgIGN0eC5maWxsUmVjdChjeCArIHJvYWRIYWxmUHggKyAyLCBjeCArIHQgLSA3LCAyMiwgMTQpO1xuICAgIH1cblxuICAgIHJldHVybiBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTGlnaHRQb29sVGV4dHVyZSgpOiBUSFJFRS5DYW52YXNUZXh0dXJlIHtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IDEyODtcbiAgICBjLmhlaWdodCA9IDEyODtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoNjQsIDY0LCA0LCA2NCwgNjQsIDYyKTtcbiAgICBnLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsIDIxNSwgMTQwLCAwLjg1KScpO1xuICAgIGcuYWRkQ29sb3JTdG9wKDAuNDUsICdyZ2JhKDEzMCwgMjAwLCAyNTUsIDAuMzIpJyk7XG4gICAgZy5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMzAsIDgwLCAxNjAsIDAuMCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZztcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgMTI4LCAxMjgpO1xuICAgIHJldHVybiBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSGVhZGxpZ2h0QmVhbVRleHR1cmUoKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3QgYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgIGMud2lkdGggPSAxMjg7XG4gICAgYy5oZWlnaHQgPSAxMjg7XG4gICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCcyZCcpITtcbiAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDY0LCAxMjgsIDY0LCAwKTtcbiAgICBnLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsIDI0NCwgMjAwLCAwLjg1KScpO1xuICAgIGcuYWRkQ29sb3JTdG9wKDAuNTUsICdyZ2JhKDIwMCwgMjMyLCAyNTUsIDAuMjUpJyk7XG4gICAgZy5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMTIwLCAxOTAsIDI1NSwgMC4wKScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKDQyLCAxMjgpO1xuICAgIGN0eC5saW5lVG8oODYsIDEyOCk7XG4gICAgY3R4LmxpbmVUbygxMjQsIDApO1xuICAgIGN0eC5saW5lVG8oNCwgMCk7XG4gICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgcmV0dXJuIG5ldyBUSFJFRS5DYW52YXNUZXh0dXJlKGMpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFN0cmVldExhbXBzKCk6IHZvaWQge1xuICAgIGNvbnN0IHBvc2l0aW9uczogeyB4OiBudW1iZXI7IHo6IG51bWJlcjsgYXJtRHg6IG51bWJlcjsgYXJtRHo6IG51bWJlcjsgd2FybTogYm9vbGVhbiB9W10gPSBbXTtcbiAgICAvLyBQbGFjZSBzdHJlZXQgbGFtcHMgYWxvbmcgcm9hZHMgaW4gYSA1eDUgdGlsZSByYWRpdXMgYXJvdW5kIHNuYXBwZWQgY2VudGVyXG4gICAgZm9yIChsZXQgZ3ggPSAtMjsgZ3ggPD0gMjsgZ3grKykge1xuICAgICAgZm9yIChsZXQgZ3ogPSAtMjsgZ3ogPD0gMjsgZ3orKykge1xuICAgICAgICBjb25zdCBjeCA9IGd4ICogVElMRV9TSVpFO1xuICAgICAgICBjb25zdCBjeiA9IGd6ICogVElMRV9TSVpFO1xuICAgICAgICAvLyA0IGNvcm5lciBsYW1wcyBuZWFyIGVhY2ggaW50ZXJzZWN0aW9uICsgMiBtaWQtYmxvY2sgbGFtcHNcbiAgICAgICAgY29uc3Qgb2Zmc2V0cyA9IFtcbiAgICAgICAgICB7IHg6IGN4IC0gU0lERVdBTEtfRURHRSwgejogY3ogLSAxNCwgYXJtRHg6IDEuMSwgYXJtRHo6IDAsIHdhcm06IHRydWUgfSxcbiAgICAgICAgICB7IHg6IGN4ICsgU0lERVdBTEtfRURHRSwgejogY3ogKyAxNCwgYXJtRHg6IC0xLjEsIGFybUR6OiAwLCB3YXJtOiBmYWxzZSB9LFxuICAgICAgICAgIHsgeDogY3ggLSAxNiwgejogY3ogKyBTSURFV0FMS19FREdFLCBhcm1EeDogMCwgYXJtRHo6IC0xLjEsIHdhcm06IHRydWUgfSxcbiAgICAgICAgICB7IHg6IGN4ICsgMTYsIHo6IGN6IC0gU0lERVdBTEtfRURHRSwgYXJtRHg6IDAsIGFybUR6OiAxLjEsIHdhcm06IGZhbHNlIH0sXG4gICAgICAgIF07XG4gICAgICAgIGZvciAoY29uc3QgbyBvZiBvZmZzZXRzKSB7XG4gICAgICAgICAgcG9zaXRpb25zLnB1c2gobyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBjb3VudCA9IHBvc2l0aW9ucy5sZW5ndGg7XG4gICAgY29uc3QgcG9sZUdlbyA9IG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMTIsIDAuMTYsIDYuMiwgNik7XG4gICAgY29uc3QgcG9sZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHgyNjM1NTAsXG4gICAgICByb3VnaG5lc3M6IDAuNCxcbiAgICAgIG1ldGFsbmVzczogMC43LFxuICAgIH0pO1xuICAgIGNvbnN0IHBvbGVJbnN0ID0gbmV3IFRIUkVFLkluc3RhbmNlZE1lc2gocG9sZUdlbywgcG9sZU1hdCwgY291bnQpO1xuXG4gICAgY29uc3QgYnVsYkdlbyA9IG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjM2LCA4LCA2KTtcbiAgICBjb25zdCBidWxiTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZmZmZmZmIH0pO1xuICAgIGNvbnN0IGJ1bGJJbnN0ID0gbmV3IFRIUkVFLkluc3RhbmNlZE1lc2goYnVsYkdlbywgYnVsYk1hdCwgY291bnQpO1xuXG4gICAgY29uc3QgcG9vbFRleCA9IHRoaXMuY3JlYXRlTGlnaHRQb29sVGV4dHVyZSgpO1xuICAgIGNvbnN0IHBvb2xHZW8gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxMS41LCAxMS41KTtcbiAgICBwb29sR2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICBjb25zdCBwb29sTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIG1hcDogcG9vbFRleCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC41OCxcbiAgICAgIGJsZW5kaW5nOiBUSFJFRS5BZGRpdGl2ZUJsZW5kaW5nLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSk7XG4gICAgY29uc3QgcG9vbEluc3QgPSBuZXcgVEhSRUUuSW5zdGFuY2VkTWVzaChwb29sR2VvLCBwb29sTWF0LCBjb3VudCk7XG5cbiAgICBjb25zdCB3YXJtQ29sID0gbmV3IFRIUkVFLkNvbG9yKDB4ZmZkNDhhKTtcbiAgICBjb25zdCBjeWFuQ29sID0gbmV3IFRIUkVFLkNvbG9yKDB4N2JlZWZmKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHBvc2l0aW9uc1tpXTtcbiAgICAgIHRoaXMuZHVtbXkucG9zaXRpb24uc2V0KHAueCwgMy4xLCBwLnopO1xuICAgICAgdGhpcy5kdW1teS5yb3RhdGlvbi5zZXQoMCwgMCwgMCk7XG4gICAgICB0aGlzLmR1bW15LnNjYWxlLnNldCgxLCAxLCAxKTtcbiAgICAgIHRoaXMuZHVtbXkudXBkYXRlTWF0cml4KCk7XG4gICAgICBwb2xlSW5zdC5zZXRNYXRyaXhBdChpLCB0aGlzLmR1bW15Lm1hdHJpeCk7XG5cbiAgICAgIHRoaXMuZHVtbXkucG9zaXRpb24uc2V0KHAueCArIHAuYXJtRHgsIDYuMSwgcC56ICsgcC5hcm1Eeik7XG4gICAgICB0aGlzLmR1bW15LnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgYnVsYkluc3Quc2V0TWF0cml4QXQoaSwgdGhpcy5kdW1teS5tYXRyaXgpO1xuICAgICAgYnVsYkluc3Quc2V0Q29sb3JBdChpLCBwLndhcm0gPyB3YXJtQ29sIDogY3lhbkNvbCk7XG5cbiAgICAgIHRoaXMuZHVtbXkucG9zaXRpb24uc2V0KHAueCArIHAuYXJtRHggKiAxLjQsIDAuMDgsIHAueiArIHAuYXJtRHogKiAxLjQpO1xuICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHBvb2xJbnN0LnNldE1hdHJpeEF0KGksIHRoaXMuZHVtbXkubWF0cml4KTtcbiAgICB9XG5cbiAgICBwb2xlSW5zdC5pbnN0YW5jZU1hdHJpeC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgYnVsYkluc3QuaW5zdGFuY2VNYXRyaXgubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIGlmIChidWxiSW5zdC5pbnN0YW5jZUNvbG9yKSBidWxiSW5zdC5pbnN0YW5jZUNvbG9yLm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICBwb29sSW5zdC5pbnN0YW5jZU1hdHJpeC5uZWVkc1VwZGF0ZSA9IHRydWU7XG5cbiAgICB0aGlzLnNuYXBwZWRHcm91cC5hZGQocG9sZUluc3QsIGJ1bGJJbnN0LCBwb29sSW5zdCk7XG4gIH1cblxuICBwcml2YXRlIGluaXRUcmFmZmljKCk6IHZvaWQge1xuICAgIGNvbnN0IGNhclBhbGV0dGUgPSBbXG4gICAgICBuZXcgVEhSRUUuQ29sb3IoMHgyODNhNWMpLFxuICAgICAgbmV3IFRIUkVFLkNvbG9yKDB4MWYyYjQyKSxcbiAgICAgIG5ldyBUSFJFRS5Db2xvcigweDRhMjQ0NCksXG4gICAgICBuZXcgVEhSRUUuQ29sb3IoMHgxZDQ1NTgpLFxuICAgICAgbmV3IFRIUkVFLkNvbG9yKDB4M2E0ODY0KSxcbiAgICAgIG5ldyBUSFJFRS5Db2xvcigweDUyMzE0MiksXG4gICAgXTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5jYXJDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBheGlzOiAneCcgfCAneicgPSBpICUgMiA9PT0gMCA/ICd6JyA6ICd4JztcbiAgICAgIGNvbnN0IGRpcjogMSB8IC0xID0gKGkgPj4gMSkgJSAyID09PSAwID8gMSA6IC0xO1xuICAgICAgY29uc3QgZ3JpZEluZGV4ID0gKGkgJSA1KSAtIDI7IC8vIC0yLCAtMSwgMCwgKzEsICsyXG4gICAgICBjb25zdCBvdXRlckxhbmUgPSAoaSAlIDMgPT09IDAgPyAxLjg1IDogNC4yKTtcbiAgICAgIC8vIFJpZ2h0LWhhbmQgdHJhZmZpYyBsYW5lIG9mZnNldFxuICAgICAgY29uc3QgbGFuZUNvb3JkID0gZGlyICogb3V0ZXJMYW5lO1xuICAgICAgY29uc3QgcG9zQWxvbmcgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyMjA7XG4gICAgICBjb25zdCBzcGVlZCA9IDExICsgTWF0aC5yYW5kb20oKSAqIDExO1xuXG4gICAgICB0aGlzLmNhcnMucHVzaCh7XG4gICAgICAgIGF4aXMsXG4gICAgICAgIGRpcixcbiAgICAgICAgbGFuZUNvb3JkLFxuICAgICAgICBncmlkSW5kZXgsXG4gICAgICAgIHBvc0Fsb25nLFxuICAgICAgICBzcGVlZCxcbiAgICAgICAgbGVuZ3RoOiAzLjggKyBNYXRoLnJhbmRvbSgpICogMC45LFxuICAgICAgICB3aWR0aDogMS44ICsgTWF0aC5yYW5kb20oKSAqIDAuMjUsXG4gICAgICAgIGhlaWdodDogMC43ICsgTWF0aC5yYW5kb20oKSAqIDAuMjIsXG4gICAgICB9KTtcblxuICAgICAgdGhpcy5jYXJCb2R5SW5zdC5zZXRDb2xvckF0KGksIGNhclBhbGV0dGVbaSAlIGNhclBhbGV0dGUubGVuZ3RoXSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmNhckJvZHlJbnN0Lmluc3RhbmNlQ29sb3IpIHtcbiAgICAgIHRoaXMuY2FyQm9keUluc3QuaW5zdGFuY2VDb2xvci5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0UGVkZXN0cmlhbnMoKTogdm9pZCB7XG4gICAgY29uc3QgY29hdFBhbGV0dGUgPSBbXG4gICAgICBuZXcgVEhSRUUuQ29sb3IoMHg0OGI4ZmYpLFxuICAgICAgbmV3IFRIUkVFLkNvbG9yKDB4ZmY2OGI4KSxcbiAgICAgIG5ldyBUSFJFRS5Db2xvcigweDljYjhkOCksXG4gICAgICBuZXcgVEhSRUUuQ29sb3IoMHhmZmM5NzgpLFxuICAgICAgbmV3IFRIUkVFLkNvbG9yKDB4N2M4NmZmKSxcbiAgICAgIG5ldyBUSFJFRS5Db2xvcigweGQ4ZTZmOCksXG4gICAgXTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5wZWRDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBheGlzOiAneCcgfCAneicgPSBpICUgMiA9PT0gMCA/ICd6JyA6ICd4JztcbiAgICAgIGNvbnN0IGRpcjogMSB8IC0xID0gKGkgPj4gMSkgJSAyID09PSAwID8gMSA6IC0xO1xuICAgICAgY29uc3QgZ3JpZEluZGV4ID0gKGkgJSA1KSAtIDI7XG4gICAgICBjb25zdCBzaWRlID0gKGkgJSA0IDwgMiA/IDEgOiAtMSk7XG4gICAgICBjb25zdCBzaWRld2Fsa09mZnNldCA9IHNpZGUgKiAoU0lERVdBTEtfRURHRSArIDAuNSArIE1hdGgucmFuZG9tKCkgKiAxLjEpO1xuICAgICAgdGhpcy5wZWRzLnB1c2goe1xuICAgICAgICBheGlzLFxuICAgICAgICBkaXIsXG4gICAgICAgIHNpZGV3YWxrT2Zmc2V0LFxuICAgICAgICBncmlkSW5kZXgsXG4gICAgICAgIHBvc0Fsb25nOiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxOTAsXG4gICAgICAgIHNwZWVkOiAxLjYgKyBNYXRoLnJhbmRvbSgpICogMS40LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnBlZEJvZHlJbnN0LnNldENvbG9yQXQoaSwgY29hdFBhbGV0dGVbaSAlIGNvYXRQYWxldHRlLmxlbmd0aF0pO1xuICAgIH1cbiAgICBpZiAodGhpcy5wZWRCb2R5SW5zdC5pbnN0YW5jZUNvbG9yKSB7XG4gICAgICB0aGlzLnBlZEJvZHlJbnN0Lmluc3RhbmNlQ29sb3IubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZHQ6IG51bWJlciwgZm9jdXNYOiBudW1iZXIsIGZvY3VzWjogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIFNuYXAgc3RhdGljIHN0cmVldCBibG9jayBncmlkIHRvIG5lYXJlc3QgVElMRV9TSVpFIGFyb3VuZCBmb2N1c1gsIGZvY3VzWlxuICAgIGNvbnN0IHNuYXBYID0gTWF0aC5yb3VuZChmb2N1c1ggLyBUSUxFX1NJWkUpICogVElMRV9TSVpFO1xuICAgIGNvbnN0IHNuYXBaID0gTWF0aC5yb3VuZChmb2N1c1ogLyBUSUxFX1NJWkUpICogVElMRV9TSVpFO1xuICAgIGlmIChzbmFwWCAhPT0gdGhpcy5sYXN0U25hcFggfHwgc25hcFogIT09IHRoaXMubGFzdFNuYXBaKSB7XG4gICAgICB0aGlzLnNuYXBwZWRHcm91cC5wb3NpdGlvbi5zZXQoc25hcFgsIDAsIHNuYXBaKTtcbiAgICAgIHRoaXMubGFzdFNuYXBYID0gc25hcFg7XG4gICAgICB0aGlzLmxhc3RTbmFwWiA9IHNuYXBaO1xuICAgIH1cblxuICAgIGNvbnN0IHdyYXBIYWxmID0gMTE1O1xuXG4gICAgLy8gVXBkYXRlIG1vdmluZyB0cmFmZmljIGNhcnNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuY2FyQ291bnQ7IGkrKykge1xuICAgICAgY29uc3QgY2FyID0gdGhpcy5jYXJzW2ldO1xuICAgICAgY2FyLnBvc0Fsb25nICs9IGNhci5kaXIgKiBjYXIuc3BlZWQgKiBkdDtcblxuICAgICAgLy8gV3JhcCByZWxhdGl2ZSB0byBmb2N1cyBhbG9uZyB0aGUgdHJhdmVsIGF4aXNcbiAgICAgIGNvbnN0IGZvY3VzQWxvbmcgPSBjYXIuYXhpcyA9PT0gJ3onID8gZm9jdXNaIDogZm9jdXNYO1xuICAgICAgd2hpbGUgKGNhci5wb3NBbG9uZyA+IGZvY3VzQWxvbmcgKyB3cmFwSGFsZikgY2FyLnBvc0Fsb25nIC09IHdyYXBIYWxmICogMjtcbiAgICAgIHdoaWxlIChjYXIucG9zQWxvbmcgPCBmb2N1c0Fsb25nIC0gd3JhcEhhbGYpIGNhci5wb3NBbG9uZyArPSB3cmFwSGFsZiAqIDI7XG5cbiAgICAgIGNvbnN0IHJvYWRDZW50ZXIgPSAoY2FyLmF4aXMgPT09ICd6JyA/IHNuYXBYIDogc25hcFopICsgY2FyLmdyaWRJbmRleCAqIFRJTEVfU0laRTtcbiAgICAgIGxldCB3eDogbnVtYmVyO1xuICAgICAgbGV0IHd6OiBudW1iZXI7XG4gICAgICBsZXQgcm90WTogbnVtYmVyO1xuICAgICAgaWYgKGNhci5heGlzID09PSAneicpIHtcbiAgICAgICAgd3ggPSByb2FkQ2VudGVyIC0gY2FyLmxhbmVDb29yZDtcbiAgICAgICAgd3ogPSBjYXIucG9zQWxvbmc7XG4gICAgICAgIHJvdFkgPSBjYXIuZGlyID4gMCA/IDAgOiBNYXRoLlBJOyAvLyArWiBmb3J3YXJkIHdoZW4gcm90WT0wXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB3eCA9IGNhci5wb3NBbG9uZztcbiAgICAgICAgd3ogPSByb2FkQ2VudGVyICsgY2FyLmxhbmVDb29yZDtcbiAgICAgICAgcm90WSA9IGNhci5kaXIgPiAwID8gTWF0aC5QSSAvIDIgOiAtTWF0aC5QSSAvIDI7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGZ3ZFggPSBNYXRoLnNpbihyb3RZKTtcbiAgICAgIGNvbnN0IGZ3ZFogPSBNYXRoLmNvcyhyb3RZKTtcbiAgICAgIGNvbnN0IHJpZ2h0WCA9IE1hdGguY29zKHJvdFkpO1xuICAgICAgY29uc3QgcmlnaHRaID0gLU1hdGguc2luKHJvdFkpO1xuXG4gICAgICAvLyBDYXIgbG93ZXIgYm9keVxuICAgICAgdGhpcy5kdW1teS5wb3NpdGlvbi5zZXQod3gsIDAuNTUsIHd6KTtcbiAgICAgIHRoaXMuZHVtbXkucm90YXRpb24uc2V0KDAsIHJvdFksIDApO1xuICAgICAgdGhpcy5kdW1teS5zY2FsZS5zZXQoY2FyLndpZHRoIC8gMS45LCBjYXIuaGVpZ2h0IC8gMC43MiwgY2FyLmxlbmd0aCAvIDQuMSk7XG4gICAgICB0aGlzLmR1bW15LnVwZGF0ZU1hdHJpeCgpO1xuICAgICAgdGhpcy5jYXJCb2R5SW5zdC5zZXRNYXRyaXhBdChpLCB0aGlzLmR1bW15Lm1hdHJpeCk7XG5cbiAgICAgIC8vIENhciBjYWJpblxuICAgICAgdGhpcy5kdW1teS5wb3NpdGlvbi5zZXQod3ggLSBmd2RYICogMC4yLCAwLjU1ICsgY2FyLmhlaWdodCAqIDAuNjgsIHd6IC0gZndkWiAqIDAuMik7XG4gICAgICB0aGlzLmR1bW15LnNjYWxlLnNldChjYXIud2lkdGggLyAxLjksIDEsIGNhci5sZW5ndGggLyA0LjEpO1xuICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMuY2FyQ2FiaW5JbnN0LnNldE1hdHJpeEF0KGksIHRoaXMuZHVtbXkubWF0cml4KTtcblxuICAgICAgLy8gSGVhZGxpZ2h0cyAoMiBmcm9udCBsYW1wcylcbiAgICAgIGNvbnN0IGhhbGZMID0gY2FyLmxlbmd0aCAqIDAuNTtcbiAgICAgIGNvbnN0IGhhbGZXID0gY2FyLndpZHRoICogMC4zNDtcbiAgICAgIHRoaXMuZHVtbXkuc2NhbGUuc2V0KDEsIDEsIDEpO1xuICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPCAyOyBzKyspIHtcbiAgICAgICAgY29uc3Qgc2lkZSA9IHMgPT09IDAgPyAtMSA6IDE7XG4gICAgICAgIHRoaXMuZHVtbXkucG9zaXRpb24uc2V0KFxuICAgICAgICAgIHd4ICsgZndkWCAqIGhhbGZMICsgcmlnaHRYICogc2lkZSAqIGhhbGZXLFxuICAgICAgICAgIDAuNTYsXG4gICAgICAgICAgd3ogKyBmd2RaICogaGFsZkwgKyByaWdodFogKiBzaWRlICogaGFsZldcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgICAgdGhpcy5oZWFkbGlnaHRJbnN0LnNldE1hdHJpeEF0KGkgKiAyICsgcywgdGhpcy5kdW1teS5tYXRyaXgpO1xuXG4gICAgICAgIC8vIFRhaWxsaWdodHMgKDIgcmVhciByZWQgbGFtcHMpXG4gICAgICAgIHRoaXMuZHVtbXkucG9zaXRpb24uc2V0KFxuICAgICAgICAgIHd4IC0gZndkWCAqIGhhbGZMICsgcmlnaHRYICogc2lkZSAqIGhhbGZXLFxuICAgICAgICAgIDAuNTgsXG4gICAgICAgICAgd3ogLSBmd2RaICogaGFsZkwgKyByaWdodFogKiBzaWRlICogaGFsZldcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgICAgdGhpcy50YWlsbGlnaHRJbnN0LnNldE1hdHJpeEF0KGkgKiAyICsgcywgdGhpcy5kdW1teS5tYXRyaXgpO1xuICAgICAgfVxuXG4gICAgICAvLyBHbG93aW5nIGhlYWRsaWdodCBiZWFtIG9uIHdldCBhc3BoYWx0IGFoZWFkIG9mIGNhclxuICAgICAgdGhpcy5kdW1teS5wb3NpdGlvbi5zZXQod3ggKyBmd2RYICogKGhhbGZMICsgMy40KSwgMC4xLCB3eiArIGZ3ZFogKiAoaGFsZkwgKyAzLjQpKTtcbiAgICAgIHRoaXMuZHVtbXkucm90YXRpb24uc2V0KDAsIHJvdFkgKyBNYXRoLlBJLCAwKTtcbiAgICAgIHRoaXMuZHVtbXkuc2NhbGUuc2V0KDEsIDEsIDEpO1xuICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMuaGVhZGxpZ2h0QmVhbUluc3Quc2V0TWF0cml4QXQoaSwgdGhpcy5kdW1teS5tYXRyaXgpO1xuICAgIH1cblxuICAgIHRoaXMuY2FyQm9keUluc3QuaW5zdGFuY2VNYXRyaXgubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIHRoaXMuY2FyQ2FiaW5JbnN0Lmluc3RhbmNlTWF0cml4Lm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICB0aGlzLmhlYWRsaWdodEluc3QuaW5zdGFuY2VNYXRyaXgubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIHRoaXMudGFpbGxpZ2h0SW5zdC5pbnN0YW5jZU1hdHJpeC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgdGhpcy5oZWFkbGlnaHRCZWFtSW5zdC5pbnN0YW5jZU1hdHJpeC5uZWVkc1VwZGF0ZSA9IHRydWU7XG5cbiAgICAvLyBVcGRhdGUgc3R5bGl6ZWQgd2Fsa2luZyBwZWRlc3RyaWFucyBvbiBzaWRld2Fsa3NcbiAgICBjb25zdCBwZWRXcmFwID0gOTU7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnBlZENvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBlZHNbaV07XG4gICAgICBwLnBvc0Fsb25nICs9IHAuZGlyICogcC5zcGVlZCAqIGR0O1xuXG4gICAgICBjb25zdCBmb2N1c0Fsb25nID0gcC5heGlzID09PSAneicgPyBmb2N1c1ogOiBmb2N1c1g7XG4gICAgICB3aGlsZSAocC5wb3NBbG9uZyA+IGZvY3VzQWxvbmcgKyBwZWRXcmFwKSBwLnBvc0Fsb25nIC09IHBlZFdyYXAgKiAyO1xuICAgICAgd2hpbGUgKHAucG9zQWxvbmcgPCBmb2N1c0Fsb25nIC0gcGVkV3JhcCkgcC5wb3NBbG9uZyArPSBwZWRXcmFwICogMjtcblxuICAgICAgY29uc3Qgcm9hZENlbnRlciA9IChwLmF4aXMgPT09ICd6JyA/IHNuYXBYIDogc25hcFopICsgcC5ncmlkSW5kZXggKiBUSUxFX1NJWkU7XG4gICAgICBjb25zdCB3eCA9IHAuYXhpcyA9PT0gJ3onID8gcm9hZENlbnRlciArIHAuc2lkZXdhbGtPZmZzZXQgOiBwLnBvc0Fsb25nO1xuICAgICAgY29uc3Qgd3ogPSBwLmF4aXMgPT09ICd6JyA/IHAucG9zQWxvbmcgOiByb2FkQ2VudGVyICsgcC5zaWRld2Fsa09mZnNldDtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguYWJzKE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2LjUgKyBwLnBoYXNlKSkgKiAwLjE0O1xuXG4gICAgICB0aGlzLmR1bW15LnJvdGF0aW9uLnNldCgwLCAwLCAwKTtcbiAgICAgIHRoaXMuZHVtbXkuc2NhbGUuc2V0KDEsIDEsIDEpO1xuXG4gICAgICB0aGlzLmR1bW15LnBvc2l0aW9uLnNldCh3eCwgMC43MiArIGJvYiwgd3opO1xuICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMucGVkQm9keUluc3Quc2V0TWF0cml4QXQoaSwgdGhpcy5kdW1teS5tYXRyaXgpO1xuXG4gICAgICB0aGlzLmR1bW15LnBvc2l0aW9uLnNldCh3eCwgMS40OCArIGJvYiwgd3opO1xuICAgICAgdGhpcy5kdW1teS51cGRhdGVNYXRyaXgoKTtcbiAgICAgIHRoaXMucGVkSGVhZEluc3Quc2V0TWF0cml4QXQoaSwgdGhpcy5kdW1teS5tYXRyaXgpO1xuICAgIH1cblxuICAgIHRoaXMucGVkQm9keUluc3QuaW5zdGFuY2VNYXRyaXgubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIHRoaXMucGVkSGVhZEluc3QuaW5zdGFuY2VNYXRyaXgubmVlZHNVcGRhdGUgPSB0cnVlO1xuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHsgRElTVFJJQ1RTLCB0eXBlIERpc3RyaWN0SWQsIHR5cGUgRGlzdHJpY3RUaGVtZSB9IGZyb20gJy4vZGlzdHJpY3RzJztcblxuZXhwb3J0IGludGVyZmFjZSBEaXJCYXNpcyB7XG4gIGRpckluZGV4OiBudW1iZXI7IC8vIDA6IC1aIChOb3J0aCksIDE6ICtYIChFYXN0KSwgMjogK1ogKFNvdXRoKSwgMzogLVggKFdlc3QpXG4gIGZ4OiBudW1iZXI7XG4gIGZ6OiBudW1iZXI7XG4gIHJ4OiBudW1iZXI7XG4gIHJ6OiBudW1iZXI7XG4gIHlhdzogbnVtYmVyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0RGlyQmFzaXMoZGlySW5kZXg6IG51bWJlcik6IERpckJhc2lzIHtcbiAgY29uc3QgZCA9ICgoZGlySW5kZXggJSA0KSArIDQpICUgNDtcbiAgaWYgKGQgPT09IDApIHJldHVybiB7IGRpckluZGV4OiAwLCBmeDogMCwgZno6IC0xLCByeDogMSwgcno6IDAsIHlhdzogMCB9O1xuICBpZiAoZCA9PT0gMSkgcmV0dXJuIHsgZGlySW5kZXg6IDEsIGZ4OiAxLCBmejogMCwgcng6IDAsIHJ6OiAxLCB5YXc6IC1NYXRoLlBJIC8gMiB9O1xuICBpZiAoZCA9PT0gMikgcmV0dXJuIHsgZGlySW5kZXg6IDIsIGZ4OiAwLCBmejogMSwgcng6IC0xLCByejogMCwgeWF3OiBNYXRoLlBJIH07XG4gIHJldHVybiB7IGRpckluZGV4OiAzLCBmeDogLTEsIGZ6OiAwLCByeDogMCwgcno6IC0xLCB5YXc6IE1hdGguUEkgLyAyIH07XG59XG5cbmV4cG9ydCB0eXBlIFR1cm5BbGxvd2VkID0gJ2xlZnQnIHwgJ3JpZ2h0JyB8ICdib3RoJztcblxuZXhwb3J0IGludGVyZmFjZSBUdXJuWm9uZUluZm8ge1xuICBhbGxvd2VkOiBUdXJuQWxsb3dlZDtcbiAgdHVybmVkOiBib29sZWFuO1xuICBjaG9zZW5EaXI6ICdsZWZ0JyB8ICdyaWdodCcgfCBudWxsO1xuICBjZW50ZXJYOiBudW1iZXI7XG4gIGNlbnRlclo6IG51bWJlcjtcbiAgbGVmdEJyYW5jaFNlZzogUm9vZnRvcFNlZ21lbnQgfCBudWxsO1xuICByaWdodEJyYW5jaFNlZzogUm9vZnRvcFNlZ21lbnQgfCBudWxsO1xuICBjaGV2cm9uTWVzaGVzOiBUSFJFRS5NZXNoW107XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3RlYW1QdWZmIHtcbiAgbWVzaDogVEhSRUUuTWVzaDtcbiAgYmFzZVk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBSb29mdG9wU2VnbWVudCB7XG4gIGlkOiBudW1iZXI7XG4gIGRpc3RyaWN0OiBEaXN0cmljdElkO1xuICBncm91cDogVEhSRUUuR3JvdXA7XG4gIG9yaWdpblg6IG51bWJlcjsgLy8gd29ybGQgWCBvZiBlbnRyeS1lZGdlIGNlbnRlclxuICBvcmlnaW5aOiBudW1iZXI7IC8vIHdvcmxkIFogb2YgZW50cnktZWRnZSBjZW50ZXJcbiAgZGlySW5kZXg6IG51bWJlcjtcbiAgZng6IG51bWJlcjtcbiAgZno6IG51bWJlcjtcbiAgcng6IG51bWJlcjtcbiAgcno6IG51bWJlcjtcbiAgeWF3OiBudW1iZXI7XG4gIHdpZHRoOiBudW1iZXI7XG4gIGxlbmd0aDogbnVtYmVyO1xuICB5VG9wOiBudW1iZXI7XG4gIGlzSnVuY3Rpb246IGJvb2xlYW47XG4gIHR1cm5ab25lOiBUdXJuWm9uZUluZm8gfCBudWxsO1xuICBvYnN0YWNsZXM6IE9ic3RhY2xlSXRlbVtdO1xuICBiaWxsYm9hcmRNYXRzOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbFtdO1xuICB3ZXRab25lczogV2V0Wm9uZVtdO1xuICB3YWxsUnVuczogV2FsbFJ1blBhbmVsW107XG4gIHNoYXJkczogU3RhclNoYXJkSXRlbVtdO1xuICB3aW5nT3JiczogV2luZ09yYkl0ZW1bXTtcbiAgc3RlYW1QdWZmczogU3RlYW1QdWZmW107XG59XG5cbi8vIE9ic3RhY2xlL1dldFpvbmUvV2FsbFJ1biBjb29yZGluYXRlcyBhcmUgc3RvcmVkIGluIFNFR01FTlQtTE9DQUwgc3BhY2U6XG4vLyBseCBpbiBbLXdpZHRoLzIgLi4gK3dpZHRoLzJdLCBseiBpbiBbLWxlbmd0aCAuLiAwXSAoMCBpcyBlbnRyeSBlZGdlLCAtbGVuZ3RoIGlzIGV4aXQgZWRnZSlcbmV4cG9ydCBpbnRlcmZhY2UgT2JzdGFjbGVJdGVtIHtcbiAgdHlwZTogJ2FjJyB8ICdiaWxsYm9hcmQnIHwgJ3BpbGxhcic7XG4gIG1lc2g6IFRIUkVFLk9iamVjdDNEO1xuICBseDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGx6OiBudW1iZXI7XG4gIGhhbGZXaWR0aDogbnVtYmVyO1xuICBoYWxmRGVwdGg6IG51bWJlcjtcbiAgbWluWTogbnVtYmVyOyAvLyB3b3JsZCBZIGJvdHRvbSBvZiBzb2xpZCBjb2xsaWRlclxuICBtYXhZOiBudW1iZXI7IC8vIHdvcmxkIFkgdG9wIG9mIHNvbGlkIGNvbGxpZGVyXG4gIHNsaWRVbmRlcj86IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2V0Wm9uZSB7XG4gIGx4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbHo6IG51bWJlcjtcbiAgaGFsZldpZHRoOiBudW1iZXI7XG4gIGhhbGZMZW5ndGg6IG51bWJlcjtcbiAgdHJpZ2dlcmVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFdhbGxSdW5QYW5lbCB7XG4gIHNpZGU6ICdsZWZ0JyB8ICdyaWdodCc7XG4gIHdhbGxMeDogbnVtYmVyOyAgICAgICAgLy8gbG9jYWwgWCBjZW50ZXIgb2Ygc29saWQgd2FsbCBwYW5lbFxuICBoYWxmVGhpY2tuZXNzOiBudW1iZXI7XG4gIGx4RmFjZTogbnVtYmVyOyAgICAgICAgLy8gaW5uZXIgbG9jYWwgWCBmYWNlIHRoZSBydW5uZXIgcnVucyBhbG9uZ1xuICB5TWluOiBudW1iZXI7XG4gIHlNYXg6IG51bWJlcjtcbiAgbHpTdGFydDogbnVtYmVyOyAgICAgICAvLyBjbG9zZXIgdG8gMCAoZW50cnkpXG4gIGx6RW5kOiBudW1iZXI7ICAgICAgICAgLy8gY2xvc2VyIHRvIC1sZW5ndGggKGV4aXQpXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3RhclNoYXJkSXRlbSB7XG4gIG1lc2g6IFRIUkVFLk9iamVjdDNEO1xuICB4OiBudW1iZXI7IC8vIHdvcmxkIFhcbiAgeTogbnVtYmVyOyAvLyB3b3JsZCBZXG4gIHo6IG51bWJlcjsgLy8gd29ybGQgWlxuICBiYXNlWTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBjb2xsZWN0ZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2luZ09yYkl0ZW0ge1xuICBtZXNoOiBUSFJFRS5PYmplY3QzRDtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbiAgYmFzZVk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgY29sbGVjdGVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJvb2Z0b3BBc3NldHMge1xuICByb29mdG9wQ29sb3I6IFRIUkVFLlRleHR1cmU7XG4gIHJvb2Z0b3BOb3JtYWw6IFRIUkVFLlRleHR1cmU7XG4gIHJvb2Z0b3BSb3VnaG5lc3M6IFRIUkVFLlRleHR1cmU7XG4gIHdpbmRvd1RleDogVEhSRUUuVGV4dHVyZTtcbiAgYWNUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0Q7XG4gIGJpbGxib2FyZFRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRDtcbiAgc2hhcmRUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0Q7XG4gIHdpbmdPcmJUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0Q7XG59XG5cbmNvbnN0IFRVUktJU0hfTkVPTl9TSUdOUyA9IFtcbiAgeyB0ZXh0OiAnWUlMRElaJywgc3ViOiAnR0VDRSBLT1x1MDE1RVVTVScsIGFjY2VudDogJyMzYmU4ZmYnLCBhY2NlbnQyOiAnI2ZmNGVjNCcgfSxcbiAgeyB0ZXh0OiAnXHUwMEQ2WkdcdTAwRENSTFx1MDBEQ0snLCBzdWI6ICdcdTAwQzdBVEkgSEFUVEkgMDQnLCBhY2NlbnQ6ICcjZmY1MmI4JywgYWNjZW50MjogJyM0OGU1ZmYnIH0sXG4gIHsgdGV4dDogJ05FT04gXHUwMTVFRUhcdTAxMzBSJywgc3ViOiAnWVx1MDBEQ0tTRUsgVk9MVEFKJywgYWNjZW50OiAnIzUyZThmZicsIGFjY2VudDI6ICcjYTg3YmZmJyB9LFxuICB7IHRleHQ6ICdHRUNFJywgc3ViOiAnRFVSTUEgXHUyMDIyIERFVkFNIEVUJywgYWNjZW50OiAnI2E4N2JmZicsIGFjY2VudDI6ICcjNDhlNWZmJyB9LFxuXTtcblxuZXhwb3J0IGNsYXNzIFJvb2Z0b3BNYW5hZ2VyIHtcbiAgcHVibGljIHJlYWRvbmx5IHJvb3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSByZWFkb25seSBzaGFyZHNSb290ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHB1YmxpYyBzZWdtZW50czogUm9vZnRvcFNlZ21lbnRbXSA9IFtdO1xuXG4gIHByaXZhdGUgbmV4dElkID0gMTtcbiAgcHJpdmF0ZSBwYXR0ZXJuSW5kZXggPSAwO1xuICBwcml2YXRlIHR1cm5Db3VudCA9IDA7XG4gIHByaXZhdGUgc3RyYWlnaHRzU2luY2VUdXJuID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50RGlzdHJpY3Q6IERpc3RyaWN0SWQgPSAnZG93bnRvd24nO1xuICBwcml2YXRlIHRhcmdldFRoZW1lOiBEaXN0cmljdFRoZW1lID0gRElTVFJJQ1RTLmRvd250b3duO1xuICBwcml2YXRlIHJlYWRvbmx5IHRtcENvbG9yID0gbmV3IFRIUkVFLkNvbG9yKCk7XG5cbiAgLy8gQWN0aXZlIGdlbmVyYXRpb24gY3Vyc29yICh3b3JsZCBzcGFjZSlcbiAgcHJpdmF0ZSBjdXJzb3JYID0gMDtcbiAgcHJpdmF0ZSBjdXJzb3JZID0gMDtcbiAgcHJpdmF0ZSBjdXJzb3JaID0gODtcbiAgcHJpdmF0ZSBjdXJzb3JEaXIgPSAwOyAgICAgICAvLyAwOiAtWiwgMTogK1gsIDM6IC1YXG4gIHByaXZhdGUgbmV0VHVybnMgPSAwOyAgICAgICAgLy8gLTEgKFdlc3QpLCAwIChOb3J0aCksICsxIChFYXN0KVxuICBwcml2YXRlIHBlbmRpbmdKdW5jdGlvbjogUm9vZnRvcFNlZ21lbnQgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHJlYWRvbmx5IHNpZ25UZXh0dXJlczogVEhSRUUuQ2FudmFzVGV4dHVyZVtdID0gW107XG4gIHByaXZhdGUgcmVhZG9ubHkgY2hldnJvblRleExlZnQ6IFRIUkVFLkNhbnZhc1RleHR1cmU7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2hldnJvblRleFJpZ2h0OiBUSFJFRS5DYW52YXNUZXh0dXJlO1xuICBwcml2YXRlIHJlYWRvbmx5IGNoZXZyb25UZXhCb3RoOiBUSFJFRS5DYW52YXNUZXh0dXJlO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgYWNIYWxmVzogbnVtYmVyO1xuICBwcml2YXRlIHJlYWRvbmx5IGFjSGFsZkQ6IG51bWJlcjtcbiAgcHJpdmF0ZSByZWFkb25seSBhY0hlaWdodDogbnVtYmVyO1xuICBwcml2YXRlIHJlYWRvbmx5IGJiSGFsZlc6IG51bWJlcjtcbiAgcHJpdmF0ZSByZWFkb25seSBiYkhhbGZEOiBudW1iZXI7XG4gIHByaXZhdGUgcmVhZG9ubHkgYmJIZWlnaHQ6IG51bWJlcjtcblxuICBwcml2YXRlIHJlYWRvbmx5IHJvb2Z0b3BNYXQ6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIHJlYWRvbmx5IGZhY2FkZU1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGFyYXBldE1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgdHJpbUN5YW5NYXQ6IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsO1xuICBwcml2YXRlIHJlYWRvbmx5IHRyaW1QaW5rTWF0OiBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgcHJpdmF0ZSByZWFkb25seSB0cmltV2Fybk1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgcHVkZGxlTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSByZWFkb25seSB3YWxsUGFuZWxNYXQ6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuXG4gIC8vIFNoYXJlZCBkaXN0cmljdCBwcm9wIG1hdGVyaWFsc1xuICBwcml2YXRlIHJlYWRvbmx5IGluZHVzdHJpYWxQaXBlTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSByZWFkb25seSBza3lsaWdodEdsYXNzTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSByZWFkb25seSBob2xvQXJjaE1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3BpcmVNZXRhbE1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3RlYW1QdWZmR2VvID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDAuMzYsIDcsIDYpO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgYmFzZUN5YW4gPSBuZXcgVEhSRUUuQ29sb3IoMHgzYWQ2ZjUpO1xuICBwcml2YXRlIHJlYWRvbmx5IHBlYWtDeWFuID0gbmV3IFRIUkVFLkNvbG9yKDB4OTZmYmZmKTtcbiAgcHJpdmF0ZSByZWFkb25seSBiYXNlUGluayA9IG5ldyBUSFJFRS5Db2xvcigweGU2M2ViNSk7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGVha1BpbmsgPSBuZXcgVEhSRUUuQ29sb3IoMHhmZjkyZTQpO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhc2VXYXJuID0gbmV3IFRIUkVFLkNvbG9yKDB4ZTY0ODY4KTtcbiAgcHJpdmF0ZSByZWFkb25seSBwZWFrV2FybiA9IG5ldyBUSFJFRS5Db2xvcigweGZmOTJhOCk7XG5cbiAgLy8gSW4td29ybGQgZ2xvd2luZyBob2xvZ3JhcGhpYyBQZXJzb25hbCBCZXN0IEdhdGVcbiAgcHJpdmF0ZSByZWNvcmRHYXRlR3JvdXA6IFRIUkVFLkdyb3VwIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmVjb3JkR2F0ZUNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWNvcmRHYXRlVGV4OiBUSFJFRS5DYW52YXNUZXh0dXJlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmVjb3JkR2F0ZVJpYmJvbk1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWNvcmRHYXRlUGFzc2VkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSByZWFkb25seSBhc3NldHM6IFJvb2Z0b3BBc3NldHMpIHtcbiAgICB0aGlzLnJvb3QuYWRkKHRoaXMuc2hhcmRzUm9vdCk7XG5cbiAgICAvLyBNZWFzdXJlIGV4YWN0IHRlbXBsYXRlIGJvdW5kaW5nIGJveGVzIHNvIGNvbGxpZGVycyBtYXRjaCB2aXNpYmxlIG1lc2hlc1xuICAgIGNvbnN0IGFjQm94ID0gbmV3IFRIUkVFLkJveDMoKS5zZXRGcm9tT2JqZWN0KGFzc2V0cy5hY1RlbXBsYXRlKTtcbiAgICBjb25zdCBhY1NpemUgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICAgIGFjQm94LmdldFNpemUoYWNTaXplKTtcbiAgICB0aGlzLmFjSGFsZlcgPSBNYXRoLm1heCgwLjg1LCBhY1NpemUueCAqIDAuNSk7XG4gICAgdGhpcy5hY0hhbGZEID0gTWF0aC5tYXgoMC41LCBhY1NpemUueiAqIDAuNSk7XG4gICAgdGhpcy5hY0hlaWdodCA9IE1hdGgubWF4KDAuOTUsIGFjU2l6ZS55KTtcblxuICAgIGNvbnN0IGJiQm94ID0gbmV3IFRIUkVFLkJveDMoKS5zZXRGcm9tT2JqZWN0KGFzc2V0cy5iaWxsYm9hcmRUZW1wbGF0ZSk7XG4gICAgY29uc3QgYmJTaXplID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgICBiYkJveC5nZXRTaXplKGJiU2l6ZSk7XG4gICAgdGhpcy5iYkhhbGZXID0gTWF0aC5tYXgoMS4zNSwgYmJTaXplLnggKiAwLjUpO1xuICAgIHRoaXMuYmJIYWxmRCA9IE1hdGgubWF4KDAuMjgsIGJiU2l6ZS56ICogMC41KTtcbiAgICB0aGlzLmJiSGVpZ2h0ID0gTWF0aC5tYXgoMi42LCBiYlNpemUueSk7XG5cbiAgICAvLyBDb25maWd1cmUgcmVwZWF0aW5nIFBCUiByb29mdG9wIG1hdGVyaWFsXG4gICAgY29uc3QgY29sID0gYXNzZXRzLnJvb2Z0b3BDb2xvcjtcbiAgICBjb2wud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBjb2wud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBjb2wucmVwZWF0LnNldCgyLCA2KTtcbiAgICBjb2wuY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuXG4gICAgY29uc3Qgbm9ybSA9IGFzc2V0cy5yb29mdG9wTm9ybWFsO1xuICAgIG5vcm0ud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBub3JtLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgbm9ybS5yZXBlYXQuc2V0KDIsIDYpO1xuXG4gICAgY29uc3Qgcm91Z2ggPSBhc3NldHMucm9vZnRvcFJvdWdobmVzcztcbiAgICByb3VnaC53cmFwUyA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgIHJvdWdoLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgcm91Z2gucmVwZWF0LnNldCgyLCA2KTtcblxuICAgIHRoaXMucm9vZnRvcE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHg5Y2I4ZDgsXG4gICAgICBtYXA6IGNvbCxcbiAgICAgIG5vcm1hbE1hcDogbm9ybSxcbiAgICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjgsIDAuOCksXG4gICAgICByb3VnaG5lc3NNYXA6IHJvdWdoLFxuICAgICAgcm91Z2huZXNzOiAwLjI4LFxuICAgICAgbWV0YWxuZXNzOiAwLjIyLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgd2luID0gYXNzZXRzLndpbmRvd1RleC5jbG9uZSgpO1xuICAgIHdpbi5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgd2luLndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgd2luLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgd2luLnJlcGVhdC5zZXQoMiwgOSk7XG4gICAgd2luLmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcblxuICAgIHRoaXMuZmFjYWRlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDNiNGU3MCxcbiAgICAgIG1hcDogd2luLFxuICAgICAgZW1pc3NpdmU6IG5ldyBUSFJFRS5Db2xvcigweDFmM2E2NiksXG4gICAgICBlbWlzc2l2ZU1hcDogd2luLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNzIsXG4gICAgICByb3VnaG5lc3M6IDAuNTUsXG4gICAgICBtZXRhbG5lc3M6IDAuMyxcbiAgICB9KTtcblxuICAgIHRoaXMucGFyYXBldE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHgxYTIyMzYsXG4gICAgICByb3VnaG5lc3M6IDAuNDUsXG4gICAgICBtZXRhbG5lc3M6IDAuNDUsXG4gICAgfSk7XG5cbiAgICB0aGlzLnRyaW1DeWFuTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4NDhlNWZmIH0pO1xuICAgIHRoaXMudHJpbVBpbmtNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhmZjRlYzQgfSk7XG4gICAgdGhpcy50cmltV2Fybk1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmNWE3YSB9KTtcblxuICAgIHRoaXMucHVkZGxlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDM4YzhmZixcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgxOTcwYTgpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNyxcbiAgICAgIHJvdWdobmVzczogMC4wNixcbiAgICAgIG1ldGFsbmVzczogMC44OCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC43MixcbiAgICB9KTtcblxuICAgIHRoaXMud2FsbFBhbmVsTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDFhMjg0NixcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgxMzRhNzgpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNTgsXG4gICAgICByb3VnaG5lc3M6IDAuMyxcbiAgICAgIG1ldGFsbmVzczogMC41NSxcbiAgICB9KTtcblxuICAgIHRoaXMuaW5kdXN0cmlhbFBpcGVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4M2IzNTMyLFxuICAgICAgcm91Z2huZXNzOiAwLjUyLFxuICAgICAgbWV0YWxuZXNzOiAwLjY4LFxuICAgIH0pO1xuXG4gICAgdGhpcy5za3lsaWdodEdsYXNzTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDYyZThmZixcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgyODk4ZDgpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNjUsXG4gICAgICByb3VnaG5lc3M6IDAuMTIsXG4gICAgICBtZXRhbG5lc3M6IDAuNzIsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuNzYsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhvbG9BcmNoTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDhlZjdmZixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC40MixcbiAgICAgIGJsZW5kaW5nOiBUSFJFRS5BZGRpdGl2ZUJsZW5kaW5nLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zcGlyZU1ldGFsTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDIwMjYzYyxcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgxYzE0MzgpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNSxcbiAgICAgIHJvdWdobmVzczogMC4zMixcbiAgICAgIG1ldGFsbmVzczogMC43OCxcbiAgICB9KTtcblxuICAgIGZvciAoY29uc3Qgc3BlYyBvZiBUVVJLSVNIX05FT05fU0lHTlMpIHtcbiAgICAgIHRoaXMuc2lnblRleHR1cmVzLnB1c2godGhpcy5jcmVhdGVOZW9uU2lnblRleHR1cmUoc3BlYy50ZXh0LCBzcGVjLnN1Yiwgc3BlYy5hY2NlbnQsIHNwZWMuYWNjZW50MikpO1xuICAgIH1cblxuICAgIHRoaXMuY2hldnJvblRleExlZnQgPSB0aGlzLmNyZWF0ZVR1cm5DaGV2cm9uVGV4dHVyZSgnbGVmdCcpO1xuICAgIHRoaXMuY2hldnJvblRleFJpZ2h0ID0gdGhpcy5jcmVhdGVUdXJuQ2hldnJvblRleHR1cmUoJ3JpZ2h0Jyk7XG4gICAgdGhpcy5jaGV2cm9uVGV4Qm90aCA9IHRoaXMuY3JlYXRlVHVybkNoZXZyb25UZXh0dXJlKCdib3RoJyk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU5lb25TaWduVGV4dHVyZShcbiAgICB0aXRsZTogc3RyaW5nLFxuICAgIHN1Yjogc3RyaW5nLFxuICAgIGFjY2VudDogc3RyaW5nLFxuICAgIGFjY2VudDI6IHN0cmluZ1xuICApOiBUSFJFRS5DYW52YXNUZXh0dXJlIHtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IDUxMjtcbiAgICBjLmhlaWdodCA9IDI1NjtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnIzA5MGUyMCc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIDUxMiwgMjU2KTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsMjU1LDI1NSwwLjA0KSc7XG4gICAgZm9yIChsZXQgeSA9IDA7IHkgPCAyNTY7IHkgKz0gNikge1xuICAgICAgY3R4LmZpbGxSZWN0KDAsIHksIDUxMiwgMik7XG4gICAgfVxuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gYWNjZW50O1xuICAgIGN0eC5saW5lV2lkdGggPSA4O1xuICAgIGN0eC5zdHJva2VSZWN0KDEwLCAxMCwgNDkyLCAyMzYpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGFjY2VudDI7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDM7XG4gICAgY3R4LnN0cm9rZVJlY3QoMjIsIDIyLCA0NjgsIDIxMik7XG5cbiAgICBjdHguZm9udCA9ICc3MDAgNjZweCBcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGN0eC5zaGFkb3dDb2xvciA9IGFjY2VudDtcbiAgICBjdHguc2hhZG93Qmx1ciA9IDE4O1xuICAgIGN0eC5maWxsU3R5bGUgPSAnI2YyZmNmZic7XG4gICAgY3R4LmZpbGxUZXh0KHRpdGxlLCAyNTYsIDExMCk7XG5cbiAgICBjdHguc2hhZG93Q29sb3IgPSBhY2NlbnQyO1xuICAgIGN0eC5zaGFkb3dCbHVyID0gMTI7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDI0cHggXCJDaGFrcmEgUGV0Y2hcIiwgc2Fucy1zZXJpZic7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGFjY2VudDI7XG4gICAgY3R4LmZpbGxUZXh0KHN1YiwgMjU2LCAxNzYpO1xuXG4gICAgY29uc3QgdGV4ID0gbmV3IFRIUkVFLkNhbnZhc1RleHR1cmUoYyk7XG4gICAgdGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVUdXJuQ2hldnJvblRleHR1cmUobW9kZTogVHVybkFsbG93ZWQpOiBUSFJFRS5DYW52YXNUZXh0dXJlIHtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IDUxMjtcbiAgICBjLmhlaWdodCA9IDUxMjtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgNTEyLCA1MTIpO1xuXG4gICAgLy8gU3VidGxlIG5lb24gY29ybmVyIHBhZCBmcmFtZVxuICAgIGN0eC5zdHJva2VTdHlsZSA9IG1vZGUgPT09ICdib3RoJyA/ICdyZ2JhKDE4MCwgMTMwLCAyNTUsIDAuNyknIDogJ3JnYmEoNzIsIDIyOSwgMjU1LCAwLjc1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEwO1xuICAgIGN0eC5zdHJva2VSZWN0KDE4LCAxOCwgNDc2LCA0NzYpO1xuXG4gICAgY29uc3QgZHJhd0NoZXZyb25zID0gKGRpcjogLTEgfCAxLCB5Q2VudGVyOiBudW1iZXIsIGNvbG9yOiBzdHJpbmcpID0+IHtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcjtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyMjtcbiAgICAgIGN0eC5saW5lQ2FwID0gJ3JvdW5kJztcbiAgICAgIGN0eC5saW5lSm9pbiA9ICdyb3VuZCc7XG4gICAgICBjdHguc2hhZG93Q29sb3IgPSBjb2xvcjtcbiAgICAgIGN0eC5zaGFkb3dCbHVyID0gMjQ7XG5cbiAgICAgIGNvbnN0IHhzID0gZGlyIDwgMCA/IFszMzAsIDI0MCwgMTUwXSA6IFsxODIsIDI3MiwgMzYyXTtcbiAgICAgIGZvciAoY29uc3QgY3ggb2YgeHMpIHtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHgubW92ZVRvKGN4IC0gZGlyICogNDgsIHlDZW50ZXIgLSA3OCk7XG4gICAgICAgIGN0eC5saW5lVG8oY3ggKyBkaXIgKiAzMiwgeUNlbnRlcik7XG4gICAgICAgIGN0eC5saW5lVG8oY3ggLSBkaXIgKiA0OCwgeUNlbnRlciArIDc4KTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgfVxuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9O1xuXG4gICAgaWYgKG1vZGUgPT09ICdsZWZ0Jykge1xuICAgICAgZHJhd0NoZXZyb25zKC0xLCAyNTYsICcjNDhlNWZmJyk7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAncmlnaHQnKSB7XG4gICAgICBkcmF3Q2hldnJvbnMoMSwgMjU2LCAnI2ZmNTJjOCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBULWp1bmN0aW9uOiBkdWFsIGRpcmVjdGlvbmFsIGFycm93cyFcbiAgICAgIGRyYXdDaGV2cm9ucygtMSwgMTY1LCAnIzQ4ZTVmZicpO1xuICAgICAgZHJhd0NoZXZyb25zKDEsIDM0NSwgJyNmZjUyYzgnKTtcbiAgICB9XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHJldHVybiB0ZXg7XG4gIH1cblxuICBwdWJsaWMgd29ybGRUb0xvY2FsKHNlZzogUm9vZnRvcFNlZ21lbnQsIHd4OiBudW1iZXIsIHd6OiBudW1iZXIpOiB7IGx4OiBudW1iZXI7IGx6OiBudW1iZXI7IGZ3ZDogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGR4ID0gd3ggLSBzZWcub3JpZ2luWDtcbiAgICBjb25zdCBkeiA9IHd6IC0gc2VnLm9yaWdpblo7XG4gICAgY29uc3QgbHggPSBkeCAqIHNlZy5yeCArIGR6ICogc2VnLnJ6O1xuICAgIGNvbnN0IGZ3ZCA9IGR4ICogc2VnLmZ4ICsgZHogKiBzZWcuZno7XG4gICAgcmV0dXJuIHsgbHgsIGx6OiAtZndkLCBmd2QgfTtcbiAgfVxuXG4gIHB1YmxpYyBsb2NhbFRvV29ybGQoc2VnOiBSb29mdG9wU2VnbWVudCwgbHg6IG51bWJlciwgbHo6IG51bWJlcik6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gICAgY29uc3QgZndkID0gLWx6O1xuICAgIHJldHVybiB7XG4gICAgICB4OiBzZWcub3JpZ2luWCArIHNlZy5yeCAqIGx4ICsgc2VnLmZ4ICogZndkLFxuICAgICAgejogc2VnLm9yaWdpblogKyBzZWcucnogKiBseCArIHNlZy5meiAqIGZ3ZCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNldERpc3RyaWN0KGRpc3RyaWN0SWQ6IERpc3RyaWN0SWQpOiB2b2lkIHtcbiAgICB0aGlzLmN1cnJlbnREaXN0cmljdCA9IGRpc3RyaWN0SWQ7XG4gICAgdGhpcy50YXJnZXRUaGVtZSA9IERJU1RSSUNUU1tkaXN0cmljdElkXSA/PyBESVNUUklDVFMuZG93bnRvd247XG4gIH1cblxuICBwdWJsaWMgc2V0UmFpbldldG5lc3MocmFpbkludGVuc2l0eTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgciA9IE1hdGgubWF4KDAuMSwgTWF0aC5taW4oMS4wLCByYWluSW50ZW5zaXR5KSk7XG4gICAgLy8gSGVhdnkgZG93bnBvdXIgbWFrZXMgcm9vZnRvcHMgc2xpY2tlciBhbmQgcHVkZGxlcyBnbG93IGJyaWdodGVyXG4gICAgdGhpcy5yb29mdG9wTWF0LnJvdWdobmVzcyA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKDAuMzYsIDAuMTMsIHIpO1xuICAgIHRoaXMucm9vZnRvcE1hdC5tZXRhbG5lc3MgPSBUSFJFRS5NYXRoVXRpbHMubGVycCgwLjE4LCAwLjM2LCByKTtcbiAgICB0aGlzLnB1ZGRsZU1hdC5lbWlzc2l2ZUludGVuc2l0eSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKDAuNSwgMC45NSwgcik7XG4gICAgdGhpcy5wdWRkbGVNYXQub3BhY2l0eSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKDAuNTgsIDAuODQsIHIpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0KCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgc2VnIG9mIHRoaXMuc2VnbWVudHMpIHtcbiAgICAgIHRoaXMucm9vdC5yZW1vdmUoc2VnLmdyb3VwKTtcbiAgICAgIGZvciAoY29uc3QgcyBvZiBzZWcuc2hhcmRzKSB7XG4gICAgICAgIHRoaXMuc2hhcmRzUm9vdC5yZW1vdmUocy5tZXNoKTtcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3QgdyBvZiBzZWcud2luZ09yYnMpIHtcbiAgICAgICAgdGhpcy5zaGFyZHNSb290LnJlbW92ZSh3Lm1lc2gpO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNlZ21lbnRzID0gW107XG4gICAgdGhpcy5uZXh0SWQgPSAxO1xuICAgIHRoaXMucGF0dGVybkluZGV4ID0gMDtcbiAgICB0aGlzLnR1cm5Db3VudCA9IDA7XG4gICAgdGhpcy5zdHJhaWdodHNTaW5jZVR1cm4gPSAwO1xuICAgIHRoaXMuY3VycmVudERpc3RyaWN0ID0gJ2Rvd250b3duJztcbiAgICB0aGlzLnRhcmdldFRoZW1lID0gRElTVFJJQ1RTLmRvd250b3duO1xuICAgIHRoaXMuYmFzZUN5YW4uc2V0SGV4KHRoaXMudGFyZ2V0VGhlbWUudHJpbVByaW1hcnlCYXNlKTtcbiAgICB0aGlzLnBlYWtDeWFuLnNldEhleCh0aGlzLnRhcmdldFRoZW1lLnRyaW1QcmltYXJ5UGVhayk7XG4gICAgdGhpcy5iYXNlUGluay5zZXRIZXgodGhpcy50YXJnZXRUaGVtZS50cmltU2Vjb25kYXJ5QmFzZSk7XG4gICAgdGhpcy5wZWFrUGluay5zZXRIZXgodGhpcy50YXJnZXRUaGVtZS50cmltU2Vjb25kYXJ5UGVhayk7XG4gICAgdGhpcy5jdXJzb3JYID0gMDtcbiAgICB0aGlzLmN1cnNvclkgPSAwO1xuICAgIHRoaXMuY3Vyc29yWiA9IDg7XG4gICAgdGhpcy5jdXJzb3JEaXIgPSAwO1xuICAgIHRoaXMubmV0VHVybnMgPSAwO1xuICAgIHRoaXMucGVuZGluZ0p1bmN0aW9uID0gbnVsbDtcbiAgICB0aGlzLmNsZWFyUmVjb3JkR2F0ZSgpO1xuXG4gICAgLy8gU3RhcnRpbmcgc2t5c2NyYXBlciBcdTIwMTQgd2lkZSwgY2xlYW4gcnVud2F5IHdpdGggd2VsY29taW5nIHN0YXIgc2hhcmQgbGluZVxuICAgIHRoaXMuc3Bhd25TdHJhaWdodFNlZ21lbnQoe1xuICAgICAgd2lkdGg6IDkuMixcbiAgICAgIGxlbmd0aDogMzgsXG4gICAgICB5VG9wOiAwLFxuICAgICAgb3JpZ2luWDogdGhpcy5jdXJzb3JYLFxuICAgICAgb3JpZ2luWjogdGhpcy5jdXJzb3JaLFxuICAgICAgZGlySW5kZXg6IDAsXG4gICAgICBpc1N0YXJ0ZXI6IHRydWUsXG4gICAgICBhZHZhbmNlQ3Vyc29yOiB0cnVlLFxuICAgIH0pO1xuICAgIHRoaXMuc3RyYWlnaHRzU2luY2VUdXJuID0gMTtcblxuICAgIC8vIFByZS1nZW5lcmF0ZSBhaGVhZCBzbyBza3lsaW5lIGFuZCBmaXJzdCB0dXJuIGFyZSByaWNoIHJpZ2h0IGZyb20gdGhlIHN0YXJ0XG4gICAgdGhpcy5lbnN1cmVBaGVhZCgwLCAwKTtcbiAgfVxuXG4gIHB1YmxpYyBjb21taXRUdXJuKGp1bmN0aW9uU2VnOiBSb29mdG9wU2VnbWVudCwgdHVybkRpcjogJ2xlZnQnIHwgJ3JpZ2h0Jyk6IFJvb2Z0b3BTZWdtZW50IHwgbnVsbCB7XG4gICAgY29uc3QgdHogPSBqdW5jdGlvblNlZy50dXJuWm9uZTtcbiAgICBpZiAoIXR6IHx8IHR6LnR1cm5lZCkgcmV0dXJuIG51bGw7XG5cbiAgICB0ei50dXJuZWQgPSB0cnVlO1xuICAgIHR6LmNob3NlbkRpciA9IHR1cm5EaXI7XG5cbiAgICBjb25zdCBjaG9zZW5TZWcgPSB0dXJuRGlyID09PSAnbGVmdCcgPyB0ei5sZWZ0QnJhbmNoU2VnIDogdHoucmlnaHRCcmFuY2hTZWc7XG4gICAgaWYgKCFjaG9zZW5TZWcpIHJldHVybiBudWxsO1xuXG4gICAgaWYgKHR6LmFsbG93ZWQgPT09ICdib3RoJykge1xuICAgICAgLy8gVXBkYXRlIGFjdGl2ZSBnZW5lcmF0aW9uIGN1cnNvciB0byB0aGUgZW5kIG9mIHRoZSBjaG9zZW4gYnJhbmNoJ3MgZmlyc3Qgc2VnbWVudCFcbiAgICAgIGNvbnN0IGJhc2lzID0gZ2V0RGlyQmFzaXMoY2hvc2VuU2VnLmRpckluZGV4KTtcbiAgICAgIHRoaXMuY3Vyc29yRGlyID0gY2hvc2VuU2VnLmRpckluZGV4O1xuICAgICAgdGhpcy5jdXJzb3JYID0gY2hvc2VuU2VnLm9yaWdpblggKyBiYXNpcy5meCAqIGNob3NlblNlZy5sZW5ndGg7XG4gICAgICB0aGlzLmN1cnNvclogPSBjaG9zZW5TZWcub3JpZ2luWiArIGJhc2lzLmZ6ICogY2hvc2VuU2VnLmxlbmd0aDtcbiAgICAgIHRoaXMuY3Vyc29yWSA9IGNob3NlblNlZy55VG9wO1xuICAgICAgdGhpcy5uZXRUdXJucyArPSB0dXJuRGlyID09PSAncmlnaHQnID8gMSA6IC0xO1xuICAgICAgdGhpcy5zdHJhaWdodHNTaW5jZVR1cm4gPSAxO1xuICAgICAgdGhpcy5wZW5kaW5nSnVuY3Rpb24gPSBudWxsO1xuXG4gICAgICAvLyBJbW1lZGlhdGVseSBleHRlbmQgcm9vZnRvcHMgYWhlYWQgYWxvbmcgdGhlIG5ld2x5IGNob3NlbiBicmFuY2hcbiAgICAgIHRoaXMuZW5zdXJlQWhlYWQoY2hvc2VuU2VnLm9yaWdpblgsIGNob3NlblNlZy5vcmlnaW5aKTtcbiAgICB9XG4gICAgcmV0dXJuIGNob3NlblNlZztcbiAgfVxuXG4gIHB1YmxpYyBlbnN1cmVBaGVhZChwbGF5ZXJYOiBudW1iZXIsIHBsYXllclo6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIElmIHdlIGhhdmUgYW4gdW5yZXNvbHZlZCBULWp1bmN0aW9uIGFoZWFkLCB3YWl0IHVudGlsIHRoZSBwbGF5ZXIgY29tbWl0cyB0byBhIGJyYW5jaFxuICAgIC8vIChib3RoIGxlZnQgJiByaWdodCBzdGFydGVyIGJyYW5jaGVzIGFyZSBhbHJlYWR5IHNwYXduZWQgYW5kIHZpc2libGUhKVxuICAgIGlmICghdGhpcy5wZW5kaW5nSnVuY3Rpb24pIHtcbiAgICAgIGxldCBndWFyZCA9IDA7XG4gICAgICB3aGlsZSAoZ3VhcmQgPCA4KSB7XG4gICAgICAgIGd1YXJkKys7XG4gICAgICAgIGNvbnN0IGRpc3RUb0N1cnNvciA9IE1hdGguaHlwb3QodGhpcy5jdXJzb3JYIC0gcGxheWVyWCwgdGhpcy5jdXJzb3JaIC0gcGxheWVyWik7XG4gICAgICAgIGlmIChkaXN0VG9DdXJzb3IgPiAxNDUpIGJyZWFrO1xuXG4gICAgICAgIC8vIFNwYXduIGEgOTAtZGVncmVlIFR1cm4gSnVuY3Rpb24gZXZlcnkgMiBzdHJhaWdodCByb29mdG9wcyFcbiAgICAgICAgaWYgKHRoaXMuc3RyYWlnaHRzU2luY2VUdXJuID49IDIpIHtcbiAgICAgICAgICBjb25zdCBqdW5jdGlvbiA9IHRoaXMuc3Bhd25UdXJuSnVuY3Rpb24oKTtcbiAgICAgICAgICBpZiAoanVuY3Rpb24udHVyblpvbmU/LmFsbG93ZWQgPT09ICdib3RoJykge1xuICAgICAgICAgICAgdGhpcy5wZW5kaW5nSnVuY3Rpb24gPSBqdW5jdGlvbjtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBGb3Igc2luZ2xlLWRpcmVjdGlvbiBsZWZ0L3JpZ2h0IHR1cm5zLCBjdXJzb3IgYWxyZWFkeSBtb3ZlZCBvbnRvIHRoZSBuZXcgYnJhbmNoIVxuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gT3RoZXJ3aXNlIHNwYXduIGEgc3RyYWlnaHQgcm9vZnRvcCBhY3Jvc3MgYSBqdW1wYWJsZSBnYXBcbiAgICAgICAgY29uc3QgYmFzaXMgPSBnZXREaXJCYXNpcyh0aGlzLmN1cnNvckRpcik7XG4gICAgICAgIGNvbnN0IGdhcCA9IDUuNCArIE1hdGgucmFuZG9tKCkgKiAyLjI7XG4gICAgICAgIHRoaXMuY3Vyc29yWCArPSBiYXNpcy5meCAqIGdhcDtcbiAgICAgICAgdGhpcy5jdXJzb3JaICs9IGJhc2lzLmZ6ICogZ2FwO1xuXG4gICAgICAgIGNvbnN0IGRlbHRhWSA9IChNYXRoLnJhbmRvbSgpIC0gMC41MikgKiAxLjQ1O1xuICAgICAgICB0aGlzLmN1cnNvclkgPSBNYXRoLm1heCgtNC4wLCBNYXRoLm1pbig0LjUsIHRoaXMuY3Vyc29yWSArIGRlbHRhWSkpO1xuXG4gICAgICAgIGNvbnN0IHdpZHRoID0gOC42ICsgKHRoaXMubmV4dElkICUgMikgKiAwLjY7XG4gICAgICAgIGNvbnN0IGxlbmd0aCA9IDM0ICsgKHRoaXMucGF0dGVybkluZGV4ICUgMykgKiA1O1xuXG4gICAgICAgIHRoaXMuc3Bhd25TdHJhaWdodFNlZ21lbnQoe1xuICAgICAgICAgIHdpZHRoLFxuICAgICAgICAgIGxlbmd0aCxcbiAgICAgICAgICB5VG9wOiB0aGlzLmN1cnNvclksXG4gICAgICAgICAgb3JpZ2luWDogdGhpcy5jdXJzb3JYLFxuICAgICAgICAgIG9yaWdpblo6IHRoaXMuY3Vyc29yWixcbiAgICAgICAgICBkaXJJbmRleDogdGhpcy5jdXJzb3JEaXIsXG4gICAgICAgICAgaXNTdGFydGVyOiBmYWxzZSxcbiAgICAgICAgICBhZHZhbmNlQ3Vyc29yOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zdHJhaWdodHNTaW5jZVR1cm4rKztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZWN5Y2xlIG9sZCByb29mdG9wcyBmYXIgYmVoaW5kIHRoZSBwbGF5ZXIgKGtlZXAgYXQgbGVhc3QgbGFzdCA2IHNlZ21lbnRzKVxuICAgIHdoaWxlICh0aGlzLnNlZ21lbnRzLmxlbmd0aCA+IDEwKSB7XG4gICAgICBjb25zdCBvbGRlc3QgPSB0aGlzLnNlZ21lbnRzWzBdO1xuICAgICAgaWYgKG9sZGVzdCA9PT0gdGhpcy5wZW5kaW5nSnVuY3Rpb24pIGJyZWFrO1xuICAgICAgY29uc3QgbWlkID0gdGhpcy5sb2NhbFRvV29ybGQob2xkZXN0LCAwLCAtb2xkZXN0Lmxlbmd0aCAqIDAuNSk7XG4gICAgICBjb25zdCBkaXN0U3EgPSAobWlkLnggLSBwbGF5ZXJYKSAqKiAyICsgKG1pZC56IC0gcGxheWVyWikgKiogMjtcbiAgICAgIGlmIChkaXN0U3EgPiA5NSAqIDk1KSB7XG4gICAgICAgIHRoaXMuc2VnbWVudHMuc2hpZnQoKTtcbiAgICAgICAgdGhpcy5yb290LnJlbW92ZShvbGRlc3QuZ3JvdXApO1xuICAgICAgICBmb3IgKGNvbnN0IHMgb2Ygb2xkZXN0LnNoYXJkcykge1xuICAgICAgICAgIHRoaXMuc2hhcmRzUm9vdC5yZW1vdmUocy5tZXNoKTtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IHcgb2Ygb2xkZXN0LndpbmdPcmJzKSB7XG4gICAgICAgICAgdGhpcy5zaGFyZHNSb290LnJlbW92ZSh3Lm1lc2gpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduVHVybkp1bmN0aW9uKCk6IFJvb2Z0b3BTZWdtZW50IHtcbiAgICBjb25zdCBiYXNpcyA9IGdldERpckJhc2lzKHRoaXMuY3Vyc29yRGlyKTtcbiAgICBjb25zdCB3aWR0aCA9IDEyLjY7XG4gICAgY29uc3QgbGVuZ3RoID0gMTIuNjtcbiAgICBjb25zdCB5VG9wID0gdGhpcy5jdXJzb3JZO1xuICAgIGNvbnN0IG9yaWdpblggPSB0aGlzLmN1cnNvclg7XG4gICAgY29uc3Qgb3JpZ2luWiA9IHRoaXMuY3Vyc29yWjtcblxuICAgIC8vIENob29zZSBhbGxvd2VkIHR1cm4gZGlyZWN0aW9uKHMpIHdoaWxlIGtlZXBpbmcgbmV0VHVybnMgaW4gWy0xLCArMV0gc28gcGF0aCBuZXZlciBzZWxmLWludGVyc2VjdHMhXG4gICAgbGV0IGFsbG93ZWQ6IFR1cm5BbGxvd2VkO1xuICAgIGlmICh0aGlzLm5ldFR1cm5zID09PSAwKSB7XG4gICAgICBjb25zdCBjeWNsZTogVHVybkFsbG93ZWRbXSA9IFsncmlnaHQnLCAnYm90aCcsICdsZWZ0JywgJ2JvdGgnXTtcbiAgICAgIGFsbG93ZWQgPSBjeWNsZVt0aGlzLnR1cm5Db3VudCAlIGN5Y2xlLmxlbmd0aF07XG4gICAgfSBlbHNlIGlmICh0aGlzLm5ldFR1cm5zID4gMCkge1xuICAgICAgYWxsb3dlZCA9ICdsZWZ0JztcbiAgICB9IGVsc2Uge1xuICAgICAgYWxsb3dlZCA9ICdyaWdodCc7XG4gICAgfVxuICAgIHRoaXMudHVybkNvdW50Kys7XG5cbiAgICBjb25zdCBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGdyb3VwLnBvc2l0aW9uLnNldChvcmlnaW5YLCB5VG9wLCBvcmlnaW5aKTtcbiAgICBncm91cC5yb3RhdGlvbi55ID0gYmFzaXMueWF3O1xuXG4gICAgY29uc3QgYnVpbGRpbmdIZWlnaHQgPSA1MjtcbiAgICBjb25zdCBib2R5R2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KHdpZHRoLCBidWlsZGluZ0hlaWdodCwgbGVuZ3RoKTtcbiAgICBjb25zdCBib2R5TWVzaCA9IG5ldyBUSFJFRS5NZXNoKGJvZHlHZW8sIFtcbiAgICAgIHRoaXMuZmFjYWRlTWF0LFxuICAgICAgdGhpcy5mYWNhZGVNYXQsXG4gICAgICB0aGlzLnJvb2Z0b3BNYXQsXG4gICAgICB0aGlzLnBhcmFwZXRNYXQsXG4gICAgICB0aGlzLmZhY2FkZU1hdCxcbiAgICAgIHRoaXMuZmFjYWRlTWF0LFxuICAgIF0pO1xuICAgIGJvZHlNZXNoLnBvc2l0aW9uLnNldCgwLCAtYnVpbGRpbmdIZWlnaHQgKiAwLjUsIC1sZW5ndGggKiAwLjUpO1xuICAgIGJvZHlNZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIGdyb3VwLmFkZChib2R5TWVzaCk7XG5cbiAgICAvLyBDbG9zZWQgZmFyIGVkZ2UgKCtmb3J3YXJkIC8gLWxlbmd0aCkgbmVvbiB3YXJuaW5nIGJhcnJpZXIgc28gcGxheWVyIGNsZWFybHkgc2VlcyB0aGUgcm9hZCBlbmRzIGhlcmUhXG4gICAgY29uc3QgZmFyQmFycmllciA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3aWR0aCAtIDAuMiwgMC41NSwgMC4zNCksIHRoaXMucGFyYXBldE1hdCk7XG4gICAgZmFyQmFycmllci5wb3NpdGlvbi5zZXQoMCwgMC4yNzUsIC1sZW5ndGggKyAwLjE3KTtcbiAgICBncm91cC5hZGQoZmFyQmFycmllcik7XG4gICAgY29uc3QgZmFyR2xvdyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3aWR0aCAtIDAuMywgMC4xNCwgMC4zOCksIHRoaXMudHJpbVdhcm5NYXQpO1xuICAgIGZhckdsb3cucG9zaXRpb24uc2V0KDAsIDAuNTgsIC1sZW5ndGggKyAwLjE3KTtcbiAgICBncm91cC5hZGQoZmFyR2xvdyk7XG5cbiAgICAvLyBDbG9zZSBsZWZ0IG9yIHJpZ2h0IHNpZGUgd2l0aCBnbG93aW5nIGJhcnJpZXIgaWYgdGhhdCBzaWRlIGlzIE5PVCBhIHR1cm4gb3B0aW9uXG4gICAgaWYgKGFsbG93ZWQgPT09ICdyaWdodCcpIHtcbiAgICAgIGNvbnN0IGxlZnRXYWxsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMzIsIDAuNTIsIGxlbmd0aCksIHRoaXMucGFyYXBldE1hdCk7XG4gICAgICBsZWZ0V2FsbC5wb3NpdGlvbi5zZXQoLXdpZHRoICogMC41ICsgMC4xNiwgMC4yNiwgLWxlbmd0aCAqIDAuNSk7XG4gICAgICBncm91cC5hZGQobGVmdFdhbGwpO1xuICAgICAgY29uc3QgbGVmdEdsb3cgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4zNiwgMC4xMiwgbGVuZ3RoIC0gMC4yKSwgdGhpcy50cmltV2Fybk1hdCk7XG4gICAgICBsZWZ0R2xvdy5wb3NpdGlvbi5zZXQoLXdpZHRoICogMC41ICsgMC4xNiwgMC41NCwgLWxlbmd0aCAqIDAuNSk7XG4gICAgICBncm91cC5hZGQobGVmdEdsb3cpO1xuICAgIH0gZWxzZSBpZiAoYWxsb3dlZCA9PT0gJ2xlZnQnKSB7XG4gICAgICBjb25zdCByaWdodFdhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4zMiwgMC41MiwgbGVuZ3RoKSwgdGhpcy5wYXJhcGV0TWF0KTtcbiAgICAgIHJpZ2h0V2FsbC5wb3NpdGlvbi5zZXQod2lkdGggKiAwLjUgLSAwLjE2LCAwLjI2LCAtbGVuZ3RoICogMC41KTtcbiAgICAgIGdyb3VwLmFkZChyaWdodFdhbGwpO1xuICAgICAgY29uc3QgcmlnaHRHbG93ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMzYsIDAuMTIsIGxlbmd0aCAtIDAuMiksIHRoaXMudHJpbVdhcm5NYXQpO1xuICAgICAgcmlnaHRHbG93LnBvc2l0aW9uLnNldCh3aWR0aCAqIDAuNSAtIDAuMTYsIDAuNTQsIC1sZW5ndGggKiAwLjUpO1xuICAgICAgZ3JvdXAuYWRkKHJpZ2h0R2xvdyk7XG4gICAgfVxuXG4gICAgLy8gR2xvd2luZyBuZW9uIGRpcmVjdGlvbmFsIGNoZXZyb24gZGVjYWwgb24gdGhlIGp1bmN0aW9uIGZsb29yXG4gICAgY29uc3QgY2hldnJvblRleCA9XG4gICAgICBhbGxvd2VkID09PSAnbGVmdCdcbiAgICAgICAgPyB0aGlzLmNoZXZyb25UZXhMZWZ0XG4gICAgICAgIDogYWxsb3dlZCA9PT0gJ3JpZ2h0J1xuICAgICAgICAgID8gdGhpcy5jaGV2cm9uVGV4UmlnaHRcbiAgICAgICAgICA6IHRoaXMuY2hldnJvblRleEJvdGg7XG4gICAgY29uc3QgY2hldnJvbk1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBtYXA6IGNoZXZyb25UZXgsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuOTIsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgIH0pO1xuICAgIGNvbnN0IGNoZXZyb25NZXNoID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoOC44LCA4LjgpLCBjaGV2cm9uTWF0KTtcbiAgICBjaGV2cm9uTWVzaC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIGNoZXZyb25NZXNoLnBvc2l0aW9uLnNldCgwLCAwLjA1LCAtbGVuZ3RoICogMC41KTtcbiAgICBncm91cC5hZGQoY2hldnJvbk1lc2gpO1xuXG4gICAgLy8gRWxldmF0ZWQgaG9sb2dyYXBoaWMgbmVvbiBjaGV2cm9uIHNpZ24gb24gdGhlIGZhciBiYXJyaWVyIGZvciBlYXJseSB2aXNpYmlsaXR5XG4gICAgY29uc3QgaG9sb01hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBtYXA6IGNoZXZyb25UZXgsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuODgsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgYmxlbmRpbmc6IFRIUkVFLkFkZGl0aXZlQmxlbmRpbmcsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICB9KTtcbiAgICBjb25zdCBob2xvU2lnbiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDUuNiwgMy4wKSwgaG9sb01hdCk7XG4gICAgaG9sb1NpZ24ucG9zaXRpb24uc2V0KDAsIDIuMzUsIC1sZW5ndGggKyAwLjQ1KTtcbiAgICBncm91cC5hZGQoaG9sb1NpZ24pO1xuXG4gICAgY29uc3QgY2VudGVyWCA9IG9yaWdpblggKyBiYXNpcy5meCAqIChsZW5ndGggKiAwLjUpO1xuICAgIGNvbnN0IGNlbnRlclogPSBvcmlnaW5aICsgYmFzaXMuZnogKiAobGVuZ3RoICogMC41KTtcblxuICAgIGNvbnN0IHNoYXJkczogU3RhclNoYXJkSXRlbVtdID0gW107XG4gICAgY29uc3Qgc2VnOiBSb29mdG9wU2VnbWVudCA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgZGlzdHJpY3Q6IHRoaXMuY3VycmVudERpc3RyaWN0LFxuICAgICAgZ3JvdXAsXG4gICAgICBvcmlnaW5YLFxuICAgICAgb3JpZ2luWixcbiAgICAgIGRpckluZGV4OiB0aGlzLmN1cnNvckRpcixcbiAgICAgIGZ4OiBiYXNpcy5meCxcbiAgICAgIGZ6OiBiYXNpcy5meixcbiAgICAgIHJ4OiBiYXNpcy5yeCxcbiAgICAgIHJ6OiBiYXNpcy5yeixcbiAgICAgIHlhdzogYmFzaXMueWF3LFxuICAgICAgd2lkdGgsXG4gICAgICBsZW5ndGgsXG4gICAgICB5VG9wLFxuICAgICAgaXNKdW5jdGlvbjogdHJ1ZSxcbiAgICAgIHR1cm5ab25lOiB7XG4gICAgICAgIGFsbG93ZWQsXG4gICAgICAgIHR1cm5lZDogZmFsc2UsXG4gICAgICAgIGNob3NlbkRpcjogbnVsbCxcbiAgICAgICAgY2VudGVyWCxcbiAgICAgICAgY2VudGVyWixcbiAgICAgICAgbGVmdEJyYW5jaFNlZzogbnVsbCxcbiAgICAgICAgcmlnaHRCcmFuY2hTZWc6IG51bGwsXG4gICAgICAgIGNoZXZyb25NZXNoZXM6IFtjaGV2cm9uTWVzaCwgaG9sb1NpZ25dLFxuICAgICAgfSxcbiAgICAgIG9ic3RhY2xlczogW10sXG4gICAgICBiaWxsYm9hcmRNYXRzOiBbXSxcbiAgICAgIHdldFpvbmVzOiBbXSxcbiAgICAgIHdhbGxSdW5zOiBbXSxcbiAgICAgIHNoYXJkcyxcbiAgICAgIHdpbmdPcmJzOiBbXSxcbiAgICAgIHN0ZWFtUHVmZnM6IFtdLFxuICAgIH07XG5cbiAgICAvLyBHdWlkaW5nIHN0YXIgc2hhcmRzIGFyY2luZyBpbnRvIHRoZSB0dXJuIVxuICAgIHRoaXMuYWRkU2hhcmQoc2VnLCAwLCAwLjksIC0yLjUpO1xuICAgIGlmIChhbGxvd2VkID09PSAnbGVmdCcgfHwgYWxsb3dlZCA9PT0gJ2JvdGgnKSB7XG4gICAgICB0aGlzLmFkZFNoYXJkKHNlZywgLTMuNSwgMC45LCAtbGVuZ3RoICogMC41KTtcbiAgICB9XG4gICAgaWYgKGFsbG93ZWQgPT09ICdyaWdodCcgfHwgYWxsb3dlZCA9PT0gJ2JvdGgnKSB7XG4gICAgICB0aGlzLmFkZFNoYXJkKHNlZywgMy41LCAwLjksIC1sZW5ndGggKiAwLjUpO1xuICAgIH1cblxuICAgIHRoaXMuc2VnbWVudHMucHVzaChzZWcpO1xuICAgIHRoaXMucm9vdC5hZGQoZ3JvdXApO1xuXG4gICAgLy8gU3Bhd24gZmx1c2ggYnJhbmNoaW5nIHJvb2Z0b3AocykgZXh0ZW5kaW5nIGZyb20gdGhlIG9wZW4gc2lkZShzKSBvZiB0aGUganVuY3Rpb24hXG4gICAgaWYgKGFsbG93ZWQgPT09ICdsZWZ0JyB8fCBhbGxvd2VkID09PSAnYm90aCcpIHtcbiAgICAgIGNvbnN0IGxlZnREaXIgPSAodGhpcy5jdXJzb3JEaXIgKyAzKSAlIDQ7XG4gICAgICBjb25zdCBsZWZ0T3JpZ2luWCA9IGNlbnRlclggLSBiYXNpcy5yeCAqICh3aWR0aCAqIDAuNSk7XG4gICAgICBjb25zdCBsZWZ0T3JpZ2luWiA9IGNlbnRlclogLSBiYXNpcy5yeiAqICh3aWR0aCAqIDAuNSk7XG4gICAgICBjb25zdCBsZWZ0U2VnID0gdGhpcy5zcGF3blN0cmFpZ2h0U2VnbWVudCh7XG4gICAgICAgIHdpZHRoOiA5LjAsXG4gICAgICAgIGxlbmd0aDogMzYsXG4gICAgICAgIHlUb3AsXG4gICAgICAgIG9yaWdpblg6IGxlZnRPcmlnaW5YLFxuICAgICAgICBvcmlnaW5aOiBsZWZ0T3JpZ2luWixcbiAgICAgICAgZGlySW5kZXg6IGxlZnREaXIsXG4gICAgICAgIGlzU3RhcnRlcjogZmFsc2UsXG4gICAgICAgIGFkdmFuY2VDdXJzb3I6IGFsbG93ZWQgPT09ICdsZWZ0JyxcbiAgICAgICAgbm9FbnRyeUdhcFNoYXJkOiB0cnVlLFxuICAgICAgfSk7XG4gICAgICBzZWcudHVyblpvbmUhLmxlZnRCcmFuY2hTZWcgPSBsZWZ0U2VnO1xuICAgICAgaWYgKGFsbG93ZWQgPT09ICdsZWZ0Jykge1xuICAgICAgICB0aGlzLmN1cnNvckRpciA9IGxlZnREaXI7XG4gICAgICAgIHRoaXMubmV0VHVybnMgLT0gMTtcbiAgICAgICAgdGhpcy5zdHJhaWdodHNTaW5jZVR1cm4gPSAxO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChhbGxvd2VkID09PSAncmlnaHQnIHx8IGFsbG93ZWQgPT09ICdib3RoJykge1xuICAgICAgY29uc3QgcmlnaHREaXIgPSAodGhpcy5jdXJzb3JEaXIgKyAxKSAlIDQ7XG4gICAgICBjb25zdCByaWdodE9yaWdpblggPSBjZW50ZXJYICsgYmFzaXMucnggKiAod2lkdGggKiAwLjUpO1xuICAgICAgY29uc3QgcmlnaHRPcmlnaW5aID0gY2VudGVyWiArIGJhc2lzLnJ6ICogKHdpZHRoICogMC41KTtcbiAgICAgIGNvbnN0IHJpZ2h0U2VnID0gdGhpcy5zcGF3blN0cmFpZ2h0U2VnbWVudCh7XG4gICAgICAgIHdpZHRoOiA5LjAsXG4gICAgICAgIGxlbmd0aDogMzYsXG4gICAgICAgIHlUb3AsXG4gICAgICAgIG9yaWdpblg6IHJpZ2h0T3JpZ2luWCxcbiAgICAgICAgb3JpZ2luWjogcmlnaHRPcmlnaW5aLFxuICAgICAgICBkaXJJbmRleDogcmlnaHREaXIsXG4gICAgICAgIGlzU3RhcnRlcjogZmFsc2UsXG4gICAgICAgIGFkdmFuY2VDdXJzb3I6IGFsbG93ZWQgPT09ICdyaWdodCcsXG4gICAgICAgIG5vRW50cnlHYXBTaGFyZDogdHJ1ZSxcbiAgICAgIH0pO1xuICAgICAgc2VnLnR1cm5ab25lIS5yaWdodEJyYW5jaFNlZyA9IHJpZ2h0U2VnO1xuICAgICAgaWYgKGFsbG93ZWQgPT09ICdyaWdodCcpIHtcbiAgICAgICAgdGhpcy5jdXJzb3JEaXIgPSByaWdodERpcjtcbiAgICAgICAgdGhpcy5uZXRUdXJucyArPSAxO1xuICAgICAgICB0aGlzLnN0cmFpZ2h0c1NpbmNlVHVybiA9IDE7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlZztcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TdHJhaWdodFNlZ21lbnQob3B0czoge1xuICAgIHdpZHRoOiBudW1iZXI7XG4gICAgbGVuZ3RoOiBudW1iZXI7XG4gICAgeVRvcDogbnVtYmVyO1xuICAgIG9yaWdpblg6IG51bWJlcjtcbiAgICBvcmlnaW5aOiBudW1iZXI7XG4gICAgZGlySW5kZXg6IG51bWJlcjtcbiAgICBpc1N0YXJ0ZXI6IGJvb2xlYW47XG4gICAgYWR2YW5jZUN1cnNvcjogYm9vbGVhbjtcbiAgICBub0VudHJ5R2FwU2hhcmQ/OiBib29sZWFuO1xuICB9KTogUm9vZnRvcFNlZ21lbnQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGxlbmd0aCwgeVRvcCwgb3JpZ2luWCwgb3JpZ2luWiwgZGlySW5kZXgsIGlzU3RhcnRlciwgYWR2YW5jZUN1cnNvciwgbm9FbnRyeUdhcFNoYXJkIH0gPSBvcHRzO1xuICAgIGNvbnN0IGJhc2lzID0gZ2V0RGlyQmFzaXMoZGlySW5kZXgpO1xuICAgIGNvbnN0IGJ1aWxkaW5nSGVpZ2h0ID0gNTI7XG5cbiAgICBjb25zdCBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGdyb3VwLnBvc2l0aW9uLnNldChvcmlnaW5YLCB5VG9wLCBvcmlnaW5aKTtcbiAgICBncm91cC5yb3RhdGlvbi55ID0gYmFzaXMueWF3O1xuXG4gICAgLy8gTWFpbiBza3lzY3JhcGVyIHRvd2VyIGJvZHkgZXh0ZW5kaW5nIGRvd24gdG8gdGhlIGxpdmluZyBjaXR5IHN0cmVldCBiZWxvd1xuICAgIGNvbnN0IGJvZHlHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkod2lkdGgsIGJ1aWxkaW5nSGVpZ2h0LCBsZW5ndGgpO1xuICAgIGNvbnN0IGJvZHlNZXNoID0gbmV3IFRIUkVFLk1lc2goYm9keUdlbywgW1xuICAgICAgdGhpcy5mYWNhZGVNYXQsXG4gICAgICB0aGlzLmZhY2FkZU1hdCxcbiAgICAgIHRoaXMucm9vZnRvcE1hdCxcbiAgICAgIHRoaXMucGFyYXBldE1hdCxcbiAgICAgIHRoaXMuZmFjYWRlTWF0LFxuICAgICAgdGhpcy5mYWNhZGVNYXQsXG4gICAgXSk7XG4gICAgYm9keU1lc2gucG9zaXRpb24uc2V0KDAsIC1idWlsZGluZ0hlaWdodCAqIDAuNSwgLWxlbmd0aCAqIDAuNSk7XG4gICAgYm9keU1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgZ3JvdXAuYWRkKGJvZHlNZXNoKTtcblxuICAgIC8vIFNpZGUgcGFyYXBldCBsb3cgbGVkZ2VzICsgZ2xvd2luZyBuZW9uIGVkZ2Ugc3RyaXBzXG4gICAgY29uc3QgZWRnZU1hdCA9IHRoaXMubmV4dElkICUgMiA9PT0gMCA/IHRoaXMudHJpbUN5YW5NYXQgOiB0aGlzLnRyaW1QaW5rTWF0O1xuICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEsIDFdKSB7XG4gICAgICBjb25zdCBlZGdlWCA9IHNpZGUgKiAod2lkdGggKiAwLjUgLSAwLjE0KTtcbiAgICAgIGNvbnN0IGN1cmIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4yOCwgMC4yNCwgbGVuZ3RoKSwgdGhpcy5wYXJhcGV0TWF0KTtcbiAgICAgIGN1cmIucG9zaXRpb24uc2V0KGVkZ2VYLCAwLjEyLCAtbGVuZ3RoICogMC41KTtcbiAgICAgIGdyb3VwLmFkZChjdXJiKTtcblxuICAgICAgY29uc3QgbmVvblN0cmlwID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMDgsIDAuMDgsIGxlbmd0aCksIGVkZ2VNYXQpO1xuICAgICAgbmVvblN0cmlwLnBvc2l0aW9uLnNldChlZGdlWCAtIHNpZGUgKiAwLjEyLCAwLjI0LCAtbGVuZ3RoICogMC41KTtcbiAgICAgIGdyb3VwLmFkZChuZW9uU3RyaXApO1xuICAgIH1cblxuICAgIC8vIEJyaWdodCBjeWFuIHRha2VvZmYgYmFyIGF0IHRoZSBmYXIgZWRnZSAoLWxlbmd0aClcbiAgICBjb25zdCB0YWtlb2ZmQmFyID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkod2lkdGggLSAwLjQsIDAuMDgsIDAuMjYpLFxuICAgICAgdGhpcy50cmltQ3lhbk1hdFxuICAgICk7XG4gICAgdGFrZW9mZkJhci5wb3NpdGlvbi5zZXQoMCwgMC4wNSwgLWxlbmd0aCArIDAuMjIpO1xuICAgIGdyb3VwLmFkZCh0YWtlb2ZmQmFyKTtcblxuICAgIGNvbnN0IHNlZzogUm9vZnRvcFNlZ21lbnQgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0SWQrKyxcbiAgICAgIGRpc3RyaWN0OiB0aGlzLmN1cnJlbnREaXN0cmljdCxcbiAgICAgIGdyb3VwLFxuICAgICAgb3JpZ2luWCxcbiAgICAgIG9yaWdpblosXG4gICAgICBkaXJJbmRleDogYmFzaXMuZGlySW5kZXgsXG4gICAgICBmeDogYmFzaXMuZngsXG4gICAgICBmejogYmFzaXMuZnosXG4gICAgICByeDogYmFzaXMucngsXG4gICAgICByejogYmFzaXMucnosXG4gICAgICB5YXc6IGJhc2lzLnlhdyxcbiAgICAgIHdpZHRoLFxuICAgICAgbGVuZ3RoLFxuICAgICAgeVRvcCxcbiAgICAgIGlzSnVuY3Rpb246IGZhbHNlLFxuICAgICAgdHVyblpvbmU6IG51bGwsXG4gICAgICBvYnN0YWNsZXM6IFtdLFxuICAgICAgYmlsbGJvYXJkTWF0czogW10sXG4gICAgICB3ZXRab25lczogW10sXG4gICAgICB3YWxsUnVuczogW10sXG4gICAgICBzaGFyZHM6IFtdLFxuICAgICAgd2luZ09yYnM6IFtdLFxuICAgICAgc3RlYW1QdWZmczogW10sXG4gICAgfTtcblxuICAgIC8vIEFkZCBkaXN0cmljdC10aGVtZWQgYXJjaGl0ZWN0dXJhbCBlZGdlL292ZXJoZWFkIHNpbGhvdWV0dGVzIChvdXRzaWRlIHBsYXlhYmxlIG9ic3RhY2xlIGxhbmVzKVxuICAgIGlmICghaXNTdGFydGVyKSB7XG4gICAgICB0aGlzLmFkZERpc3RyaWN0UHJvcHMoc2VnKTtcbiAgICB9XG5cbiAgICBpZiAoaXNTdGFydGVyKSB7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgICB0aGlzLmFkZFNoYXJkKHNlZywgMCwgMC44OCwgLTE0IC0gaSAqIDMuNCk7XG4gICAgICB9XG4gICAgICAvLyBXZWxjb21pbmcgV2luZyBPcmIgbmVhciB0aGUgZW5kIG9mIHRoZSBzdGFydGVyIHJvb2Z0b3Agc28gcGxheWVycyBleHBlcmllbmNlIGV4dGVuZGVkIGZsaWdodCBlYXJseSFcbiAgICAgIHRoaXMuYWRkV2luZ09yYihzZWcsIDAsIDEuNTUsIC0yOC41KTtcbiAgICAgIHRoaXMuYWRkV2V0Wm9uZShzZWcsIDAsIC1sZW5ndGggKyA2LjUsIDIuMywgMy4wKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbGFuZU9mZnNldCA9IE1hdGgubWluKDIuNDUsIHdpZHRoICogMC4yOCk7XG4gICAgICBjb25zdCBsZWZ0THggPSAtbGFuZU9mZnNldDtcbiAgICAgIGNvbnN0IHJpZ2h0THggPSBsYW5lT2Zmc2V0O1xuICAgICAgY29uc3QgcGF0dGVybiA9IHRoaXMucGF0dGVybkluZGV4ICUgNTtcbiAgICAgIHRoaXMucGF0dGVybkluZGV4Kys7XG5cbiAgICAgIGlmICghbm9FbnRyeUdhcFNoYXJkKSB7XG4gICAgICAgIC8vIFBsYWNlIGEgaGlnaC1hcmMgV2luZyBPcmIgb3ZlciBhbHRlcm5hdGluZyByb29mdG9wIGdhcHMsIG9yIGEgc3RhciBzaGFyZCBvdGhlcndpc2VcbiAgICAgICAgaWYgKHRoaXMucGF0dGVybkluZGV4ICUgMiA9PT0gMCkge1xuICAgICAgICAgIHRoaXMuYWRkV2luZ09yYihzZWcsIDAsIDIuNTUsIDIuNCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5hZGRTaGFyZChzZWcsIDAsIDIuMTUsIDIuNCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgbHpSb3cxID0gLTEwLjA7XG4gICAgICBjb25zdCBselJvdzIgPSAtMjIuNTtcbiAgICAgIGNvbnN0IGx6Um93MyA9IC0zNC41O1xuICAgICAgY29uc3QgaGFzUm93MyA9IC1selJvdzMgPCBsZW5ndGggLSA3LjA7XG5cbiAgICAgIGlmIChwYXR0ZXJuID09PSAwKSB7XG4gICAgICAgIHRoaXMuYWRkQmlsbGJvYXJkKHNlZywgMCwgbHpSb3cxKTtcbiAgICAgICAgLy8gUmV3YXJkIGp1bXBpbmcvdmF1bHRpbmcgb3ZlciB0aGUgYmlsbGJvYXJkIHdpdGggYSBnbG93aW5nIFdpbmcgT3JiIGFib3ZlIGl0IVxuICAgICAgICB0aGlzLmFkZFdpbmdPcmIoc2VnLCAwLCB0aGlzLmJiSGVpZ2h0ICsgMC43MiwgbHpSb3cxKTtcbiAgICAgICAgdGhpcy5hZGRBQ1VuaXQoc2VnLCAwLCBselJvdzIsIHRydWUpO1xuICAgICAgICBpZiAoaGFzUm93Mykge1xuICAgICAgICAgIHRoaXMuYWRkQUNVbml0KHNlZywgbGVmdEx4LCBselJvdzMsIGZhbHNlKTtcbiAgICAgICAgICB0aGlzLmFkZEFDVW5pdChzZWcsIHJpZ2h0THgsIGx6Um93MywgZmFsc2UpO1xuICAgICAgICAgIHRoaXMuYWRkU2hhcmQoc2VnLCAwLCAwLjg4LCBselJvdzMpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHBhdHRlcm4gPT09IDEpIHtcbiAgICAgICAgY29uc3Qgc2lkZTogJ2xlZnQnIHwgJ3JpZ2h0JyA9IHRoaXMucGF0dGVybkluZGV4ICUgMiA9PT0gMCA/ICdyaWdodCcgOiAnbGVmdCc7XG4gICAgICAgIGNvbnN0IG9wcEx4ID0gc2lkZSA9PT0gJ3JpZ2h0JyA/IGxlZnRMeCA6IHJpZ2h0THg7XG4gICAgICAgIHRoaXMuYWRkV2FsbFJ1blBhbmVsKHNlZywgLWxlbmd0aCAqIDAuNSwgMTQuMCwgc2lkZSk7XG4gICAgICAgIHRoaXMuYWRkV2V0Wm9uZShzZWcsIDAsIC02LjUsIDIuMCwgMi42KTtcbiAgICAgICAgdGhpcy5hZGRXaW5nT3JiKHNlZywgMCwgMi4xLCAtbGVuZ3RoICsgNS41KTtcbiAgICAgICAgaWYgKGhhc1JvdzMpIHtcbiAgICAgICAgICB0aGlzLmFkZEFDVW5pdChzZWcsIG9wcEx4LCAtbGVuZ3RoICsgOC4wLCB0cnVlKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChwYXR0ZXJuID09PSAyKSB7XG4gICAgICAgIHRoaXMuYWRkQUNVbml0KHNlZywgbGVmdEx4LCBselJvdzEsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5hZGRTaGFyZChzZWcsIDAsIDAuODgsIGx6Um93MSk7XG4gICAgICAgIHRoaXMuYWRkU2hhcmQoc2VnLCByaWdodEx4LCAwLjg4LCAobHpSb3cxICsgbHpSb3cyKSAqIDAuNSk7XG4gICAgICAgIHRoaXMuYWRkQUNVbml0KHNlZywgMCwgbHpSb3cyLCBmYWxzZSk7XG4gICAgICAgIHRoaXMuYWRkV2luZ09yYihzZWcsIDAsIHRoaXMuYWNIZWlnaHQgKyAxLjM1LCBselJvdzIpO1xuICAgICAgICBpZiAoaGFzUm93Mykge1xuICAgICAgICAgIHRoaXMuYWRkQUNVbml0KHNlZywgcmlnaHRMeCwgbHpSb3czLCBmYWxzZSk7XG4gICAgICAgICAgdGhpcy5hZGRTaGFyZChzZWcsIDAsIDAuODgsIGx6Um93Myk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAocGF0dGVybiA9PT0gMykge1xuICAgICAgICB0aGlzLmFkZFdldFpvbmUoc2VnLCAwLCBselJvdzEsIDIuMywgMy4yKTtcbiAgICAgICAgdGhpcy5hZGRTaGFyZChzZWcsIDAsIDAuODgsIGx6Um93MSArIDEuOCk7XG4gICAgICAgIHRoaXMuYWRkU2hhcmQoc2VnLCAwLCAwLjg4LCBselJvdzEgLSAxLjgpO1xuICAgICAgICB0aGlzLmFkZEJpbGxib2FyZChzZWcsIDAsIGx6Um93Mik7XG4gICAgICAgIGlmIChoYXNSb3czKSB7XG4gICAgICAgICAgdGhpcy5hZGRXZXRab25lKHNlZywgMCwgbHpSb3czLCAyLjIsIDIuNik7XG4gICAgICAgICAgdGhpcy5hZGRTaGFyZChzZWcsIDAsIDAuODgsIGx6Um93Myk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYWRkQUNVbml0KHNlZywgbGVmdEx4LCBselJvdzEsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5hZGRBQ1VuaXQoc2VnLCByaWdodEx4LCBselJvdzEsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5hZGRTaGFyZChzZWcsIDAsIDAuODgsIGx6Um93MSk7XG4gICAgICAgIHRoaXMuYWRkQmlsbGJvYXJkKHNlZywgMCwgbHpSb3cyKTtcbiAgICAgICAgdGhpcy5hZGRXaW5nT3JiKHNlZywgMCwgdGhpcy5iYkhlaWdodCArIDAuNzIsIGx6Um93Mik7XG4gICAgICAgIGlmIChoYXNSb3czKSB7XG4gICAgICAgICAgY29uc3Qgc2lkZTogJ2xlZnQnIHwgJ3JpZ2h0JyA9IHRoaXMubmV4dElkICUgMiA9PT0gMCA/ICdsZWZ0JyA6ICdyaWdodCc7XG4gICAgICAgICAgdGhpcy5hZGRXYWxsUnVuUGFuZWwoc2VnLCBselJvdzMsIDExLjUsIHNpZGUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zZWdtZW50cy5wdXNoKHNlZyk7XG4gICAgdGhpcy5yb290LmFkZChncm91cCk7XG5cbiAgICBpZiAoYWR2YW5jZUN1cnNvcikge1xuICAgICAgdGhpcy5jdXJzb3JYID0gb3JpZ2luWCArIGJhc2lzLmZ4ICogbGVuZ3RoO1xuICAgICAgdGhpcy5jdXJzb3JaID0gb3JpZ2luWiArIGJhc2lzLmZ6ICogbGVuZ3RoO1xuICAgIH1cblxuICAgIHJldHVybiBzZWc7XG4gIH1cblxuICBwcml2YXRlIGFkZERpc3RyaWN0UHJvcHMoc2VnOiBSb29mdG9wU2VnbWVudCk6IHZvaWQge1xuICAgIGNvbnN0IG91dGVyWCA9IHNlZy53aWR0aCAqIDAuNSArIDAuMjg7XG4gICAgY29uc3QgZyA9IHNlZy5ncm91cDtcblxuICAgIGlmIChzZWcuZGlzdHJpY3QgPT09ICdkb3dudG93bicpIHtcbiAgICAgIC8vIFNsZWVrIGNvcm5lciBuZW9uIHNpZ25hbCBiZWFjb25zIG91dHNpZGUgcGFyYXBldHNcbiAgICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEsIDFdKSB7XG4gICAgICAgIGNvbnN0IHBvbGUgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjA2LCAwLjA4LCAzLjQsIDYpLCB0aGlzLnBhcmFwZXRNYXQpO1xuICAgICAgICBwb2xlLnBvc2l0aW9uLnNldChzaWRlICogb3V0ZXJYLCAxLjcsIC00LjUpO1xuICAgICAgICBnLmFkZChwb2xlKTtcbiAgICAgICAgY29uc3QgdGlwID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMTgsIDAuNSwgMC4xOCksIHRoaXMudHJpbUN5YW5NYXQpO1xuICAgICAgICB0aXAucG9zaXRpb24uc2V0KHNpZGUgKiBvdXRlclgsIDMuMzUsIC00LjUpO1xuICAgICAgICBnLmFkZCh0aXApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc2VnLmRpc3RyaWN0ID09PSAnaW5kdXN0cmlhbCcpIHtcbiAgICAgIC8vIEluZHVzdHJpYWwgb3V0ZXIgY29uZHVpdCBwaXBlcyArIGV4aGF1c3Qgc3RhY2tzICsgYW5pbWF0ZWQgcmlzaW5nIHN0ZWFtIHB1ZmZzIVxuICAgICAgZm9yIChjb25zdCBzaWRlIG9mIFstMSwgMV0pIHtcbiAgICAgICAgY29uc3QgcGlwZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICAgIG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMjIsIDAuMjIsIHNlZy5sZW5ndGggLSAzLCA4KSxcbiAgICAgICAgICB0aGlzLmluZHVzdHJpYWxQaXBlTWF0XG4gICAgICAgICk7XG4gICAgICAgIHBpcGUucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICAgICAgICBwaXBlLnBvc2l0aW9uLnNldChzaWRlICogKG91dGVyWCArIDAuMTIpLCAwLjM2LCAtc2VnLmxlbmd0aCAqIDAuNSk7XG4gICAgICAgIGcuYWRkKHBpcGUpO1xuXG4gICAgICAgIC8vIEV4aGF1c3QgY2hpbW5leXMgbW91bnRlZCBvdXRzaWRlIHRoZSBwYXJhcGV0IGVkZ2VcbiAgICAgICAgZm9yIChjb25zdCB6UG9zIG9mIFstOCwgLXNlZy5sZW5ndGggKyA4XSkge1xuICAgICAgICAgIGNvbnN0IHN0YWNrID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjMyLCAwLjQyLCAyLjgsIDgpLFxuICAgICAgICAgICAgdGhpcy5pbmR1c3RyaWFsUGlwZU1hdFxuICAgICAgICAgICk7XG4gICAgICAgICAgc3RhY2sucG9zaXRpb24uc2V0KHNpZGUgKiAob3V0ZXJYICsgMC40NSksIDEuMCwgelBvcyk7XG4gICAgICAgICAgZy5hZGQoc3RhY2spO1xuXG4gICAgICAgICAgY29uc3QgcmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4zNiwgMC4zNiwgMC4xNCwgOCksXG4gICAgICAgICAgICB0aGlzLnRyaW1DeWFuTWF0XG4gICAgICAgICAgKTtcbiAgICAgICAgICByaW5nLnBvc2l0aW9uLnNldChzaWRlICogKG91dGVyWCArIDAuNDUpLCAyLjMyLCB6UG9zKTtcbiAgICAgICAgICBnLmFkZChyaW5nKTtcblxuICAgICAgICAgIC8vIDIgcmlzaW5nIHN0ZWFtIHB1ZmZzIHBlciB2ZW50XG4gICAgICAgICAgZm9yIChsZXQgcCA9IDA7IHAgPCAyOyBwKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHB1ZmZNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICAgICAgICBjb2xvcjogMHhkOGQwZTQsXG4gICAgICAgICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICAgICAgICBvcGFjaXR5OiAwLjIyLFxuICAgICAgICAgICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgY29uc3QgcHVmZiA9IG5ldyBUSFJFRS5NZXNoKHRoaXMuc3RlYW1QdWZmR2VvLCBwdWZmTWF0KTtcbiAgICAgICAgICAgIHB1ZmYucG9zaXRpb24uc2V0KHNpZGUgKiAob3V0ZXJYICsgMC40NSksIDIuNTUsIHpQb3MpO1xuICAgICAgICAgICAgZy5hZGQocHVmZik7XG4gICAgICAgICAgICBzZWcuc3RlYW1QdWZmcy5wdXNoKHtcbiAgICAgICAgICAgICAgbWVzaDogcHVmZixcbiAgICAgICAgICAgICAgYmFzZVk6IDIuNTUsXG4gICAgICAgICAgICAgIHBoYXNlOiBwICogTWF0aC5QSSArIE1hdGgucmFuZG9tKCkgKiAyLFxuICAgICAgICAgICAgICBzcGVlZDogMC42NSArIE1hdGgucmFuZG9tKCkgKiAwLjI1LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzZWcuZGlzdHJpY3QgPT09ICdhdHJpdW1zJykge1xuICAgICAgLy8gSWxsdW1pbmF0ZWQgZnJvc3RlZCBnbGFzcyBza3lsaWdodCBwYW5lbHMgcmVjZXNzZWQgZmx1c2ggYWxvbmcgb3V0ZXIgZGVjayBmbGFua3NcbiAgICAgIGNvbnN0IHN0cmlwTGVuID0gTWF0aC5tYXgoOCwgc2VnLmxlbmd0aCAtIDgpO1xuICAgICAgZm9yIChjb25zdCBzaWRlIG9mIFstMSwgMV0pIHtcbiAgICAgICAgY29uc3Qgc2t5bGlnaHQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxLjE1LCBzdHJpcExlbiksXG4gICAgICAgICAgdGhpcy5za3lsaWdodEdsYXNzTWF0XG4gICAgICAgICk7XG4gICAgICAgIHNreWxpZ2h0LnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICAgIHNreWxpZ2h0LnBvc2l0aW9uLnNldChzaWRlICogKHNlZy53aWR0aCAqIDAuNSAtIDAuOTUpLCAwLjAyNSwgLXNlZy5sZW5ndGggKiAwLjUpO1xuICAgICAgICBnLmFkZChza3lsaWdodCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNsZWVrIGhpZ2gtb3ZlcmhlYWQgaG9sb2dyYXBoaWMgZ2xhc3MgYXJjaGVzICh5ID0gNS40LCBjb21wbGV0ZWx5IGFib3ZlIGp1bXAgY2xlYXJhbmNlKVxuICAgICAgZm9yIChjb25zdCB6UG9zIG9mIFstc2VnLmxlbmd0aCAqIDAuMzMsIC1zZWcubGVuZ3RoICogMC42OF0pIHtcbiAgICAgICAgY29uc3QgYXJjaEggPSA1LjQ7XG4gICAgICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEsIDFdKSB7XG4gICAgICAgICAgY29uc3QgbGVnID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMTgsIGFyY2hILCAwLjIyKSwgdGhpcy5wYXJhcGV0TWF0KTtcbiAgICAgICAgICBsZWcucG9zaXRpb24uc2V0KHNpZGUgKiAob3V0ZXJYICsgMC4wNSksIGFyY2hIICogMC41LCB6UG9zKTtcbiAgICAgICAgICBnLmFkZChsZWcpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGJlYW0gPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoc2VnLndpZHRoICsgMC44NSwgMC4yMiwgMC4zMiksXG4gICAgICAgICAgdGhpcy5ob2xvQXJjaE1hdFxuICAgICAgICApO1xuICAgICAgICBiZWFtLnBvc2l0aW9uLnNldCgwLCBhcmNoSCwgelBvcyk7XG4gICAgICAgIGcuYWRkKGJlYW0pO1xuICAgICAgICBjb25zdCB0cmltID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KHNlZy53aWR0aCArIDAuOSwgMC4wOCwgMC4zNiksXG4gICAgICAgICAgdGhpcy50cmltUGlua01hdFxuICAgICAgICApO1xuICAgICAgICB0cmltLnBvc2l0aW9uLnNldCgwLCBhcmNoSCArIDAuMTQsIHpQb3MpO1xuICAgICAgICBnLmFkZCh0cmltKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHNlZy5kaXN0cmljdCA9PT0gJ3NwaXJlJykge1xuICAgICAgLy8gVGFsbCBnbG93aW5nIGFudGVubmEgYXJyYXkgc3BpcmVzICYgYmVhY29uIHB5bG9ucyBmbGFua2luZyByb29mdG9wIGNvcm5lcnNcbiAgICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEsIDFdKSB7XG4gICAgICAgIGZvciAoY29uc3QgelBvcyBvZiBbLTUuNSwgLXNlZy5sZW5ndGggKiAwLjUsIC1zZWcubGVuZ3RoICsgNS41XSkge1xuICAgICAgICAgIGNvbnN0IG1hc3RIID0gelBvcyA9PT0gLXNlZy5sZW5ndGggKiAwLjUgPyA3LjggOiA1LjQ7XG4gICAgICAgICAgY29uc3QgbWFzdCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4wNiwgMC4yMiwgbWFzdEgsIDYpLFxuICAgICAgICAgICAgdGhpcy5zcGlyZU1ldGFsTWF0XG4gICAgICAgICAgKTtcbiAgICAgICAgICBtYXN0LnBvc2l0aW9uLnNldChzaWRlICogKG91dGVyWCArIDAuMjQpLCBtYXN0SCAqIDAuNSwgelBvcyk7XG4gICAgICAgICAgZy5hZGQobWFzdCk7XG5cbiAgICAgICAgICBjb25zdCBiZWFjb24gPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICAgIG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjE4LCA4LCA2KSxcbiAgICAgICAgICAgIHpQb3MgPT09IC1zZWcubGVuZ3RoICogMC41ID8gdGhpcy50cmltQ3lhbk1hdCA6IHRoaXMudHJpbVBpbmtNYXRcbiAgICAgICAgICApO1xuICAgICAgICAgIGJlYWNvbi5wb3NpdGlvbi5zZXQoc2lkZSAqIChvdXRlclggKyAwLjI0KSwgbWFzdEggKyAwLjEyLCB6UG9zKTtcbiAgICAgICAgICBnLmFkZChiZWFjb24pO1xuXG4gICAgICAgICAgLy8gSG9yaXpvbnRhbCBjcm9zc2JhciBhbnRlbm5hXG4gICAgICAgICAgY29uc3QgY3Jvc3MgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjksIDAuMDYsIDAuMDYpLFxuICAgICAgICAgICAgdGhpcy50cmltQ3lhbk1hdFxuICAgICAgICAgICk7XG4gICAgICAgICAgY3Jvc3MucG9zaXRpb24uc2V0KHNpZGUgKiAob3V0ZXJYICsgMC4yNCksIG1hc3RIICogMC43MiwgelBvcyk7XG4gICAgICAgICAgZy5hZGQoY3Jvc3MpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZGRBQ1VuaXQoc2VnOiBSb29mdG9wU2VnbWVudCwgbHg6IG51bWJlciwgbHo6IG51bWJlciwgd2l0aFRvcFNoYXJkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgYWMgPSB0aGlzLmFzc2V0cy5hY1RlbXBsYXRlLmNsb25lKHRydWUpO1xuICAgIGFjLnBvc2l0aW9uLnNldChseCwgMCwgbHopO1xuICAgIHNlZy5ncm91cC5hZGQoYWMpO1xuXG4gICAgc2VnLm9ic3RhY2xlcy5wdXNoKHtcbiAgICAgIHR5cGU6ICdhYycsXG4gICAgICBtZXNoOiBhYyxcbiAgICAgIGx4LFxuICAgICAgeTogc2VnLnlUb3AsXG4gICAgICBseixcbiAgICAgIGhhbGZXaWR0aDogTWF0aC5tYXgoMC43LCB0aGlzLmFjSGFsZlcgLSAwLjA4KSxcbiAgICAgIGhhbGZEZXB0aDogTWF0aC5tYXgoMC40LCB0aGlzLmFjSGFsZkQgLSAwLjA4KSxcbiAgICAgIG1pblk6IHNlZy55VG9wLFxuICAgICAgbWF4WTogc2VnLnlUb3AgKyB0aGlzLmFjSGVpZ2h0IC0gMC4wNCxcbiAgICB9KTtcblxuICAgIGlmICh3aXRoVG9wU2hhcmQpIHtcbiAgICAgIHRoaXMuYWRkU2hhcmQoc2VnLCBseCwgdGhpcy5hY0hlaWdodCArIDEuMDUsIGx6KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkZEJpbGxib2FyZChzZWc6IFJvb2Z0b3BTZWdtZW50LCBseDogbnVtYmVyLCBsejogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYmIgPSB0aGlzLmFzc2V0cy5iaWxsYm9hcmRUZW1wbGF0ZS5jbG9uZSh0cnVlKTtcbiAgICBiYi5wb3NpdGlvbi5zZXQobHgsIDAsIGx6KTtcblxuICAgIGNvbnN0IHRleCA9IHRoaXMuc2lnblRleHR1cmVzWyh0aGlzLm5leHRJZCArIHNlZy5vYnN0YWNsZXMubGVuZ3RoKSAlIHRoaXMuc2lnblRleHR1cmVzLmxlbmd0aF07XG4gICAgYmIudHJhdmVyc2UoKGNoaWxkKSA9PiB7XG4gICAgICBpZiAoKGNoaWxkIGFzIFRIUkVFLk1lc2gpLmlzTWVzaCAmJiBjaGlsZC5uYW1lID09PSAnU2lnbkZhY2UnKSB7XG4gICAgICAgIGNvbnN0IG0gPSBjaGlsZCBhcyBUSFJFRS5NZXNoO1xuICAgICAgICBjb25zdCBzaWduTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgICBtYXA6IHRleCxcbiAgICAgICAgICBlbWlzc2l2ZU1hcDogdGV4LFxuICAgICAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHhmZmZmZmYpLFxuICAgICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjg4LFxuICAgICAgICAgIHJvdWdobmVzczogMC4yNSxcbiAgICAgICAgfSk7XG4gICAgICAgIG0ubWF0ZXJpYWwgPSBzaWduTWF0O1xuICAgICAgICBzZWcuYmlsbGJvYXJkTWF0cy5wdXNoKHNpZ25NYXQpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHNlZy5ncm91cC5hZGQoYmIpO1xuXG4gICAgLy8gVGlnaHQsIGZhaXIgYmlsbGJvYXJkIGhpdGJveDogbWF0Y2hlcyBzaWduIHBhbmVsIHdpdGhvdXQgaW52aXNpYmxlIHRvcCBvdmVyaGFuZ1xuICAgIHNlZy5vYnN0YWNsZXMucHVzaCh7XG4gICAgICB0eXBlOiAnYmlsbGJvYXJkJyxcbiAgICAgIG1lc2g6IGJiLFxuICAgICAgbHgsXG4gICAgICB5OiBzZWcueVRvcCxcbiAgICAgIGx6LFxuICAgICAgaGFsZldpZHRoOiBNYXRoLm1heCgxLjIsIHRoaXMuYmJIYWxmVyAtIDAuMTYpLFxuICAgICAgaGFsZkRlcHRoOiBNYXRoLm1heCgwLjIsIHRoaXMuYmJIYWxmRCAtIDAuMDQpLFxuICAgICAgbWluWTogc2VnLnlUb3AgKyAxLjIyLFxuICAgICAgbWF4WTogc2VnLnlUb3AgKyB0aGlzLmJiSGVpZ2h0IC0gMC4xMixcbiAgICB9KTtcblxuICAgIGNvbnN0IHBpbGxhck9mZnNldCA9IE1hdGgubWF4KDEuMjUsIHRoaXMuYmJIYWxmVyAtIDAuMTQpO1xuICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEsIDFdKSB7XG4gICAgICBzZWcub2JzdGFjbGVzLnB1c2goe1xuICAgICAgICB0eXBlOiAncGlsbGFyJyxcbiAgICAgICAgbWVzaDogYmIsXG4gICAgICAgIGx4OiBseCArIHNpZGUgKiBwaWxsYXJPZmZzZXQsXG4gICAgICAgIHk6IHNlZy55VG9wLFxuICAgICAgICBseixcbiAgICAgICAgaGFsZldpZHRoOiAwLjEyLFxuICAgICAgICBoYWxmRGVwdGg6IDAuMTYsXG4gICAgICAgIG1pblk6IHNlZy55VG9wLFxuICAgICAgICBtYXhZOiBzZWcueVRvcCArIHRoaXMuYmJIZWlnaHQgLSAwLjEyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5hZGRTaGFyZChzZWcsIGx4LCAwLjU2LCBseiArIDEuNik7XG4gICAgdGhpcy5hZGRTaGFyZChzZWcsIGx4LCAwLjU2LCBseik7XG4gICAgdGhpcy5hZGRTaGFyZChzZWcsIGx4LCAwLjU2LCBseiAtIDEuNik7XG4gIH1cblxuICBwcml2YXRlIGFkZFdhbGxSdW5QYW5lbChcbiAgICBzZWc6IFJvb2Z0b3BTZWdtZW50LFxuICAgIGx6TWlkOiBudW1iZXIsXG4gICAgd2FsbExlbjogbnVtYmVyLFxuICAgIHNpZGU6ICdsZWZ0JyB8ICdyaWdodCdcbiAgKTogdm9pZCB7XG4gICAgY29uc3Qgc1NpZ24gPSBzaWRlID09PSAnbGVmdCcgPyAtMSA6IDE7XG4gICAgY29uc3QgdGhpY2tuZXNzID0gMC41MjtcbiAgICBjb25zdCBoYWxmVGhpY2tuZXNzID0gdGhpY2tuZXNzICogMC41O1xuICAgIGNvbnN0IHdhbGxIZWlnaHQgPSAzLjc7XG4gICAgY29uc3Qgd2FsbEx4ID0gc1NpZ24gKiAoc2VnLndpZHRoICogMC41IC0gaGFsZlRoaWNrbmVzcyAtIDAuMDgpO1xuXG4gICAgY29uc3Qgd2FsbE1lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh0aGlja25lc3MsIHdhbGxIZWlnaHQsIHdhbGxMZW4pLFxuICAgICAgdGhpcy53YWxsUGFuZWxNYXRcbiAgICApO1xuICAgIHdhbGxNZXNoLnBvc2l0aW9uLnNldCh3YWxsTHgsIHdhbGxIZWlnaHQgKiAwLjUsIGx6TWlkKTtcbiAgICB3YWxsTWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICB3YWxsTWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICBzZWcuZ3JvdXAuYWRkKHdhbGxNZXNoKTtcblxuICAgIGZvciAoY29uc3QgaE9mZiBvZiBbMS4xLCAyLjAsIDIuOV0pIHtcbiAgICAgIGNvbnN0IHN0cmlwZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkodGhpY2tuZXNzICsgMC4wNiwgMC4xLCB3YWxsTGVuIC0gMC4zNSksXG4gICAgICAgIHRoaXMudHJpbUN5YW5NYXRcbiAgICAgICk7XG4gICAgICBzdHJpcGUucG9zaXRpb24uc2V0KHdhbGxMeCwgaE9mZiwgbHpNaWQpO1xuICAgICAgc2VnLmdyb3VwLmFkZChzdHJpcGUpO1xuICAgIH1cblxuICAgIGNvbnN0IGVudHJ5RWRnZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KHRoaWNrbmVzcyArIDAuMDgsIHdhbGxIZWlnaHQsIDAuMTgpLFxuICAgICAgdGhpcy50cmltUGlua01hdFxuICAgICk7XG4gICAgZW50cnlFZGdlLnBvc2l0aW9uLnNldCh3YWxsTHgsIHdhbGxIZWlnaHQgKiAwLjUsIGx6TWlkICsgd2FsbExlbiAqIDAuNSk7XG4gICAgc2VnLmdyb3VwLmFkZChlbnRyeUVkZ2UpO1xuXG4gICAgY29uc3QgbHhGYWNlID0gd2FsbEx4IC0gc1NpZ24gKiBoYWxmVGhpY2tuZXNzO1xuICAgIHNlZy53YWxsUnVucy5wdXNoKHtcbiAgICAgIHNpZGUsXG4gICAgICB3YWxsTHgsXG4gICAgICBoYWxmVGhpY2tuZXNzLFxuICAgICAgbHhGYWNlLFxuICAgICAgeU1pbjogc2VnLnlUb3AgKyAwLjE4LFxuICAgICAgeU1heDogc2VnLnlUb3AgKyB3YWxsSGVpZ2h0ICsgMC4yNSxcbiAgICAgIGx6U3RhcnQ6IGx6TWlkICsgd2FsbExlbiAqIDAuNSArIDAuNCxcbiAgICAgIGx6RW5kOiBsek1pZCAtIHdhbGxMZW4gKiAwLjUgLSAwLjMsXG4gICAgfSk7XG5cbiAgICBmb3IgKGxldCBrID0gMDsgayA8IDQ7IGsrKykge1xuICAgICAgY29uc3QgdCA9IChrIC8gMyAtIDAuNSkgKiAod2FsbExlbiAtIDIuNik7XG4gICAgICB0aGlzLmFkZFNoYXJkKHNlZywgbHhGYWNlIC0gc1NpZ24gKiAwLjU1LCAxLjksIGx6TWlkIC0gdCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZGRXZXRab25lKFxuICAgIHNlZzogUm9vZnRvcFNlZ21lbnQsXG4gICAgbHg6IG51bWJlcixcbiAgICBsejogbnVtYmVyLFxuICAgIGhhbGZXaWR0aDogbnVtYmVyLFxuICAgIGhhbGZMZW5ndGg6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBwdWRkbGUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KGhhbGZXaWR0aCAqIDIsIGhhbGZMZW5ndGggKiAyKSxcbiAgICAgIHRoaXMucHVkZGxlTWF0XG4gICAgKTtcbiAgICBwdWRkbGUucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBwdWRkbGUucG9zaXRpb24uc2V0KGx4LCAwLjAzLCBseik7XG4gICAgc2VnLmdyb3VwLmFkZChwdWRkbGUpO1xuXG4gICAgc2VnLndldFpvbmVzLnB1c2goe1xuICAgICAgbHgsXG4gICAgICB5OiBzZWcueVRvcCxcbiAgICAgIGx6LFxuICAgICAgaGFsZldpZHRoLFxuICAgICAgaGFsZkxlbmd0aCxcbiAgICAgIHRyaWdnZXJlZDogZmFsc2UsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkZFNoYXJkKHNlZzogUm9vZnRvcFNlZ21lbnQsIGx4OiBudW1iZXIsIGxvY2FsWTogbnVtYmVyLCBsejogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMubG9jYWxUb1dvcmxkKHNlZywgbHgsIGx6KTtcbiAgICBjb25zdCB3eSA9IHNlZy55VG9wICsgbG9jYWxZO1xuICAgIGNvbnN0IHNoYXJkID0gdGhpcy5hc3NldHMuc2hhcmRUZW1wbGF0ZS5jbG9uZSh0cnVlKTtcbiAgICBzaGFyZC5wb3NpdGlvbi5zZXQody54LCB3eSwgdy56KTtcbiAgICBzaGFyZC5zY2FsZS5zZXRTY2FsYXIoMC44NCk7XG4gICAgdGhpcy5zaGFyZHNSb290LmFkZChzaGFyZCk7XG4gICAgc2VnLnNoYXJkcy5wdXNoKHtcbiAgICAgIG1lc2g6IHNoYXJkLFxuICAgICAgeDogdy54LFxuICAgICAgeTogd3ksXG4gICAgICB6OiB3LnosXG4gICAgICBiYXNlWTogd3ksXG4gICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgY29sbGVjdGVkOiBmYWxzZSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkV2luZ09yYihzZWc6IFJvb2Z0b3BTZWdtZW50LCBseDogbnVtYmVyLCBsb2NhbFk6IG51bWJlciwgbHo6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLmxvY2FsVG9Xb3JsZChzZWcsIGx4LCBseik7XG4gICAgY29uc3Qgd3kgPSBzZWcueVRvcCArIGxvY2FsWTtcbiAgICBjb25zdCBvcmIgPSB0aGlzLmFzc2V0cy53aW5nT3JiVGVtcGxhdGUuY2xvbmUodHJ1ZSk7XG4gICAgb3JiLnBvc2l0aW9uLnNldCh3LngsIHd5LCB3LnopO1xuICAgIG9yYi5zY2FsZS5zZXRTY2FsYXIoMC45NSk7XG4gICAgdGhpcy5zaGFyZHNSb290LmFkZChvcmIpO1xuICAgIHNlZy53aW5nT3Jicy5wdXNoKHtcbiAgICAgIG1lc2g6IG9yYixcbiAgICAgIHg6IHcueCxcbiAgICAgIHk6IHd5LFxuICAgICAgejogdy56LFxuICAgICAgYmFzZVk6IHd5LFxuICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIGNvbGxlY3RlZDogZmFsc2UsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlU2hhcmRzKFxuICAgIHRpbWU6IG51bWJlcixcbiAgICBkdCA9IDAuMDE2LFxuICAgIG1hZ25ldFRhcmdldD86IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9IHwgbnVsbCxcbiAgICBiZWF0UHVsc2UgPSAwXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IG1hZ25ldFJhbmdlU3EgPSAxNy4wICogMTcuMDtcbiAgICBjb25zdCBjbGFtcGVkQmVhdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGJlYXRQdWxzZSkpO1xuXG4gICAgLy8gU21vb3RobHkgYmxlbmQgcm9vZnRvcCBuZW9uICYgYXJjaGl0ZWN0dXJhbCBwYWxldHRlIHRvd2FyZCBjdXJyZW50IGRpc3RyaWN0IHRoZW1lXG4gICAgY29uc3QgYmxlbmQgPSBNYXRoLm1pbigxLCBkdCAqIDEuOCk7XG4gICAgY29uc3QgdGhlbWUgPSB0aGlzLnRhcmdldFRoZW1lO1xuICAgIHRoaXMuYmFzZUN5YW4ubGVycCh0aGlzLnRtcENvbG9yLnNldEhleCh0aGVtZS50cmltUHJpbWFyeUJhc2UpLCBibGVuZCk7XG4gICAgdGhpcy5wZWFrQ3lhbi5sZXJwKHRoaXMudG1wQ29sb3Iuc2V0SGV4KHRoZW1lLnRyaW1QcmltYXJ5UGVhayksIGJsZW5kKTtcbiAgICB0aGlzLmJhc2VQaW5rLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodGhlbWUudHJpbVNlY29uZGFyeUJhc2UpLCBibGVuZCk7XG4gICAgdGhpcy5wZWFrUGluay5sZXJwKHRoaXMudG1wQ29sb3Iuc2V0SGV4KHRoZW1lLnRyaW1TZWNvbmRhcnlQZWFrKSwgYmxlbmQpO1xuICAgIHRoaXMud2FsbFBhbmVsTWF0LmVtaXNzaXZlLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodGhlbWUud2FsbEVtaXNzaXZlKSwgYmxlbmQpO1xuICAgIHRoaXMuZmFjYWRlTWF0LmVtaXNzaXZlLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodGhlbWUuZmFjYWRlRW1pc3NpdmUpLCBibGVuZCk7XG4gICAgdGhpcy5yb29mdG9wTWF0LmNvbG9yLmxlcnAodGhpcy50bXBDb2xvci5zZXRIZXgodGhlbWUucm9vZnRvcFRpbnQpLCBibGVuZCk7XG5cbiAgICAvLyBCZWF0LXN5bmNlZCBuZW9uIGVkZ2UgdHJpbXMgKHN1YnRsZSwgcmVhZGFibGUgc3ludGh3YXZlIHB1bHNlKVxuICAgIHRoaXMudHJpbUN5YW5NYXQuY29sb3IuY29weSh0aGlzLmJhc2VDeWFuKS5sZXJwKHRoaXMucGVha0N5YW4sIGNsYW1wZWRCZWF0ICogMC42NSk7XG4gICAgdGhpcy50cmltUGlua01hdC5jb2xvci5jb3B5KHRoaXMuYmFzZVBpbmspLmxlcnAodGhpcy5wZWFrUGluaywgY2xhbXBlZEJlYXQgKiAwLjY1KTtcbiAgICB0aGlzLnRyaW1XYXJuTWF0LmNvbG9yLmNvcHkodGhpcy5iYXNlV2FybikubGVycCh0aGlzLnBlYWtXYXJuLCBjbGFtcGVkQmVhdCAqIDAuNik7XG5cbiAgICBjb25zdCBhcnJvd09wYWNpdHkgPSAwLjY2ICsgY2xhbXBlZEJlYXQgKiAwLjMyO1xuICAgIGNvbnN0IGFycm93U2NhbGUgPSAxLjAgKyBjbGFtcGVkQmVhdCAqIDAuMDQ1O1xuICAgIGNvbnN0IGJiRW1pc3NpdmUgPSAwLjc4ICsgY2xhbXBlZEJlYXQgKiAwLjM0O1xuXG4gICAgaWYgKHRoaXMucmVjb3JkR2F0ZVJpYmJvbk1hdCkge1xuICAgICAgdGhpcy5yZWNvcmRHYXRlUmliYm9uTWF0Lm9wYWNpdHkgPSB0aGlzLnJlY29yZEdhdGVQYXNzZWRcbiAgICAgICAgPyAwLjE0XG4gICAgICAgIDogMC4yMiArIGNsYW1wZWRCZWF0ICogMC4xNjtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHNlZyBvZiB0aGlzLnNlZ21lbnRzKSB7XG4gICAgICBpZiAoc2VnLnR1cm5ab25lKSB7XG4gICAgICAgIGZvciAoY29uc3QgbSBvZiBzZWcudHVyblpvbmUuY2hldnJvbk1lc2hlcykge1xuICAgICAgICAgIChtLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5vcGFjaXR5ID0gc2VnLnR1cm5ab25lLnR1cm5lZCA/IDAuMzIgOiBhcnJvd09wYWNpdHk7XG4gICAgICAgICAgbS5zY2FsZS5zZXRTY2FsYXIoc2VnLnR1cm5ab25lLnR1cm5lZCA/IDEuMCA6IGFycm93U2NhbGUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGZvciAoY29uc3QgYk1hdCBvZiBzZWcuYmlsbGJvYXJkTWF0cykge1xuICAgICAgICBiTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gYmJFbWlzc2l2ZTtcbiAgICAgIH1cblxuICAgICAgLy8gQW5pbWF0ZSBkZWNvcmF0aXZlIHJpc2luZyBzdGVhbSBwdWZmcyBpbiBJbmR1c3RyaWFsIFNlY3RvclxuICAgICAgZm9yIChjb25zdCBwdWZmIG9mIHNlZy5zdGVhbVB1ZmZzKSB7XG4gICAgICAgIGNvbnN0IGN5Y2xlID0gKHRpbWUgKiBwdWZmLnNwZWVkICsgcHVmZi5waGFzZSkgJSAxO1xuICAgICAgICBwdWZmLm1lc2gucG9zaXRpb24ueSA9IHB1ZmYuYmFzZVkgKyBjeWNsZSAqIDIuNjtcbiAgICAgICAgY29uc3Qgc2MgPSAwLjY1ICsgY3ljbGUgKiAxLjQ7XG4gICAgICAgIHB1ZmYubWVzaC5zY2FsZS5zZXRTY2FsYXIoc2MpO1xuICAgICAgICAocHVmZi5tZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5vcGFjaXR5ID0gTWF0aC5zaW4oY3ljbGUgKiBNYXRoLlBJKSAqIDAuMjY7XG4gICAgICB9XG5cbiAgICAgIGZvciAoY29uc3QgcyBvZiBzZWcuc2hhcmRzKSB7XG4gICAgICAgIGlmIChzLmNvbGxlY3RlZCkgY29udGludWU7XG4gICAgICAgIHMubWVzaC5yb3RhdGlvbi55ID0gdGltZSAqIDIuOCArIHMucGhhc2U7XG5cbiAgICAgICAgaWYgKG1hZ25ldFRhcmdldCkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gbWFnbmV0VGFyZ2V0LnggLSBzLng7XG4gICAgICAgICAgY29uc3QgZHkgPSBtYWduZXRUYXJnZXQueSAtIHMueTtcbiAgICAgICAgICBjb25zdCBkeiA9IG1hZ25ldFRhcmdldC56IC0gcy56O1xuICAgICAgICAgIGNvbnN0IGRpc3RTcSA9IGR4ICogZHggKyBkeSAqIGR5ICsgZHogKiBkejtcbiAgICAgICAgICBpZiAoZGlzdFNxIDwgbWFnbmV0UmFuZ2VTcSAmJiBkaXN0U3EgPiAwLjAwMDEpIHtcbiAgICAgICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZGlzdFNxKTtcbiAgICAgICAgICAgIGNvbnN0IHB1bGxTcGVlZCA9IE1hdGgubWluKDM0LCAxOCArICgxNyAtIGRpc3QpICogMS4xKTtcbiAgICAgICAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbihkaXN0LCBwdWxsU3BlZWQgKiBkdCk7XG4gICAgICAgICAgICBzLnggKz0gKGR4IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICAgICAgcy55ICs9IChkeSAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgICAgIHMueiArPSAoZHogLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgICAgICBzLmJhc2VZID0gcy55O1xuICAgICAgICAgICAgcy5tZXNoLnBvc2l0aW9uLnNldChzLngsIHMueSwgcy56KTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHMubWVzaC5wb3NpdGlvbi5zZXQocy54LCBzLmJhc2VZICsgTWF0aC5zaW4odGltZSAqIDMuOCArIHMucGhhc2UpICogMC4xNCwgcy56KTtcbiAgICAgIH1cblxuICAgICAgZm9yIChjb25zdCBvcmIgb2Ygc2VnLndpbmdPcmJzKSB7XG4gICAgICAgIGlmIChvcmIuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICAgICAgb3JiLm1lc2gucm90YXRpb24ueSA9IHRpbWUgKiAyLjIgKyBvcmIucGhhc2U7XG4gICAgICAgIG9yYi5tZXNoLnJvdGF0aW9uLnogPSBNYXRoLnNpbih0aW1lICogMy40ICsgb3JiLnBoYXNlKSAqIDAuMTQ7XG5cbiAgICAgICAgaWYgKG1hZ25ldFRhcmdldCkge1xuICAgICAgICAgIGNvbnN0IGR4ID0gbWFnbmV0VGFyZ2V0LnggLSBvcmIueDtcbiAgICAgICAgICBjb25zdCBkeSA9IG1hZ25ldFRhcmdldC55IC0gb3JiLnk7XG4gICAgICAgICAgY29uc3QgZHogPSBtYWduZXRUYXJnZXQueiAtIG9yYi56O1xuICAgICAgICAgIGNvbnN0IGRpc3RTcSA9IGR4ICogZHggKyBkeSAqIGR5ICsgZHogKiBkejtcbiAgICAgICAgICBpZiAoZGlzdFNxIDwgbWFnbmV0UmFuZ2VTcSAmJiBkaXN0U3EgPiAwLjAwMDEpIHtcbiAgICAgICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoZGlzdFNxKTtcbiAgICAgICAgICAgIGNvbnN0IHB1bGxTcGVlZCA9IE1hdGgubWluKDMwLCAxNiArICgxNyAtIGRpc3QpICogMC45NSk7XG4gICAgICAgICAgICBjb25zdCBzdGVwID0gTWF0aC5taW4oZGlzdCwgcHVsbFNwZWVkICogZHQpO1xuICAgICAgICAgICAgb3JiLnggKz0gKGR4IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICAgICAgb3JiLnkgKz0gKGR5IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICAgICAgb3JiLnogKz0gKGR6IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICAgICAgb3JiLmJhc2VZID0gb3JiLnk7XG4gICAgICAgICAgICBvcmIubWVzaC5wb3NpdGlvbi5zZXQob3JiLngsIG9yYi55LCBvcmIueik7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBvcmIubWVzaC5wb3NpdGlvbi5zZXQob3JiLngsIG9yYi5iYXNlWSArIE1hdGguc2luKHRpbWUgKiAzLjIgKyBvcmIucGhhc2UpICogMC4xOCwgb3JiLnopO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JlY29yZEdhdGVDYW52YXMobGFiZWw6IHN0cmluZywgcGFzc2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJlY29yZEdhdGVDYW52YXMpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSB0aGlzLnJlY29yZEdhdGVDYW52YXMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gICAgY29uc3QgdyA9IHRoaXMucmVjb3JkR2F0ZUNhbnZhcy53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5yZWNvcmRHYXRlQ2FudmFzLmhlaWdodDtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9IHBhc3NlZCA/ICdyZ2JhKDE4LCAzOCwgMjIsIDAuNzIpJyA6ICdyZ2JhKDEwLCAxNiwgMzYsIDAuNzYpJztcbiAgICBjdHguZmlsbFJlY3QoMTAsIDEwLCB3IC0gMjAsIGggLSAyMCk7XG5cbiAgICBjb25zdCBhY2NlbnQgPSBwYXNzZWQgPyAnIzdkZmZiMicgOiAnI2ZmZDg2Nic7XG4gICAgY29uc3QgYWNjZW50MiA9ICcjNDhlNWZmJztcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBhY2NlbnQ7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDg7XG4gICAgY3R4LnN0cm9rZVJlY3QoMTAsIDEwLCB3IC0gMjAsIGggLSAyMCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gYWNjZW50MjtcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBjdHguc3Ryb2tlUmVjdCgyMCwgMjAsIHcgLSA0MCwgaCAtIDQwKTtcblxuICAgIGN0eC5mb250ID0gJzcwMCA0NHB4IFwiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LnNoYWRvd0NvbG9yID0gYWNjZW50O1xuICAgIGN0eC5zaGFkb3dCbHVyID0gMTg7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjZmZmOWU2JztcbiAgICBjdHguZmlsbFRleHQoYFx1MjYwNSAke2xhYmVsfSBcdTI2MDVgLCB3IC8gMiwgaCAvIDIgKyAyKTtcblxuICAgIGlmICh0aGlzLnJlY29yZEdhdGVUZXgpIHtcbiAgICAgIHRoaXMucmVjb3JkR2F0ZVRleC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNwYXduUmVjb3JkR2F0ZShcbiAgICB3eDogbnVtYmVyLFxuICAgIHd5OiBudW1iZXIsXG4gICAgd3o6IG51bWJlcixcbiAgICBkaXJJbmRleDogbnVtYmVyLFxuICAgIGxhYmVsOiBzdHJpbmdcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5jbGVhclJlY29yZEdhdGUoKTtcblxuICAgIGNvbnN0IGJhc2lzID0gZ2V0RGlyQmFzaXMoZGlySW5kZXgpO1xuICAgIGNvbnN0IHNlZyA9IHRoaXMuZmluZEdyb3VuZEF0KHd4LCB3eik7XG4gICAgY29uc3QgZ2F0ZVkgPSBzZWcgPyBzZWcueVRvcCA6IHd5O1xuICAgIGNvbnN0IGdhdGVXID0gc2VnID8gTWF0aC5taW4oOC42LCBzZWcud2lkdGggLSAwLjYpIDogOC4wO1xuXG4gICAgY29uc3QgZ3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICBncm91cC5wb3NpdGlvbi5zZXQod3gsIGdhdGVZLCB3eik7XG4gICAgZ3JvdXAucm90YXRpb24ueSA9IGJhc2lzLnlhdztcblxuICAgIGNvbnN0IHBpbGxhck1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmZmQ4NjYsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuODgsXG4gICAgfSk7XG4gICAgY29uc3QgcGlsbGFyR2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMTgsIDQuNCwgMC4xOCk7XG4gICAgZm9yIChjb25zdCBzaWRlIG9mIFstMSwgMV0pIHtcbiAgICAgIGNvbnN0IHBpbGxhciA9IG5ldyBUSFJFRS5NZXNoKHBpbGxhckdlbywgcGlsbGFyTWF0KTtcbiAgICAgIHBpbGxhci5wb3NpdGlvbi5zZXQoc2lkZSAqIChnYXRlVyAqIDAuNSksIDIuMiwgMCk7XG4gICAgICBncm91cC5hZGQocGlsbGFyKTtcbiAgICB9XG5cbiAgICAvLyBUcmFuc2x1Y2VudCBob2xvZ3JhcGhpYyBsYXNlciByaWJib24gYWNyb3NzIHRoZSByb29mdG9wXG4gICAgY29uc3QgcmliYm9uTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGZmZDg2NixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC4yOCxcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgIH0pO1xuICAgIGNvbnN0IHJpYmJvbiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KGdhdGVXLCAzLjYpLCByaWJib25NYXQpO1xuICAgIHJpYmJvbi5wb3NpdGlvbi5zZXQoMCwgMS44NSwgMCk7XG4gICAgZ3JvdXAuYWRkKHJpYmJvbik7XG4gICAgdGhpcy5yZWNvcmRHYXRlUmliYm9uTWF0ID0gcmliYm9uTWF0O1xuXG4gICAgLy8gT3ZlcmhlYWQgZ2xvd2luZyBob2xvZ3JhcGhpYyBiYW5uZXJcbiAgICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICBjYW52YXMud2lkdGggPSA3Njg7XG4gICAgY2FudmFzLmhlaWdodCA9IDE0NDtcbiAgICB0aGlzLnJlY29yZEdhdGVDYW52YXMgPSBjYW52YXM7XG4gICAgY29uc3QgdGV4ID0gbmV3IFRIUkVFLkNhbnZhc1RleHR1cmUoY2FudmFzKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVjb3JkR2F0ZVRleCA9IHRleDtcbiAgICB0aGlzLnJlY29yZEdhdGVQYXNzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmRyYXdSZWNvcmRHYXRlQ2FudmFzKGxhYmVsLCBmYWxzZSk7XG5cbiAgICBjb25zdCBiYW5uZXJNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgbWFwOiB0ZXgsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuOTYsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSk7XG4gICAgY29uc3QgYmFubmVyID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoZ2F0ZVcgKyAwLjQsIDEuMzUpLCBiYW5uZXJNYXQpO1xuICAgIGJhbm5lci5wb3NpdGlvbi5zZXQoMCwgNC4yNSwgMCk7XG4gICAgZ3JvdXAuYWRkKGJhbm5lcik7XG5cbiAgICB0aGlzLnJlY29yZEdhdGVHcm91cCA9IGdyb3VwO1xuICAgIHRoaXMucm9vdC5hZGQoZ3JvdXApO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVJlY29yZEdhdGVMYWJlbChsYWJlbDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJlY29yZEdhdGVHcm91cCkgcmV0dXJuO1xuICAgIHRoaXMuZHJhd1JlY29yZEdhdGVDYW52YXMobGFiZWwsIHRoaXMucmVjb3JkR2F0ZVBhc3NlZCk7XG4gIH1cblxuICBwdWJsaWMgbWFya1JlY29yZEdhdGVQYXNzZWQobGFiZWw6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5yZWNvcmRHYXRlR3JvdXApIHJldHVybjtcbiAgICB0aGlzLnJlY29yZEdhdGVQYXNzZWQgPSB0cnVlO1xuICAgIHRoaXMuZHJhd1JlY29yZEdhdGVDYW52YXMobGFiZWwsIHRydWUpO1xuICAgIGlmICh0aGlzLnJlY29yZEdhdGVSaWJib25NYXQpIHtcbiAgICAgIHRoaXMucmVjb3JkR2F0ZVJpYmJvbk1hdC5jb2xvci5zZXRIZXgoMHg2NmZmYjIpO1xuICAgICAgdGhpcy5yZWNvcmRHYXRlUmliYm9uTWF0Lm9wYWNpdHkgPSAwLjE0O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjbGVhclJlY29yZEdhdGUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucmVjb3JkR2F0ZUdyb3VwKSB7XG4gICAgICB0aGlzLnJvb3QucmVtb3ZlKHRoaXMucmVjb3JkR2F0ZUdyb3VwKTtcbiAgICAgIHRoaXMucmVjb3JkR2F0ZUdyb3VwID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMucmVjb3JkR2F0ZVRleCkge1xuICAgICAgdGhpcy5yZWNvcmRHYXRlVGV4LmRpc3Bvc2UoKTtcbiAgICAgIHRoaXMucmVjb3JkR2F0ZVRleCA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMucmVjb3JkR2F0ZUNhbnZhcyA9IG51bGw7XG4gICAgdGhpcy5yZWNvcmRHYXRlUmliYm9uTWF0ID0gbnVsbDtcbiAgICB0aGlzLnJlY29yZEdhdGVQYXNzZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBmaW5kR3JvdW5kQXQod3g6IG51bWJlciwgd3o6IG51bWJlcik6IFJvb2Z0b3BTZWdtZW50IHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgdGhpcy5zZWdtZW50cykge1xuICAgICAgY29uc3QgeyBseCwgZndkIH0gPSB0aGlzLndvcmxkVG9Mb2NhbChzZWcsIHd4LCB3eik7XG4gICAgICBpZiAoZndkID49IC0wLjMgJiYgZndkIDw9IHNlZy5sZW5ndGggKyAwLjMpIHtcbiAgICAgICAgaWYgKE1hdGguYWJzKGx4KSA8PSBzZWcud2lkdGggKiAwLjUgKyAwLjIyKSB7XG4gICAgICAgICAgcmV0dXJuIHNlZztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIC8qKlxuICAgKiBGaW5kcyBhbiBhY3RpdmUgdW50dXJuZWQganVuY3Rpb24gdGhhdCB0aGUgcGxheWVyIGlzIGN1cnJlbnRseSBhcHByb2FjaGluZyBvciBpbnNpZGUuXG4gICAqL1xuICBwdWJsaWMgZmluZEFjdGl2ZVR1cm5ab25lKHd4OiBudW1iZXIsIHd6OiBudW1iZXIsIGFjdGl2ZURpckluZGV4OiBudW1iZXIpOiB7IHNlZzogUm9vZnRvcFNlZ21lbnQ7IGRpc3RUb0NlbnRlcjogbnVtYmVyOyBpbldpbmRvdzogYm9vbGVhbiB9IHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgdGhpcy5zZWdtZW50cykge1xuICAgICAgaWYgKCFzZWcudHVyblpvbmUgfHwgc2VnLnR1cm5ab25lLnR1cm5lZCkgY29udGludWU7XG4gICAgICBpZiAoc2VnLmRpckluZGV4ICE9PSBhY3RpdmVEaXJJbmRleCkgY29udGludWU7XG4gICAgICBjb25zdCB7IGx4LCBmd2QgfSA9IHRoaXMud29ybGRUb0xvY2FsKHNlZywgd3gsIHd6KTtcbiAgICAgIGlmIChNYXRoLmFicyhseCkgPD0gc2VnLndpZHRoICogMC42NSAmJiBmd2QgPj0gLTE2ICYmIGZ3ZCA8PSBzZWcubGVuZ3RoICsgMS4wKSB7XG4gICAgICAgIGNvbnN0IGRpc3RUb0NlbnRlciA9IHNlZy5sZW5ndGggKiAwLjUgLSBmd2Q7XG4gICAgICAgIC8vIFR1cm4gaW5wdXQgd2luZG93OiBmcm9tIDQuNW0gYmVmb3JlIHRoZSBqdW5jdGlvbiBlbnRyeSB0aHJvdWdoIHRoZSBlbnRpcmUganVuY3Rpb24gcGxhemEhXG4gICAgICAgIGNvbnN0IGluV2luZG93ID0gZndkID49IC00LjUgJiYgZndkIDw9IHNlZy5sZW5ndGggKyAwLjY7XG4gICAgICAgIHJldHVybiB7IHNlZywgZGlzdFRvQ2VudGVyLCBpbldpbmRvdyB9O1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB0eXBlIHsgUnVubmVyQWN0aW9uIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgT1VURklUUywgdHlwZSBPdXRmaXRDb25maWcsIHR5cGUgT3V0Zml0SWQgfSBmcm9tICcuL291dGZpdHMnO1xuXG5pbnRlcmZhY2UgUmlnUGFydHMge1xuICBoaXBzOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHRvcnNvOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIGhlYWQ6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgYXJtTDogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xuICBhcm1SOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIGZvcmVhcm1MOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIGZvcmVhcm1SOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIGxlZ0w6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgbGVnUjogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xuICBzaGluTDogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xuICBzaGluUjogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xufVxuXG5jb25zdCBUT1JTT19NRVNIRVMgPSBuZXcgU2V0KFsnSG9vZGllQm9keScsICdIb29kQ29sbGFyJywgJ0hvb2RpZUhlbSddKTtcbmNvbnN0IFNMRUVWRV9NRVNIRVMgPSBuZXcgU2V0KFsnVXBwZXJBcm1fTCcsICdVcHBlckFybV9SJywgJ0ZvcmVhcm1NZXNoX0wnLCAnRm9yZWFybU1lc2hfUiddKTtcbmNvbnN0IFRSSU1fTUVTSEVTID0gbmV3IFNldChbXG4gICdTbGVldmVTdHJpcGVfTCcsXG4gICdTbGVldmVTdHJpcGVfUicsXG4gICdEcmF3c3RyaW5nXy0xJyxcbiAgJ0RyYXdzdHJpbmdfMScsXG4gICdCYWNrU3RhckgnLFxuICAnQmFja1N0YXJWJyxcbl0pO1xuY29uc3QgUEFOVFNfTUVTSEVTID0gbmV3IFNldChbJ1BlbHZpcycsICdUaGlnaF9MJywgJ1RoaWdoX1InLCAnU2hpbk1lc2hfTCcsICdTaGluTWVzaF9SJ10pO1xuY29uc3QgU0hPRV9NRVNIRVMgPSBuZXcgU2V0KFsnU2hvZV9MJywgJ1Nob2VfUiddKTtcbmNvbnN0IFNPTEVfTUVTSEVTID0gbmV3IFNldChbJ1Nob2VTb2xlX0wnLCAnU2hvZVNvbGVfUiddKTtcblxuZXhwb3J0IGNsYXNzIEFuaW1lUnVubmVyIHtcbiAgcHVibGljIHJlYWRvbmx5IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgbW9kZWxSb290OiBUSFJFRS5PYmplY3QzRDtcbiAgcHJpdmF0ZSByZWFkb25seSByaWc6IFJpZ1BhcnRzO1xuICBwcml2YXRlIHJ1blBoYXNlID0gMDtcblxuICAvLyBEeW5hbWljIG91dGZpdCBtYXRlcmlhbHMgKGtlZXBzIGhhaXIsIHNraW4sIGFuZCBibHVlIGV5ZXMgdW50b3VjaGVkISlcbiAgcHJpdmF0ZSBjdXJyZW50T3V0Zml0OiBPdXRmaXRJZCA9ICdjbGFzc2ljJztcbiAgcHJpdmF0ZSByZWFkb25seSB0b3Jzb01hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2xlZXZlTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSByZWFkb25seSB0cmltTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSByZWFkb25seSBwYW50c01hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2hvZU1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgc29sZU1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgZW1ibGVtTWVzaDogVEhSRUUuTWVzaCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGVtYmxlbVRleDogVEhSRUUuQ2FudmFzVGV4dHVyZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHByZXZpZXdTcGluT2Zmc2V0ID0gMDtcblxuICAvLyBEeW5hbWljIHNwZWVkIHRyYWlsIHJpYmJvbiBiZWhpbmQgdGhlIHJ1bm5lclxuICBwcml2YXRlIHJlYWRvbmx5IHRyYWlsTWVzaDogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSByZWFkb25seSB0cmFpbFBvaW50czogVEhSRUUuVmVjdG9yM1tdID0gW107XG4gIHByaXZhdGUgcmVhZG9ubHkgdHJhaWxDb3VudCA9IDE4O1xuICBwcml2YXRlIHJlYWRvbmx5IHRyYWlsTWF0OiBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgcHJpdmF0ZSB0cmFpbFRleDogVEhSRUUuQ2FudmFzVGV4dHVyZTtcblxuICAvLyBEYXNoIGJ1cnN0IHNob2Nrd2F2ZSByaW5nXG4gIHByaXZhdGUgcmVhZG9ubHkgZGFzaFJpbmc6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgZGFzaFJpbmdUaW1lciA9IDA7XG5cbiAgLy8gU3RhciBNYWduZXQgYWN0aXZlIGF1cmEgcmluZ1xuICBwcml2YXRlIHJlYWRvbmx5IG1hZ25ldFJpbmc6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgcHJldkFjdGlvbjogUnVubmVyQWN0aW9uID0gJ2lkbGUnO1xuXG4gIC8vIEhvbG9ncmFwaGljIG5lb24gZW5lcmd5IHdpbmdzICh2aXNpYmxlIHdoaWxlIFdpbmcgT3JiIGZsaWdodC9nbGlkZSBidWZmIGlzIGFjdGl2ZSlcbiAgcHJpdmF0ZSByZWFkb25seSB3aW5nc0dyb3VwOiBUSFJFRS5Hcm91cDtcbiAgcHJpdmF0ZSByZWFkb25seSB3aW5nTGVmdDogVEhSRUUuR3JvdXA7XG4gIHByaXZhdGUgcmVhZG9ubHkgd2luZ1JpZ2h0OiBUSFJFRS5Hcm91cDtcbiAgcHJpdmF0ZSByZWFkb25seSB3aW5nTWF0czogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWxbXSA9IFtdO1xuXG4gIC8vIFJpbSBsaWdodCBtb3VudGVkIG9uIHJ1bm5lciBzbyBzaWxob3VldHRlIGFsd2F5cyByZWFkcyBjcmlzcGx5IGluIGRhcmsgbmlnaHQgc2NlbmVzXG4gIHByaXZhdGUgcmVhZG9ubHkgYXVyYUxpZ2h0OiBUSFJFRS5Qb2ludExpZ2h0O1xuXG4gIGNvbnN0cnVjdG9yKG1vZGVsOiBUSFJFRS5PYmplY3QzRCwgc2NlbmU6IFRIUkVFLlNjZW5lLCBpbml0aWFsT3V0Zml0OiBPdXRmaXRJZCA9ICdjbGFzc2ljJykge1xuICAgIHRoaXMubW9kZWxSb290ID0gbW9kZWw7XG4gICAgdGhpcy5ncm91cC5hZGQodGhpcy5tb2RlbFJvb3QpO1xuXG4gICAgdGhpcy50b3Jzb01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IHJvdWdobmVzczogMC43LCBtZXRhbG5lc3M6IDAuMSB9KTtcbiAgICB0aGlzLnNsZWV2ZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IHJvdWdobmVzczogMC43LCBtZXRhbG5lc3M6IDAuMSB9KTtcbiAgICB0aGlzLnRyaW1NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyByb3VnaG5lc3M6IDAuMzUsIG1ldGFsbmVzczogMC4zIH0pO1xuICAgIHRoaXMucGFudHNNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyByb3VnaG5lc3M6IDAuNzgsIG1ldGFsbmVzczogMC4wOCB9KTtcbiAgICB0aGlzLnNob2VNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyByb3VnaG5lc3M6IDAuNTUsIG1ldGFsbmVzczogMC4xOCB9KTtcbiAgICB0aGlzLnNvbGVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgcm91Z2huZXNzOiAwLjI1LFxuICAgICAgbWV0YWxuZXNzOiAwLjIsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC44NSxcbiAgICB9KTtcblxuICAgIHRoaXMubW9kZWxSb290LnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgIGlmICgob2JqIGFzIFRIUkVFLk1lc2gpLmlzTWVzaCkge1xuICAgICAgICBjb25zdCBtID0gb2JqIGFzIFRIUkVFLk1lc2g7XG4gICAgICAgIG0uY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgIG0ucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICAgIGlmIChtLm5hbWUgPT09ICdCYWNrU3RhckVtYmxlbScpIHtcbiAgICAgICAgICB0aGlzLmVtYmxlbU1lc2ggPSBtO1xuICAgICAgICB9IGVsc2UgaWYgKFRPUlNPX01FU0hFUy5oYXMobS5uYW1lKSkge1xuICAgICAgICAgIG0ubWF0ZXJpYWwgPSB0aGlzLnRvcnNvTWF0O1xuICAgICAgICB9IGVsc2UgaWYgKFNMRUVWRV9NRVNIRVMuaGFzKG0ubmFtZSkpIHtcbiAgICAgICAgICBtLm1hdGVyaWFsID0gdGhpcy5zbGVldmVNYXQ7XG4gICAgICAgIH0gZWxzZSBpZiAoVFJJTV9NRVNIRVMuaGFzKG0ubmFtZSkpIHtcbiAgICAgICAgICBtLm1hdGVyaWFsID0gdGhpcy50cmltTWF0O1xuICAgICAgICB9IGVsc2UgaWYgKFBBTlRTX01FU0hFUy5oYXMobS5uYW1lKSkge1xuICAgICAgICAgIG0ubWF0ZXJpYWwgPSB0aGlzLnBhbnRzTWF0O1xuICAgICAgICB9IGVsc2UgaWYgKFNIT0VfTUVTSEVTLmhhcyhtLm5hbWUpKSB7XG4gICAgICAgICAgbS5tYXRlcmlhbCA9IHRoaXMuc2hvZU1hdDtcbiAgICAgICAgfSBlbHNlIGlmIChTT0xFX01FU0hFUy5oYXMobS5uYW1lKSkge1xuICAgICAgICAgIG0ubWF0ZXJpYWwgPSB0aGlzLnNvbGVNYXQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMucmlnID0ge1xuICAgICAgaGlwczogdGhpcy5tb2RlbFJvb3QuZ2V0T2JqZWN0QnlOYW1lKCdIaXBzJykgPz8gbnVsbCxcbiAgICAgIHRvcnNvOiB0aGlzLm1vZGVsUm9vdC5nZXRPYmplY3RCeU5hbWUoJ1RvcnNvJykgPz8gbnVsbCxcbiAgICAgIGhlYWQ6IHRoaXMubW9kZWxSb290LmdldE9iamVjdEJ5TmFtZSgnSGVhZCcpID8/IG51bGwsXG4gICAgICBhcm1MOiB0aGlzLm1vZGVsUm9vdC5nZXRPYmplY3RCeU5hbWUoJ0FybUwnKSA/PyBudWxsLFxuICAgICAgYXJtUjogdGhpcy5tb2RlbFJvb3QuZ2V0T2JqZWN0QnlOYW1lKCdBcm1SJykgPz8gbnVsbCxcbiAgICAgIGZvcmVhcm1MOiB0aGlzLm1vZGVsUm9vdC5nZXRPYmplY3RCeU5hbWUoJ0ZvcmVhcm1MJykgPz8gbnVsbCxcbiAgICAgIGZvcmVhcm1SOiB0aGlzLm1vZGVsUm9vdC5nZXRPYmplY3RCeU5hbWUoJ0ZvcmVhcm1SJykgPz8gbnVsbCxcbiAgICAgIGxlZ0w6IHRoaXMubW9kZWxSb290LmdldE9iamVjdEJ5TmFtZSgnTGVnTCcpID8/IG51bGwsXG4gICAgICBsZWdSOiB0aGlzLm1vZGVsUm9vdC5nZXRPYmplY3RCeU5hbWUoJ0xlZ1InKSA/PyBudWxsLFxuICAgICAgc2hpbkw6IHRoaXMubW9kZWxSb290LmdldE9iamVjdEJ5TmFtZSgnU2hpbkwnKSA/PyBudWxsLFxuICAgICAgc2hpblI6IHRoaXMubW9kZWxSb290LmdldE9iamVjdEJ5TmFtZSgnU2hpblInKSA/PyBudWxsLFxuICAgIH07XG5cbiAgICAvLyBTdWJ0bGUgcmltIHBvaW50IGxpZ2h0IGF0dGFjaGVkIHRvIHJ1bm5lclxuICAgIHRoaXMuYXVyYUxpZ2h0ID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHg1MmRjZmYsIDIuMiwgOCwgMS41KTtcbiAgICB0aGlzLmF1cmFMaWdodC5wb3NpdGlvbi5zZXQoMCwgMS4yNSwgMC44KTtcbiAgICB0aGlzLmdyb3VwLmFkZCh0aGlzLmF1cmFMaWdodCk7XG5cbiAgICAvLyBEYXNoIHNob2Nrd2F2ZSByaW5nXG4gICAgdGhpcy5kYXNoUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjQ1LCAwLjcyLCAyNCksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogMHg3OGYwZmYsXG4gICAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICB9KVxuICAgICk7XG4gICAgdGhpcy5kYXNoUmluZy5wb3NpdGlvbi5zZXQoMCwgMS4wLCAwLjI1KTtcbiAgICB0aGlzLmdyb3VwLmFkZCh0aGlzLmRhc2hSaW5nKTtcblxuICAgIC8vIFN0YXIgTWFnbmV0IGdsb3dpbmcgb3JiaXQgcmluZ1xuICAgIHRoaXMubWFnbmV0UmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoMC45NSwgMC4wNDUsIDEwLCAzMiksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogMHhkMDhiZmYsXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICB9KVxuICAgICk7XG4gICAgdGhpcy5tYWduZXRSaW5nLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgICB0aGlzLm1hZ25ldFJpbmcucG9zaXRpb24uc2V0KDAsIDEuMCwgMCk7XG4gICAgdGhpcy5ncm91cC5hZGQodGhpcy5tYWduZXRSaW5nKTtcblxuICAgIC8vIFNsZWVrIGhvbG9ncmFwaGljIGN5YW4tZ29sZCBlbmVyZ3kgd2luZ3MgYXR0YWNoZWQgdG8gdGhlIHJ1bm5lcidzIGJhY2tcbiAgICB0aGlzLndpbmdzR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICB0aGlzLndpbmdMZWZ0ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgdGhpcy53aW5nUmlnaHQgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICB0aGlzLndpbmdzR3JvdXAuYWRkKHRoaXMud2luZ0xlZnQsIHRoaXMud2luZ1JpZ2h0KTtcblxuICAgIGNvbnN0IGJ1aWxkV2luZ1NpZGUgPSAocGFyZW50OiBUSFJFRS5Hcm91cCwgc2lnbjogLTEgfCAxKSA9PiB7XG4gICAgICBjb25zdCBzcGVjcyA9IFtcbiAgICAgICAgeyBsZW46IDAuOTIsIGg6IDAuMTQsIHk6IDAuMTgsIHJ6OiBzaWduICogMC4yOCwgcnk6IC1zaWduICogMC4yMiwgY29sb3I6IDB4ZmZkODY2IH0sXG4gICAgICAgIHsgbGVuOiAxLjA1LCBoOiAwLjEyLCB5OiAwLjAyLCByejogc2lnbiAqIDAuMSwgcnk6IC1zaWduICogMC4yNiwgY29sb3I6IDB4NWVmMmZmIH0sXG4gICAgICAgIHsgbGVuOiAwLjc2LCBoOiAwLjEsIHk6IC0wLjE0LCByejogLXNpZ24gKiAwLjEyLCByeTogLXNpZ24gKiAwLjIyLCBjb2xvcjogMHg2MmQ0ZmYgfSxcbiAgICAgIF07XG4gICAgICBmb3IgKGNvbnN0IHNwIG9mIHNwZWNzKSB7XG4gICAgICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IHNwLmNvbG9yLFxuICAgICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICAgIG9wYWNpdHk6IDAsXG4gICAgICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICAgICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICAgICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMud2luZ01hdHMucHVzaChtYXQpO1xuICAgICAgICBjb25zdCBibGFkZSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShzcC5sZW4sIHNwLmgsIDAuMDI1KSwgbWF0KTtcbiAgICAgICAgYmxhZGUucG9zaXRpb24uc2V0KHNpZ24gKiAoc3AubGVuICogMC41ICsgMC4xNCksIHNwLnksIDAuMDYpO1xuICAgICAgICBibGFkZS5yb3RhdGlvbi56ID0gc3Aucno7XG4gICAgICAgIGJsYWRlLnJvdGF0aW9uLnkgPSBzcC5yeTtcbiAgICAgICAgcGFyZW50LmFkZChibGFkZSk7XG4gICAgICB9XG4gICAgfTtcbiAgICBidWlsZFdpbmdTaWRlKHRoaXMud2luZ0xlZnQsIC0xKTtcbiAgICBidWlsZFdpbmdTaWRlKHRoaXMud2luZ1JpZ2h0LCAxKTtcbiAgICB0aGlzLndpbmdzR3JvdXAucG9zaXRpb24uc2V0KDAsIDAuMzIsIDAuMTYpO1xuICAgIGlmICh0aGlzLnJpZy50b3Jzbykge1xuICAgICAgdGhpcy5yaWcudG9yc28uYWRkKHRoaXMud2luZ3NHcm91cCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMud2luZ3NHcm91cC5wb3NpdGlvbi5zZXQoMCwgMS4yNCwgMC4xNik7XG4gICAgICB0aGlzLmdyb3VwLmFkZCh0aGlzLndpbmdzR3JvdXApO1xuICAgIH1cblxuICAgIC8vIER5bmFtaWMgd29ybGQtc3BhY2Ugc3BlZWQgdHJhaWwgcmliYm9uXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnRyYWlsQ291bnQ7IGkrKykge1xuICAgICAgdGhpcy50cmFpbFBvaW50cy5wdXNoKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuMCwgMCkpO1xuICAgIH1cbiAgICBjb25zdCB0cmFpbEdlbyA9IG5ldyBUSFJFRS5CdWZmZXJHZW9tZXRyeSgpO1xuICAgIGNvbnN0IHZlcnRzID0gbmV3IEZsb2F0MzJBcnJheSh0aGlzLnRyYWlsQ291bnQgKiAyICogMyk7XG4gICAgY29uc3QgdXZzID0gbmV3IEZsb2F0MzJBcnJheSh0aGlzLnRyYWlsQ291bnQgKiAyICogMik7XG4gICAgY29uc3QgaW5kaWNlczogbnVtYmVyW10gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMudHJhaWxDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvICh0aGlzLnRyYWlsQ291bnQgLSAxKTtcbiAgICAgIHV2c1tpICogNF0gPSB0O1xuICAgICAgdXZzW2kgKiA0ICsgMV0gPSAwO1xuICAgICAgdXZzW2kgKiA0ICsgMl0gPSB0O1xuICAgICAgdXZzW2kgKiA0ICsgM10gPSAxO1xuICAgICAgaWYgKGkgPCB0aGlzLnRyYWlsQ291bnQgLSAxKSB7XG4gICAgICAgIGNvbnN0IGEgPSBpICogMjtcbiAgICAgICAgY29uc3QgYiA9IGEgKyAxO1xuICAgICAgICBjb25zdCBjID0gYSArIDI7XG4gICAgICAgIGNvbnN0IGQgPSBhICsgMztcbiAgICAgICAgaW5kaWNlcy5wdXNoKGEsIGIsIGMsIGIsIGQsIGMpO1xuICAgICAgfVxuICAgIH1cbiAgICB0cmFpbEdlby5zZXRBdHRyaWJ1dGUoJ3Bvc2l0aW9uJywgbmV3IFRIUkVFLkJ1ZmZlckF0dHJpYnV0ZSh2ZXJ0cywgMykpO1xuICAgIHRyYWlsR2VvLnNldEF0dHJpYnV0ZSgndXYnLCBuZXcgVEhSRUUuQnVmZmVyQXR0cmlidXRlKHV2cywgMikpO1xuICAgIHRyYWlsR2VvLnNldEluZGV4KGluZGljZXMpO1xuXG4gICAgdGhpcy50cmFpbFRleCA9IHRoaXMuY3JlYXRlVHJhaWxUZXh0dXJlKE9VVEZJVFNbaW5pdGlhbE91dGZpdF0pO1xuICAgIHRoaXMudHJhaWxNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgbWFwOiB0aGlzLnRyYWlsVGV4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICAgIGJsZW5kaW5nOiBUSFJFRS5BZGRpdGl2ZUJsZW5kaW5nLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSk7XG4gICAgdGhpcy50cmFpbE1lc2ggPSBuZXcgVEhSRUUuTWVzaCh0cmFpbEdlbywgdGhpcy50cmFpbE1hdCk7XG4gICAgdGhpcy50cmFpbE1lc2guZnJ1c3R1bUN1bGxlZCA9IGZhbHNlO1xuICAgIHNjZW5lLmFkZCh0aGlzLnRyYWlsTWVzaCk7XG5cbiAgICB0aGlzLnNldE91dGZpdChpbml0aWFsT3V0Zml0LCBmYWxzZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0T3V0Zml0KCk6IE91dGZpdElkIHtcbiAgICByZXR1cm4gdGhpcy5jdXJyZW50T3V0Zml0O1xuICB9XG5cbiAgcHVibGljIHNldE91dGZpdChvdXRmaXRJZDogT3V0Zml0SWQsIHRyaWdnZXJTcGluID0gdHJ1ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IE9VVEZJVFNbb3V0Zml0SWRdID8/IE9VVEZJVFMuY2xhc3NpYztcbiAgICB0aGlzLmN1cnJlbnRPdXRmaXQgPSBjZmcuaWQ7XG5cbiAgICB0aGlzLnRvcnNvTWF0LmNvbG9yLnNldEhleChjZmcudG9yc29Db2xvcik7XG4gICAgdGhpcy50b3Jzb01hdC5yb3VnaG5lc3MgPSBjZmcudG9yc29Sb3VnaG5lc3M7XG4gICAgdGhpcy50b3Jzb01hdC5tZXRhbG5lc3MgPSBjZmcudG9yc29NZXRhbG5lc3M7XG5cbiAgICB0aGlzLnNsZWV2ZU1hdC5jb2xvci5zZXRIZXgoY2ZnLnNsZWV2ZUNvbG9yKTtcbiAgICB0aGlzLnNsZWV2ZU1hdC5yb3VnaG5lc3MgPSBjZmcuc2xlZXZlUm91Z2huZXNzO1xuICAgIHRoaXMuc2xlZXZlTWF0Lm1ldGFsbmVzcyA9IGNmZy5zbGVldmVNZXRhbG5lc3M7XG5cbiAgICB0aGlzLnRyaW1NYXQuY29sb3Iuc2V0SGV4KGNmZy50cmltQ29sb3IpO1xuICAgIHRoaXMudHJpbU1hdC5lbWlzc2l2ZS5zZXRIZXgoY2ZnLnRyaW1FbWlzc2l2ZSk7XG4gICAgdGhpcy50cmltTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gY2ZnLnRyaW1FbWlzc2l2ZUludGVuc2l0eTtcblxuICAgIHRoaXMucGFudHNNYXQuY29sb3Iuc2V0SGV4KGNmZy5wYW50c0NvbG9yKTtcbiAgICB0aGlzLnNob2VNYXQuY29sb3Iuc2V0SGV4KGNmZy5zaG9lQ29sb3IpO1xuICAgIHRoaXMuc29sZU1hdC5jb2xvci5zZXRIZXgoY2ZnLnNvbGVDb2xvcik7XG4gICAgdGhpcy5zb2xlTWF0LmVtaXNzaXZlLnNldEhleChjZmcuc29sZUVtaXNzaXZlKTtcblxuICAgIGlmICh0aGlzLmVtYmxlbU1lc2gpIHtcbiAgICAgIGlmICh0aGlzLmVtYmxlbVRleCkgdGhpcy5lbWJsZW1UZXguZGlzcG9zZSgpO1xuICAgICAgdGhpcy5lbWJsZW1UZXggPSB0aGlzLmNyZWF0ZUhvb2RpZUVtYmxlbVRleHR1cmUoY2ZnKTtcbiAgICAgIHRoaXMuZW1ibGVtTWVzaC5tYXRlcmlhbCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgIG1hcDogdGhpcy5lbWJsZW1UZXgsXG4gICAgICAgIGVtaXNzaXZlTWFwOiB0aGlzLmVtYmxlbVRleCxcbiAgICAgICAgZW1pc3NpdmU6IG5ldyBUSFJFRS5Db2xvcihjZmcudHJpbUVtaXNzaXZlKSxcbiAgICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNTUsXG4gICAgICAgIHJvdWdobmVzczogY2ZnLnRvcnNvUm91Z2huZXNzICogMC44NSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHRUcmFpbFRleCA9IHRoaXMuY3JlYXRlVHJhaWxUZXh0dXJlKGNmZyk7XG4gICAgdGhpcy50cmFpbE1hdC5tYXAgPSBuZXh0VHJhaWxUZXg7XG4gICAgdGhpcy50cmFpbE1hdC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgdGhpcy50cmFpbFRleC5kaXNwb3NlKCk7XG4gICAgdGhpcy50cmFpbFRleCA9IG5leHRUcmFpbFRleDtcblxuICAgIGlmICh0cmlnZ2VyU3Bpbikge1xuICAgICAgdGhpcy5wcmV2aWV3U3Bpbk9mZnNldCA9IE1hdGguUEkgKiAyO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlVHJhaWxUZXh0dXJlKGNmZzogT3V0Zml0Q29uZmlnKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3QgdHJhaWxDYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICB0cmFpbENhbnZhcy53aWR0aCA9IDEyODtcbiAgICB0cmFpbENhbnZhcy5oZWlnaHQgPSAzMjtcbiAgICBjb25zdCB0Y3R4ID0gdHJhaWxDYW52YXMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gICAgY29uc3QgdGcgPSB0Y3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDAsIDAsIDEyOCwgMCk7XG4gICAgdGcuYWRkQ29sb3JTdG9wKDAsIGNmZy50cmFpbFN0b3BzWzBdKTtcbiAgICB0Zy5hZGRDb2xvclN0b3AoMC40NSwgY2ZnLnRyYWlsU3RvcHNbMV0pO1xuICAgIHRnLmFkZENvbG9yU3RvcCgxLCBjZmcudHJhaWxTdG9wc1syXSk7XG4gICAgdGN0eC5maWxsU3R5bGUgPSB0ZztcbiAgICB0Y3R4LmZpbGxSZWN0KDAsIDAsIDEyOCwgMzIpO1xuICAgIHJldHVybiBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZSh0cmFpbENhbnZhcyk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUhvb2RpZUVtYmxlbVRleHR1cmUoY2ZnOiBPdXRmaXRDb25maWcpOiBUSFJFRS5DYW52YXNUZXh0dXJlIHtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IDI1NjtcbiAgICBjLmhlaWdodCA9IDI1NjtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuICAgIGN0eC5maWxsU3R5bGUgPSBjZmcuZW1ibGVtQmc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIDI1NiwgMjU2KTtcblxuICAgIC8vIERyYXcgY3Jpc3AgNS1wb2ludCBzdGFyIG91dGxpbmVcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC50cmFuc2xhdGUoMTI4LCAxMDgpO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IHIgPSBpICUgMiA9PT0gMCA/IDU0IDogMjI7XG4gICAgICBjb25zdCBhID0gLU1hdGguUEkgLyAyICsgKGkgKiBNYXRoLlBJKSAvIDU7XG4gICAgICBjb25zdCBweCA9IE1hdGguY29zKGEpICogcjtcbiAgICAgIGNvbnN0IHB5ID0gTWF0aC5zaW4oYSkgKiByO1xuICAgICAgaWYgKGkgPT09IDApIGN0eC5tb3ZlVG8ocHgsIHB5KTtcbiAgICAgIGVsc2UgY3R4LmxpbmVUbyhweCwgcHkpO1xuICAgIH1cbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gY2ZnLmVtYmxlbVN0cm9rZTtcbiAgICBjdHgubGluZVdpZHRoID0gNjtcbiAgICBjdHguc2hhZG93Q29sb3IgPSBjZmcuZW1ibGVtR2xvdztcbiAgICBjdHguc2hhZG93Qmx1ciA9IDEyO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgLy8gU3VidGxlIG1vdGl2YXRpb25hbCBsZXR0ZXJpbmcgbGluZXMgYmVuZWF0aCBzdGFyXG4gICAgY3R4LmZpbGxTdHlsZSA9IGNmZy5lbWJsZW1UZXh0O1xuICAgIGN0eC5mb250ID0gJzcwMCAxNnB4IFwiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHguZmlsbFRleHQoJ0RFVkFNIEVUJywgMTI4LCAxOTQpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBjZmcuZW1ibGVtU3ViO1xuICAgIGN0eC5mb250ID0gJzQwMCAxMnB4IFwiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnO1xuICAgIGN0eC5maWxsVGV4dCgnWUlMRElaTEFSQSBVTEFcdTAxNUUnLCAxMjgsIDIxNCk7XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHJldHVybiB0ZXg7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckRhc2hCdXJzdCgpOiB2b2lkIHtcbiAgICB0aGlzLmRhc2hSaW5nVGltZXIgPSAwLjQyO1xuICAgIHRoaXMuZGFzaFJpbmcuc2NhbGUuc2V0U2NhbGFyKDAuNSk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRUcmFpbChwb3M6IFRIUkVFLlZlY3RvcjMpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMudHJhaWxDb3VudDsgaSsrKSB7XG4gICAgICB0aGlzLnRyYWlsUG9pbnRzW2ldLnNldChwb3MueCwgcG9zLnkgKyAxLjAsIHBvcy56KTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVUcmFpbEdlb21ldHJ5KDApO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUFuaW1hdGlvbihcbiAgICBkdDogbnVtYmVyLFxuICAgIHRpbWU6IG51bWJlcixcbiAgICBhY3Rpb246IFJ1bm5lckFjdGlvbixcbiAgICBzcGVlZDogbnVtYmVyLFxuICAgIHN0ZWVyOiBudW1iZXIsXG4gICAgbW9tZW50dW06IG51bWJlcixcbiAgICB2eSA9IDAsXG4gICAgbWFnbmV0QWN0aXZlID0gZmFsc2UsXG4gICAgZm9jdXNBY3RpdmUgPSBmYWxzZSxcbiAgICBjYXJ2ZUxlYW4gPSAwLFxuICAgIHlhdyA9IDAsXG4gICAgZ2xpZGVBY3RpdmUgPSBmYWxzZVxuICApOiB7IHN0ZXBUcmlnZ2VyZWQ6IGJvb2xlYW4gfSB7XG4gICAgY29uc3QgcHJldkN5Y2xlID0gTWF0aC5mbG9vcih0aGlzLnJ1blBoYXNlIC8gTWF0aC5QSSk7XG4gICAgY29uc3Qgc3RyaWRlRnJlcSA9IDguOCArIHNwZWVkICogMC4yODtcbiAgICBpZiAoYWN0aW9uID09PSAncnVuJyB8fCBhY3Rpb24gPT09ICd3YWxscnVuX2xlZnQnIHx8IGFjdGlvbiA9PT0gJ3dhbGxydW5fcmlnaHQnKSB7XG4gICAgICB0aGlzLnJ1blBoYXNlICs9IGR0ICogc3RyaWRlRnJlcTtcbiAgICB9XG4gICAgY29uc3QgbmV3Q3ljbGUgPSBNYXRoLmZsb29yKHRoaXMucnVuUGhhc2UgLyBNYXRoLlBJKTtcbiAgICBjb25zdCBzdGVwVHJpZ2dlcmVkID1cbiAgICAgIChhY3Rpb24gPT09ICdydW4nIHx8IGFjdGlvbiA9PT0gJ3dhbGxydW5fbGVmdCcgfHwgYWN0aW9uID09PSAnd2FsbHJ1bl9yaWdodCcpICYmXG4gICAgICBuZXdDeWNsZSAhPT0gcHJldkN5Y2xlO1xuXG4gICAgLy8gU21vb3RobHkgZGVjYXkgdGl0bGUtc2NyZWVuIG91dGZpdCBwcmV2aWV3IHNwaW5cbiAgICBpZiAoYWN0aW9uID09PSAnaWRsZScgJiYgdGhpcy5wcmV2aWV3U3Bpbk9mZnNldCA+IDAuMDAxKSB7XG4gICAgICB0aGlzLnByZXZpZXdTcGluT2Zmc2V0ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5wcmV2aWV3U3Bpbk9mZnNldCwgMCwgTWF0aC5taW4oMSwgZHQgKiA2LjUpKTtcbiAgICAgIHRoaXMubW9kZWxSb290LnJvdGF0aW9uLnkgPSB0aGlzLnByZXZpZXdTcGluT2Zmc2V0O1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlbFJvb3Qucm90YXRpb24ueSAhPT0gMCkge1xuICAgICAgdGhpcy5wcmV2aWV3U3Bpbk9mZnNldCA9IDA7XG4gICAgICB0aGlzLm1vZGVsUm9vdC5yb3RhdGlvbi55ID0gMDtcbiAgICB9XG5cbiAgICBjb25zdCByID0gdGhpcy5yaWc7XG4gICAgY29uc3QgZW50ZXJpbmdTbGlkZSA9IGFjdGlvbiA9PT0gJ3NsaWRlJyAmJiB0aGlzLnByZXZBY3Rpb24gIT09ICdzbGlkZSc7XG4gICAgY29uc3QgbGVycFJhdGUgPSBlbnRlcmluZ1NsaWRlXG4gICAgICA/IDEuMFxuICAgICAgOiBhY3Rpb24gPT09ICdzbGlkZSdcbiAgICAgICAgPyBNYXRoLm1pbigxLCBkdCAqIDM2KVxuICAgICAgICA6IE1hdGgubWluKDEsIGR0ICogMTgpO1xuICAgIGNvbnN0IGxlcnAgPSBUSFJFRS5NYXRoVXRpbHMubGVycDtcblxuICAgIGNvbnN0IGNvbWJpbmVkQ2FydmUgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoc3RlZXIgKiAwLjU1ICsgY2FydmVMZWFuLCAtMS4zNSwgMS4zNSk7XG4gICAgY29uc3QgYWJzQ2FydmUgPSBNYXRoLmFicyhjb21iaW5lZENhcnZlKTtcblxuICAgIGxldCBoaXBzWSA9IDAuOTA7XG4gICAgbGV0IGhpcHNSb3RYID0gMDtcbiAgICBsZXQgaGlwc1JvdFogPSAtY29tYmluZWRDYXJ2ZSAqIDAuMzQ7XG4gICAgbGV0IHRvcnNvUm90WCA9IDA7XG4gICAgbGV0IHRvcnNvUm90WSA9IDA7XG4gICAgbGV0IGhlYWRSb3RYID0gMDtcbiAgICBsZXQgaGVhZFJvdFkgPSAwO1xuICAgIGxldCBsZWdMWCA9IDA7XG4gICAgbGV0IGxlZ1JYID0gMDtcbiAgICBsZXQgc2hpbkxYID0gMDtcbiAgICBsZXQgc2hpblJYID0gMDtcbiAgICBsZXQgYXJtTFggPSAwO1xuICAgIGxldCBhcm1SWCA9IDA7XG4gICAgbGV0IGFybUxaID0gMDtcbiAgICBsZXQgYXJtUlogPSAwO1xuICAgIGxldCBmb3JlYXJtTFggPSAwO1xuICAgIGxldCBmb3JlYXJtUlggPSAwO1xuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ2lkbGUnKSB7XG4gICAgICBoaXBzWSA9IDAuOTAgKyBNYXRoLnNpbih0aW1lICogMi4xKSAqIDAuMDE1O1xuICAgICAgaGlwc1JvdFogPSAwO1xuICAgICAgdG9yc29Sb3RYID0gLTAuMDQ7XG4gICAgICBoZWFkUm90WSA9IE1hdGguc2luKHRpbWUgKiAwLjg1KSAqIDAuMTg7XG4gICAgICBoZWFkUm90WCA9IDAuMDY7XG4gICAgICBhcm1MWCA9IC0wLjA4O1xuICAgICAgYXJtUlggPSAtMC4wODtcbiAgICAgIGZvcmVhcm1MWCA9IDAuMjI7XG4gICAgICBmb3JlYXJtUlggPSAwLjIyO1xuICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAncnVuJykge1xuICAgICAgY29uc3QgcyA9IE1hdGguc2luKHRoaXMucnVuUGhhc2UpO1xuICAgICAgY29uc3QgYyA9IE1hdGguY29zKHRoaXMucnVuUGhhc2UpO1xuICAgICAgY29uc3Qgc3BlZWROb3JtID0gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgKHNwZWVkIC0gMTQpIC8gMTQpKTtcbiAgICAgIGhpcHNZID0gMC44NSArIE1hdGguYWJzKGMpICogMC4xMSAtIGFic0NhcnZlICogMC4wOTtcbiAgICAgIGhpcHNSb3RYID0gLTAuMjIgLSBzcGVlZE5vcm0gKiAwLjEyIC0gYWJzQ2FydmUgKiAwLjA4O1xuICAgICAgaGlwc1JvdFogPSAtY29tYmluZWRDYXJ2ZSAqIDAuNDIgKyBzICogMC4wNDU7XG4gICAgICB0b3Jzb1JvdFggPSAtMC4xNiAtIHNwZWVkTm9ybSAqIDAuMDY7XG4gICAgICB0b3Jzb1JvdFkgPSBzICogMC4xNyAtIGNvbWJpbmVkQ2FydmUgKiAwLjI2O1xuICAgICAgaGVhZFJvdFggPSAwLjMyICsgc3BlZWROb3JtICogMC4xMjtcbiAgICAgIGhlYWRSb3RZID0gLXMgKiAwLjA4IC0gY29tYmluZWRDYXJ2ZSAqIDAuMjI7XG4gICAgICBsZWdMWCA9IHMgKiAxLjA2O1xuICAgICAgbGVnUlggPSAtcyAqIDEuMDY7XG4gICAgICBzaGluTFggPSBzIDwgMCA/IC0xLjE4ICogTWF0aC5hYnMocykgOiAtMC4yNCAtIHMgKiAwLjE4O1xuICAgICAgc2hpblJYID0gcyA+IDAgPyAtMS4xOCAqIE1hdGguYWJzKHMpIDogLTAuMjQgKyBzICogMC4xODtcbiAgICAgIGFybUxYID0gLXMgKiAwLjk4ICogKDEgLSBhYnNDYXJ2ZSAqIDAuMzUpO1xuICAgICAgYXJtUlggPSBzICogMC45OCAqICgxIC0gYWJzQ2FydmUgKiAwLjM1KTtcbiAgICAgIGFybUxaID0gMC4wOCArIGFic0NhcnZlICogMC40ODtcbiAgICAgIGFybVJaID0gLTAuMDggLSBhYnNDYXJ2ZSAqIDAuNDg7XG4gICAgICBmb3JlYXJtTFggPSAxLjEgKyBNYXRoLm1heCgwLCAtcykgKiAwLjUyIC0gYWJzQ2FydmUgKiAwLjQ1O1xuICAgICAgZm9yZWFybVJYID0gMS4xICsgTWF0aC5tYXgoMCwgcykgKiAwLjUyIC0gYWJzQ2FydmUgKiAwLjQ1O1xuICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnanVtcCcpIHtcbiAgICAgIGNvbnN0IHZ5Tm9ybSA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCh2eSAvIDEyLCAtMSwgMSk7XG4gICAgICBjb25zdCB3aW5kRmx1dHRlciA9IE1hdGguc2luKHRpbWUgKiAxNikgKiAwLjA1O1xuICAgICAgaGlwc1kgPSAwLjk2O1xuICAgICAgaGlwc1JvdFggPSAtMC44MiArIHZ5Tm9ybSAqIDAuMTI7XG4gICAgICBoaXBzUm90WiA9IC1jb21iaW5lZENhcnZlICogMC4zNjtcbiAgICAgIHRvcnNvUm90WCA9IC0wLjI2O1xuICAgICAgaGVhZFJvdFggPSAwLjg4IC0gdnlOb3JtICogMC4wODtcbiAgICAgIGxlZ0xYID0gLTAuNDQgKyB3aW5kRmx1dHRlcjtcbiAgICAgIGxlZ1JYID0gLTAuNzQgLSB3aW5kRmx1dHRlcjtcbiAgICAgIHNoaW5MWCA9IC0wLjI2O1xuICAgICAgc2hpblJYID0gLTAuNDY7XG4gICAgICBhcm1MWCA9IC0wLjk2IC0gd2luZEZsdXR0ZXI7XG4gICAgICBhcm1SWCA9IC0wLjk2ICsgd2luZEZsdXR0ZXI7XG4gICAgICBhcm1MWiA9IDAuMjIgKyBhYnNDYXJ2ZSAqIDAuMjI7XG4gICAgICBhcm1SWiA9IC0wLjIyIC0gYWJzQ2FydmUgKiAwLjIyO1xuICAgICAgZm9yZWFybUxYID0gMC4yNjtcbiAgICAgIGZvcmVhcm1SWCA9IDAuMjY7XG4gICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdnbGlkZScpIHtcbiAgICAgIGNvbnN0IGhvdmVyQm9iID0gTWF0aC5zaW4odGltZSAqIDkpICogMC4wNDtcbiAgICAgIGhpcHNZID0gMC45OCArIGhvdmVyQm9iO1xuICAgICAgaGlwc1JvdFggPSAtMC42ODtcbiAgICAgIGhpcHNSb3RaID0gLWNvbWJpbmVkQ2FydmUgKiAwLjQ0O1xuICAgICAgdG9yc29Sb3RYID0gLTAuMjtcbiAgICAgIGhlYWRSb3RYID0gMC43MjtcbiAgICAgIGxlZ0xYID0gLTAuMzIgKyBob3ZlckJvYjtcbiAgICAgIGxlZ1JYID0gLTAuNTggLSBob3ZlckJvYjtcbiAgICAgIHNoaW5MWCA9IC0wLjIyO1xuICAgICAgc2hpblJYID0gLTAuMzg7XG4gICAgICBhcm1MWCA9IC0wLjM1O1xuICAgICAgYXJtUlggPSAtMC4zNTtcbiAgICAgIGFybUxaID0gMC45NTtcbiAgICAgIGFybVJaID0gLTAuOTU7XG4gICAgICBmb3JlYXJtTFggPSAwLjE2O1xuICAgICAgZm9yZWFybVJYID0gMC4xNjtcbiAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2RvdWJsZV9kYXNoJykge1xuICAgICAgY29uc3QgZmx1dHRlciA9IE1hdGguc2luKHRpbWUgKiAyMikgKiAwLjA0O1xuICAgICAgaGlwc1kgPSAwLjk4O1xuICAgICAgaGlwc1JvdFggPSAtMS4xMjtcbiAgICAgIGhpcHNSb3RaID0gLWNvbWJpbmVkQ2FydmUgKiAwLjM4O1xuICAgICAgdG9yc29Sb3RYID0gLTAuMjY7XG4gICAgICBoZWFkUm90WCA9IDEuMDQ7XG4gICAgICBsZWdMWCA9IC0wLjU4ICsgZmx1dHRlcjtcbiAgICAgIGxlZ1JYID0gLTAuODIgLSBmbHV0dGVyO1xuICAgICAgc2hpbkxYID0gLTAuMTg7XG4gICAgICBzaGluUlggPSAtMC4zO1xuICAgICAgYXJtTFggPSAtMS4zMjtcbiAgICAgIGFybVJYID0gLTEuMzI7XG4gICAgICBhcm1MWiA9IDAuMTg7XG4gICAgICBhcm1SWiA9IC0wLjE4O1xuICAgICAgZm9yZWFybUxYID0gMC4xNDtcbiAgICAgIGZvcmVhcm1SWCA9IDAuMTQ7XG4gICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdzbGlkZScpIHtcbiAgICAgIGhpcHNZID0gMC4zMztcbiAgICAgIGhpcHNSb3RYID0gMC44MjtcbiAgICAgIGhpcHNSb3RaID0gLWNvbWJpbmVkQ2FydmUgKiAwLjI7XG4gICAgICB0b3Jzb1JvdFggPSAwLjI0O1xuICAgICAgaGVhZFJvdFggPSAtMC42ODtcbiAgICAgIGxlZ0xYID0gMS4wODtcbiAgICAgIHNoaW5MWCA9IC0wLjEyO1xuICAgICAgbGVnUlggPSAwLjI1O1xuICAgICAgc2hpblJYID0gLTEuNDg7XG4gICAgICBhcm1MWCA9IC0wLjcyO1xuICAgICAgYXJtUlggPSAwLjU7XG4gICAgICBhcm1MWiA9IDAuMTg7XG4gICAgICBhcm1SWiA9IC0wLjE4O1xuICAgICAgZm9yZWFybUxYID0gMC4zNTtcbiAgICAgIGZvcmVhcm1SWCA9IDAuNjtcbiAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ3dhbGxydW5fbGVmdCcgfHwgYWN0aW9uID09PSAnd2FsbHJ1bl9yaWdodCcpIHtcbiAgICAgIGNvbnN0IHMgPSBNYXRoLnNpbih0aGlzLnJ1blBoYXNlICogMS4yNSk7XG4gICAgICBjb25zdCBpc0xlZnQgPSBhY3Rpb24gPT09ICd3YWxscnVuX2xlZnQnO1xuICAgICAgY29uc3QgdGlsdCA9IGlzTGVmdCA/IC0wLjY4IDogMC42ODtcbiAgICAgIGhpcHNZID0gMC45MiArIE1hdGguYWJzKE1hdGguY29zKHRoaXMucnVuUGhhc2UgKiAxLjI1KSkgKiAwLjA3O1xuICAgICAgaGlwc1JvdFogPSB0aWx0O1xuICAgICAgaGlwc1JvdFggPSAtMC4yODtcbiAgICAgIHRvcnNvUm90WCA9IC0wLjE0O1xuICAgICAgdG9yc29Sb3RZID0gcyAqIDAuMTQ7XG4gICAgICBoZWFkUm90WCA9IDAuMzI7XG4gICAgICBsZWdMWCA9IHMgKiAwLjk2O1xuICAgICAgbGVnUlggPSAtcyAqIDAuOTY7XG4gICAgICBzaGluTFggPSBzIDwgMCA/IC0xLjA1ICogTWF0aC5hYnMocykgOiAtMC4zNTtcbiAgICAgIHNoaW5SWCA9IHMgPiAwID8gLTEuMDUgKiBNYXRoLmFicyhzKSA6IC0wLjM1O1xuICAgICAgYXJtTFggPSBpc0xlZnQgPyAtMC40NSA6IC1zICogMC44NTtcbiAgICAgIGFybVJYID0gaXNMZWZ0ID8gcyAqIDAuODUgOiAtMC40NTtcbiAgICAgIGFybUxaID0gaXNMZWZ0ID8gMC41NSA6IDAuMTI7XG4gICAgICBhcm1SWiA9IGlzTGVmdCA/IC0wLjEyIDogLTAuNTU7XG4gICAgICBmb3JlYXJtTFggPSAwLjk1O1xuICAgICAgZm9yZWFybVJYID0gMC45NTtcbiAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2ZhbGwnKSB7XG4gICAgICBoaXBzWSA9IDAuOTI7XG4gICAgICBoaXBzUm90WCA9IDAuMzUgKyBNYXRoLnNpbih0aW1lICogNSkgKiAwLjE4O1xuICAgICAgaGlwc1JvdFogPSBNYXRoLmNvcyh0aW1lICogNC4yKSAqIDAuMjg7XG4gICAgICBhcm1MWCA9IDIuMSArIE1hdGguc2luKHRpbWUgKiA4KSAqIDAuMzU7XG4gICAgICBhcm1SWCA9IDIuMSAtIE1hdGguc2luKHRpbWUgKiA4KSAqIDAuMzU7XG4gICAgICBhcm1MWiA9IDAuMzU7XG4gICAgICBhcm1SWiA9IC0wLjM1O1xuICAgICAgZm9yZWFybUxYID0gMC4zO1xuICAgICAgZm9yZWFybVJYID0gMC4zO1xuICAgICAgbGVnTFggPSAwLjM1ICsgTWF0aC5zaW4odGltZSAqIDcpICogMC4zO1xuICAgICAgbGVnUlggPSAtMC4zNSAtIE1hdGguc2luKHRpbWUgKiA3KSAqIDAuMztcbiAgICAgIHNoaW5MWCA9IC0wLjc7XG4gICAgICBzaGluUlggPSAtMC43O1xuICAgIH1cblxuICAgIGlmIChyLmhpcHMpIHtcbiAgICAgIHIuaGlwcy5wb3NpdGlvbi55ID0gbGVycChyLmhpcHMucG9zaXRpb24ueSwgaGlwc1ksIGxlcnBSYXRlKTtcbiAgICAgIHIuaGlwcy5yb3RhdGlvbi54ID0gbGVycChyLmhpcHMucm90YXRpb24ueCwgaGlwc1JvdFgsIGxlcnBSYXRlKTtcbiAgICAgIHIuaGlwcy5yb3RhdGlvbi56ID0gbGVycChyLmhpcHMucm90YXRpb24ueiwgaGlwc1JvdFosIGxlcnBSYXRlKTtcbiAgICB9XG4gICAgaWYgKHIudG9yc28pIHtcbiAgICAgIHIudG9yc28ucm90YXRpb24ueCA9IGxlcnAoci50b3Jzby5yb3RhdGlvbi54LCB0b3Jzb1JvdFgsIGxlcnBSYXRlKTtcbiAgICAgIHIudG9yc28ucm90YXRpb24ueSA9IGxlcnAoci50b3Jzby5yb3RhdGlvbi55LCB0b3Jzb1JvdFksIGxlcnBSYXRlKTtcbiAgICB9XG4gICAgaWYgKHIuaGVhZCkge1xuICAgICAgci5oZWFkLnJvdGF0aW9uLnggPSBsZXJwKHIuaGVhZC5yb3RhdGlvbi54LCBoZWFkUm90WCwgbGVycFJhdGUpO1xuICAgICAgci5oZWFkLnJvdGF0aW9uLnkgPSBsZXJwKHIuaGVhZC5yb3RhdGlvbi55LCBoZWFkUm90WSwgbGVycFJhdGUpO1xuICAgIH1cbiAgICBpZiAoci5sZWdMKSByLmxlZ0wucm90YXRpb24ueCA9IGxlcnAoci5sZWdMLnJvdGF0aW9uLngsIGxlZ0xYLCBsZXJwUmF0ZSk7XG4gICAgaWYgKHIubGVnUikgci5sZWdSLnJvdGF0aW9uLnggPSBsZXJwKHIubGVnUi5yb3RhdGlvbi54LCBsZWdSWCwgbGVycFJhdGUpO1xuICAgIGlmIChyLnNoaW5MKSByLnNoaW5MLnJvdGF0aW9uLnggPSBsZXJwKHIuc2hpbkwucm90YXRpb24ueCwgc2hpbkxYLCBsZXJwUmF0ZSk7XG4gICAgaWYgKHIuc2hpblIpIHIuc2hpblIucm90YXRpb24ueCA9IGxlcnAoci5zaGluUi5yb3RhdGlvbi54LCBzaGluUlgsIGxlcnBSYXRlKTtcbiAgICBpZiAoci5hcm1MKSB7XG4gICAgICByLmFybUwucm90YXRpb24ueCA9IGxlcnAoci5hcm1MLnJvdGF0aW9uLngsIGFybUxYLCBsZXJwUmF0ZSk7XG4gICAgICByLmFybUwucm90YXRpb24ueiA9IGxlcnAoci5hcm1MLnJvdGF0aW9uLnosIGFybUxaLCBsZXJwUmF0ZSk7XG4gICAgfVxuICAgIGlmIChyLmFybVIpIHtcbiAgICAgIHIuYXJtUi5yb3RhdGlvbi54ID0gbGVycChyLmFybVIucm90YXRpb24ueCwgYXJtUlgsIGxlcnBSYXRlKTtcbiAgICAgIHIuYXJtUi5yb3RhdGlvbi56ID0gbGVycChyLmFybVIucm90YXRpb24ueiwgYXJtUlosIGxlcnBSYXRlKTtcbiAgICB9XG4gICAgaWYgKHIuZm9yZWFybUwpIHIuZm9yZWFybUwucm90YXRpb24ueCA9IGxlcnAoci5mb3JlYXJtTC5yb3RhdGlvbi54LCBmb3JlYXJtTFgsIGxlcnBSYXRlKTtcbiAgICBpZiAoci5mb3JlYXJtUikgci5mb3JlYXJtUi5yb3RhdGlvbi54ID0gbGVycChyLmZvcmVhcm1SLnJvdGF0aW9uLngsIGZvcmVhcm1SWCwgbGVycFJhdGUpO1xuXG4gICAgdGhpcy5wcmV2QWN0aW9uID0gYWN0aW9uO1xuXG4gICAgLy8gVXBkYXRlIGRhc2ggc2hvY2t3YXZlIHJpbmdcbiAgICBpZiAodGhpcy5kYXNoUmluZ1RpbWVyID4gMCkge1xuICAgICAgdGhpcy5kYXNoUmluZ1RpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5kYXNoUmluZ1RpbWVyIC0gZHQpO1xuICAgICAgY29uc3QgdCA9IDEgLSB0aGlzLmRhc2hSaW5nVGltZXIgLyAwLjQyO1xuICAgICAgdGhpcy5kYXNoUmluZy5zY2FsZS5zZXRTY2FsYXIoMC42ICsgdCAqIDIuNik7XG4gICAgICAodGhpcy5kYXNoUmluZy5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9ICgxIC0gdCkgKiAwLjg1O1xuICAgIH0gZWxzZSB7XG4gICAgICAodGhpcy5kYXNoUmluZy5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9IDA7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIFN0YXIgTWFnbmV0IG9yYml0IHJpbmdcbiAgICBjb25zdCBtYWduZXRNYXQgPSB0aGlzLm1hZ25ldFJpbmcubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gICAgaWYgKG1hZ25ldEFjdGl2ZSkge1xuICAgICAgbWFnbmV0TWF0Lm9wYWNpdHkgPSBsZXJwKG1hZ25ldE1hdC5vcGFjaXR5LCAwLjcyLCBNYXRoLm1pbigxLCBkdCAqIDEwKSk7XG4gICAgICB0aGlzLm1hZ25ldFJpbmcucm90YXRpb24ueiA9IHRpbWUgKiA0LjI7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuOTUgKyBNYXRoLnNpbih0aW1lICogOSkgKiAwLjEyO1xuICAgICAgdGhpcy5tYWduZXRSaW5nLnNjYWxlLnNldFNjYWxhcihwdWxzZSk7XG4gICAgICB0aGlzLm1hZ25ldFJpbmcucG9zaXRpb24ueSA9IGFjdGlvbiA9PT0gJ3NsaWRlJyA/IDAuNDUgOiAxLjAyO1xuICAgIH0gZWxzZSB7XG4gICAgICBtYWduZXRNYXQub3BhY2l0eSA9IGxlcnAobWFnbmV0TWF0Lm9wYWNpdHksIDAsIE1hdGgubWluKDEsIGR0ICogMTApKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgaG9sb2dyYXBoaWMgbmVvbiBlbmVyZ3kgd2luZ3NcbiAgICBjb25zdCB0YXJnZXRXaW5nT3BhY2l0eSA9IGdsaWRlQWN0aXZlXG4gICAgICA/IGFjdGlvbiA9PT0gJ2dsaWRlJyB8fCBhY3Rpb24gPT09ICdkb3VibGVfZGFzaCcgfHwgYWN0aW9uID09PSAnanVtcCdcbiAgICAgICAgPyAwLjg4XG4gICAgICAgIDogMC41NlxuICAgICAgOiAwO1xuICAgIGNvbnN0IGZsYXBTcGVlZCA9IGFjdGlvbiA9PT0gJ2dsaWRlJyA/IDcuNSA6IGFjdGlvbiA9PT0gJ2RvdWJsZV9kYXNoJyA/IDE0IDogNC44O1xuICAgIGNvbnN0IGZsYXBBbXAgPSBhY3Rpb24gPT09ICdnbGlkZScgPyAwLjI0IDogYWN0aW9uID09PSAnanVtcCcgPyAwLjE4IDogMC4xO1xuICAgIGNvbnN0IGZsYXAgPSBNYXRoLnNpbih0aW1lICogZmxhcFNwZWVkKSAqIGZsYXBBbXA7XG4gICAgdGhpcy53aW5nTGVmdC5yb3RhdGlvbi55ID0gMC4yMiArIGZsYXA7XG4gICAgdGhpcy53aW5nUmlnaHQucm90YXRpb24ueSA9IC0wLjIyIC0gZmxhcDtcbiAgICBjb25zdCB0YXJnZXRXaW5nU2NhbGUgPSBnbGlkZUFjdGl2ZSA/IChhY3Rpb24gPT09ICdnbGlkZScgPyAxLjE4IDogMC45NikgOiAwLjM1O1xuICAgIGNvbnN0IG5leHRTY2FsZSA9IGxlcnAodGhpcy53aW5nc0dyb3VwLnNjYWxlLngsIHRhcmdldFdpbmdTY2FsZSwgTWF0aC5taW4oMSwgZHQgKiAxMCkpO1xuICAgIHRoaXMud2luZ3NHcm91cC5zY2FsZS5zZXRTY2FsYXIobmV4dFNjYWxlKTtcbiAgICBmb3IgKGNvbnN0IG1hdCBvZiB0aGlzLndpbmdNYXRzKSB7XG4gICAgICBtYXQub3BhY2l0eSA9IGxlcnAobWF0Lm9wYWNpdHksIHRhcmdldFdpbmdPcGFjaXR5LCBNYXRoLm1pbigxLCBkdCAqIDEwKSk7XG4gICAgfVxuICAgIHRoaXMud2luZ3NHcm91cC52aXNpYmxlID0gdGhpcy53aW5nTWF0cy5sZW5ndGggPiAwICYmIHRoaXMud2luZ01hdHNbMF0ub3BhY2l0eSA+IDAuMDI7XG5cbiAgICAvLyBBdXJhIGxpZ2h0IGludGVuc2lmaWVzIHdpdGggbW9tZW50dW0sIGRhc2gsIG9yIGFjdGl2ZSBza2lsbHMgKGRlZmF1bHRzIHRvIG91dGZpdCdzIHNpZ25hdHVyZSBhdXJhKVxuICAgIGNvbnN0IG91dGZpdEF1cmEgPSBPVVRGSVRTW3RoaXMuY3VycmVudE91dGZpdF0/LmF1cmFDb2xvciA/PyAweDUyZGNmZjtcbiAgICBjb25zdCB0YXJnZXRDb2xvciA9IGdsaWRlQWN0aXZlXG4gICAgICA/IDB4ZmZkODY2XG4gICAgICA6IG1hZ25ldEFjdGl2ZVxuICAgICAgICA/IDB4ZDA4YmZmXG4gICAgICAgIDogZm9jdXNBY3RpdmVcbiAgICAgICAgICA/IDB4ODJmNmZmXG4gICAgICAgICAgOiBvdXRmaXRBdXJhO1xuICAgIHRoaXMuYXVyYUxpZ2h0LmNvbG9yLnNldEhleCh0YXJnZXRDb2xvcik7XG4gICAgY29uc3QgdGFyZ2V0SW50ZW5zaXR5ID1cbiAgICAgIGFjdGlvbiA9PT0gJ2RvdWJsZV9kYXNoJyB8fCBhY3Rpb24gPT09ICdnbGlkZSdcbiAgICAgICAgPyA2LjBcbiAgICAgICAgOiBnbGlkZUFjdGl2ZSB8fCBtYWduZXRBY3RpdmUgfHwgZm9jdXNBY3RpdmVcbiAgICAgICAgICA/IDQuNlxuICAgICAgICAgIDogMi4wICsgKG1vbWVudHVtIC8gMTAwKSAqIDIuNTtcbiAgICB0aGlzLmF1cmFMaWdodC5pbnRlbnNpdHkgPSBsZXJwKHRoaXMuYXVyYUxpZ2h0LmludGVuc2l0eSwgdGFyZ2V0SW50ZW5zaXR5LCBNYXRoLm1pbigxLCBkdCAqIDEyKSk7XG5cbiAgICAvLyBVcGRhdGUgc3BlZWQgdHJhaWwgcmliYm9uIGJlaGluZCBydW5uZXIgYWxvbmcgY3VycmVudCBoZWFkaW5nXG4gICAgY29uc3QgYW5jaG9yWSA9IGFjdGlvbiA9PT0gJ3NsaWRlJyA/IDAuNDggOiAxLjAyO1xuICAgIGNvbnN0IGJhY2tYID0gTWF0aC5zaW4oeWF3KSAqIDAuMzU7XG4gICAgY29uc3QgYmFja1ogPSBNYXRoLmNvcyh5YXcpICogMC4zNTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy50cmFpbENvdW50IC0gMTsgaSA+IDA7IGktLSkge1xuICAgICAgdGhpcy50cmFpbFBvaW50c1tpXS5jb3B5KHRoaXMudHJhaWxQb2ludHNbaSAtIDFdKTtcbiAgICB9XG4gICAgdGhpcy50cmFpbFBvaW50c1swXS5zZXQoXG4gICAgICB0aGlzLmdyb3VwLnBvc2l0aW9uLnggKyBiYWNrWCxcbiAgICAgIHRoaXMuZ3JvdXAucG9zaXRpb24ueSArIGFuY2hvclksXG4gICAgICB0aGlzLmdyb3VwLnBvc2l0aW9uLnogKyBiYWNrWlxuICAgICk7XG5cbiAgICBjb25zdCB0cmFpbFN0cmVuZ3RoID1cbiAgICAgIGFjdGlvbiA9PT0gJ2lkbGUnXG4gICAgICAgID8gMFxuICAgICAgICA6IGFjdGlvbiA9PT0gJ2RvdWJsZV9kYXNoJyB8fCBhY3Rpb24gPT09ICdnbGlkZSdcbiAgICAgICAgICA/IDAuODZcbiAgICAgICAgICA6IGdsaWRlQWN0aXZlXG4gICAgICAgICAgICA/IDAuNjJcbiAgICAgICAgICAgIDogTWF0aC5hYnMoY2FydmVMZWFuKSA+IDAuMzVcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjUsIChtb21lbnR1bSAvIDEwMCkgKiAwLjY1KVxuICAgICAgICAgICAgICA6IGFjdGlvbiA9PT0gJ2p1bXAnXG4gICAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjMyLCAobW9tZW50dW0gLyAxMDApICogMC41NSlcbiAgICAgICAgICAgICAgICA6IE1hdGgubWF4KDAsIChtb21lbnR1bSAtIDMwKSAvIDcwKSAqIDAuNDI7XG4gICAgdGhpcy51cGRhdGVUcmFpbEdlb21ldHJ5KHRyYWlsU3RyZW5ndGgsIHlhdyk7XG5cbiAgICByZXR1cm4geyBzdGVwVHJpZ2dlcmVkIH07XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVRyYWlsR2VvbWV0cnkoc3RyZW5ndGg6IG51bWJlciwgeWF3ID0gMCk6IHZvaWQge1xuICAgIHRoaXMudHJhaWxNYXQub3BhY2l0eSA9IHN0cmVuZ3RoO1xuICAgIGlmIChzdHJlbmd0aCA8PSAwLjAxKSByZXR1cm47XG5cbiAgICBjb25zdCByaWdodFggPSBNYXRoLmNvcyh5YXcpO1xuICAgIGNvbnN0IHJpZ2h0WiA9IC1NYXRoLnNpbih5YXcpO1xuICAgIGNvbnN0IGF0dHIgPSB0aGlzLnRyYWlsTWVzaC5nZW9tZXRyeS5hdHRyaWJ1dGVzLnBvc2l0aW9uIGFzIFRIUkVFLkJ1ZmZlckF0dHJpYnV0ZTtcbiAgICBjb25zdCBhcnIgPSBhdHRyLmFycmF5IGFzIEZsb2F0MzJBcnJheTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMudHJhaWxDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy50cmFpbFBvaW50c1tpXTtcbiAgICAgIGNvbnN0IGhhbGZXID0gKDEgLSBpIC8gKHRoaXMudHJhaWxDb3VudCAtIDEpKSAqICgwLjE2ICsgc3RyZW5ndGggKiAwLjE2KTtcbiAgICAgIGNvbnN0IGlkeCA9IGkgKiA2O1xuICAgICAgYXJyW2lkeF0gPSBwLnggLSByaWdodFggKiBoYWxmVztcbiAgICAgIGFycltpZHggKyAxXSA9IHAueTtcbiAgICAgIGFycltpZHggKyAyXSA9IHAueiAtIHJpZ2h0WiAqIGhhbGZXO1xuICAgICAgYXJyW2lkeCArIDNdID0gcC54ICsgcmlnaHRYICogaGFsZlc7XG4gICAgICBhcnJbaWR4ICsgNF0gPSBwLnk7XG4gICAgICBhcnJbaWR4ICsgNV0gPSBwLnogKyByaWdodFogKiBoYWxmVztcbiAgICB9XG4gICAgYXR0ci5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxZQUFZQSxZQUFXO0FBQ3ZCLFNBQVMsa0JBQWtCO0FBQzNCLFNBQVMsc0JBQXNCO0FBQy9CLFNBQVMsa0JBQWtCO0FBQzNCLFNBQVMsdUJBQXVCO0FBQ2hDLFNBQVMsa0JBQWtCOzs7QUNxSHBCLElBQU0sZUFBMkM7QUFBQSxFQUN0RCxJQUFJO0FBQUEsSUFDRixVQUFVO0FBQUEsSUFDVixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxXQUNFO0FBQUEsSUFDRixVQUFVO0FBQUEsSUFDVixhQUFhO0FBQUEsSUFDYixhQUFhO0FBQUEsTUFDWCxTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0EsYUFBYTtBQUFBLE1BQ1gsU0FBUztBQUFBLE1BQ1QsU0FBUztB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
