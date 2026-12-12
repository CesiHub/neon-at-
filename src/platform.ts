import type { Lang } from './i18n';
import { isValidOutfitId, type OutfitId } from './world/outfits';
import type { PersistedChallengeState } from './systems/challenges';
import { normalizeLeaderboard, type LeaderboardEntry } from './systems/leaderboard';

const memoryFallback = new Map<string, unknown>();

function safeLocalGet<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`neon_cati_${key}`);
    if (raw !== null) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // Sandboxed iframe — use memory fallback
  }
  return memoryFallback.has(key) ? (memoryFallback.get(key) as T) : fallback;
}

function safeLocalSet(key: string, value: unknown): void {
  memoryFallback.set(key, value);
  try {
    window.localStorage.setItem(`neon_cati_${key}`, JSON.stringify(value));
  } catch {
    // Ignore SecurityError in sandboxed iframes
  }
}

export interface PersistedRecords {
  bestDistance: number;
  bestShards: number;
  totalShards: number;
  muted: boolean;
  lang: Lang;
  outfit: OutfitId;
  playerName: string;
  challenges: PersistedChallengeState | null;
  leaderboard: LeaderboardEntry[];
}

const DEFAULT_RECORDS: PersistedRecords = {
  bestDistance: 0,
  bestShards: 0,
  totalShards: 0,
  muted: false,
  lang: 'tr',
  outfit: 'classic',
  playerName: '',
  challenges: null,
  leaderboard: normalizeLeaderboard(null),
};

export function loadSavedLangSync(): Lang {
  const saved = safeLocalGet<string>('lang', 'tr');
  return saved === 'en' ? 'en' : 'tr';
}

export function saveLangSync(lang: Lang): void {
  safeLocalSet('lang', lang);
}

export function loadSavedOutfitSync(): OutfitId {
  const saved = safeLocalGet<unknown>('outfit', 'classic');
  return isValidOutfitId(saved) ? saved : 'classic';
}

export function saveOutfitSync(outfit: OutfitId): void {
  safeLocalSet('outfit', outfit);
}

export function loadSavedPlayerNameSync(): string {
  const saved = safeLocalGet<unknown>('player_name', '');
  return typeof saved === 'string' ? saved.slice(0, 14) : '';
}

export function savePlayerNameSync(name: string): void {
  safeLocalSet('player_name', name.slice(0, 14));
}

export function loadLeaderboardSync(): LeaderboardEntry[] {
  const saved = safeLocalGet<unknown>('leaderboard_v1', null);
  return normalizeLeaderboard(saved);
}

export function saveLeaderboardSync(entries: LeaderboardEntry[]): void {
  safeLocalSet('leaderboard_v1', entries);
}

export function loadChallengesSync(): PersistedChallengeState | null {
  const saved = safeLocalGet<PersistedChallengeState | null>('challenges_v1', null);
  return saved && typeof saved === 'object' ? saved : null;
}

export function saveChallengesSync(state: PersistedChallengeState): void {
  safeLocalSet('challenges_v1', state);
}

export async function loadRecords(): Promise<PersistedRecords> {
  const storage = window.pillowfort?.storage;
  const localLang = loadSavedLangSync();
  const localOutfit = loadSavedOutfitSync();
  const localName = loadSavedPlayerNameSync();
  const localLeaderboard = loadLeaderboardSync();
  const localChallenges = loadChallengesSync();
  const localRec = safeLocalGet<Partial<PersistedRecords> | null>('records_v1', null);
  try {
    const raw = storage
      ? await Promise.race([
          storage.get<Partial<PersistedRecords> | null>('records_v1', null),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 600)),
        ])
      : localRec;

    const src = raw && typeof raw === 'object' ? raw : localRec;
    if (!src || typeof src !== 'object') {
      return {
        ...DEFAULT_RECORDS,
        lang: localLang,
        outfit: localOutfit,
        playerName: localName,
        challenges: localChallenges,
        leaderboard: localLeaderboard,
      };
    }
    const resolvedLang: Lang =
      src.lang === 'en' || src.lang === 'tr' ? src.lang : localLang;
    const resolvedOutfit: OutfitId = isValidOutfitId(src.outfit) ? src.outfit : localOutfit;
    const resolvedName =
      typeof src.playerName === 'string' && src.playerName.trim()
        ? src.playerName.trim().slice(0, 14)
        : localName;
    const resolvedLeaderboard = Array.isArray(src.leaderboard) && src.leaderboard.length > 0
      ? normalizeLeaderboard(src.leaderboard)
      : localLeaderboard;
    const resolvedChallenges =
      src.challenges && typeof src.challenges === 'object'
        ? src.challenges
        : localChallenges;
    return {
      bestDistance:
        Number.isFinite(src.bestDistance) && (src.bestDistance as number) >= 0
          ? Math.floor(src.bestDistance as number)
          : 0,
      bestShards:
        Number.isFinite(src.bestShards) && (src.bestShards as number) >= 0
          ? Math.floor(src.bestShards as number)
          : 0,
      totalShards:
        Number.isFinite(src.totalShards) && (src.totalShards as number) >= 0
          ? Math.floor(src.totalShards as number)
          : 0,
      muted: Boolean(src.muted),
      lang: resolvedLang,
      outfit: resolvedOutfit,
      playerName: resolvedName,
      challenges: resolvedChallenges,
      leaderboard: resolvedLeaderboard,
    };
  } catch {
    return {
      ...DEFAULT_RECORDS,
      lang: localLang,
      outfit: localOutfit,
      playerName: localName,
      challenges: localChallenges,
      leaderboard: localLeaderboard,
    };
  }
}

export function saveRecords(records: PersistedRecords): void {
  safeLocalSet('records_v1', records);
  safeLocalSet('lang', records.lang);
  safeLocalSet('outfit', records.outfit);
  safeLocalSet('player_name', records.playerName);
  safeLocalSet('leaderboard_v1', records.leaderboard);
  if (records.challenges) {
    safeLocalSet('challenges_v1', records.challenges);
  }
  const storage = window.pillowfort?.storage;
  if (storage) {
    storage.set('records_v1', records).catch(() => {});
  }
}

export function registerAutoSave(getRecords: () => PersistedRecords): () => void {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => ({
        records_v1: getRecords(),
      }),
      { intervalMs: 12000 }
    );
  }
  return () => {};
}

export function isCoarsePointer(): boolean {
  try {
    return window.matchMedia('(pointer: coarse)').matches;
  } catch {
    return false;
  }
}

export function pulseHaptic(ms = 14): void {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // Ignore on unsupported browsers
  }
}
