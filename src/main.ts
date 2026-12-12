import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import type { GameScreen, GameStateSnapshot, RunnerAction, TurnOptions, WeatherPhase } from './types';
import { TRANSLATIONS, type CalloutKey, type FailReasonKey, type Lang } from './i18n';
import {
  isCoarsePointer,
  loadChallengesSync,
  loadLeaderboardSync,
  loadRecords,
  loadSavedLangSync,
  loadSavedOutfitSync,
  loadSavedPlayerNameSync,
  pulseHaptic,
  registerAutoSave,
  saveChallengesSync,
  saveLangSync,
  saveLeaderboardSync,
  saveOutfitSync,
  savePlayerNameSync,
  saveRecords,
  type PersistedRecords,
} from './platform';
import { AudioManager } from './systems/audio';
import {
  getTodayDateKey,
  MidnightChallengeManager,
  type ChallengeDefinition,
} from './systems/challenges';
import { InputController } from './systems/input';
import {
  qualifiesForLeaderboard,
  sanitizeArcadeHandle,
  upsertLeaderboardRun,
  type LeaderboardEntry,
} from './systems/leaderboard';
import { NightAtmosphere, type AtmosphereStepResult } from './world/atmosphere';
import { LivingCityStreet } from './world/cityStreet';
import { DISTRICTS, getDistrictForDistance, type DistrictId } from './world/districts';
import { isValidOutfitId, OUTFITS, type OutfitId } from './world/outfits';
import { getDirBasis, RooftopManager, type RooftopSegment, type WallRunPanel } from './world/rooftops';
import { AnimeRunner } from './world/runner';

const BASE_SPEED = 15.5;
const MAX_SPEED = 27.5;
const GRAVITY = -30.5;
const JUMP_VELOCITY = 12.6;
const DOUBLE_DASH_VY = 10.6;
const DOUBLE_DASH_BOOST = 7.5;
const DASH_COST_MOMENTUM = 22;
const COMBO_WINDOW = 4.2;

// Toggleable Focus Mode (Q key): drains star energy gradually while active, toggle off anytime to save remaining energy
const FOCUS_MIN_ACTIVATE = 2;
const FOCUS_DRAIN_PER_SEC = 15;
const FOCUS_TIME_SCALE = 0.42;

const MAGNET_COST = 20;
const MAGNET_DURATION = 5.5;
const MAGNET_COOLDOWN = 6.0;

// Collectible Wing Orb (Kanat Küresi): extends air-time via low-gravity gliding + extra air-boost charges
const GLIDE_ORB_DURATION = 8.5;
const GLIDE_MAX_DURATION = 14.0;
const AIR_BOOST_MAX_CHARGES = 3;

class NeonRooftopGame {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly moonLight: THREE.DirectionalLight;
  private readonly neonFill: THREE.DirectionalLight;
  private readonly tmpColor = new THREE.Color();

  private readonly timer = new THREE.Timer();
  private readonly audio: AudioManager;
  private readonly input: InputController;

  private atmosphere!: NightAtmosphere;
  private cityStreet!: LivingCityStreet;
  private rooftops!: RooftopManager;
  private runner!: AnimeRunner;

