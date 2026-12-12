import type { Lang } from './i18n';
import type { OutfitId } from './world/outfits';
import type { DistrictId } from './world/districts';

export type GameScreen = 'title' | 'playing' | 'falling' | 'gameover';

export type WeatherPhase = 'drizzle' | 'steady' | 'downpour' | 'clearing';

export type RunnerAction =
  | 'idle'
  | 'run'
  | 'jump'
  | 'glide'
  | 'double_dash'
  | 'slide'
  | 'wallrun_left'
  | 'wallrun_right'
  | 'fall';

export interface PlayerSnapshot {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  speed: number;
  action: RunnerAction;
  grounded: boolean;
  gliding: boolean;
  dashReady: boolean;
  onWetZone: boolean;
}

export type TurnOptions = 'none' | 'left' | 'right' | 'both';

export interface GameStateSnapshot {
  screen: GameScreen;
  lang: Lang;
  outfit: OutfitId;
  district: DistrictId;
  weatherPhase: WeatherPhase;
  rainIntensity: number;
  lightningFlash: number;
  score: number;        // Distance in meters
  bestDistance: number;
  bestShards: number;
  newRecord: boolean;
  shards: number;
  combo: number;
  comboMultiplier: number;
  wingOrbs: number;
  glideTimer: number;
  airBoostCharges: number;
  momentum: number;     // 0..100
  dashReady: boolean;
  focusActive: boolean;
  focusTimer: number;
  focusCooldown: number;
  magnetActive: boolean;
  magnetTimer: number;
  magnetCooldown: number;
  timeScale: number;
  heading: number;      // 0: -Z, 1: +X, 2: +Z, 3: -X
  yaw: number;
  turnOptions: TurnOptions;
  cameraFov: number;
  cameraRoll: number;
  cameraShake: number;
  speedLinesIntensity: number;
  chromaPulse: number;
  nearMisses: number;
  challengesCompleted: number;
  leaderboardCount: number;
  leaderboardOpen: boolean;
  lives: number;
  failReason: string;
  player: PlayerSnapshot;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  startRun(): void;
  restart(): void;
  pause(): void;
  resume(): void;
  setLanguage(lang: Lang): void;
  setOutfit(outfit: OutfitId): void;
  setDistrict(district: DistrictId): void;
  triggerLightning(): void;
  setRainIntensity(intensity: number): void;
  activateFocus(): boolean;
  toggleFocus(): boolean;
  activateMagnet(): boolean;
  triggerTurn(dir: 'left' | 'right'): boolean;
  grantWingOrb(): void;
  openLeaderboard(): void;
  closeLeaderboard(): void;
  rotateChallenges(): void;
  triggerNearMiss(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T>;
        set(key: string, value: unknown): Promise<void>;
        delete(key: string): Promise<void>;
        onAutoSave?: (
          cb: () => Record<string, unknown>,
          opts?: { intervalMs?: number }
        ) => () => void;
      };
      gamepad?: {
        setControls?: (config: unknown) => void;
        hide?: () => void;
      };
    };
  }
}
