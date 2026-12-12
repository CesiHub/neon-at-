import type { Lang } from '../i18n';
import type { DistrictId } from '../world/districts';

export type ChallengeId =
  | 'wallruns_run'
  | 'combo_x4'
  | 'shards_no_focus'
  | 'vaults_run'
  | 'billboard_slides'
  | 'carve_turns'
  | 'near_misses'
  | 'distance_450'
  | 'reach_industrial'
  | 'double_dashes';

export interface ChallengeDefinition {
  id: ChallengeId;
  target: number;
  rewardShards: number;
  title: Record<Lang, string>;
  short: Record<Lang, string>;
}

export interface ChallengeRunStats {
  wallRuns: number;
  maxComboMultiplier: number;
  shardsWithoutFocus: number;
  usedFocus: boolean;
  vaults: number;
  billboardSlides: number;
  turns: number;
  nearMisses: number;
  dashes: number;
  distance: number;
  reachedIndustrial: boolean;
}

export interface ChallengeProgressView {
  id: ChallengeId;
  title: string;
  short: string;
  current: number;
  target: number;
  rewardShards: number;
  completed: boolean;
  failedForRun: boolean;
}

export interface PersistedChallengeState {
  dateKey: string;
  rotationIndex: number;
  completedIds: ChallengeId[];
}

export const CHALLENGE_POOL: ChallengeDefinition[] = [
  {
    id: 'wallruns_run',
    target: 3,
    rewardShards: 15,
    title: {
      tr: 'Tek koşuda 3 duvar koşusu yap',
      en: 'Perform 3 wall-runs in one run',
    },
    short: {
      tr: '3 Duvar Koşusu',
      en: '3 Wall-Runs',
    },
  },
  {
    id: 'combo_x4',
    target: 4,
    rewardShards: 15,
    title: {
      tr: '×4 kombo çarpanına ulaş',
      en: 'Reach ×4 combo multiplier',
    },
    short: {
      tr: '×4 Kombo',
      en: '×4 Combo',
    },
  },
  {
    id: 'shards_no_focus',
    target: 20,
    rewardShards: 20,
    title: {
      tr: 'Odak Modu olmadan 20 yıldız topla',
      en: 'Collect 20 star shards without Focus Mode',
    },
    short: {
      tr: 'Odaksız 20 ★',
      en: '20 ★ No Focus',
    },
  },
  {
    id: 'vaults_run',
    target: 3,
    rewardShards: 15,
    title: {
      tr: '3 engelin üstünden atla',
      en: 'Vault over 3 obstacles',
    },
    short: {
      tr: '3 Atlayış',
      en: '3 Vaults',
    },
  },
  {
    id: 'billboard_slides',
    target: 3,
    rewardShards: 15,
    title: {
      tr: '3 neon tabelanın altından kay',
      en: 'Slide under 3 neon billboards',
    },
    short: {
      tr: '3 Tabela Kayışı',
      en: '3 Billboard Slides',
    },
  },
  {
    id: 'carve_turns',
    target: 3,
    rewardShards: 15,
    title: {
      tr: '3 keskin 90° viraj al',
      en: 'Carve 3 sharp 90° turns',
    },
    short: {
      tr: '3 Keskin Viraj',
      en: '3 Carve Turns',
    },
  },
  {
    id: 'near_misses',
    target: 3,
    rewardShards: 20,
    title: {
      tr: '3 kıl payı geçiş yap',
      en: 'Pull off 3 near-misses',
    },
    short: {
      tr: '3 Kıl Payı',
      en: '3 Near-Misses',
    },
  },
  {
    id: 'distance_450',
    target: 450,
    rewardShards: 20,
    title: {
      tr: 'Tek koşuda 450 m mesafeye ulaş',
      en: 'Reach 450 m in a single run',
    },
    short: {
      tr: '450 m Koş',
      en: 'Run 450 m',
    },
  },
  {
    id: 'reach_industrial',
    target: 1,
    rewardShards: 20,
    title: {
      tr: 'Sanayi Çatılarına ulaş (420 m+)',
      en: 'Reach Industrial Sector (420 m+)',
    },
    short: {
      tr: 'Sanayi Bölgesi',
      en: 'Industrial Zone',
    },
  },
  {
    id: 'double_dashes',
    target: 3,
    rewardShards: 15,
    title: {
      tr: 'Tek koşuda 3 yıldız atılımı yap',
      en: 'Execute 3 star dashes in one run',
    },
    short: {
      tr: '3 Yıldız Atılımı',
      en: '3 Star Dashes',
    },
  },
];

const CHALLENGE_BY_ID = new Map<ChallengeId, ChallengeDefinition>(
  CHALLENGE_POOL.map((c) => [c.id, c])
);

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pickMidnightSet(dateKey: string, rotationIndex: number): ChallengeDefinition[] {
  const seed = hashString(`${dateKey}#midnight#${rotationIndex}`);
  const pool = [...CHALLENGE_POOL];
  const chosen: ChallengeDefinition[] = [];
  let s = seed;
  for (let i = 0; i < 3 && pool.length > 0; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const idx = s % pool.length;
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return chosen;
}

export function createEmptyRunStats(): ChallengeRunStats {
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
    reachedIndustrial: false,
  };
}

