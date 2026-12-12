import * as THREE from 'three';
import type { RunnerAction } from '../types';
import { OUTFITS, type OutfitConfig, type OutfitId } from './outfits';

interface RigParts {
  hips: THREE.Object3D | null;
  torso: THREE.Object3D | null;
  head: THREE.Object3D | null;
  armL: THREE.Object3D | null;
  armR: THREE.Object3D | null;
  forearmL: THREE.Object3D | null;
  forearmR: THREE.Object3D | null;
  legL: THREE.Object3D | null;
  legR: THREE.Object3D | null;
  shinL: THREE.Object3D | null;
  shinR: THREE.Object3D | null;
}

const TORSO_MESHES = new Set(['HoodieBody', 'HoodCollar', 'HoodieHem']);
const SLEEVE_MESHES = new Set(['UpperArm_L', 'UpperArm_R', 'ForearmMesh_L', 'ForearmMesh_R']);
const TRIM_MESHES = new Set([
  'SleeveStripe_L',
  'SleeveStripe_R',
  'Drawstring_-1',
  'Drawstring_1',
  'BackStarH',
  'BackStarV',
]);
const PANTS_MESHES = new Set(['Pelvis', 'Thigh_L', 'Thigh_R', 'ShinMesh_L', 'ShinMesh_R']);
const SHOE_MESHES = new Set(['Shoe_L', 'Shoe_R']);
const SOLE_MESHES = new Set(['ShoeSole_L', 'ShoeSole_R']);

export class AnimeRunner {
  public readonly group = new THREE.Group();
  private readonly modelRoot: THREE.Object3D;
  private readonly rig: RigParts;
  private runPhase = 0;

  // Dynamic outfit materials (keeps hair, skin, and blue eyes untouched!)
  private currentOutfit: OutfitId = 'classic';
  private readonly torsoMat: THREE.MeshStandardMaterial;
  private readonly sleeveMat: THREE.MeshStandardMaterial;
  private readonly trimMat: THREE.MeshStandardMaterial;
  private readonly pantsMat: THREE.MeshStandardMaterial;
  private readonly shoeMat: THREE.MeshStandardMaterial;
  private readonly soleMat: THREE.MeshStandardMaterial;
  private emblemMesh: THREE.Mesh | null = null;
  private emblemTex: THREE.CanvasTexture | null = null;
  private previewSpinOffset = 0;

  // Dynamic speed trail ribbon behind the runner
  private readonly trailMesh: THREE.Mesh;
  private readonly trailPoints: THREE.Vector3[] = [];
  private readonly trailCount = 18;
  private readonly trailMat: THREE.MeshBasicMaterial;
  private trailTex: THREE.CanvasTexture;

  // Dash burst shockwave ring
  private readonly dashRing: THREE.Mesh;
  private dashRingTimer = 0;

  // Star Magnet active aura ring
  private readonly magnetRing: THREE.Mesh;
  private prevAction: RunnerAction = 'idle';

  // Holographic neon energy wings (visible while Wing Orb flight/glide buff is active)
  private readonly wingsGroup: THREE.Group;
  private readonly wingLeft: THREE.Group;
  private readonly wingRight: THREE.Group;
  private readonly wingMats: THREE.MeshBasicMaterial[] = [];

  // Rim light mounted on runner so silhouette always reads crisply in dark night scenes
  private readonly auraLight: THREE.PointLight;

