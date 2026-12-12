import type { OutfitId } from './world/outfits';
import type { DistrictId } from './world/districts';

export type Lang = 'tr' | 'en';

export type FailReasonKey =
  | 'facade'
  | 'fell'
  | 'billboard'
  | 'pillar'
  | 'ac';

export type CalloutKey =
  | 'wing_orb'
  | 'focus_off'
  | 'focus_on'
  | 'magnet_on'
  | 'turn_left'
  | 'turn_right'
  | 'long_wing_dash'
  | 'star_dash'
  | 'wing_boost'
  | 'wall_run'
  | 'wet_boost'
  | 'vault'
  | 'billboard_vault'
  | 'billboard_slide'
  | 'near_miss'
  | 'new_record';

export interface Translations {
  docTitle: string;
  kicker: string;
  titleMain: string;
  monologue: string;
  startBtn: string;
  outfitLabel: string;
  outfitNames: Record<OutfitId, string>;
  outfitShort: Record<OutfitId, string>;
  districtZonePrefix: (zoneNum: number) => string;
  districtNames: Record<DistrictId, string>;
  titleControlsDesktop: string;
  titleControlsTouch: string;
  hudControlsDesktop: string;
  hudControlsTouch: string;
  hudDistance: string;
  hudBest: string;
  hudCombo: string;
  hudFlight: string;
  hudShards: string;
  muteAria: string;
  muteTitle: string;
  langAria: string;
  langTitle: string;
  turnLeft: string;
  turnRight: string;
  turnBoth: string;
  turnLeftTouch: string;
  turnRightTouch: string;
  turnBothTouch: string;
  pauseAria: string;
  pauseTitle: string;
  pauseOverlayTitle: string;
  resumeBtn: string;
  restartBtn: string;
  skillFocusName: string;
  skillFocusTitle: string;
  skillFocusOn: string;
  skillFocusOnTouch: string;
  skillFocusReady: string;
  skillFocusLocked: string;
  skillMagnetName: string;
  skillMagnetTitle: string;
  skillMagnetActive: (sec: string) => string;
  skillMagnetCooldown: (sec: string) => string;
  skillMagnetReady: (cost: number) => string;
  skillMagnetLocked: (cost: number) => string;
  energyTitle: string;
  dashGlide: string;
  dashGlideTouch: string;
  dashWingReady: (charges: number) => string;
  dashReady: string;
  dashCollect: string;
  gameoverTitle: string;
  newRecordBadge: string;
  goDistance: string;
  goPersonalBest: string;
  goShards: string;
  goBestShards: (bestShards: number) => string;
  goBeatBy: (delta: number) => string;
  goToBeat: (delta: number) => string;
  retryBtn: string;
  recordGateLabel: (meters: number) => string;
  // Midnight Challenges
  challengesTitle: string;
  challengesShortBtn: string;
  challengesRefreshTitle: string;
  challengesToastTag: string;
  challengesReward: (shards: number) => string;
  challengesCompletedTag: string;
  challengesFocusUsedTag: string;
  challengesHudHeader: string;
  // Leaderboard
  leaderboardBtn: string;
  leaderboardTitle: string;
  leaderboardSubtitle: string;
  leaderboardColRank: string;
  leaderboardColRunner: string;
  leaderboardColDist: string;
  leaderboardColShards: string;
  leaderboardColCombo: string;
  leaderboardYouTag: string;
  leaderboardCloseBtn: string;
  leaderboardDefaultName: string;
  leaderboardNamePrompt: (rank: number) => string;
  leaderboardNamePlaceholder: string;
  leaderboardSaveBtn: string;
  leaderboardSavedMsg: (rank: number) => string;
  failReasons: Record<FailReasonKey, string>;
  callouts: Record<CalloutKey, string>;
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  tr: {
    docTitle: 'Neon Çatı Koşusu',
    kicker: 'GECE GÖKDELENLERİ • PARKUR',
    titleMain: 'NEON ÇATI KOŞUSU',
    monologue:
      '“Şehir uyurken, gerçek özgürlük çatıların ucunda başlar... Yağmurun ve ay ışığının altında, tek sınır gökyüzü.”',
    startBtn: 'KOŞUYA BAŞLA',
    outfitLabel: 'KIYAFET',
    outfitNames: {
      classic: 'Klasik Gece Kapüşonu',
      crimson: 'Siber Kızıl Ceket',
      moonlight: 'Ay Işığı Rüzgarlık',
      volt: 'Neon Volt Yelek',
    },
    outfitShort: {
      classic: 'Klasik',
      crimson: 'Siber Kızıl',
      moonlight: 'Ay Işığı',
      volt: 'Neon Volt',
    },
    districtZonePrefix: (zoneNum) => `BÖLGE 0${zoneNum}`,
    districtNames: {
      downtown: 'NEON MERKEZ',
      industrial: 'SANAYİ ÇATILARI',
      atriums: 'CAM TERASLAR',
      spire: 'GÖKDELEN ZİRVESİ',
    },
    titleControlsDesktop:
      'A / D Yön & Viraj • SPACE Zıpla & Atıl • S Kay • Q Odak (Aç/Kapat) • E Mıknatıs',
    titleControlsTouch:
      'Kaydır: Şerit & Viraj • Dokun/Yukarı: Zıpla & Atıl • Basılı Tut: Süzül • Aşağı: Kay',
    hudControlsDesktop:
      'A / D: Şerit & 90° Viraj • SPACE: Zıpla / Atıl • S: Kay • Q: Odak (Aç/Kapat) • E: Mıknatıs',
    hudControlsTouch:
      '◄► Kaydır: Şerit & Viraj • ▲/Dokun: Zıpla • Basılı Tut: Süzül • ▼ Kay',
    hudDistance: 'MESAFE',
    hudBest: 'EN İYİ',
    hudCombo: 'KOMBO',
    hudFlight: 'KANAT UÇUŞU',
    hudShards: 'YILDIZ',
    muteAria: 'Sesi Aç veya Kapat',
    muteTitle: 'Ses',
    langAria: 'Dili Değiştir (Türkçe / İngilizce)',
    langTitle: 'Dil: TR / EN',
    turnLeft: '◄ A • SOLA DÖN',
    turnRight: 'SAĞA DÖN • D ►',
    turnBoth: '◄ A • SOL / SAĞ • D ►',
    turnLeftTouch: '◄ SOLA KAYDIR',
    turnRightTouch: 'SAĞA KAYDIR ►',
    turnBothTouch: '◄ SOLA / SAĞA KAYDIR ►',
    pauseAria: 'Oyunu Duraklat',
    pauseTitle: 'Duraklat (P)',
    pauseOverlayTitle: 'DURAKLATILDI',
    resumeBtn: 'DEVAM ET',
    restartBtn: 'YENİDEN BAŞLAT',
    skillFocusName: 'ODAK MODU',
    skillFocusTitle: 'Odak Modu (Q - Aç/Kapat)',
    skillFocusOn: 'AÇIK • Q: KAPAT',
    skillFocusOnTouch: 'AÇIK • DOKUN: KAPAT',
    skillFocusReady: 'AÇ/KAPAT • HAZIR',
    skillFocusLocked: 'ENERJİ GEREKLİ',
    skillMagnetName: 'MIKNATIS',
    skillMagnetTitle: 'Yıldız Mıknatısı (E)',
    skillMagnetActive: (sec) => `AKTİF • ${sec}s`,
    skillMagnetCooldown: (sec) => `BEKLEME • ${sec}s`,
    skillMagnetReady: (cost) => `${cost} ENERJİ • HAZIR`,
    skillMagnetLocked: (cost) => `${cost} ENERJİ GEREKLİ`,
    energyTitle: 'YILDIZ ENERJİSİ',
    dashGlide: 'SÜZÜLME: SPACE BASILI TUT',
    dashGlideTouch: 'SÜZÜLME: EKRANA BASILI TUT',
    dashWingReady: (charges) => `KANAT ATILIMI HAZIR (×${charges})`,
    dashReady: 'ÇİFT ATILIM HAZIR!',
    dashCollect: 'ATILIM: YILDIZ TOPLA',
    gameoverTitle: 'KOŞU SONA ERDİ',
    newRecordBadge: '★ YENİ REKOR! ★',
    goDistance: 'MESAFE',
    goPersonalBest: 'KİŞİSEL REKOR',
    goShards: 'YILDIZ',
    goBestShards: (bestShards) => `En İyi Yıldız: ★ ${bestShards}`,
    goBeatBy: (delta) => `Önceki rekoru +${delta} m geçtin!`,
    goToBeat: (delta) => `Rekora ${delta} m kaldı`,
    retryBtn: 'TEKRAR KOŞ',
    recordGateLabel: (meters) => `KİŞİSEL REKOR • ${meters} m`,
    challengesTitle: 'GECE YARISI MEYDAN OKUMALARI',
    challengesShortBtn: 'GÖREVLER',
    challengesRefreshTitle: 'Yeni Görev Seti',
    challengesToastTag: 'MEYDAN OKUMA TAMAMLANDI!',
    challengesReward: (shards) => `+${shards} ★ ÖDÜL`,
    challengesCompletedTag: 'TAMAMLANDI',
    challengesFocusUsedTag: 'ODAK KULLANILDI',
    challengesHudHeader: 'GECE GÖREVLERİ',
    leaderboardBtn: 'LİDERLİK',
    leaderboardTitle: 'LİDERLİK TABLOSU',
    leaderboardSubtitle: 'GECE ÇATILARININ EN HIZLI KOŞUCULARI',
    leaderboardColRank: '#',
    leaderboardColRunner: 'KOŞUCU',
    leaderboardColDist: 'MESAFE',
    leaderboardColShards: 'YILDIZ',
    leaderboardColCombo: 'KOMBO',
    leaderboardYouTag: 'SEN',
    leaderboardCloseBtn: 'KAPAT',
    leaderboardDefaultName: 'Koşucu',
    leaderboardNamePrompt: (rank) => `TOP 10! #${rank} SIRAYA GİRDİN — TAKMA ADIN:`,
    leaderboardNamePlaceholder: 'Koşucu',
    leaderboardSaveBtn: 'KAYDET',
    leaderboardSavedMsg: (rank) => `✓ #${rank} sıraya kaydedildi!`,
    failReasons: {
      facade: 'Gökdelen cephesine çarptın!',
      fell: 'Işıklı şehir sokaklarına düştün.',
      billboard: 'Neon tabelaya çarptın! Altından kay veya üstünden atla.',
      pillar: 'Tabela direğine çarptın!',
      ac: 'Havalandırma ünitesine çarptın!',
    },
    callouts: {
      wing_orb: 'KANAT KÜRESİ! +UÇUŞ SÜRESİ',
      focus_off: 'ODAK KAPALI',
      focus_on: 'ODAK MODU AÇIK!',
      magnet_on: 'YILDIZ MIKNATISI!',
      turn_left: 'SOLA VİRAJ!',
      turn_right: 'SAĞA VİRAJ!',
      long_wing_dash: 'UZUN KANAT ATILIMI!',
      star_dash: 'YILDIZ ATILIMI!',
      wing_boost: 'KANAT ATILIMI!',
      wall_run: 'DUVAR KOŞUSU!',
      wet_boost: 'ISLAK HIZLANMA!',
      vault: 'ATLAYIŞ!',
      billboard_vault: 'TABELA ATLAYIŞI!',
      billboard_slide: 'TABELA KAYIŞI!',
      near_miss: 'KIL PAYI!',
      new_record: '★ YENİ REKOR! ★',
    },
  },
  en: {
    docTitle: 'Neon Rooftop Runner',
    kicker: 'NIGHT SKYSCRAPERS • PARKOUR',
    titleMain: 'NEON ROOFTOP RUNNER',
    monologue:
      '“While the city sleeps, true freedom begins at the edge of the rooftops... Beneath the rain and moonlight, the sky is the only limit.”',
    startBtn: 'START RUN',
    outfitLabel: 'OUTFIT',
    outfitNames: {
      classic: 'Classic Night Hoodie',
      crimson: 'Cyber Crimson Jacket',
      moonlight: 'Moonlight White Windbreaker',
      volt: 'Neon Volt Vest',
    },
    outfitShort: {
      classic: 'Classic',
      crimson: 'Cyber Crimson',
      moonlight: 'Moonlight',
      volt: 'Neon Volt',
    },
    districtZonePrefix: (zoneNum) => `ZONE 0${zoneNum}`,
    districtNames: {
      downtown: 'NEON DOWNTOWN',
      industrial: 'INDUSTRIAL SECTOR',
      atriums: 'SKY ATRIUMS',
      spire: 'SPIRE HEIGHTS',
    },
    titleControlsDesktop:
      'A / D Steer & Turn • SPACE Jump & Dash • S Slide • Q Focus (Toggle) • E Magnet',
    titleControlsTouch:
      'Swipe: Lane & Turn • Tap/Up: Jump & Dash • Hold: Glide • Down: Slide',
    hudControlsDesktop:
      'A / D: Lane & 90° Turn • SPACE: Jump / Dash • S: Slide • Q: Focus (Toggle) • E: Magnet',
    hudControlsTouch:
      '◄► Swipe: Lane & Turn • ▲/Tap: Jump • Hold: Glide • ▼ Slide',
    hudDistance: 'DISTANCE',
    hudBest: 'BEST',
    hudCombo: 'COMBO',
    hudFlight: 'WING FLIGHT',
    hudShards: 'SHARDS',
    muteAria: 'Toggle Sound',
    muteTitle: 'Sound',
    langAria: 'Switch Language (Turkish / English)',
    langTitle: 'Language: TR / EN',
    turnLeft: '◄ A • TURN LEFT',
    turnRight: 'TURN RIGHT • D ►',
    turnBoth: '◄ A • LEFT / RIGHT • D ►',
    turnLeftTouch: '◄ SWIPE LEFT',
    turnRightTouch: 'SWIPE RIGHT ►',
    turnBothTouch: '◄ SWIPE LEFT / RIGHT ►',
    pauseAria: 'Pause Game',
    pauseTitle: 'Pause (P)',
    pauseOverlayTitle: 'PAUSED',
    resumeBtn: 'RESUME',
    restartBtn: 'RESTART',
    skillFocusName: 'FOCUS MODE',
    skillFocusTitle: 'Focus Mode (Q - Toggle)',
    skillFocusOn: 'ON • Q: OFF',
    skillFocusOnTouch: 'ON • TAP: OFF',
    skillFocusReady: 'TOGGLE • READY',
    skillFocusLocked: 'ENERGY NEEDED',
    skillMagnetName: 'MAGNET',
    skillMagnetTitle: 'Star Magnet (E)',
    skillMagnetActive: (sec) => `ACTIVE • ${sec}s`,
    skillMagnetCooldown: (sec) => `COOLDOWN • ${sec}s`,
    skillMagnetReady: (cost) => `${cost} ENERGY • READY`,
    skillMagnetLocked: (cost) => `${cost} ENERGY NEEDED`,
    energyTitle: 'STAR ENERGY',
    dashGlide: 'GLIDE: HOLD SPACE',
    dashGlideTouch: 'GLIDE: HOLD SCREEN',
    dashWingReady: (charges) => `WING BOOST READY (×${charges})`,
    dashReady: 'DOUBLE DASH READY!',
    dashCollect: 'DASH: COLLECT SHARDS',
    gameoverTitle: 'RUN ENDED',
    newRecordBadge: '★ NEW RECORD! ★',
    goDistance: 'DISTANCE',
    goPersonalBest: 'PERSONAL BEST',
    goShards: 'SHARDS',
    goBestShards: (bestShards) => `Best Shards: ★ ${bestShards}`,
    goBeatBy: (delta) => `New personal best by +${delta} m!`,
    goToBeat: (delta) => `${delta} m from personal best`,
    retryBtn: 'RUN AGAIN',
    recordGateLabel: (meters) => `PERSONAL BEST • ${meters} m`,
    challengesTitle: 'MIDNIGHT CHALLENGES',
    challengesShortBtn: 'CHALLENGES',
    challengesRefreshTitle: 'Rotate Challenge Set',
    challengesToastTag: 'CHALLENGE COMPLETE!',
    challengesReward: (shards) => `+${shards} ★ BONUS`,
    challengesCompletedTag: 'DONE',
    challengesFocusUsedTag: 'FOCUS USED',
    challengesHudHeader: 'MIDNIGHT GOALS',
    leaderboardBtn: 'LEADERBOARD',
    leaderboardTitle: 'LEADERBOARD',
    leaderboardSubtitle: 'FASTEST MIDNIGHT ROOFTOP RUNNERS',
    leaderboardColRank: '#',
    leaderboardColRunner: 'RUNNER',
    leaderboardColDist: 'DIST',
    leaderboardColShards: 'SHARDS',
    leaderboardColCombo: 'COMBO',
    leaderboardYouTag: 'YOU',
    leaderboardCloseBtn: 'CLOSE',
    leaderboardDefaultName: 'Runner',
    leaderboardNamePrompt: (rank) => `TOP 10! RANK #${rank} — ARCADE TAG:`,
    leaderboardNamePlaceholder: 'Runner',
    leaderboardSaveBtn: 'SAVE',
    leaderboardSavedMsg: (rank) => `✓ Saved at rank #${rank}!`,
    failReasons: {
      facade: 'You slammed into a skyscraper facade!',
      fell: 'You fell into the neon city streets below.',
      billboard: 'You hit a neon billboard! Slide under or vault over it.',
      pillar: 'You hit a billboard support pillar!',
      ac: 'You collided with a ventilation unit!',
    },
    callouts: {
      wing_orb: 'WING ORB! +FLIGHT TIME',
      focus_off: 'FOCUS OFF',
      focus_on: 'FOCUS MODE ON!',
      magnet_on: 'STAR MAGNET!',
      turn_left: 'LEFT CARVE!',
      turn_right: 'RIGHT CARVE!',
      long_wing_dash: 'LONG WING DASH!',
      star_dash: 'STAR DASH!',
      wing_boost: 'WING BOOST!',
      wall_run: 'WALL RUN!',
      wet_boost: 'WET BOOST!',
      vault: 'VAULT!',
      billboard_vault: 'BILLBOARD VAULT!',
      billboard_slide: 'BILLBOARD SLIDE!',
      near_miss: 'NEAR MISS!',
      new_record: '★ NEW RECORD! ★',
    },
  },
};