export class MidnightChallengeManager {
  private dateKey: string;
  private rotationIndex = 0;
  private completedIds = new Set<ChallengeId>();
  private activeSet: ChallengeDefinition[] = [];
  private runStats: ChallengeRunStats = createEmptyRunStats();
  private completedThisRun = new Set<ChallengeId>();

  constructor(initial?: PersistedChallengeState | null) {
    this.dateKey = getTodayDateKey();
    if (initial && initial.dateKey === this.dateKey) {
      this.rotationIndex = Number.isFinite(initial.rotationIndex)
        ? Math.max(0, Math.floor(initial.rotationIndex))
        : 0;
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

  public hydrate(saved?: PersistedChallengeState | null): void {
    const today = getTodayDateKey();
    this.dateKey = today;
    if (saved && saved.dateKey === today) {
      this.rotationIndex = Number.isFinite(saved.rotationIndex)
        ? Math.max(0, Math.floor(saved.rotationIndex))
        : 0;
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

  public serialize(): PersistedChallengeState {
    return {
      dateKey: this.dateKey,
      rotationIndex: this.rotationIndex,
      completedIds: Array.from(this.completedIds),
    };
  }

  public rotateSet(): void {
    this.dateKey = getTodayDateKey();
    this.rotationIndex = (this.rotationIndex + 1) % 100;
    this.completedIds.clear();
    this.completedThisRun.clear();
    this.activeSet = pickMidnightSet(this.dateKey, this.rotationIndex);
  }

  public resetRun(): void {
    this.runStats = createEmptyRunStats();
    this.completedThisRun.clear();
    // If all 3 challenges in the set were completed in previous runs, auto-rotate a fresh set
    if (this.activeSet.every((c) => this.completedIds.has(c.id))) {
      this.rotateSet();
    }
  }

  public getRunStats(): ChallengeRunStats {
    return this.runStats;
  }

  public getCompletedCount(): number {
    return this.activeSet.filter((c) => this.completedIds.has(c.id)).length;
  }

  public getCompletedThisRunCount(): number {
    return this.completedThisRun.size;
  }

  public recordWallRun(): ChallengeDefinition[] {
    this.runStats.wallRuns++;
    return this.evaluate();
  }

  public recordComboMultiplier(mult: number): ChallengeDefinition[] {
    if (mult > this.runStats.maxComboMultiplier) {
      this.runStats.maxComboMultiplier = mult;
      return this.evaluate();
    }
    return [];
  }

  public recordFocusUsed(): void {
    this.runStats.usedFocus = true;
  }

  public recordShardsCollected(amount: number): ChallengeDefinition[] {
    if (!this.runStats.usedFocus) {
      this.runStats.shardsWithoutFocus += amount;
      return this.evaluate();
    }
    return [];
  }

  public recordVault(): ChallengeDefinition[] {
    this.runStats.vaults++;
    return this.evaluate();
  }

  public recordBillboardSlide(): ChallengeDefinition[] {
    this.runStats.billboardSlides++;
    return this.evaluate();
  }

  public recordTurn(): ChallengeDefinition[] {
    this.runStats.turns++;
    return this.evaluate();
  }

  public recordNearMiss(): ChallengeDefinition[] {
    this.runStats.nearMisses++;
    return this.evaluate();
  }

  public recordDash(): ChallengeDefinition[] {
    this.runStats.dashes++;
    return this.evaluate();
  }

  public recordDistance(distance: number, district: DistrictId): ChallengeDefinition[] {
    let changed = false;
    if (distance > this.runStats.distance) {
      this.runStats.distance = distance;
      changed = true;
    }
    if (!this.runStats.reachedIndustrial && (district === 'industrial' || distance >= 420)) {
      this.runStats.reachedIndustrial = true;
      changed = true;
    }
    return changed ? this.evaluate() : [];
  }

  private getCurrentValue(id: ChallengeId): number {
    switch (id) {
      case 'wallruns_run':
        return this.runStats.wallRuns;
      case 'combo_x4':
        return this.runStats.maxComboMultiplier;
      case 'shards_no_focus':
        return this.runStats.shardsWithoutFocus;
      case 'vaults_run':
        return this.runStats.vaults;
      case 'billboard_slides':
        return this.runStats.billboardSlides;
      case 'carve_turns':
        return this.runStats.turns;
      case 'near_misses':
        return this.runStats.nearMisses;
      case 'distance_450':
        return this.runStats.distance;
      case 'reach_industrial':
        return this.runStats.reachedIndustrial ? 1 : 0;
      case 'double_dashes':
        return this.runStats.dashes;
    }
  }

  private evaluate(): ChallengeDefinition[] {
    const newlyCompleted: ChallengeDefinition[] = [];
    for (const ch of this.activeSet) {
      if (this.completedIds.has(ch.id)) continue;
      if (ch.id === 'shards_no_focus' && this.runStats.usedFocus) continue;
      if (this.getCurrentValue(ch.id) >= ch.target) {
        this.completedIds.add(ch.id);
        this.completedThisRun.add(ch.id);
        newlyCompleted.push(ch);
      }
    }
    return newlyCompleted;
  }

  public getViews(lang: Lang): ChallengeProgressView[] {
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
        failedForRun: !done && ch.id === 'shards_no_focus' && this.runStats.usedFocus,
      };
    });
  }
}