  constructor(model: THREE.Object3D, scene: THREE.Scene, initialOutfit: OutfitId = 'classic') {
    this.modelRoot = model;
    this.group.add(this.modelRoot);

    this.torsoMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.1 });
    this.sleeveMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.1 });
    this.trimMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.3 });
    this.pantsMat = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.08 });
    this.shoeMat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.18 });
    this.soleMat = new THREE.MeshStandardMaterial({
      roughness: 0.25,
      metalness: 0.2,
      emissiveIntensity: 0.85,
    });

    this.modelRoot.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.castShadow = true;
        m.receiveShadow = true;
        if (m.name === 'BackStarEmblem') {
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
      hips: this.modelRoot.getObjectByName('Hips') ?? null,
      torso: this.modelRoot.getObjectByName('Torso') ?? null,
      head: this.modelRoot.getObjectByName('Head') ?? null,
      armL: this.modelRoot.getObjectByName('ArmL') ?? null,
      armR: this.modelRoot.getObjectByName('ArmR') ?? null,
      forearmL: this.modelRoot.getObjectByName('ForearmL') ?? null,
      forearmR: this.modelRoot.getObjectByName('ForearmR') ?? null,
      legL: this.modelRoot.getObjectByName('LegL') ?? null,
      legR: this.modelRoot.getObjectByName('LegR') ?? null,
      shinL: this.modelRoot.getObjectByName('ShinL') ?? null,
      shinR: this.modelRoot.getObjectByName('ShinR') ?? null,
    };

    // Subtle rim point light attached to runner
    this.auraLight = new THREE.PointLight(0x52dcff, 2.2, 8, 1.5);
    this.auraLight.position.set(0, 1.25, 0.8);
    this.group.add(this.auraLight);

    // Dash shockwave ring
    this.dashRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.72, 24),
      new THREE.MeshBasicMaterial({
        color: 0x78f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.dashRing.position.set(0, 1.0, 0.25);
    this.group.add(this.dashRing);

    // Star Magnet glowing orbit ring
    this.magnetRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.045, 10, 32),
      new THREE.MeshBasicMaterial({
        color: 0xd08bff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.magnetRing.rotation.x = Math.PI / 2;
    this.magnetRing.position.set(0, 1.0, 0);
    this.group.add(this.magnetRing);

    // Sleek holographic cyan-gold energy wings attached to the runner's back
    this.wingsGroup = new THREE.Group();
    this.wingLeft = new THREE.Group();
    this.wingRight = new THREE.Group();
    this.wingsGroup.add(this.wingLeft, this.wingRight);

    const buildWingSide = (parent: THREE.Group, sign: -1 | 1) => {
      const specs = [
        { len: 0.92, h: 0.14, y: 0.18, rz: sign * 0.28, ry: -sign * 0.22, color: 0xffd866 },
        { len: 1.05, h: 0.12, y: 0.02, rz: sign * 0.1, ry: -sign * 0.26, color: 0x5ef2ff },
        { len: 0.76, h: 0.1, y: -0.14, rz: -sign * 0.12, ry: -sign * 0.22, color: 0x62d4ff },
      ];
      for (const sp of specs) {
        const mat = new THREE.MeshBasicMaterial({
          color: sp.color,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        this.wingMats.push(mat);
        const blade = new THREE.Mesh(new THREE.BoxGeometry(sp.len, sp.h, 0.025), mat);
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

    // Dynamic world-space speed trail ribbon
    for (let i = 0; i < this.trailCount; i++) {
      this.trailPoints.push(new THREE.Vector3(0, 1.0, 0));
    }
    const trailGeo = new THREE.BufferGeometry();
    const verts = new Float32Array(this.trailCount * 2 * 3);
    const uvs = new Float32Array(this.trailCount * 2 * 2);
    const indices: number[] = [];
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
    trailGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    trailGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    trailGeo.setIndex(indices);

    this.trailTex = this.createTrailTexture(OUTFITS[initialOutfit]);
    this.trailMat = new THREE.MeshBasicMaterial({
      map: this.trailTex,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.trailMesh = new THREE.Mesh(trailGeo, this.trailMat);
    this.trailMesh.frustumCulled = false;
    scene.add(this.trailMesh);

    this.setOutfit(initialOutfit, false);
  }

  public getOutfit(): OutfitId {
    return this.currentOutfit;
  }

  public setOutfit(outfitId: OutfitId, triggerSpin = true): void {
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
      this.emblemMesh.material = new THREE.MeshStandardMaterial({
        map: this.emblemTex,
        emissiveMap: this.emblemTex,
        emissive: new THREE.Color(cfg.trimEmissive),
        emissiveIntensity: 0.55,
        roughness: cfg.torsoRoughness * 0.85,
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

  private createTrailTexture(cfg: OutfitConfig): THREE.CanvasTexture {
    const trailCanvas = document.createElement('canvas');
    trailCanvas.width = 128;
    trailCanvas.height = 32;
    const tctx = trailCanvas.getContext('2d')!;
    const tg = tctx.createLinearGradient(0, 0, 128, 0);
    tg.addColorStop(0, cfg.trailStops[0]);
    tg.addColorStop(0.45, cfg.trailStops[1]);
    tg.addColorStop(1, cfg.trailStops[2]);
    tctx.fillStyle = tg;
    tctx.fillRect(0, 0, 128, 32);
    return new THREE.CanvasTexture(trailCanvas);
  }

  private createHoodieEmblemTexture(cfg: OutfitConfig): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = cfg.emblemBg;
    ctx.fillRect(0, 0, 256, 256);

    // Draw crisp 5-point star outline
    ctx.save();
    ctx.translate(128, 108);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 54 : 22;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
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

    // Subtle motivational lettering lines beneath star
    ctx.fillStyle = cfg.emblemText;
    ctx.font = '700 16px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DEVAM ET', 128, 194);
    ctx.fillStyle = cfg.emblemSub;
    ctx.font = '400 12px "Chakra Petch", sans-serif';
    ctx.fillText('YILDIZLARA ULAŞ', 128, 214);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  public triggerDashBurst(): void {
    this.dashRingTimer = 0.42;
    this.dashRing.scale.setScalar(0.5);
  }

  public resetTrail(pos: THREE.Vector3): void {
    for (let i = 0; i < this.trailCount; i++) {
      this.trailPoints[i].set(pos.x, pos.y + 1.0, pos.z);
    }
    this.updateTrailGeometry(0);
  }

  public updateAnimation(
    dt: number,
    time: number,
    action: RunnerAction,
    speed: number,
    steer: number,
    momentum: number,
    vy = 0,
    magnetActive = false,
    focusActive = false,
    carveLean = 0,
    yaw = 0,
    glideActive = false
  ): { stepTriggered: boolean } {
    const prevCycle = Math.floor(this.runPhase / Math.PI);
    const strideFreq = 8.8 + speed * 0.28;
    if (action === 'run' || action === 'wallrun_left' || action === 'wallrun_right') {
      this.runPhase += dt * strideFreq;
    }
    const newCycle = Math.floor(this.runPhase / Math.PI);
    const stepTriggered =
      (action === 'run' || action === 'wallrun_left' || action === 'wallrun_right') &&
      newCycle !== prevCycle;

    // Smoothly decay title-screen outfit preview spin
    if (action === 'idle' && this.previewSpinOffset > 0.001) {
      this.previewSpinOffset = THREE.MathUtils.lerp(this.previewSpinOffset, 0, Math.min(1, dt * 6.5));
      this.modelRoot.rotation.y = this.previewSpinOffset;
    } else if (this.modelRoot.rotation.y !== 0) {
      this.previewSpinOffset = 0;
      this.modelRoot.rotation.y = 0;
    }

    const r = this.rig;
    const enteringSlide = action === 'slide' && this.prevAction !== 'slide';
    const lerpRate = enteringSlide
      ? 1.0
      : action === 'slide'
        ? Math.min(1, dt * 36)
        : Math.min(1, dt * 18);
    const lerp = THREE.MathUtils.lerp;

    const combinedCarve = THREE.MathUtils.clamp(steer * 0.55 + carveLean, -1.35, 1.35);
    const absCarve = Math.abs(combinedCarve);

    let hipsY = 0.90;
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

    if (action === 'idle') {
      hipsY = 0.90 + Math.sin(time * 2.1) * 0.015;
      hipsRotZ = 0;
      torsoRotX = -0.04;
      headRotY = Math.sin(time * 0.85) * 0.18;
      headRotX = 0.06;
      armLX = -0.08;
      armRX = -0.08;
      forearmLX = 0.22;
      forearmRX = 0.22;
    } else if (action === 'run') {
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
    } else if (action === 'jump') {
      const vyNorm = THREE.MathUtils.clamp(vy / 12, -1, 1);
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
    } else if (action === 'glide') {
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
    } else if (action === 'double_dash') {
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
    } else if (action === 'slide') {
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
    } else if (action === 'wallrun_left' || action === 'wallrun_right') {
      const s = Math.sin(this.runPhase * 1.25);
      const isLeft = action === 'wallrun_left';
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
    } else if (action === 'fall') {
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

    // Update dash shockwave ring
    if (this.dashRingTimer > 0) {
      this.dashRingTimer = Math.max(0, this.dashRingTimer - dt);
      const t = 1 - this.dashRingTimer / 0.42;
      this.dashRing.scale.setScalar(0.6 + t * 2.6);
      (this.dashRing.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.85;
    } else {
      (this.dashRing.material as THREE.MeshBasicMaterial).opacity = 0;
    }

    // Update Star Magnet orbit ring
    const magnetMat = this.magnetRing.material as THREE.MeshBasicMaterial;
    if (magnetActive) {
      magnetMat.opacity = lerp(magnetMat.opacity, 0.72, Math.min(1, dt * 10));
      this.magnetRing.rotation.z = time * 4.2;
      const pulse = 0.95 + Math.sin(time * 9) * 0.12;
      this.magnetRing.scale.setScalar(pulse);
      this.magnetRing.position.y = action === 'slide' ? 0.45 : 1.02;
    } else {
      magnetMat.opacity = lerp(magnetMat.opacity, 0, Math.min(1, dt * 10));
    }

    // Update holographic neon energy wings
    const targetWingOpacity = glideActive
      ? action === 'glide' || action === 'double_dash' || action === 'jump'
        ? 0.88
        : 0.56
      : 0;
    const flapSpeed = action === 'glide' ? 7.5 : action === 'double_dash' ? 14 : 4.8;
    const flapAmp = action === 'glide' ? 0.24 : action === 'jump' ? 0.18 : 0.1;
    const flap = Math.sin(time * flapSpeed) * flapAmp;
    this.wingLeft.rotation.y = 0.22 + flap;
    this.wingRight.rotation.y = -0.22 - flap;
    const targetWingScale = glideActive ? (action === 'glide' ? 1.18 : 0.96) : 0.35;
    const nextScale = lerp(this.wingsGroup.scale.x, targetWingScale, Math.min(1, dt * 10));
    this.wingsGroup.scale.setScalar(nextScale);
    for (const mat of this.wingMats) {
      mat.opacity = lerp(mat.opacity, targetWingOpacity, Math.min(1, dt * 10));
    }
    this.wingsGroup.visible = this.wingMats.length > 0 && this.wingMats[0].opacity > 0.02;

    // Aura light intensifies with momentum, dash, or active skills (defaults to outfit's signature aura)
    const outfitAura = OUTFITS[this.currentOutfit]?.auraColor ?? 0x52dcff;
    const targetColor = glideActive
      ? 0xffd866
      : magnetActive
        ? 0xd08bff
        : focusActive
          ? 0x82f6ff
          : outfitAura;
    this.auraLight.color.setHex(targetColor);
    const targetIntensity =
      action === 'double_dash' || action === 'glide'
        ? 6.0
        : glideActive || magnetActive || focusActive
          ? 4.6
          : 2.0 + (momentum / 100) * 2.5;
    this.auraLight.intensity = lerp(this.auraLight.intensity, targetIntensity, Math.min(1, dt * 12));

    // Update speed trail ribbon behind runner along current heading
    const anchorY = action === 'slide' ? 0.48 : 1.02;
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

    const trailStrength =
      action === 'idle'
        ? 0
        : action === 'double_dash' || action === 'glide'
          ? 0.86
          : glideActive
            ? 0.62
            : Math.abs(carveLean) > 0.35
              ? Math.max(0.5, (momentum / 100) * 0.65)
              : action === 'jump'
                ? Math.max(0.32, (momentum / 100) * 0.55)
                : Math.max(0, (momentum - 30) / 70) * 0.42;
    this.updateTrailGeometry(trailStrength, yaw);

    return { stepTriggered };
  }

  private updateTrailGeometry(strength: number, yaw = 0): void {
    this.trailMat.opacity = strength;
    if (strength <= 0.01) return;

    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const attr = this.trailMesh.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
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
}