  // Spark particle pool for shard pickups, corner carves & wet splashes
  private readonly sparkPool: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number; maxLife: number }[] = [];

  // Localization, outfit & district state
  private lang: Lang = loadSavedLangSync();
  private outfit: OutfitId = loadSavedOutfitSync();
  private currentDistrict: DistrictId = 'downtown';
  private districtManualOverride = false;
  private districtBannerTimer = 0;
  private rainIntensity = 0.42;
  private weatherPhase: WeatherPhase = 'drizzle';
  private lightningFlash = 0;
  private lastCalloutKey: CalloutKey | null = null;
  private lastCalloutSuffix = '';
  private failReasonKey: FailReasonKey | null = null;

  // Simulation state
  private screen: GameScreen = 'title';
  private paused = false;
  private elapsed = 0;
  private simTime = 0;
  private runTime = 0;

  private px = 0;
  private py = 0;
  private pz = 0;
  private vx = 0; // lateral velocity along current heading's right axis
  private vy = 0;
  private speed = BASE_SPEED;
  private grounded = true;
  private currentSeg: RooftopSegment | null = null;
  private action: RunnerAction = 'idle';

  // Dynamic 90-degree heading & skate-style carving state
  private dirIndex = 0; // 0: -Z, 1: +X, 2: +Z, 3: -X
  private targetYaw = 0;
  private currentYaw = 0;
  private carveLean = 0;
  private cameraRoll = 0;
  private activeTurnOptions: TurnOptions = 'none';
  private activeTurnSeg: RooftopSegment | null = null;
  private distanceFloat = 0;

  private slideTimer = 0;
  private slideBufferTimer = 0;
  private dashTimer = 0;
  private wetBoostTimer = 0;
  private wetDriftDir = 0;
  private coyoteTimer = 0;
  private usedDoubleDash = false;
  private wallRunSide: 'left' | 'right' | null = null;
  private wallDetachCooldown = 0;

  // Wing Orb flight-extension state
  private glideTimer = 0;
  private airBoostCharges = 0;
  private wingOrbsCollected = 0;
  private isGliding = false;

  // Parkour skills (Q: Toggleable Odak Modu, E: Yıldız Mıknatısı)
  private focusActive = false;
  private magnetTimer = 0;
  private magnetCooldown = 0;
  private timeScale = 1.0;

  // Parkour style combo multiplier
  private parkourCombo = 0;
  private comboMultiplier = 1;
  private comboTimer = 0;

  // Personal Best milestone tracking
  private runStartBestDistance = 0;
  private runStartBestShards = 0;
  private recordGateSpawned = false;
  private recordBeatenThisRun = false;

  private distance = 0;
  private shards = 0;
  private shardCombo = 0;
  private shardComboTimer = 0;
  private momentum = 50; // Start with enough star energy to try dash/focus/magnet early
  private failReason = '';
  private fallSlowMoTimer = 0;
  private fallFromImpact = false;
  private cameraShake = 0;
  private cameraFovPunch = 0;
  private cameraDipY = 0;
  private speedLinesIntensity = 0;
  private chromaPulse = 0;
  private nearMissObstacles = new WeakSet<object>();
  private nearMissCount = 0;
  private maxComboThisRun = 1;

  // Midnight Challenges & Arcade Leaderboard state
  private readonly challenges = new MidnightChallengeManager(loadChallengesSync());
  private challengeToastTimer = 0;
  private challengeToastQueue: ChallengeDefinition[] = [];
  private lastChallengesSignature = '';

  private leaderboard: LeaderboardEntry[] = loadLeaderboardSync();
  private playerName = loadSavedPlayerNameSync();
  private leaderboardOpen = false;
  private lastRunEntryId: string | null = null;
  private pendingRunRank = -1;

  private records: PersistedRecords = {
    bestDistance: 0,
    bestShards: 0,
    totalShards: 0,
    muted: false,
    lang: this.lang,
    outfit: this.outfit,
    playerName: this.playerName,
    challenges: this.challenges.serialize(),
    leaderboard: this.leaderboard,
  };
  private calloutTimer = 0;
  private rafId = 0;
  private assetsReady = false;

  // DOM references
  private readonly lightningOverlayEl = document.getElementById('lightning-overlay')!;
  private readonly speedLinesOverlayEl = document.getElementById('speed-lines-overlay')!;
  private readonly chromaEdgeOverlayEl = document.getElementById('chroma-edge-overlay')!;
  private readonly focusVignetteEl = document.getElementById('focus-vignette')!;
  private readonly titleOverlay = document.getElementById('title-overlay')!;
  private readonly titleKickerEl = document.getElementById('title-kicker')!;
  private readonly titleMainEl = document.getElementById('title-main')!;
  private readonly titleLbBtn = document.getElementById('title-leaderboard-btn') as HTMLButtonElement;
  private readonly titleLbLabelEl = document.getElementById('title-lb-label')!;
  private readonly titleChallengesCardEl = document.getElementById('title-challenges-card')!;
  private readonly titleChallengesTitleEl = document.getElementById('title-challenges-title')!;
  private readonly challengesRefreshBtn = document.getElementById('challenges-refresh-btn') as HTMLButtonElement;
  private readonly titleChallengesListEl = document.getElementById('title-challenges-list')!;
  private readonly monologueTextEl = document.getElementById('monologue-text')!;
  private readonly outfitLabelEl = document.getElementById('outfit-label')!;
  private readonly outfitChips = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.outfit-chip')
  );
  private readonly startBtn = document.getElementById('start-btn') as HTMLButtonElement;
  private readonly titleControlsNote = document.getElementById('title-controls-note')!;
  private readonly langBtnTitle = document.getElementById('lang-btn-title') as HTMLButtonElement;
  private readonly langBtnHud = document.getElementById('lang-btn-hud') as HTMLButtonElement;
  private readonly langBtnGo = document.getElementById('lang-btn-go') as HTMLButtonElement;
  private readonly hudEl = document.getElementById('hud')!;
  private readonly hudDistLabelEl = document.getElementById('hud-distance-label')!;
  private readonly hudDistEl = document.getElementById('hud-distance')!;
  private readonly hudBestLabelEl = document.getElementById('hud-best-label')!;
  private readonly hudBestEl = document.getElementById('hud-best')!;
  private readonly hudComboPillEl = document.getElementById('hud-combo-pill')!;
  private readonly hudComboLabelEl = document.getElementById('hud-combo-label')!;
  private readonly hudComboValEl = document.getElementById('hud-combo-value')!;
  private readonly hudComboBarEl = document.getElementById('hud-combo-bar')!;
  private readonly hudFlightPillEl = document.getElementById('hud-flight-pill')!;
  private readonly hudFlightLabelEl = document.getElementById('hud-flight-label')!;
  private readonly hudFlightValEl = document.getElementById('hud-flight-value')!;
  private readonly hudFlightBarEl = document.getElementById('hud-flight-bar')!;
  private readonly hudShardsLabelEl = document.getElementById('hud-shards-label')!;
  private readonly hudShardsEl = document.getElementById('hud-shards')!;
  private readonly hudChallengesHeaderEl = document.getElementById('hud-challenges-header')!;
  private readonly hudChallengesRowsEl = document.getElementById('hud-challenges-rows')!;
  private readonly challengeToastEl = document.getElementById('challenge-toast')!;
  private readonly challengeToastTagEl = document.getElementById('challenge-toast-tag')!;
  private readonly challengeToastNameEl = document.getElementById('challenge-toast-name')!;
  private readonly challengeToastRewardEl = document.getElementById('challenge-toast-reward')!;
  private readonly pauseBtn = document.getElementById('pause-btn') as HTMLButtonElement;
  private readonly muteBtn = document.getElementById('mute-btn') as HTMLButtonElement;
  private readonly pauseOverlay = document.getElementById('pause-overlay')!;
  private readonly pauseTitleEl = document.getElementById('pause-title')!;
  private readonly pauseChallengesTitleEl = document.getElementById('pause-challenges-title')!;
  private readonly pauseChallengesListEl = document.getElementById('pause-challenges-list')!;
  private readonly resumeBtn = document.getElementById('resume-btn') as HTMLButtonElement;
  private readonly pauseRestartBtn = document.getElementById('pause-restart-btn') as HTMLButtonElement;
  private readonly districtBannerEl = document.getElementById('district-banner')!;
  private readonly districtZoneTagEl = document.getElementById('district-zone-tag')!;
  private readonly districtZoneNameEl = document.getElementById('district-zone-name')!;
  private readonly calloutEl = document.getElementById('callout-banner')!;
  private readonly turnIndicatorEl = document.getElementById('turn-indicator')!;
  private readonly controlsHintEl = document.getElementById('controls-hint')!;
  private readonly momentumTitleEl = document.getElementById('momentum-title')!;
  private readonly momentumFillEl = document.getElementById('momentum-fill')!;
  private readonly dashStatusEl = document.getElementById('dash-status')!;
  private readonly skillFocusBtn = document.getElementById('skill-focus-btn') as HTMLButtonElement;
  private readonly skillFocusName = document.getElementById('skill-focus-name')!;
  private readonly skillFocusMeta = document.getElementById('skill-focus-meta')!;
  private readonly skillFocusBar = document.getElementById('skill-focus-bar')!;
  private readonly skillMagnetBtn = document.getElementById('skill-magnet-btn') as HTMLButtonElement;
  private readonly skillMagnetName = document.getElementById('skill-magnet-name')!;
  private readonly skillMagnetMeta = document.getElementById('skill-magnet-meta')!;
  private readonly skillMagnetBar = document.getElementById('skill-magnet-bar')!;
  private readonly gameoverOverlay = document.getElementById('gameover-overlay')!;
  private readonly goNewRecordEl = document.getElementById('go-new-record')!;
  private readonly goTitleEl = document.getElementById('gameover-title')!;
  private readonly goReasonEl = document.getElementById('gameover-reason')!;
  private readonly goDistLabelEl = document.getElementById('go-distance-label')!;
  private readonly goDistEl = document.getElementById('go-distance')!;
  private readonly goBestLabelEl = document.getElementById('go-best-label')!;
  private readonly goBestEl = document.getElementById('go-best')!;
  private readonly goShardsLabelEl = document.getElementById('go-shards-label')!;
  private readonly goShardsEl = document.getElementById('go-shards')!;
  private readonly goComparisonEl = document.getElementById('go-comparison')!;
  private readonly goLbEntryEl = document.getElementById('go-lb-entry')!;
  private readonly goLbPromptEl = document.getElementById('go-lb-prompt')!;
  private readonly goLbNameInput = document.getElementById('go-lb-name') as HTMLInputElement;
  private readonly goLbSaveBtn = document.getElementById('go-lb-save-btn') as HTMLButtonElement;
  private readonly goLbSavedEl = document.getElementById('go-lb-saved')!;
  private readonly goLbBtn = document.getElementById('go-leaderboard-btn') as HTMLButtonElement;
  private readonly goLbLabelEl = document.getElementById('go-lb-label')!;
  private readonly retryBtn = document.getElementById('retry-btn') as HTMLButtonElement;
  private readonly leaderboardOverlay = document.getElementById('leaderboard-overlay')!;
  private readonly lbModalTitleEl = document.getElementById('lb-modal-title')!;
  private readonly lbModalSubtitleEl = document.getElementById('lb-modal-subtitle')!;
  private readonly lbColRankEl = document.getElementById('lb-col-rank')!;
  private readonly lbColRunnerEl = document.getElementById('lb-col-runner')!;
  private readonly lbColDistEl = document.getElementById('lb-col-dist')!;
  private readonly lbColShardsEl = document.getElementById('lb-col-shards')!;
  private readonly lbColComboEl = document.getElementById('lb-col-combo')!;
  private readonly lbTbodyEl = document.getElementById('lb-tbody')!;
  private readonly lbCloseXBtn = document.getElementById('lb-close-x') as HTMLButtonElement;
  private readonly lbCloseBtn = document.getElementById('lb-close-btn') as HTMLButtonElement;

  private readonly stateSnapshot: GameStateSnapshot;

  constructor() {
    this.canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      62,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      440
    );

    // Post-processing pipeline (RenderPass -> UnrealBloomPass -> OutputPass)
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.48,
      0.42,
      0.72
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Night-time physical lighting: strong hemisphere fill + cool moonlight shadow caster
    this.hemiLight = new THREE.HemisphereLight(0x88bcff, 0x162447, 1.55);
    this.scene.add(this.hemiLight);

    this.moonLight = new THREE.DirectionalLight(0xcfe8ff, 2.8);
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
    this.moonLight.shadow.bias = -0.0005;
    this.scene.add(this.moonLight);
    this.scene.add(this.moonLight.target);

    // Subtle city-glow rim light (tints smoothly per city district!)
    this.neonFill = new THREE.DirectionalLight(0xff52b8, 0.75);
    this.neonFill.position.set(-18, 6, 10);
    this.scene.add(this.neonFill);

    this.audio = new AudioManager(false);
    this.input = new InputController(
      this.canvas,
      () => this.audio.unlock(),
      (isTouch) => {
        document.body.classList.toggle('touch-mode', isTouch);
        this.applyLanguage();
      }
    );
    document.body.classList.toggle('touch-mode', this.input.isTouchMode());

    this.stateSnapshot = {
      screen: 'title',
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
      turnOptions: 'none',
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
      failReason: '',
      player: {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        speed: BASE_SPEED,
        action: 'idle',
        grounded: true,
        gliding: false,
        dashReady: true,
        onWetZone: false,
      },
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

  private addCameraPunch(shake: number, fovPunch: number, chroma = 0, dipY = 0): void {
    const scale = this.focusActive ? 0.65 : 1.0;
    this.cameraShake = Math.min(0.45, Math.max(this.cameraShake, shake * scale));
    this.cameraFovPunch = THREE.MathUtils.clamp(
      this.cameraFovPunch + fovPunch * scale,
      -4.5,
      10.5
    );
    this.chromaPulse = Math.min(1.0, Math.max(this.chromaPulse, chroma * scale));
    if (dipY !== 0) {
      this.cameraDipY = THREE.MathUtils.clamp(this.cameraDipY + dipY * scale, -0.55, 0.3);
    }
  }

  private resetCameraFx(): void {
    this.cameraShake = 0;
    this.cameraFovPunch = 0;
    this.cameraDipY = 0;
    this.speedLinesIntensity = 0;
    this.chromaPulse = 0;
    this.speedLinesOverlayEl.style.opacity = '0';
    this.chromaEdgeOverlayEl.style.opacity = '0';
  }

  public triggerNearMiss(): void {
    if (this.screen !== 'playing') return;
    this.nearMissCount++;
    this.momentum = Math.min(100, this.momentum + 6);
    this.audio.playNearMiss();
    this.addCameraPunch(0.12, 4.4, 0.44);
    this.spawnSparks(this.px, this.py + 0.9, this.pz, 10, 0xff62d6);
    this.registerParkourMove('near_miss');
    this.handleChallengeProgress(this.challenges.recordNearMiss());
    pulseHaptic(14);
  }

  public rotateChallenges(): void {
    this.challenges.rotateSet();
    this.records.challenges = this.challenges.serialize();
    saveChallengesSync(this.records.challenges);
    saveRecords(this.records);
    this.renderChallengesUi(true);
    this.syncStateSnapshot();
  }

  private handleChallengeProgress(completed: ChallengeDefinition[]): void {
    if (completed.length > 0) {
      for (const ch of completed) {
        this.shards += ch.rewardShards;
        this.momentum = Math.min(100, this.momentum + 12);
        this.challengeToastQueue.push(ch);
      }
      this.audio.playChallengeComplete();
      this.addCameraPunch(0.1, 3.6, 0.48);
      this.spawnSparks(this.px, this.py + 1.2, this.pz, 16, 0xffd866);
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

  private showNextChallengeToast(): void {
    const next = this.challengeToastQueue.shift();
    if (!next) {
      this.challengeToastEl.classList.remove('show');
      return;
    }
    const tr = TRANSLATIONS[this.lang];
    this.challengeToastTagEl.textContent = tr.challengesToastTag;
    this.challengeToastNameEl.textContent = next.title[this.lang];
    this.challengeToastRewardEl.textContent = tr.challengesReward(next.rewardShards);
    this.challengeToastEl.classList.add('show');
    this.challengeToastTimer = 3.2;
  }

  private renderChallengesUi(force = false): void {
    const views = this.challenges.getViews(this.lang);
    const sig = `${this.lang}|${views.map((v) => `${v.id}:${v.current}:${v.completed}:${v.failedForRun}`).join(',')}`;
    if (!force && sig === this.lastChallengesSignature) return;
    this.lastChallengesSignature = sig;

    const tr = TRANSLATIONS[this.lang];
    const cardHtml = views
      .map((v) => {
        const pct = Math.min(100, Math.round((v.current / Math.max(1, v.target)) * 100));
        const cls = v.completed ? 'challenge-item done' : v.failedForRun ? 'challenge-item failed' : 'challenge-item';
        const statusText = v.completed
          ? `✓ ${tr.challengesCompletedTag}`
          : v.failedForRun
            ? tr.challengesFocusUsedTag
            : `${v.current}/${v.target}`;
        return `<div class="${cls}">
          <div class="challenge-item-top">
            <span class="challenge-item-title">${v.title}</span>
            <span class="challenge-item-reward">+${v.rewardShards} ★</span>
          </div>
          <div class="challenge-item-meta">
            <div class="challenge-bar-track"><div class="challenge-bar-fill" style="width:${pct}%"></div></div>
            <span class="challenge-count">${statusText}</span>
          </div>
        </div>`;
      })
      .join('');

    this.titleChallengesListEl.innerHTML = cardHtml;
    this.pauseChallengesListEl.innerHTML = cardHtml;

    const miniHtml = views
      .map((v) => {
        const cls = v.completed ? 'hud-ch-row done' : v.failedForRun ? 'hud-ch-row failed' : 'hud-ch-row';
        const val = v.completed ? '✓' : v.failedForRun ? '✕' : `${v.current}/${v.target}`;
        return `<div class="${cls}"><span>${v.short}</span><span class="hud-ch-val">${val}</span></div>`;
      })
      .join('');
    this.hudChallengesRowsEl.innerHTML = miniHtml;
  }

  public openLeaderboard(): void {
    this.leaderboardOpen = true;
    this.renderLeaderboardUi();
    this.leaderboardOverlay.classList.add('visible');
    this.syncStateSnapshot();
  }

  public closeLeaderboard(): void {
    if (!this.leaderboardOpen) return;
    this.leaderboardOpen = false;
    this.leaderboardOverlay.classList.remove('visible');
    this.syncStateSnapshot();
  }

  private savePendingLeaderboardName(): void {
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
      date: getTodayDateKey(),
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

  private renderLeaderboardUi(): void {
    const tr = TRANSLATIONS[this.lang];
    const rows = this.leaderboard
      .map((entry, idx) => {
        const rank = idx + 1;
        const rankCls = rank === 1 ? 'lb-rank top1' : rank === 2 ? 'lb-rank top2' : rank === 3 ? 'lb-rank top3' : 'lb-rank';
        const isRecent = this.lastRunEntryId !== null && entry.id === this.lastRunEntryId;
        const rowCls = isRecent ? 'is-recent' : entry.isPlayer ? 'is-player' : '';
        const outfitCfg = OUTFITS[entry.outfit] ?? OUTFITS.classic;
        const youTag = entry.isPlayer ? `<span class="lb-you-tag">${tr.leaderboardYouTag}</span>` : '';
        const safeName = entry.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
          <td class="num lb-shards">★ ${entry.shards}</td>
          <td class="num lb-combo">×${entry.maxCombo}</td>
        </tr>`;
      })
      .join('');
    this.lbTbodyEl.innerHTML = rows;
  }

  public setOutfit(nextOutfit: OutfitId): void {
    if (!isValidOutfitId(nextOutfit)) return;
    this.outfit = nextOutfit;
    this.records.outfit = nextOutfit;
    saveOutfitSync(nextOutfit);
    saveRecords(this.records);
    if (this.runner) {
      this.runner.setOutfit(nextOutfit, this.screen === 'title');
    }
    this.updateOutfitChipsUi();
    this.syncStateSnapshot();
  }

  private updateOutfitChipsUi(): void {
    for (const chip of this.outfitChips) {
      const id = chip.dataset.outfit;
      chip.classList.toggle('selected', id === this.outfit);
      chip.setAttribute('aria-pressed', id === this.outfit ? 'true' : 'false');
    }
  }

  public setDistrict(nextDistrict: DistrictId, showBanner = true, manual = false): void {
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
    if (showBanner && this.screen === 'playing') {
      this.showDistrictBanner(nextDistrict);
      this.audio.playDistrictShift();
    }
    this.syncStateSnapshot();
  }

  private showDistrictBanner(districtId: DistrictId): void {
    const theme = DISTRICTS[districtId];
    const tr = TRANSLATIONS[this.lang];
    this.districtBannerEl.style.setProperty('--zone-accent', theme.hudAccent);
    this.districtZoneTagEl.textContent = tr.districtZonePrefix(theme.index + 1);
    this.districtZoneNameEl.textContent = tr.districtNames[districtId];
    this.districtBannerEl.classList.add('show');
    this.districtBannerTimer = 3.2;
  }

  private applyAtmosphereFeedback(atmo: AtmosphereStepResult, dt: number): void {
    this.rainIntensity = atmo.rainIntensity;
    this.weatherPhase = atmo.weatherPhase;
    this.lightningFlash = atmo.lightningFlash;

    this.rooftops.setRainWetness(atmo.rainIntensity);
    this.audio.setRainIntensity(atmo.rainIntensity);
    if (atmo.thunderDelay !== null) {
      this.audio.playThunder(atmo.thunderDelay, atmo.thunderStrength);
      if (this.screen === 'playing') {
        this.addCameraPunch(0.11 * atmo.thunderStrength, 1.5, 0.28);
      }
    }

    // Boost ambient & moonlight sharply during lightning flashes
    const flash = atmo.lightningFlash;
    this.hemiLight.intensity = 1.55 + flash * 2.4;
    this.moonLight.intensity = 2.8 + flash * 3.8;
    this.lightningOverlayEl.style.opacity = flash > 0.02 ? (flash * 0.36).toFixed(3) : '0';

    // Smoothly tint rim neon fill light toward current district
    const theme = DISTRICTS[this.currentDistrict];
    this.neonFill.color.lerp(this.tmpColor.setHex(theme.neonFillColor), Math.min(1, dt * 1.6));
    this.neonFill.intensity = THREE.MathUtils.lerp(
      this.neonFill.intensity,
      theme.neonFillIntensity,
      Math.min(1, dt * 1.6)
    );
  }

  public setLanguage(nextLang: Lang): void {
    const normalized: Lang = nextLang === 'en' ? 'en' : 'tr';
    if (this.lang === normalized) return;
    this.lang = normalized;
    this.records.lang = normalized;
    saveLangSync(normalized);
    saveRecords(this.records);
    this.applyLanguage();
    this.syncStateSnapshot();
  }

  public toggleLanguage(): void {
    this.setLanguage(this.lang === 'tr' ? 'en' : 'tr');
  }

  private isTouchUi(): boolean {
    return this.input.isTouchMode() || isCoarsePointer();
  }

  private getPortraitFactor(): number {
    const aspect = this.camera.aspect || 1;
    if (aspect >= 1) return 0;
    return THREE.MathUtils.clamp((1.0 - aspect) / 0.56, 0, 1);
  }

  private setPaused(nextPaused: boolean): void {
    if (this.screen !== 'playing') {
      this.paused = false;
      this.pauseOverlay.classList.remove('visible');
      return;
    }
    this.paused = nextPaused;
    this.pauseOverlay.classList.toggle('visible', nextPaused);
    this.pauseBtn.textContent = nextPaused ? '▶' : '⏸';
    if (nextPaused) {
      this.renderChallengesUi(true);
    } else {
      this.timer.reset();
      this.input.clearQueued();
    }
  }

  private applyLanguage(): void {
    const tr = TRANSLATIONS[this.lang];
    document.documentElement.lang = this.lang;
    document.title = tr.docTitle;

    // Update all 3 TR/EN toggle buttons cleanly
    const btnMarkup =
      this.lang === 'tr'
        ? '<span class="lang-active">TR</span><span class="lang-dim">/</span><span class="lang-dim">EN</span>'
        : '<span class="lang-dim">TR</span><span class="lang-dim">/</span><span class="lang-active">EN</span>';
    for (const btn of [this.langBtnTitle, this.langBtnHud, this.langBtnGo]) {
      btn.innerHTML = btnMarkup;
      btn.setAttribute('aria-label', tr.langAria);
      btn.title = tr.langTitle;
    }

    // Title screen
    this.titleKickerEl.textContent = tr.kicker;
    this.titleMainEl.textContent = tr.titleMain;
    this.monologueTextEl.textContent = tr.monologue;
    this.outfitLabelEl.textContent = tr.outfitLabel;
    for (const chip of this.outfitChips) {
      const id = chip.dataset.outfit;
      if (isValidOutfitId(id)) {
        const nameEl = chip.querySelector('.outfit-chip-name');
        if (nameEl) nameEl.textContent = tr.outfitShort[id];
        chip.title = tr.outfitNames[id];
        chip.setAttribute('aria-label', tr.outfitNames[id]);
      }
    }
    this.startBtn.textContent = tr.startBtn;
    const touchUi = this.isTouchUi();
    document.body.classList.toggle('touch-mode', touchUi);
    this.titleControlsNote.textContent = touchUi ? tr.titleControlsTouch : tr.titleControlsDesktop;
    this.controlsHintEl.textContent = touchUi ? tr.hudControlsTouch : tr.hudControlsDesktop;

    // Update active district banner text if visible
    if (this.districtBannerTimer > 0) {
      const theme = DISTRICTS[this.currentDistrict];
      this.districtZoneTagEl.textContent = tr.districtZonePrefix(theme.index + 1);
      this.districtZoneNameEl.textContent = tr.districtNames[this.currentDistrict];
    }

    // HUD static labels
    this.hudDistLabelEl.textContent = tr.hudDistance;
    this.hudBestLabelEl.textContent = tr.hudBest;
    this.hudComboLabelEl.textContent = tr.hudCombo;
    this.hudFlightLabelEl.textContent = tr.hudFlight;
    this.hudShardsLabelEl.textContent = tr.hudShards;
    this.pauseBtn.setAttribute('aria-label', tr.pauseAria);
    this.pauseBtn.title = tr.pauseTitle;
    this.pauseTitleEl.textContent = tr.pauseOverlayTitle;
    this.resumeBtn.textContent = tr.resumeBtn;
    this.pauseRestartBtn.textContent = tr.restartBtn;
    this.muteBtn.setAttribute('aria-label', tr.muteAria);
    this.muteBtn.title = tr.muteTitle;
    this.skillFocusName.textContent = tr.skillFocusName;
    this.skillFocusBtn.title = tr.skillFocusTitle;
    this.skillMagnetName.textContent = tr.skillMagnetName;
    this.skillMagnetBtn.title = tr.skillMagnetTitle;
    this.momentumTitleEl.textContent = tr.energyTitle;

    // Active turn prompt if currently visible
    if (this.activeTurnOptions === 'left') {
      this.turnIndicatorEl.textContent = touchUi ? tr.turnLeftTouch : tr.turnLeft;
    } else if (this.activeTurnOptions === 'right') {
      this.turnIndicatorEl.textContent = touchUi ? tr.turnRightTouch : tr.turnRight;
    } else if (this.activeTurnOptions === 'both') {
      this.turnIndicatorEl.textContent = touchUi ? tr.turnBothTouch : tr.turnBoth;
    }

    // Active callout if currently visible
    if (this.calloutTimer > 0 && this.lastCalloutKey) {
      this.calloutEl.textContent = `${tr.callouts[this.lastCalloutKey]}${this.lastCalloutSuffix}`;
    }

    // In-world Personal Best gate label
    if (this.rooftops && this.recordGateSpawned && this.runStartBestDistance > 0) {
      const label = this.recordBeatenThisRun
        ? tr.newRecordBadge.replace(/★/g, '').trim()
        : tr.recordGateLabel(this.runStartBestDistance);
      this.rooftops.updateRecordGateLabel(label);
    }

    // Game over labels & active reason/comparison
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

    // Midnight Challenges & Leaderboard localization
    this.titleLbLabelEl.textContent = tr.leaderboardBtn;
    this.goLbLabelEl.textContent = tr.leaderboardBtn;
    this.titleChallengesTitleEl.textContent = `☽ ${tr.challengesTitle}`;
    this.pauseChallengesTitleEl.textContent = `☽ ${tr.challengesTitle}`;
    this.challengesRefreshBtn.title = tr.challengesRefreshTitle;
    this.challengesRefreshBtn.setAttribute('aria-label', tr.challengesRefreshTitle);
    this.hudChallengesHeaderEl.textContent = `☽ ${tr.challengesHudHeader}`;
    this.challengeToastTagEl.textContent = tr.challengesToastTag;

    this.lbModalTitleEl.textContent = `🏆 ${tr.leaderboardTitle}`;
    this.lbModalSubtitleEl.textContent = tr.leaderboardSubtitle;
    this.lbColRankEl.textContent = tr.leaderboardColRank;
    this.lbColRunnerEl.textContent = tr.leaderboardColRunner;
    this.lbColDistEl.textContent = tr.leaderboardColDist;
    this.lbColShardsEl.textContent = tr.leaderboardColShards;
    this.lbColComboEl.textContent = tr.leaderboardColCombo;
    this.lbCloseBtn.textContent = tr.leaderboardCloseBtn;
    this.lbCloseXBtn.setAttribute('aria-label', tr.leaderboardCloseBtn);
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

  private initSparkPool(): void {
    const geo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 42; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x7ef2ff : 0xffffff,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.sparkPool.push({
        mesh,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.45,
      });
    }
  }

  private spawnSparks(x: number, y: number, z: number, count: number, colorHex: number): void {
    let spawned = 0;
    for (const sp of this.sparkPool) {
      if (sp.life <= 0) {
        sp.mesh.position.set(x, y, z);
        sp.vel.set(
          (Math.random() - 0.5) * 6.5,
          1.5 + Math.random() * 5.0,
          (Math.random() - 0.5) * 6.5
        );
        sp.life = 0.35 + Math.random() * 0.25;
        sp.maxLife = sp.life;
        (sp.mesh.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
        (sp.mesh.material as THREE.MeshBasicMaterial).opacity = 1;
        sp.mesh.visible = true;
        spawned++;
        if (spawned >= count) break;
      }
    }
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.handleResize(), 80);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.screen === 'playing' && !this.paused) {
        this.setPaused(true);
      }
    });
    // Ensure iOS Safari unlocks WebAudio on first touch anywhere
    window.addEventListener('pointerdown', () => this.audio.unlock(), { once: true, passive: true });

    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.paused = true;
    });
    this.canvas.addEventListener('webglcontextrestored', () => {
      this.paused = false;
    });

    const onLangClick = (e: Event) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.toggleLanguage();
    };
    this.langBtnTitle.addEventListener('click', onLangClick);
    this.langBtnHud.addEventListener('click', onLangClick);
    this.langBtnGo.addEventListener('click', onLangClick);

    for (const chip of this.outfitChips) {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = chip.dataset.outfit;
        if (isValidOutfitId(id)) {
          this.audio.unlock();
          this.audio.playClick();
          this.setOutfit(id);
        }
      });
    }

    this.titleChallengesCardEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    this.challengesRefreshBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.rotateChallenges();
    });

    this.titleLbBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.openLeaderboard();
    });

    this.goLbBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.openLeaderboard();
    });

    this.goLbSaveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.savePendingLeaderboardName();
    });

    this.goLbNameInput.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.code === 'Enter') {
        e.preventDefault();
        this.audio.unlock();
        this.audio.playClick();
        this.savePendingLeaderboardName();
        this.goLbNameInput.blur();
      }
    });

    const onCloseLb = (e: Event) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.closeLeaderboard();
    };
    this.lbCloseXBtn.addEventListener('click', onCloseLb);
    this.lbCloseBtn.addEventListener('click', onCloseLb);
    this.leaderboardOverlay.addEventListener('click', (e) => {
      if (e.target === this.leaderboardOverlay) {
        this.audio.unlock();
        this.audio.playClick();
        this.closeLeaderboard();
      }
    });

    this.startBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.startRun();
    });

    this.titleOverlay.addEventListener('click', () => {
      if (this.screen === 'title' && this.assetsReady && !this.leaderboardOpen) {
        this.audio.unlock();
        this.audio.playClick();
        this.startRun();
      }
    });

    this.retryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.startRun();
    });

    this.pauseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.screen !== 'playing') return;
      this.audio.unlock();
      this.audio.playClick();
      this.setPaused(!this.paused);
    });

    this.resumeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.setPaused(false);
    });

    this.pauseRestartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      this.audio.playClick();
      this.setPaused(false);
      this.startRun();
    });

    this.muteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.muteBtn.textContent = muted ? '🔇' : '🔊';
      this.records.muted = muted;
      saveRecords(this.records);
    });

    // Zero-latency touch/pointer trigger on mobile skill buttons (prevents canvas touch bleed)
    let focusPointerTriggered = false;
    this.skillFocusBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      focusPointerTriggered = true;
      if (this.screen === 'playing' && !this.paused) {
        this.audio.unlock();
        this.input.triggerFocus();
      }
    });
    this.skillFocusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (focusPointerTriggered) {
        focusPointerTriggered = false;
        return;
      }
      if (this.screen === 'playing' && !this.paused) {
        this.audio.unlock();
        this.input.triggerFocus();
      }
    });

    let magnetPointerTriggered = false;
    this.skillMagnetBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      magnetPointerTriggered = true;
      if (this.screen === 'playing' && !this.paused) {
        this.audio.unlock();
        this.input.triggerMagnet();
      }
    });
    this.skillMagnetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (magnetPointerTriggered) {
        magnetPointerTriggered = false;
        return;
      }
      if (this.screen === 'playing' && !this.paused) {
        this.audio.unlock();
        this.input.triggerMagnet();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (document.activeElement === this.goLbNameInput) {
        if (e.code === 'Escape') {
          this.goLbNameInput.blur();
        }
        return;
      }
      if (this.leaderboardOpen) {
        if (e.code === 'Escape') {
          e.preventDefault();
          this.closeLeaderboard();
        }
        return;
      }
      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (this.screen === 'playing') {
          e.preventDefault();
          this.setPaused(!this.paused);
        }
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter') {
        if (this.screen === 'title' && this.assetsReady) {
          e.preventDefault();
          this.audio.unlock();
          this.audio.playClick();
          this.startRun();
        } else if (this.screen === 'gameover') {
          e.preventDefault();
          this.audio.unlock();
          this.audio.playClick();
          this.startRun();
        } else if (this.screen === 'playing' && this.paused) {
          e.preventDefault();
          this.setPaused(false);
        }
      }
    });
  }

  private handleResize(): void {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    const portrait = this.getPortraitFactor();
    if (this.screen !== 'playing') {
      this.camera.fov = 62 + portrait * 16;
    }
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }

  private async boot(): Promise<void> {
    this.startBtn.disabled = true;

    loadRecords().then((rec) => {
      this.records = rec;
      this.audio.setMuted(rec.muted);
      this.muteBtn.textContent = rec.muted ? '🔇' : '🔊';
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

    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();

    const loadTex = (url: string) =>
      new Promise<THREE.Texture>((resolve, reject) => {
        texLoader.load(url, resolve, undefined, reject);
      });
    const loadGlb = (url: string) =>
      new Promise<THREE.Group>((resolve, reject) => {
        gltfLoader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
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
      wingOrbModel,
    ] = await Promise.all([
      loadTex('assets/textures/rooftop_wet.png'),
      loadTex('assets/textures/rooftop_wet_normal.png'),
      loadTex('assets/textures/rooftop_wet_roughness.png'),
      loadTex('assets/textures/skyscraper_windows.png'),
      loadGlb('assets/models/runner.glb'),
      loadGlb('assets/models/ac_unit.glb'),
      loadGlb('assets/models/neon_billboard.glb'),
      loadGlb('assets/models/star_shard.glb'),
      loadGlb('assets/models/wing_orb.glb'),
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
      wingOrbTemplate: wingOrbModel,
    });
    this.scene.add(this.rooftops.root);
    this.rooftops.reset();

    this.runner = new AnimeRunner(runnerModel, this.scene, this.outfit);
    this.scene.add(this.runner.group);
    this.resetPlayerToStart();

    this.assetsReady = true;
    this.startBtn.disabled = false;

    this.timer.reset();
    const loop = (now: number) => {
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

  private resetPlayerToStart(): void {
    this.px = 0;
    this.py = 0;
    this.pz = 0;
    this.vx = 0;
    this.vy = 0;
    this.speed = BASE_SPEED;
    this.grounded = true;
    this.currentSeg = this.rooftops.findGroundAt(0, 0);
    this.action = 'idle';

    this.dirIndex = 0;
    this.targetYaw = 0;
    this.currentYaw = 0;
    this.carveLean = 0;
    this.cameraRoll = 0;
    this.activeTurnOptions = 'none';
    this.activeTurnSeg = null;
    this.distanceFloat = 0;
    this.camera.up.set(0, 1, 0);

    this.currentDistrict = 'downtown';
    this.districtManualOverride = false;
    this.districtBannerTimer = 0;
    this.districtBannerEl.classList.remove('show');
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
    this.hudFlightPillEl.classList.remove('active');

    this.focusActive = false;
    this.magnetTimer = 0;
    this.magnetCooldown = 0;
    this.timeScale = 1.0;
    this.focusVignetteEl.classList.remove('active');
    this.turnIndicatorEl.classList.remove('visible', 'right', 'both');
    this.audio.setTimeScale(1.0);

    this.parkourCombo = 0;
    this.comboMultiplier = 1;
    this.comboTimer = 0;
    this.maxComboThisRun = 1;
    this.hudComboPillEl.classList.remove('active');

    this.nearMissObstacles = new WeakSet<object>();
    this.nearMissCount = 0;
    this.resetCameraFx();
    this.challengeToastTimer = 0;
    this.challengeToastQueue = [];
    this.challengeToastEl.classList.remove('show');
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
    this.failReason = '';
    this.failReasonKey = null;
    this.lastCalloutKey = null;
    this.lastCalloutSuffix = '';
    this.fallSlowMoTimer = 0;
    this.fallFromImpact = false;
    this.runTime = 0;

    this.runner.group.position.set(0, 0, 0);
    this.runner.group.rotation.set(0, 0, 0);
    this.runner.resetTrail(this.runner.group.position);
    this.syncStateSnapshot();
  }

  public startRun(): void {
    if (!this.assetsReady) return;
    this.closeLeaderboard();
    this.paused = false;
    this.pauseOverlay.classList.remove('visible');
    this.pauseBtn.textContent = '⏸';
    this.rooftops.reset();
    this.resetPlayerToStart();
    this.screen = 'playing';
    this.action = 'run';
    this.input.clearQueued();

    this.titleOverlay.classList.add('hidden');
    this.gameoverOverlay.classList.remove('visible');
    this.hudEl.classList.add('visible');
    this.controlsHintEl.classList.remove('faded');
    this.showDistrictBanner('downtown');
    this.updateHud();
    this.syncStateSnapshot();
  }

  private registerParkourMove(calloutKey: CalloutKey): void {
    this.parkourCombo++;
    this.comboTimer = COMBO_WINDOW;
    this.comboMultiplier = Math.min(5, 1 + Math.floor(this.parkourCombo / 2));
    if (this.comboMultiplier > this.maxComboThisRun) {
      this.maxComboThisRun = this.comboMultiplier;
    }
    this.momentum = Math.min(100, this.momentum + 2 * this.comboMultiplier);
    const suffix = this.comboMultiplier >= 2 ? ` ×${this.comboMultiplier}` : '';
    this.showCallout(calloutKey, suffix);
    this.handleChallengeProgress(this.challenges.recordComboMultiplier(this.comboMultiplier));
  }

  public grantWingOrb(x = this.px, y = this.py + 1.1, z = this.pz): void {
    this.wingOrbsCollected++;
    this.glideTimer = Math.min(GLIDE_MAX_DURATION, this.glideTimer + GLIDE_ORB_DURATION);
    this.airBoostCharges = Math.min(AIR_BOOST_MAX_CHARGES, this.airBoostCharges + 1);
    this.momentum = Math.min(100, this.momentum + 12);
    this.audio.playWingOrb();
    this.addCameraPunch(0.08, 4.6, 0.36);
    this.spawnSparks(x, y, z, 14, 0xffd866);
    this.spawnSparks(x, y, z, 8, 0x5ef2ff);
    this.registerParkourMove('wing_orb');
    pulseHaptic(18);
    this.updateHud();
    this.syncStateSnapshot();
  }

  /**
   * Toggleable Focus Mode (Q Key):
   * - Pressing Q once activates time-slow (if star energy > 0) and drains energy gradually.
   * - Pressing Q again immediately deactivates Focus Mode, preserving remaining star energy.
   */
  public toggleFocus(): boolean {
    if (this.screen !== 'playing') return false;

    if (this.focusActive) {
      this.focusActive = false;
      this.focusVignetteEl.classList.remove('active');
      this.audio.playFocusEnd();
      this.showCallout('focus_off');
      this.updateHud();
      this.syncStateSnapshot();
      return true;
    }

    if (this.momentum < FOCUS_MIN_ACTIVATE) {
      return false;
    }

    this.focusActive = true;
    this.focusVignetteEl.classList.add('active');
    this.audio.playFocusStart();
    this.addCameraPunch(0.05, -2.5, 0.34);
    this.showCallout('focus_on');
    this.challenges.recordFocusUsed();
    this.renderChallengesUi(false);
    this.spawnSparks(this.px, this.py + 1.0, this.pz, 12, 0x6ef7ff);
    pulseHaptic(18);
    this.updateHud();
    this.syncStateSnapshot();
    return true;
  }

  public activateFocus(): boolean {
    return this.toggleFocus();
  }

  public activateMagnet(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.magnetTimer > 0 || this.magnetCooldown > 0 || this.momentum < MAGNET_COST) {
      return false;
    }
    this.momentum = Math.max(0, this.momentum - MAGNET_COST);
    this.magnetTimer = MAGNET_DURATION;
    this.audio.playMagnetStart();
    this.addCameraPunch(0.06, 2.2, 0.28);
    this.showCallout('magnet_on');
    this.spawnSparks(this.px, this.py + 1.0, this.pz, 12, 0xd08bff);
    pulseHaptic(18);
    return true;
  }

  public triggerTurn(turnDir: 'left' | 'right'): boolean {
    if (this.screen !== 'playing') return false;
    const check = this.rooftops.findActiveTurnZone(this.px, this.pz, this.dirIndex);
    if (!check || !check.inWindow) return false;
    const allowed = check.seg.turnZone!.allowed;
    if (allowed !== 'both' && allowed !== turnDir) return false;
    return this.performTurn(check.seg, turnDir);
  }

  private performTurn(junctionSeg: RooftopSegment, turnDir: 'left' | 'right'): boolean {
    const newSeg = this.rooftops.commitTurn(junctionSeg, turnDir);
    if (!newSeg) return false;

    const deltaDir = turnDir === 'right' ? 1 : 3;
    this.dirIndex = (this.dirIndex + deltaDir) % 4;
    this.targetYaw += turnDir === 'right' ? -Math.PI / 2 : Math.PI / 2;

    // Skate-style carving lean & crisp momentum bonus!
    this.carveLean = turnDir === 'right' ? 1.18 : -1.18;
    this.vx = 0;
    this.momentum = Math.min(100, this.momentum + 10);

    // Gently keep runner within the new branch's lateral bounds if turning slightly early/late
    const localNew = this.rooftops.worldToLocal(newSeg, this.px, this.pz);
    const maxLat = newSeg.width * 0.5 - 0.9;
    const clampedLx = THREE.MathUtils.clamp(localNew.lx, -maxLat, maxLat);
    if (Math.abs(clampedLx - localNew.lx) > 0.05) {
      const snapped = this.rooftops.localToWorld(newSeg, clampedLx, localNew.lz);
      this.px = snapped.x;
      this.pz = snapped.z;
    }

    this.activeTurnOptions = 'none';
    this.activeTurnSeg = null;
    this.turnIndicatorEl.classList.remove('visible', 'right', 'both');

    this.audio.playCarveTurn();
    this.spawnSparks(this.px, this.py + 0.25, this.pz, 14, turnDir === 'left' ? 0x48e5ff : 0xff52c8);
    this.registerParkourMove(turnDir === 'left' ? 'turn_left' : 'turn_right');
    this.addCameraPunch(0.12, 3.2, 0.34);
    this.handleChallengeProgress(this.challenges.recordTurn());
    pulseHaptic(18);
    return true;
  }

  private showCallout(key: CalloutKey, suffix = ''): void {
    this.lastCalloutKey = key;
    this.lastCalloutSuffix = suffix;
    const tr = TRANSLATIONS[this.lang];
    this.calloutEl.textContent = `${tr.callouts[key]}${suffix}`;
    this.calloutEl.classList.add('show');
    this.calloutTimer = 1.2;
  }

  private triggerFail(reasonKey: FailReasonKey, fromImpact = false): void {
    if (this.screen !== 'playing') return;
    this.screen = 'falling';
    this.action = 'fall';
    this.failReasonKey = reasonKey;
    this.failReason = TRANSLATIONS[this.lang].failReasons[reasonKey];
    this.fallFromImpact = fromImpact;
    this.fallSlowMoTimer = 1.45;
    this.focusActive = false;
    this.magnetTimer = 0;
    this.glideTimer = 0;
    this.airBoostCharges = 0;
    this.isGliding = false;
    this.timeScale = 1.0;
    this.camera.up.set(0, 1, 0);
    this.resetCameraFx();
    this.focusVignetteEl.classList.remove('active');
    this.hudFlightPillEl.classList.remove('active');
    this.hudComboPillEl.classList.remove('active');
    this.turnIndicatorEl.classList.remove('visible', 'right', 'both');
    this.challengeToastEl.classList.remove('show');
    this.audio.setTimeScale(1.0);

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

  private isNewRecordRun(): boolean {
    return (
      (this.distance > this.runStartBestDistance && this.distance > 0) ||
      (this.shards > this.runStartBestShards && this.shards > 0)
    );
  }

  private updateGameOverComparison(): void {
    const tr = TRANSLATIONS[this.lang];
    const isNew = this.isNewRecordRun();
    this.goNewRecordEl.classList.toggle('visible', isNew);

    const bestShards = Math.max(this.records.bestShards, this.shards);
    if (this.distance > this.runStartBestDistance && this.runStartBestDistance > 0) {
      const delta = this.distance - this.runStartBestDistance;
      this.goComparisonEl.textContent = `${tr.goBeatBy(delta)} • ${tr.goBestShards(bestShards)}`;
      this.goComparisonEl.classList.add('highlight');
    } else if (this.runStartBestDistance > this.distance) {
      const remaining = this.runStartBestDistance - this.distance;
      this.goComparisonEl.textContent = `${tr.goToBeat(remaining)} • ${tr.goBestShards(bestShards)}`;
      this.goComparisonEl.classList.remove('highlight');
    } else {
      this.goComparisonEl.textContent = tr.goBestShards(bestShards);
      this.goComparisonEl.classList.toggle('highlight', isNew);
    }
  }

  private showGameOver(): void {
    const tr = TRANSLATIONS[this.lang];
    this.screen = 'gameover';
    this.hudEl.classList.remove('visible');
    this.focusVignetteEl.classList.remove('active');
    this.turnIndicatorEl.classList.remove('visible', 'right', 'both');
    this.challengeToastEl.classList.remove('show');
    this.resetCameraFx();
    this.goReasonEl.textContent = this.failReasonKey
      ? tr.failReasons[this.failReasonKey]
      : this.failReason;
    this.goDistEl.textContent = `${this.distance} m`;
    this.goBestEl.textContent = `${this.records.bestDistance} m`;
    this.goShardsEl.textContent = `★ ${this.shards}`;
    this.updateGameOverComparison();

    // Auto-record qualifying Top 10 arcade run with optional handle customization
    this.lastRunEntryId = null;
    this.pendingRunRank = -1;
    this.goLbSavedEl.textContent = '';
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
        date: getTodayDateKey(),
      });
      this.leaderboard = res.entries;
      this.records.leaderboard = this.leaderboard;
      saveLeaderboardSync(this.leaderboard);
      saveRecords(this.records);
      this.lastRunEntryId = runId;
      this.pendingRunRank = res.rank;
      this.goLbPromptEl.textContent = tr.leaderboardNamePrompt(res.rank);
      this.goLbNameInput.value = this.playerName || tr.leaderboardDefaultName;
      this.goLbEntryEl.classList.add('visible');
      this.renderLeaderboardUi();
    } else {
      this.goLbEntryEl.classList.remove('visible');
    }

    this.gameoverOverlay.classList.add('visible');
    this.syncStateSnapshot();
  }

  /**
   * Keeps the runner strictly outside solid skyscraper building volumes below the roof deck
   * in any cardinal orientation.
   */
  private resolveBuildingCollisions(prevX: number, prevZ: number, isFalling: boolean): boolean {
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
            this.triggerFail('facade', true);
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

  private step(dt: number): void {
    this.elapsed += dt;
    this.simTime += dt;
    const beatPulse = this.audio.getBeatPulse(this.elapsed);

    if (this.calloutTimer > 0) {
      this.calloutTimer -= dt;
      if (this.calloutTimer <= 0) {
        this.calloutEl.classList.remove('show');
      }
    }

    if (this.districtBannerTimer > 0) {
      this.districtBannerTimer -= dt;
      if (this.districtBannerTimer <= 0) {
        this.districtBannerEl.classList.remove('show');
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
        (sp.mesh.material as THREE.MeshBasicMaterial).opacity = alpha;
        sp.mesh.scale.setScalar(0.5 + alpha * 0.7);
        if (sp.life <= 0) sp.mesh.visible = false;
      }
    }

    if (this.screen === 'title') {
      this.runner.updateAnimation(dt, this.elapsed, 'idle', 0, 0, 25, 0, false, false, 0, 0);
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
      this.camera.lookAt(0.45 - portrait * 0.3, 1.32 - portrait * 0.1, -8.0);
      this.syncStateSnapshot();
      return;
    }

    if (this.screen === 'playing') {
      this.stepPlaying(dt, beatPulse);
    } else if (this.screen === 'falling') {
      this.stepFalling(dt);
    } else if (this.screen === 'gameover') {
      const atmo = this.atmosphere.update(dt * 0.4, this.px, this.py, this.pz, 4, this.currentYaw, this.distance);
      this.applyAtmosphereFeedback(atmo, dt * 0.4);
      this.cityStreet.update(dt * 0.4, this.px, this.pz);
      this.rooftops.updateShards(this.elapsed, dt * 0.4, null, beatPulse);
    }

    this.syncStateSnapshot();
  }

  private stepPlaying(dt: number, beatPulse: number): void {
    const tr = TRANSLATIONS[this.lang];
    this.runTime += dt;
    if (this.runTime > 6.5) {
      this.controlsHintEl.classList.add('faded');
    }

    const inp = this.input.poll(dt);

    // Q (Toggleable Odak Modu) and E (Yıldız Mıknatısı)
    if (inp.focusPressed) {
      this.toggleFocus();
    }
    if (inp.magnetPressed) {
      this.activateMagnet();
    }

    // Drain star energy gradually while Focus Mode is toggled ON; auto-deactivate at 0
    if (this.focusActive) {
      this.momentum = Math.max(0, this.momentum - FOCUS_DRAIN_PER_SEC * dt);
      if (this.momentum <= 0) {
        this.focusActive = false;
        this.focusVignetteEl.classList.remove('active');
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

    // Smooth time-scale transition for Odak Modu
    const targetScale = this.focusActive ? FOCUS_TIME_SCALE : 1.0;
    this.timeScale = THREE.MathUtils.lerp(this.timeScale, targetScale, Math.min(1, dt * 12));
    this.audio.setTimeScale(this.timeScale);
    const worldDt = dt * this.timeScale;

    // Parkour combo window decay (slows cleanly during Focus Mode!)
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - worldDt);
      if (this.comboTimer <= 0) {
        this.parkourCombo = 0;
        this.comboMultiplier = 1;
      }
    }

    // Gentle passive momentum decay when Focus Mode is off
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

    // Check approaching/active 90-degree Turn Zone
    const turnCheck = this.rooftops.findActiveTurnZone(this.px, this.pz, this.dirIndex);
    if (turnCheck) {
      const allowed = turnCheck.seg.turnZone!.allowed;
      this.activeTurnOptions = allowed;
      this.activeTurnSeg = turnCheck.seg;

      // Show crisp localized turn prompt (adapts to Touch vs Desktop)
      const touchUi = this.isTouchUi();
      this.turnIndicatorEl.classList.add('visible');
      this.turnIndicatorEl.classList.toggle('right', allowed === 'right');
      this.turnIndicatorEl.classList.toggle('both', allowed === 'both');
      if (allowed === 'left') {
        this.turnIndicatorEl.textContent = touchUi ? tr.turnLeftTouch : tr.turnLeft;
      } else if (allowed === 'right') {
        this.turnIndicatorEl.textContent = touchUi ? tr.turnRightTouch : tr.turnRight;
      } else {
        this.turnIndicatorEl.textContent = touchUi ? tr.turnBothTouch : tr.turnBoth;
      }

      if (turnCheck.inWindow) {
        const wantLeft = inp.turnLeftPressed || (inp.steer < -0.65 && turnCheck.distToCenter <= 2.4);
        const wantRight = inp.turnRightPressed || (inp.steer > 0.65 && turnCheck.distToCenter <= 2.4);

        if (wantLeft && (allowed === 'left' || allowed === 'both')) {
          this.performTurn(turnCheck.seg, 'left');
        } else if (wantRight && (allowed === 'right' || allowed === 'both')) {
          this.performTurn(turnCheck.seg, 'right');
        }
      }
    } else {
      this.activeTurnOptions = 'none';
      this.activeTurnSeg = null;
      this.turnIndicatorEl.classList.remove('visible', 'right', 'both');
    }

    const distBonus = Math.min(5.0, this.distance * 0.008);
    const momentumBonus = (this.momentum / 100) * 6.5;
    const dashBonus = this.dashTimer > 0 ? DOUBLE_DASH_BOOST : 0;
    const wetBonus = this.wetBoostTimer > 0 ? 3.8 : 0;
    const glideBonus = this.glideTimer > 0 && !this.grounded ? 1.8 : 0;
    const targetSpeed = Math.min(MAX_SPEED + 4, BASE_SPEED + distBonus + momentumBonus + dashBonus + wetBonus + glideBonus);
    this.speed = THREE.MathUtils.lerp(this.speed, targetSpeed, Math.min(1, worldDt * 6));

    // Lateral steering + subtle drift on wet zones
    const lateralSpeed = 9.8;
    const drift = this.wetBoostTimer > 0 ? this.wetDriftDir * 1.35 : 0;
    const targetVx = inp.steer * lateralSpeed + drift;
    const steerSmooth = this.wetBoostTimer > 0 ? 6.0 : 15.0;
    this.vx = THREE.MathUtils.lerp(this.vx, targetVx, Math.min(1, dt * steerSmooth));

    // Decay skate-style carving lean smoothly back to 0
    this.carveLean = THREE.MathUtils.lerp(this.carveLean, 0, Math.min(1, dt * 4.8));

    // Instant slide / fast-fall dive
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

    // Coyote time grace window
    if (this.grounded) {
      this.coyoteTimer = 0.13;
      this.usedDoubleDash = false;
      this.isGliding = false;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - worldDt);
    }

    // Jump / Wall-Jump / Double-Jump Dash / Wing-Orb Air Boost
    if (inp.jumpPressed) {
      if (this.wallRunSide) {
        this.vy = JUMP_VELOCITY * 0.98;
        this.vx = this.wallRunSide === 'left' ? 7.2 : -7.2;
        this.wallRunSide = null;
        this.wallDetachCooldown = 0.24;
        this.grounded = false;
        this.usedDoubleDash = false;
        this.audio.playJump();
        this.spawnSparks(this.px, this.py + 0.8, this.pz, 10, 0x52e8ff);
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
        // Wing Orb extends mid-air dash flight duration!
        this.dashTimer = this.glideTimer > 0 ? 0.85 : 0.48;
        this.slideTimer = 0;
        this.slideBufferTimer = 0;
        this.runner.triggerDashBurst();
        this.audio.playDoubleDash();
        this.spawnSparks(this.px, this.py + 0.9, this.pz, 14, this.glideTimer > 0 ? 0xffd866 : 0x8ef7ff);
        this.registerParkourMove(this.glideTimer > 0 ? 'long_wing_dash' : 'star_dash');
        this.addCameraPunch(0.16, 6.8, 0.62);
        this.handleChallengeProgress(this.challenges.recordDash());
        pulseHaptic(24);
      } else if (this.airBoostCharges > 0) {
        // Extra mid-air flight charge granted by collectible Wing Orbs!
        this.airBoostCharges--;
        this.vy = DOUBLE_DASH_VY * 1.08;
        this.dashTimer = this.glideTimer > 0 ? 0.85 : 0.62;
        this.slideTimer = 0;
        this.slideBufferTimer = 0;
        this.runner.triggerDashBurst();
        this.audio.playWingBoost();
        this.spawnSparks(this.px, this.py + 0.9, this.pz, 16, 0xffd866);
        this.registerParkourMove('wing_boost');
        this.addCameraPunch(0.14, 7.4, 0.58);
        this.handleChallengeProgress(this.challenges.recordDash());
        pulseHaptic(20);
      }
    }

    // Save previous position for swept solid collision resolution
    const prevX = this.px;
    const prevY = this.py;
    const prevZ = this.pz;
    const wasWallRunning = this.wallRunSide;

    // Integrate movement along current cardinal heading basis
    const basis = getDirBasis(this.dirIndex);
    this.px += basis.fx * this.speed * worldDt;
    this.pz += basis.fz * this.speed * worldDt;
    if (!this.wallRunSide) {
      this.px += basis.rx * this.vx * worldDt;
      this.pz += basis.rz * this.vx * worldDt;
    }

    // Solid side wall-run panels (checked in segment-local coordinates!)
    const playerRadius = 0.36;
    const playerHeight = this.slideTimer > 0 ? 0.82 : 1.72;
    let attachedPanel: { seg: RooftopSegment; wp: WallRunPanel } | null = null;

    for (const seg of this.rooftops.segments) {
      if (seg.wallRuns.length === 0 || seg.dirIndex !== this.dirIndex) continue;
      const loc = this.rooftops.worldToLocal(seg, this.px, this.pz);
      if (loc.fwd < -4 || loc.fwd > seg.length + 4) continue;
      const prevLoc = this.rooftops.worldToLocal(seg, prevX, prevZ);

      for (const wp of seg.wallRuns) {
        const withinZ = loc.lz <= wp.lzStart && loc.lz >= wp.lzEnd;
        const withinYBarrier = this.py < wp.yMax + 0.1 && this.py + playerHeight > wp.yMin - 0.25;

        if (withinZ && withinYBarrier) {
          // 1. Solid wall barrier
          if (wp.side === 'left') {
            if (prevLoc.lx >= wp.wallLx - wp.halfThickness && loc.lx < wp.lxFace + playerRadius) {
              const out = this.rooftops.localToWorld(seg, wp.lxFace + playerRadius, loc.lz);
              this.px = out.x;
              this.pz = out.z;
              loc.lx = wp.lxFace + playerRadius;
              if (this.vx < 0) this.vx = 0;
            }
          } else {
            if (prevLoc.lx <= wp.wallLx + wp.halfThickness && loc.lx > wp.lxFace - playerRadius) {
              const out = this.rooftops.localToWorld(seg, wp.lxFace - playerRadius, loc.lz);
              this.px = out.x;
              this.pz = out.z;
              loc.lx = wp.lxFace - playerRadius;
              if (this.vx > 0) this.vx = 0;
            }
          }

          // 2. Firm wall-run magnetic attachment
          if (!this.grounded && this.wallDetachCooldown <= 0 && this.vy > -14.5) {
            const withinWallY = this.py >= wp.yMin && this.py <= wp.yMax;
            const innerDist = wp.side === 'left' ? loc.lx - wp.lxFace : wp.lxFace - loc.lx;
            const steeringAwayHard =
              (wp.side === 'left' && inp.steer > 0.78) ||
              (wp.side === 'right' && inp.steer < -0.78);

            if (withinWallY && !steeringAwayHard && (wasWallRunning === wp.side || (innerDist >= -0.35 && innerDist <= 1.38))) {
              attachedPanel = { seg, wp };
              break;
            }
          }
        }
      }
      if (attachedPanel) break;
    }

    if (attachedPanel) {
      const { seg, wp } = attachedPanel;
      this.wallRunSide = wp.side;
      const loc = this.rooftops.worldToLocal(seg, this.px, this.pz);
      const snapped = this.rooftops.localToWorld(seg, wp.lxFace + (wp.side === 'left' ? 0.42 : -0.42), loc.lz);
      this.px = snapped.x;
      this.pz = snapped.z;
      this.vx = 0;
      this.vy = 0;
      this.py = THREE.MathUtils.clamp(this.py, wp.yMin + 0.55, wp.yMax - 0.85);
      this.slideTimer = 0;
      this.usedDoubleDash = false;
      this.isGliding = false;
      this.momentum = Math.min(100, this.momentum + worldDt * 18);
      if (wasWallRunning !== wp.side) {
        this.registerParkourMove('wall_run');
        this.audio.playWallRun();
        this.addCameraPunch(0.08, 2.8, 0.28);
        this.handleChallengeProgress(this.challenges.recordWallRun());
        this.spawnSparks(this.px, this.py + 0.8, this.pz, 8, 0x48e5ff);
        pulseHaptic(12);
      }
    } else {
      this.wallRunSide = null;
      if (wasWallRunning !== null && !this.grounded && this.wallDetachCooldown <= 0) {
        this.vy = Math.max(this.vy, 4.4);
        this.coyoteTimer = 0.16;
      }
    }

    // Gravity with Wing-Orb low-gravity gliding support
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

    // Ground rooftop collision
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
            const landShake = THREE.MathUtils.clamp((impactSpeed - 6.5) * 0.012, 0.06, 0.18);
            const landDip = -THREE.MathUtils.clamp((impactSpeed - 6.5) * 0.025, 0.14, 0.42);
            this.addCameraPunch(landShake, -2.0, 0.14, landDip);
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

    // Solid building facade/side wall collision
    if (this.resolveBuildingCollisions(prevX, prevZ, false)) {
      return;
    }

    // Check falling off rooftop toward the living city street below
    const lowestFloor = seg ? seg.yTop : -5;
    if (this.py < lowestFloor - 6.5) {
      this.triggerFail('fell', false);
      return;
    }

    // Update Star Magnet attraction + beat-synced neon pulsing BEFORE pickup checks
    const magnetTarget =
      this.magnetTimer > 0
        ? { x: this.px, y: this.py + playerHeight * 0.55, z: this.pz }
        : null;
    this.rooftops.updateShards(this.elapsed, dt, magnetTarget, beatPulse);

    // Check star shards, wing orbs (world space), wet zones & obstacles (segment-local space!)
    const pickupRadius = this.magnetTimer > 0 ? 1.85 : 1.42;
    const pickupRadiusSq = pickupRadius * pickupRadius;
    const orbPickupRadius = this.magnetTimer > 0 ? 2.15 : 1.72;
    const orbPickupRadiusSq = orbPickupRadius * orbPickupRadius;

    for (const s of this.rooftops.segments) {
      const loc = this.rooftops.worldToLocal(s, this.px, this.pz);
      const nearSeg = loc.fwd >= -6 && loc.fwd <= s.length + 6 && Math.abs(loc.lx) <= s.width * 0.5 + 6;
      if (!nearSeg) continue;

      // 1a. Collectibles (Star Shards - world coords, boosted by active Parkour Combo Multiplier!)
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
          this.spawnSparks(shard.x, shard.y, shard.z, 10, this.magnetTimer > 0 ? 0xd08bff : 0x9ef4ff);
          this.handleChallengeProgress(this.challenges.recordShardsCollected(gained));
          pulseHaptic(10);
        }
      }

      // 1b. Collectibles (Wing Orbs - Kanat Küresi: extends flight/air time!)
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

      // 2. Wet Slippery Zones (local coords)
      if (this.grounded) {
        for (const wz of s.wetZones) {
          if (
            Math.abs(loc.lx - wz.lx) <= wz.halfWidth &&
            Math.abs(loc.lz - wz.lz) <= wz.halfLength
          ) {
            if (!wz.triggered) {
              wz.triggered = true;
              this.wetBoostTimer = 1.15;
              this.wetDriftDir = Math.random() < 0.5 ? -1 : 1;
              this.momentum = Math.min(100, this.momentum + 8);
              this.audio.playWetBoost();
              this.addCameraPunch(0.06, 3.4, 0.24);
              this.spawnSparks(this.px, this.py + 0.15, this.pz, 10, 0x48d8ff);
              this.registerParkourMove('wet_boost');
            }
          }
        }
      }

      // 3. Solid Obstacles (AC units, Neon Billboards, Support Pillars) in segment-local coords!
      if (s.obstacles.length > 0) {
        const prevLoc = this.rooftops.worldToLocal(s, prevX, prevZ);
        const lzSweepMin = Math.min(prevLoc.lz, loc.lz) - playerRadius;
        const lzSweepMax = Math.max(prevLoc.lz, loc.lz) + playerRadius;
        // Airborne runner legs are tucked in aerodynamic jump/glide/dash poses, so grant fair vertical foot clearance
        const footClearance = !this.grounded ? 0.34 : 0.08;

        for (const ob of s.obstacles) {
          const dxAbs = Math.abs(loc.lx - ob.lx);
          const hitX = dxAbs < ob.halfWidth + playerRadius;
          const hitZ = lzSweepMin < ob.lz + ob.halfDepth && lzSweepMax > ob.lz - ob.halfDepth;
          const pMinY = this.py + footClearance;
          const pMaxY = this.py + playerHeight;

          if (hitX && hitZ) {
            // Reward sliding cleanly underneath a neon billboard with a style combo!
            if (ob.type === 'billboard' && !ob.slidUnder && this.slideTimer > 0 && pMaxY <= ob.minY) {
              ob.slidUnder = true;
              this.nearMissObstacles.add(ob);
              this.addCameraPunch(0.07, 3.0, 0.28, -0.1);
              this.spawnSparks(this.px, this.py + 0.25, this.pz, 10, 0xff5ed2);
              this.registerParkourMove('billboard_slide');
              this.handleChallengeProgress(this.challenges.recordBillboardSlide());
              pulseHaptic(12);
              continue;
            }

            if (pMaxY > ob.minY && pMinY < ob.maxY) {
              // Generous top-edge clearance & parkour vaulting for AC units, billboards, and pillars
              const vaultMargin = ob.type === 'ac' ? 0.45 : 0.48;
              if (Math.max(prevY, this.py) >= ob.maxY - vaultMargin) {
                if (this.vy <= 1.5) {
                  this.py = ob.maxY;
                  this.vy = JUMP_VELOCITY * (ob.type === 'ac' ? 0.76 : 0.78);
                  this.grounded = false;
                  this.usedDoubleDash = false;
                  this.nearMissObstacles.add(ob);
                  this.momentum = Math.min(100, this.momentum + (ob.type === 'ac' ? 5 : 8));
                  this.audio.playVault(ob.type !== 'ac');
                  this.addCameraPunch(0.11, 3.8, 0.3, -0.08);
                  this.spawnSparks(this.px, ob.maxY + 0.12, this.pz, 8, 0x5ef2ff);
                  this.registerParkourMove(ob.type === 'ac' ? 'vault' : 'billboard_vault');
                  this.handleChallengeProgress(this.challenges.recordVault());
                }
                // If still rising cleanly over the top edge (vy > 1.5), let the runner clear it without dying
                continue;
              }

              const clamped = this.rooftops.localToWorld(s, loc.lx, ob.lz + ob.halfDepth + playerRadius + 0.06);
              this.px = clamped.x;
              this.pz = clamped.z;
              this.runner.group.position.set(this.px, this.py, this.pz);
              const reasonKey: FailReasonKey =
                ob.type === 'billboard'
                  ? 'billboard'
                  : ob.type === 'pillar'
                    ? 'pillar'
                    : 'ac';
              this.triggerFail(reasonKey, true);
              return;
            }
          }

          // Near-Miss Detection: razor-close lateral graze past an obstacle without colliding!
          if (
            hitZ &&
            !hitX &&
            !this.nearMissObstacles.has(ob) &&
            dxAbs < ob.halfWidth + playerRadius + 0.68 &&
            pMaxY > ob.minY - 0.15 &&
            pMinY < ob.maxY + 0.42
          ) {
            this.nearMissObstacles.add(ob);
            this.triggerNearMiss();
          }
        }
      }
    }

    // Accumulate total distance traveled along any heading & transition rooftop districts every ~420m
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

    // Personal Best holographic milestone gate in-world!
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
        this.rooftops.markRecordGatePassed(tr.newRecordBadge.replace(/★/g, '').trim());
        this.audio.playNewRecord();
        this.addCameraPunch(0.1, 4.2, 0.45);
        this.spawnSparks(this.px, this.py + 1.2, this.pz, 18, 0xffd866);
        this.showCallout('new_record');
        pulseHaptic(28);
      }
    }

    // Smoothly rotate runner & camera yaw for 90-degree carving turns
    this.currentYaw = THREE.MathUtils.lerp(this.currentYaw, this.targetYaw, Math.min(1, dt * 10.5));

    // Determine visual animation action
    if (this.wallRunSide === 'left') {
      this.action = 'wallrun_left';
    } else if (this.wallRunSide === 'right') {
      this.action = 'wallrun_right';
    } else if (this.dashTimer > 0) {
      this.action = 'double_dash';
    } else if (!this.grounded && this.isGliding) {
      this.action = 'glide';
    } else if (!this.grounded) {
      this.action = 'jump';
    } else if (this.slideTimer > 0) {
      this.action = 'slide';
    } else {
      this.action = 'run';
    }

    // Position & rotate runner, step skate-carving animation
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

    // Update night atmosphere (rain intensity + lightning + district sky), living city street, and shadow frustum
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

    // =========================================================================
    // Enhanced Camera Effects: Speed FOV, Punch, Roll, Landing Dip & Edge FX
    // =========================================================================
    const portrait = this.getPortraitFactor();
    const momNorm = this.momentum / 100;
    const speedNorm = THREE.MathUtils.clamp((this.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED), 0, 1.35);
    const fxRate = 0.65 + 0.35 * this.timeScale;

    // Decay transient FOV punch, landing dip, and chromatic edge pulse smoothly
    this.cameraFovPunch = THREE.MathUtils.lerp(this.cameraFovPunch, 0, Math.min(1, dt * 5.2 * fxRate));
    this.cameraDipY = THREE.MathUtils.lerp(this.cameraDipY, 0, Math.min(1, dt * 8.5 * fxRate));
    this.chromaPulse = Math.max(0, this.chromaPulse - dt * 1.9 * fxRate);

    const focusFovOffset = this.focusActive ? -4.8 : 0;
    const baseFov = 62 + portrait * 18;
    const dashFov = this.dashTimer > 0 ? 5.5 : 0;
    const desiredFov = THREE.MathUtils.clamp(
      baseFov + speedNorm * 10.5 + momNorm * 5.5 + dashFov + this.cameraFovPunch + focusFovOffset,
      54,
      portrait > 0.2 ? 96 : 86
    );
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, desiredFov, Math.min(1, dt * 6.5));
    this.camera.updateProjectionMatrix();

    const pullBack = 6.2 + portrait * 1.45 + speedNorm * 1.15 + momNorm * 0.95 + (this.dashTimer > 0 ? 1.05 : 0);
    const camHeight = 3.05 + portrait * 0.65 + momNorm * 0.32 + this.cameraDipY;
    let shakeX = 0;
    let shakeY = 0;
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 1.85);
      const mag = this.cameraShake * (this.focusActive ? 0.6 : 1.0);
      shakeX = (Math.random() - 0.5) * mag;
      shakeY = (Math.random() - 0.5) * mag;
    }

    const camFwdX = -Math.sin(this.currentYaw);
    const camFwdZ = -Math.cos(this.currentYaw);
    const camRightX = Math.cos(this.currentYaw);
    const camRightZ = -Math.sin(this.currentYaw);

    // Smooth Dutch-tilt roll during 90° carves, wall-runs, and lane strafing
    const wallRoll = this.wallRunSide === 'left' ? 0.125 : this.wallRunSide === 'right' ? -0.125 : 0;
    const strafeRoll = inp.steer * 0.042 + THREE.MathUtils.clamp(this.vx / 12, -1, 1) * 0.02;
    const targetRoll = THREE.MathUtils.clamp(
      (this.carveLean * 0.105 + wallRoll + strafeRoll) * (this.focusActive ? 0.65 : 1.0),
      -0.18,
      0.18
    );
    this.cameraRoll = THREE.MathUtils.lerp(this.cameraRoll, targetRoll, Math.min(1, dt * 7.8));
    this.camera.up.set(camRightX * this.cameraRoll, 1, camRightZ * this.cameraRoll).normalize();

    const targetCamPos = new THREE.Vector3(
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

    // Subtle radial speed-lines & chromatic-like edge pulse overlays
    const rawSpeedLines =
      Math.max(0, (speedNorm - 0.38) * 0.65) +
      (this.dashTimer > 0 ? 0.55 : 0) +
      (this.wetBoostTimer > 0 ? 0.25 : 0);
    const targetSpeedLines = this.focusActive
      ? rawSpeedLines * 0.28
      : THREE.MathUtils.clamp(rawSpeedLines, 0, 0.85);
    this.speedLinesIntensity = THREE.MathUtils.lerp(this.speedLinesIntensity, targetSpeedLines, Math.min(1, dt * 6));
    if (this.speedLinesIntensity > 0.015) {
      const pulse = 1 + Math.sin(this.elapsed * 22 * fxRate) * 0.025;
      this.speedLinesOverlayEl.style.opacity = this.speedLinesIntensity.toFixed(3);
      this.speedLinesOverlayEl.style.transform = `scale(${pulse.toFixed(3)})`;
    } else {
      this.speedLinesOverlayEl.style.opacity = '0';
    }

    const baseChroma =
      (this.focusActive ? 0.32 : 0) +
      (this.dashTimer > 0 ? 0.38 : 0) +
      Math.max(0, (momNorm - 0.72) * 0.42);
    const totalChroma = THREE.MathUtils.clamp(Math.max(this.chromaPulse, baseChroma), 0, 0.85);
    this.chromaEdgeOverlayEl.style.opacity = totalChroma > 0.015 ? totalChroma.toFixed(3) : '0';

    this.updateHud();
  }

  private stepFalling(dt: number): void {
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
    this.runner.updateAnimation(slowDt, this.elapsed, 'fall', this.speed * 0.4, 0, this.momentum, this.vy, false, false, 0, this.currentYaw);
    const atmo = this.atmosphere.update(slowDt, this.px, this.py, this.pz, this.speed * 0.4, this.currentYaw, this.distance);
    this.applyAtmosphereFeedback(atmo, dt);
    this.cityStreet.update(slowDt, this.px, this.pz);

    // Dramatic high-angle camera looking down past the falling runner toward the living city street below!
    this.camera.up.set(0, 1, 0);
    const camFwdX = -Math.sin(this.currentYaw);
    const camFwdZ = -Math.cos(this.currentYaw);
    const camRightX = Math.cos(this.currentYaw);
    const camRightZ = -Math.sin(this.currentYaw);
    const targetCam = new THREE.Vector3(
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

  private updateHud(): void {
    const tr = TRANSLATIONS[this.lang];
    const touchUi = this.isTouchUi();
    this.hudDistEl.textContent = `${this.distance} m`;
    const best = Math.max(this.records.bestDistance, this.distance);
    this.hudBestEl.textContent = `${best} m`;
    this.hudShardsEl.textContent = `★ ${this.shards}`;

    // Update Parkour Combo Multiplier HUD pill
    const comboVisible = this.parkourCombo >= 1 && this.comboTimer > 0;
    this.hudComboPillEl.classList.toggle('active', comboVisible);
    if (comboVisible) {
      this.hudComboValEl.textContent = `×${this.comboMultiplier}`;
      this.hudComboBarEl.style.width = `${Math.min(100, (this.comboTimer / COMBO_WINDOW) * 100)}%`;
    }

    // Update Wing Orb active flight/glide HUD pill
    const flightVisible = this.glideTimer > 0 || this.airBoostCharges > 0;
    this.hudFlightPillEl.classList.toggle('active', flightVisible);
    if (flightVisible) {
      const chargeTxt = this.airBoostCharges > 0 ? `✦×${this.airBoostCharges}` : '';
      if (this.glideTimer > 0 && chargeTxt) {
        this.hudFlightValEl.textContent = `${this.glideTimer.toFixed(1)}s • ${chargeTxt}`;
      } else if (this.glideTimer > 0) {
        this.hudFlightValEl.textContent = `${this.glideTimer.toFixed(1)}s`;
      } else {
        this.hudFlightValEl.textContent = chargeTxt;
      }
      this.hudFlightBarEl.style.width = `${Math.min(100, (this.glideTimer / GLIDE_MAX_DURATION) * 100)}%`;
    }

    const pct = Math.max(0, Math.min(100, Math.round(this.momentum)));
    this.momentumFillEl.style.width = `${pct}%`;

    const dashReady = this.momentum >= DASH_COST_MOMENTUM || this.airBoostCharges > 0;
    this.momentumFillEl.classList.toggle('charged', dashReady);
    this.dashStatusEl.classList.toggle('ready', dashReady);
    if (this.glideTimer > 0) {
      this.dashStatusEl.textContent = touchUi ? tr.dashGlideTouch : tr.dashGlide;
    } else if (this.airBoostCharges > 0) {
      this.dashStatusEl.textContent = tr.dashWingReady(this.airBoostCharges);
    } else {
      this.dashStatusEl.textContent = dashReady ? tr.dashReady : tr.dashCollect;
    }

    // Update Q - Toggleable Focus Mode HUD indicator
    if (this.focusActive) {
      this.skillFocusBtn.className = 'skill-btn focus active';
      this.skillFocusMeta.textContent = touchUi ? tr.skillFocusOnTouch : tr.skillFocusOn;
      this.skillFocusBar.style.width = `${pct}%`;
    } else if (this.momentum >= FOCUS_MIN_ACTIVATE) {
      this.skillFocusBtn.className = 'skill-btn focus ready';
      this.skillFocusMeta.textContent = tr.skillFocusReady;
      this.skillFocusBar.style.width = `${pct}%`;
    } else {
      this.skillFocusBtn.className = 'skill-btn focus locked';
      this.skillFocusMeta.textContent = tr.skillFocusLocked;
      this.skillFocusBar.style.width = '0%';
    }

    // Update E - Star Magnet HUD indicator
    if (this.magnetTimer > 0) {
      this.skillMagnetBtn.className = 'skill-btn magnet active';
      this.skillMagnetMeta.textContent = tr.skillMagnetActive(this.magnetTimer.toFixed(1));
      this.skillMagnetBar.style.width = `${(this.magnetTimer / MAGNET_DURATION) * 100}%`;
    } else if (this.magnetCooldown > 0) {
      this.skillMagnetBtn.className = 'skill-btn magnet locked';
      this.skillMagnetMeta.textContent = tr.skillMagnetCooldown(this.magnetCooldown.toFixed(1));
      this.skillMagnetBar.style.width = `${(1 - this.magnetCooldown / MAGNET_COOLDOWN) * 100}%`;
    } else if (this.momentum >= MAGNET_COST) {
      this.skillMagnetBtn.className = 'skill-btn magnet ready';
      this.skillMagnetMeta.textContent = tr.skillMagnetReady(MAGNET_COST);
      this.skillMagnetBar.style.width = '100%';
    } else {
      this.skillMagnetBtn.className = 'skill-btn magnet locked';
      this.skillMagnetMeta.textContent = tr.skillMagnetLocked(MAGNET_COST);
      this.skillMagnetBar.style.width = `${Math.min(100, (this.momentum / MAGNET_COST) * 100)}%`;
    }
  }

  private syncStateSnapshot(): void {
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
    s.lives = this.screen === 'playing' || this.screen === 'title' ? 1 : 0;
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

  private registerWindowHandle(): void {
    window.game = {
      state: this.stateSnapshot,
      sim: (seconds: number) => {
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
      setLanguage: (lang: Lang) => this.setLanguage(lang),
      setOutfit: (outfit: OutfitId) => this.setOutfit(outfit),
      setDistrict: (district: DistrictId) => this.setDistrict(district, true, true),
      triggerLightning: () => {
        if (!this.atmosphere) return;
        const res = this.atmosphere.triggerLightning(this.currentYaw);
        this.audio.playThunder(res.thunderDelay, res.thunderStrength);
        if (this.screen === 'playing') {
          this.addCameraPunch(0.11 * res.thunderStrength, 1.5, 0.28);
        }
      },
      setRainIntensity: (intensity: number) => {
        if (!this.atmosphere) return;
        this.atmosphere.setRainIntensityOverride(intensity);
      },
      activateFocus: () => this.toggleFocus(),
      toggleFocus: () => this.toggleFocus(),
      activateMagnet: () => this.activateMagnet(),
      triggerTurn: (dir: 'left' | 'right') => this.triggerTurn(dir),
      grantWingOrb: () => this.grantWingOrb(),
      openLeaderboard: () => this.openLeaderboard(),
      closeLeaderboard: () => this.closeLeaderboard(),
      rotateChallenges: () => this.rotateChallenges(),
      triggerNearMiss: () => this.triggerNearMiss(),
    };
  }
}

new NeonRooftopGame();
