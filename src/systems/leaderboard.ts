import { isValidOutfitId, type OutfitId } from '../world/outfits';
import { getTodayDateKey } from './challenges';

export interface LeaderboardEntry {
  id: string;
  name: string;
  distance: number;
  shards: number;
  maxCombo: number;
  outfit: OutfitId;
  date: string;
  isPlayer: boolean;
}

export const MAX_LEADERBOARD_ENTRIES = 10;

// Pre-populated fictional arcade rivals (completely original handles, zero real-world names or PII)
export const DEFAULT_RIVALS: LeaderboardEntry[] = [
  {
    id: 'rival_kurogane',
    name: 'Kurogane',
    distance: 1420,
    shards: 94,
    maxCombo: 5,
    outfit: 'crimson',
    date: '2026-12-01',
    isPlayer: false,
  },
  {
    id: 'rival_nova',
    name: 'Nova',
    distance: 1080,
    shards: 72,
    maxCombo: 4,
    outfit: 'moonlight',
    date: '2026-12-03',
    isPlayer: false,
  },
  {
    id: 'rival_vex',
    name: 'Vex',
    distance: 760,
    shards: 51,
    maxCombo: 4,
    outfit: 'volt',
    date: '2026-12-05',
    isPlayer: false,
  },
  {
    id: 'rival_sora',
    name: 'Sora',
    distance: 520,
    shards: 34,
    maxCombo: 3,
    outfit: 'classic',
    date: '2026-12-07',
    isPlayer: false,
  },
  {
    id: 'rival_kira09',
    name: 'Kira-09',
    distance: 310,
    shards: 20,
    maxCombo: 2,
    outfit: 'crimson',
    date: '2026-12-09',
    isPlayer: false,
  },
  {
    id: 'rival_ren',
    name: 'Ren',
    distance: 160,
    shards: 11,
    maxCombo: 2,
    outfit: 'classic',
    date: '2026-12-10',
    isPlayer: false,
  },
];

export function sanitizeArcadeHandle(raw: string, fallback: string): string {
  const cleaned = raw
    .replace(/[^\p{L}\p{N}\s._-]/gu, '')
    .trim()
    .slice(0, 14);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function sortLeaderboard(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries]
    .sort((a, b) => {
      if (b.distance !== a.distance) return b.distance - a.distance;
      if (b.shards !== a.shards) return b.shards - a.shards;
      return b.maxCombo - a.maxCombo;
    })
    .slice(0, MAX_LEADERBOARD_ENTRIES);
}

export function normalizeLeaderboard(raw: unknown): LeaderboardEntry[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return sortLeaderboard(DEFAULT_RIVALS.map((e) => ({ ...e })));
  }

  const valid: LeaderboardEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const distance = Number.isFinite(obj.distance) ? Math.max(0, Math.floor(obj.distance as number)) : 0;
    const shards = Number.isFinite(obj.shards) ? Math.max(0, Math.floor(obj.shards as number)) : 0;
    const maxCombo = Number.isFinite(obj.maxCombo) ? Math.max(1, Math.min(5, Math.floor(obj.maxCombo as number))) : 1;
    const outfit: OutfitId = isValidOutfitId(obj.outfit) ? obj.outfit : 'classic';
    const name = typeof obj.name === 'string' && obj.name.trim() ? obj.name.trim().slice(0, 14) : 'Runner';
    const date = typeof obj.date === 'string' && obj.date.length >= 4 ? obj.date.slice(0, 10) : getTodayDateKey();
    const id = typeof obj.id === 'string' && obj.id ? obj.id : `entry_${valid.length}`;
    valid.push({
      id,
      name,
      distance,
      shards,
      maxCombo,
      outfit,
      date,
      isPlayer: Boolean(obj.isPlayer),
    });
  }

  if (valid.length === 0) {
    return sortLeaderboard(DEFAULT_RIVALS.map((e) => ({ ...e })));
  }
  return sortLeaderboard(valid);
}

export function qualifiesForLeaderboard(entries: LeaderboardEntry[], distance: number): boolean {
  if (distance <= 0) return false;
  if (entries.length < MAX_LEADERBOARD_ENTRIES) return true;
  const lowest = entries[entries.length - 1];
  return distance > lowest.distance;
}

export function upsertLeaderboardRun(
  entries: LeaderboardEntry[],
  run: Omit<LeaderboardEntry, 'isPlayer'>
): { entries: LeaderboardEntry[]; rank: number } {
  const withoutSameId = entries.filter((e) => e.id !== run.id);
  const nextEntry: LeaderboardEntry = { ...run, isPlayer: true };
  const sorted = sortLeaderboard([...withoutSameId, nextEntry]);
  const idx = sorted.findIndex((e) => e.id === run.id);
  return { entries: sorted, rank: idx >= 0 ? idx + 1 : -1 };
}
