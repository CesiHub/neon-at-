import * as THREE from 'three';
import { DISTRICTS, type DistrictId, type DistrictTheme } from './districts';

export interface DirBasis {
  dirIndex: number; // 0: -Z (North), 1: +X (East), 2: +Z (South), 3: -X (West)
  fx: number;
  fz: number;
  rx: number;
  rz: number;
  yaw: number;
}

export function getDirBasis(dirIndex: number): DirBasis {
  const d = ((dirIndex % 4) + 4) % 4;
  if (d === 0) return { dirIndex: 0, fx: 0, fz: -1, rx: 1, rz: 0, yaw: 0 };
  if (d === 1) return { dirIndex: 1, fx: 1, fz: 0, rx: 0, rz: 1, yaw: -Math.PI / 2 };
  if (d === 2) return { dirIndex: 2, fx: 0, fz: 1, rx: -1, rz: 0, yaw: Math.PI };
  return { dirIndex: 3, fx: -1, fz: 0, rx: 0, rz: -1, yaw: Math.PI / 2 };
}

export type TurnAllowed = 'left' | 'right' | 'both';

export interface TurnZoneInfo {
  allowed: TurnAllowed;
  turned: boolean;
  chosenDir: 'left' | 'right' | null;
  centerX: number;
  centerZ: number;
  leftBranchSeg: RooftopSegment | null;
  rightBranchSeg: RooftopSegment | null;
  chevronMeshes: THREE.Mesh[];
}

export interface SteamPuff {
  mesh: THREE.Mesh;
  baseY: number;
  phase: number;
  speed: number;
}

export interface RooftopSegment {
  id: number;
  district: DistrictId;
  group: THREE.Group;
  originX: number; // world X of entry-edge center
  originZ: number; // world Z of entry-edge center
  dirIndex: number;
  fx: number;
  fz: number;
  rx: number;
  rz: number;
  yaw: number;
  width: number;
  length: number;
  yTop: number;
  isJunction: boolean;
  turnZone: TurnZoneInfo | null;
  obstacles: ObstacleItem[];
  billboardMats: THREE.MeshStandardMaterial[];
  wetZones: WetZone[];
  wallRuns: WallRunPanel[];
  shards: StarShardItem[];
  wingOrbs: WingOrbItem[];
  steamPuffs: SteamPuff[];
}

// Obstacle/WetZone/WallRun coordinates are stored in SEGMENT-LOCAL space:
// lx in [-width/2 .. +width/2], lz in [-length .. 0] (0 is entry edge, -length is exit edge)
export interface ObstacleItem {
  type: 'ac' | 'billboard' | 'pillar';
  mesh: THREE.Object3D;
  lx: number;
  y: number;
  lz: number;
  halfWidth: number;
  halfDepth: number;
  minY: number; // world Y bottom of solid collider
  maxY: number; // world Y top of solid collider
  slidUnder?: boolean;
}

export interface WetZone {
  lx: number;
  y: number;
  lz: number;
  halfWidth: number;
  halfLength: number;
  triggered: boolean;
}

export interface WallRunPanel {
  side: 'left' | 'right';
  wallLx: number;        // local X center of solid wall panel
  halfThickness: number;
  lxFace: number;        // inner local X face the runner runs along
  yMin: number;
  yMax: number;
  lzStart: number;       // closer to 0 (entry)
  lzEnd: number;         // closer to -length (exit)
}

export interface StarShardItem {
  mesh: THREE.Object3D;
  x: number; // world X
  y: number; // world Y
  z: number; // world Z
  baseY: number;
  phase: number;
  collected: boolean;
}

export interface WingOrbItem {
  mesh: THREE.Object3D;
  x: number;
  y: number;
  z: number;
  baseY: number;
  phase: number;
  collected: boolean;
}

export interface RooftopAssets {
  rooftopColor: THREE.Texture;
  rooftopNormal: THREE.Texture;
  rooftopRoughness: THREE.Texture;
  windowTex: THREE.Texture;
  acTemplate: THREE.Object3D;
  billboardTemplate: THREE.Object3D;
  shardTemplate: THREE.Object3D;
  wingOrbTemplate: THREE.Object3D;
}

const TURKISH_NEON_SIGNS = [
  { text: 'YILDIZ', sub: 'GECE KOŞUSU', accent: '#3be8ff', accent2: '#ff4ec4' },
  { text: 'ÖZGÜRLÜK', sub: 'ÇATI HATTI 04', accent: '#ff52b8', accent2: '#48e5ff' },
  { text: 'NEON ŞEHİR', sub: 'YÜKSEK VOLTAJ', accent: '#52e8ff', accent2: '#a87bff' },
  { text: 'GECE', sub: 'DURMA • DEVAM ET', accent: '#a87bff', accent2: '#48e5ff' },
];

export class RooftopManager {
  public readonly root = new THREE.Group();
  private readonly shardsRoot = new THREE.Group();
  public segments: RooftopSegment[] = [];

  private nextId = 1;
  private patternIndex = 0;
  private turnCount = 0;
  private straightsSinceTurn = 0;
  private currentDistrict: DistrictId = 'downtown';
  private targetTheme: DistrictTheme = DISTRICTS.downtown;
  private readonly tmpColor = new THREE.Color();

  // Active generation cursor (world space)
  private cursorX = 0;
  private cursorY = 0;
  private cursorZ = 8;
  private cursorDir = 0;       // 0: -Z, 1: +X, 3: -X
  private netTurns = 0;        // -1 (West), 0 (North), +1 (East)
  private pendingJunction: RooftopSegment | null = null;

  private readonly signTextures: THREE.CanvasTexture[] = [];
  private readonly chevronTexLeft: THREE.CanvasTexture;
  private readonly chevronTexRight: THREE.CanvasTexture;
  private readonly chevronTexBoth: THREE.CanvasTexture;

  private readonly acHalfW: number;
  private readonly acHalfD: number;
  private readonly acHeight: number;
  private readonly bbHalfW: number;
  private readonly bbHalfD: number;
  private readonly bbHeight: number;

  private readonly rooftopMat: THREE.MeshStandardMaterial;
  private readonly facadeMat: THREE.MeshStandardMaterial;
  private readonly parapetMat: THREE.MeshStandardMaterial;
  private readonly trimCyanMat: THREE.MeshBasicMaterial;
  private readonly trimPinkMat: THREE.MeshBasicMaterial;
  private readonly trimWarnMat: THREE.MeshBasicMaterial;
  private readonly puddleMat: THREE.MeshStandardMaterial;
  private readonly wallPanelMat: THREE.MeshStandardMaterial;

  // Shared district prop materials
  private readonly industrialPipeMat: THREE.MeshStandardMaterial;
  private readonly skylightGlassMat: THREE.MeshStandardMaterial;
  private readonly holoArchMat: THREE.MeshBasicMaterial;
  private readonly spireMetalMat: THREE.MeshStandardMaterial;
  private readonly steamPuffGeo = new THREE.SphereGeometry(0.36, 7, 6);

  private readonly baseCyan = new THREE.Color(0x3ad6f5);
  private readonly peakCyan = new THREE.Color(0x96fbff);
  private readonly basePink = new THREE.Color(0xe63eb5);
  private readonly peakPink = new THREE.Color(0xff92e4);
  private readonly baseWarn = new THREE.Color(0xe64868);
  private readonly peakWarn = new THREE.Color(0xff92a8);

  // In-world glowing holographic Personal Best Gate
  private recordGateGroup: THREE.Group | null = null;
  private recordGateCanvas: HTMLCanvasElement | null = null;
  private recordGateTex: THREE.CanvasTexture | null = null;
  private recordGateRibbonMat: THREE.MeshBasicMaterial | null = null;
  private recordGatePassed = false;

  constructor(private readonly assets: RooftopAssets) {
    this.root.add(this.shardsRoot);

    // Measure exact template bounding boxes so colliders match visible meshes
    const acBox = new THREE.Box3().setFromObject(assets.acTemplate);
    const acSize = new THREE.Vector3();
    acBox.getSize(acSize);
    this.acHalfW = Math.max(0.85, acSize.x * 0.5);
    this.acHalfD = Math.max(0.5, acSize.z * 0.5);
    this.acHeight = Math.max(0.95, acSize.y);

    const bbBox = new THREE.Box3().setFromObject(assets.billboardTemplate);
    const bbSize = new THREE.Vector3();
    bbBox.getSize(bbSize);
    this.bbHalfW = Math.max(1.35, bbSize.x * 0.5);
    this.bbHalfD = Math.max(0.28, bbSize.z * 0.5);
    this.bbHeight = Math.max(2.6, bbSize.y);

    // Configure repeating PBR rooftop material
    const col = assets.rooftopColor;
    col.wrapS = THREE.RepeatWrapping;
    col.wrapT = THREE.RepeatWrapping;
    col.repeat.set(2, 6);
    col.colorSpace = THREE.SRGBColorSpace;

    const norm = assets.rooftopNormal;
    norm.wrapS = THREE.RepeatWrapping;
    norm.wrapT = THREE.RepeatWrapping;
    norm.repeat.set(2, 6);

    const rough = assets.rooftopRoughness;
    rough.wrapS = THREE.RepeatWrapping;
    rough.wrapT = THREE.RepeatWrapping;
    rough.repeat.set(2, 6);

    this.rooftopMat = new THREE.MeshStandardMaterial({
      color: 0x9cb8d8,
      map: col,
      normalMap: norm,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: rough,
      roughness: 0.28,
      metalness: 0.22,
    });

    const win = assets.windowTex.clone();
    win.needsUpdate = true;
    win.wrapS = THREE.RepeatWrapping;
    win.wrapT = THREE.RepeatWrapping;
    win.repeat.set(2, 9);
    win.colorSpace = THREE.SRGBColorSpace;

    this.facadeMat = new THREE.MeshStandardMaterial({
      color: 0x3b4e70,
      map: win,
      emissive: new THREE.Color(0x1f3a66),
      emissiveMap: win,
      emissiveIntensity: 0.72,
      roughness: 0.55,
      metalness: 0.3,
    });

    this.parapetMat = new THREE.MeshStandardMaterial({
      color: 0x1a2236,
      roughness: 0.45,
      metalness: 0.45,
    });

    this.trimCyanMat = new THREE.MeshBasicMaterial({ color: 0x48e5ff });
    this.trimPinkMat = new THREE.MeshBasicMaterial({ color: 0xff4ec4 });
    this.trimWarnMat = new THREE.MeshBasicMaterial({ color: 0xff5a7a });

    this.puddleMat = new THREE.MeshStandardMaterial({
      color: 0x38c8ff,
      emissive: new THREE.Color(0x1970a8),
      emissiveIntensity: 0.7,
      roughness: 0.06,
      metalness: 0.88,
      transparent: true,
      opacity: 0.72,
    });

    this.wallPanelMat = new THREE.MeshStandardMaterial({
      color: 0x1a2846,
      emissive: new THREE.Color(0x134a78),
      emissiveIntensity: 0.58,
      roughness: 0.3,
      metalness: 0.55,
    });

    this.industrialPipeMat = new THREE.MeshStandardMaterial({
      color: 0x3b3532,
      roughness: 0.52,
      metalness: 0.68,
    });

    this.skylightGlassMat = new THREE.MeshStandardMaterial({
      color: 0x62e8ff,
      emissive: new THREE.Color(0x2898d8),
      emissiveIntensity: 0.65,
      roughness: 0.12,
      metalness: 0.72,
      transparent: true,
      opacity: 0.76,
    });

    this.holoArchMat = new THREE.MeshBasicMaterial({
      color: 0x8ef7ff,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    this.spireMetalMat = new THREE.MeshStandardMaterial({
      color: 0x20263c,
      emissive: new THREE.Color(0x1c1438),
      emissiveIntensity: 0.5,
      roughness: 0.32,
      metalness: 0.78,
    });

    for (const spec of TURKISH_NEON_SIGNS) {
      this.signTextures.push(this.createNeonSignTexture(spec.text, spec.sub, spec.accent, spec.accent2));
    }

    this.chevronTexLeft = this.createTurnChevronTexture('left');
    this.chevronTexRight = this.createTurnChevronTexture('right');
    this.chevronTexBoth = this.createTurnChevronTexture('both');
  }

  private createNeonSignTexture(
    title: string,
    sub: string,
    accent: string,
    accent2: string
  ): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#090e20';
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = 'rgba(255,255,255,0.04)';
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
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#f2fcff';
    ctx.fillText(title, 256, 110);

    ctx.shadowColor = accent2;
    ctx.shadowBlur = 12;
    ctx.font = '700 24px "Chakra Petch", sans-serif';
    ctx.fillStyle = accent2;
    ctx.fillText(sub, 256, 176);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createTurnChevronTexture(mode: TurnAllowed): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, 512, 512);

    // Subtle neon corner pad frame
    ctx.strokeStyle = mode === 'both' ? 'rgba(180, 130, 255, 0.7)' : 'rgba(72, 229, 255, 0.75)';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 476, 476);

    const drawChevrons = (dir: -1 | 1, yCenter: number, color: string) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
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

    if (mode === 'left') {
      drawChevrons(-1, 256, '#48e5ff');
    } else if (mode === 'right') {
      drawChevrons(1, 256, '#ff52c8');
    } else {
      // T-junction: dual directional arrows!
      drawChevrons(-1, 165, '#48e5ff');
      drawChevrons(1, 345, '#ff52c8');
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  public worldToLocal(seg: RooftopSegment, wx: number, wz: number): { lx: number; lz: number; fwd: number } {
    const dx = wx - seg.originX;
    const dz = wz - seg.originZ;
    const lx = dx * seg.rx + dz * seg.rz;
    const fwd = dx * seg.fx + dz * seg.fz;
    return { lx, lz: -fwd, fwd };
  }

  public localToWorld(seg: RooftopSegment, lx: number, lz: number): { x: number; z: number } {
    const fwd = -lz;
    return {
      x: seg.originX + seg.rx * lx + seg.fx * fwd,
      z: seg.originZ + seg.rz * lx + seg.fz * fwd,
    };
  }

  public setDistrict(districtId: DistrictId): void {
    this.currentDistrict = districtId;
    this.targetTheme = DISTRICTS[districtId] ?? DISTRICTS.downtown;
  }

  public setRainWetness(rainIntensity: number): void {
    const r = Math.max(0.1, Math.min(1.0, rainIntensity));
    // Heavy downpour makes rooftops slicker and puddles glow brighter
    this.rooftopMat.roughness = THREE.MathUtils.lerp(0.36, 0.13, r);
    this.rooftopMat.metalness = THREE.MathUtils.lerp(0.18, 0.36, r);
    this.puddleMat.emissiveIntensity = THREE.MathUtils.lerp(0.5, 0.95, r);
    this.puddleMat.opacity = THREE.MathUtils.lerp(0.58, 0.84, r);
  }

  public reset(): void {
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
    this.currentDistrict = 'downtown';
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

    // Starting skyscraper — wide, clean runway with welcoming star shard line
    this.spawnStraightSegment({
      width: 9.2,
      length: 38,
      yTop: 0,
      originX: this.cursorX,
      originZ: this.cursorZ,
      dirIndex: 0,
      isStarter: true,
      advanceCursor: true,
    });
    this.straightsSinceTurn = 1;

    // Pre-generate ahead so skyline and first turn are rich right from the start
    this.ensureAhead(0, 0);
  }

  public commitTurn(junctionSeg: RooftopSegment, turnDir: 'left' | 'right'): RooftopSegment | null {
    const tz = junctionSeg.turnZone;
    if (!tz || tz.turned) return null;

    tz.turned = true;
    tz.chosenDir = turnDir;

    const chosenSeg = turnDir === 'left' ? tz.leftBranchSeg : tz.rightBranchSeg;
    if (!chosenSeg) return null;

    if (tz.allowed === 'both') {
      // Update active generation cursor to the end of the chosen branch's first segment!
      const basis = getDirBasis(chosenSeg.dirIndex);
      this.cursorDir = chosenSeg.dirIndex;
      this.cursorX = chosenSeg.originX + basis.fx * chosenSeg.length;
      this.cursorZ = chosenSeg.originZ + basis.fz * chosenSeg.length;
      this.cursorY = chosenSeg.yTop;
      this.netTurns += turnDir === 'right' ? 1 : -1;
      this.straightsSinceTurn = 1;
      this.pendingJunction = null;

      // Immediately extend rooftops ahead along the newly chosen branch
      this.ensureAhead(chosenSeg.originX, chosenSeg.originZ);
    }
    return chosenSeg;
  }

  public ensureAhead(playerX: number, playerZ: number): void {
    // If we have an unresolved T-junction ahead, wait until the player commits to a branch
    // (both left & right starter branches are already spawned and visible!)
    if (!this.pendingJunction) {
      let guard = 0;
      while (guard < 8) {
        guard++;
        const distToCursor = Math.hypot(this.cursorX - playerX, this.cursorZ - playerZ);
        if (distToCursor > 145) break;

        // Spawn a 90-degree Turn Junction every 2 straight rooftops!
        if (this.straightsSinceTurn >= 2) {
          const junction = this.spawnTurnJunction();
          if (junction.turnZone?.allowed === 'both') {
            this.pendingJunction = junction;
            break;
          }
          // For single-direction left/right turns, cursor already moved onto the new branch!
          continue;
        }

        // Otherwise spawn a straight rooftop across a jumpable gap
        const basis = getDirBasis(this.cursorDir);
        const gap = 5.4 + Math.random() * 2.2;
        this.cursorX += basis.fx * gap;
        this.cursorZ += basis.fz * gap;

        const deltaY = (Math.random() - 0.52) * 1.45;
        this.cursorY = Math.max(-4.0, Math.min(4.5, this.cursorY + deltaY));

        const width = 8.6 + (this.nextId % 2) * 0.6;
        const length = 34 + (this.patternIndex % 3) * 5;

        this.spawnStraightSegment({
          width,
          length,
          yTop: this.cursorY,
          originX: this.cursorX,
          originZ: this.cursorZ,
          dirIndex: this.cursorDir,
          isStarter: false,
          advanceCursor: true,
        });
        this.straightsSinceTurn++;
      }
    }

    // Recycle old rooftops far behind the player (keep at least last 6 segments)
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

  private spawnTurnJunction(): RooftopSegment {
    const basis = getDirBasis(this.cursorDir);
    const width = 12.6;
    const length = 12.6;
    const yTop = this.cursorY;
    const originX = this.cursorX;
    const originZ = this.cursorZ;

    // Choose allowed turn direction(s) while keeping netTurns in [-1, +1] so path never self-intersects!
    let allowed: TurnAllowed;
    if (this.netTurns === 0) {
      const cycle: TurnAllowed[] = ['right', 'both', 'left', 'both'];
      allowed = cycle[this.turnCount % cycle.length];
    } else if (this.netTurns > 0) {
      allowed = 'left';
    } else {
      allowed = 'right';
    }
    this.turnCount++;

    const group = new THREE.Group();
    group.position.set(originX, yTop, originZ);
    group.rotation.y = basis.yaw;

    const buildingHeight = 52;
    const bodyGeo = new THREE.BoxGeometry(width, buildingHeight, length);
    const bodyMesh = new THREE.Mesh(bodyGeo, [
      this.facadeMat,
      this.facadeMat,
      this.rooftopMat,
      this.parapetMat,
      this.facadeMat,
      this.facadeMat,
    ]);
    bodyMesh.position.set(0, -buildingHeight * 0.5, -length * 0.5);
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);

    // Closed far edge (+forward / -length) neon warning barrier so player clearly sees the road ends here!
    const farBarrier = new THREE.Mesh(new THREE.BoxGeometry(width - 0.2, 0.55, 0.34), this.parapetMat);
    farBarrier.position.set(0, 0.275, -length + 0.17);
    group.add(farBarrier);
    const farGlow = new THREE.Mesh(new THREE.BoxGeometry(width - 0.3, 0.14, 0.38), this.trimWarnMat);
    farGlow.position.set(0, 0.58, -length + 0.17);
    group.add(farGlow);

    // Close left or right side with glowing barrier if that side is NOT a turn option
    if (allowed === 'right') {
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.52, length), this.parapetMat);
      leftWall.position.set(-width * 0.5 + 0.16, 0.26, -length * 0.5);
      group.add(leftWall);
      const leftGlow = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, length - 0.2), this.trimWarnMat);
      leftGlow.position.set(-width * 0.5 + 0.16, 0.54, -length * 0.5);
      group.add(leftGlow);
    } else if (allowed === 'left') {
      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.52, length), this.parapetMat);
      rightWall.position.set(width * 0.5 - 0.16, 0.26, -length * 0.5);
      group.add(rightWall);
      const rightGlow = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, length - 0.2), this.trimWarnMat);
      rightGlow.position.set(width * 0.5 - 0.16, 0.54, -length * 0.5);
      group.add(rightGlow);
    }

    // Glowing neon directional chevron decal on the junction floor
    const chevronTex =
      allowed === 'left'
        ? this.chevronTexLeft
        : allowed === 'right'
          ? this.chevronTexRight
          : this.chevronTexBoth;
    const chevronMat = new THREE.MeshBasicMaterial({
      map: chevronTex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const chevronMesh = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 8.8), chevronMat);
    chevronMesh.rotation.x = -Math.PI / 2;
    chevronMesh.position.set(0, 0.05, -length * 0.5);
    group.add(chevronMesh);

    // Elevated holographic neon chevron sign on the far barrier for early visibility
    const holoMat = new THREE.MeshBasicMaterial({
      map: chevronTex,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const holoSign = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.0), holoMat);
    holoSign.position.set(0, 2.35, -length + 0.45);
    group.add(holoSign);

    const centerX = originX + basis.fx * (length * 0.5);
    const centerZ = originZ + basis.fz * (length * 0.5);

    const shards: StarShardItem[] = [];
    const seg: RooftopSegment = {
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
        chevronMeshes: [chevronMesh, holoSign],
      },
      obstacles: [],
      billboardMats: [],
      wetZones: [],
      wallRuns: [],
      shards,
      wingOrbs: [],
      steamPuffs: [],
    };

    // Guiding star shards arcing into the turn!
    this.addShard(seg, 0, 0.9, -2.5);
    if (allowed === 'left' || allowed === 'both') {
      this.addShard(seg, -3.5, 0.9, -length * 0.5);
    }
    if (allowed === 'right' || allowed === 'both') {
      this.addShard(seg, 3.5, 0.9, -length * 0.5);
    }

    this.segments.push(seg);
    this.root.add(group);

    // Spawn flush branching rooftop(s) extending from the open side(s) of the junction!
    if (allowed === 'left' || allowed === 'both') {
      const leftDir = (this.cursorDir + 3) % 4;
      const leftOriginX = centerX - basis.rx * (width * 0.5);
      const leftOriginZ = centerZ - basis.rz * (width * 0.5);
      const leftSeg = this.spawnStraightSegment({
        width: 9.0,
        length: 36,
        yTop,
        originX: leftOriginX,
        originZ: leftOriginZ,
        dirIndex: leftDir,
        isStarter: false,
        advanceCursor: allowed === 'left',
        noEntryGapShard: true,
      });
      seg.turnZone!.leftBranchSeg = leftSeg;
      if (allowed === 'left') {
        this.cursorDir = leftDir;
        this.netTurns -= 1;
        this.straightsSinceTurn = 1;
      }
    }

    if (allowed === 'right' || allowed === 'both') {
      const rightDir = (this.cursorDir + 1) % 4;
      const rightOriginX = centerX + basis.rx * (width * 0.5);
      const rightOriginZ = centerZ + basis.rz * (width * 0.5);
      const rightSeg = this.spawnStraightSegment({
        width: 9.0,
        length: 36,
        yTop,
        originX: rightOriginX,
        originZ: rightOriginZ,
        dirIndex: rightDir,
        isStarter: false,
        advanceCursor: allowed === 'right',
        noEntryGapShard: true,
      });
      seg.turnZone!.rightBranchSeg = rightSeg;
      if (allowed === 'right') {
        this.cursorDir = rightDir;
        this.netTurns += 1;
        this.straightsSinceTurn = 1;
      }
    }

    return seg;
  }

  private spawnStraightSegment(opts: {
    width: number;
    length: number;
    yTop: number;
    originX: number;
    originZ: number;
    dirIndex: number;
    isStarter: boolean;
    advanceCursor: boolean;
    noEntryGapShard?: boolean;
  }): RooftopSegment {
    const { width, length, yTop, originX, originZ, dirIndex, isStarter, advanceCursor, noEntryGapShard } = opts;
    const basis = getDirBasis(dirIndex);
    const buildingHeight = 52;

    const group = new THREE.Group();
    group.position.set(originX, yTop, originZ);
    group.rotation.y = basis.yaw;

    // Main skyscraper tower body extending down to the living city street below
    const bodyGeo = new THREE.BoxGeometry(width, buildingHeight, length);
    const bodyMesh = new THREE.Mesh(bodyGeo, [
      this.facadeMat,
      this.facadeMat,
      this.rooftopMat,
      this.parapetMat,
      this.facadeMat,
      this.facadeMat,
    ]);
    bodyMesh.position.set(0, -buildingHeight * 0.5, -length * 0.5);
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);

    // Side parapet low ledges + glowing neon edge strips
    const edgeMat = this.nextId % 2 === 0 ? this.trimCyanMat : this.trimPinkMat;
    for (const side of [-1, 1]) {
      const edgeX = side * (width * 0.5 - 0.14);
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, length), this.parapetMat);
      curb.position.set(edgeX, 0.12, -length * 0.5);
      group.add(curb);

      const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, length), edgeMat);
      neonStrip.position.set(edgeX - side * 0.12, 0.24, -length * 0.5);
      group.add(neonStrip);
    }

    // Bright cyan takeoff bar at the far edge (-length)
    const takeoffBar = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.4, 0.08, 0.26),
      this.trimCyanMat
    );
    takeoffBar.position.set(0, 0.05, -length + 0.22);
    group.add(takeoffBar);

    const seg: RooftopSegment = {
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
      steamPuffs: [],
    };

    // Add district-themed architectural edge/overhead silhouettes (outside playable obstacle lanes)
    if (!isStarter) {
      this.addDistrictProps(seg);
    }

    if (isStarter) {
      for (let i = 0; i < 4; i++) {
        this.addShard(seg, 0, 0.88, -14 - i * 3.4);
      }
      // Welcoming Wing Orb near the end of the starter rooftop so players experience extended flight early!
      this.addWingOrb(seg, 0, 1.55, -28.5);
      this.addWetZone(seg, 0, -length + 6.5, 2.3, 3.0);
    } else {
      const laneOffset = Math.min(2.45, width * 0.28);
      const leftLx = -laneOffset;
      const rightLx = laneOffset;
      const pattern = this.patternIndex % 5;
      this.patternIndex++;

      if (!noEntryGapShard) {
        // Place a high-arc Wing Orb over alternating rooftop gaps, or a star shard otherwise
        if (this.patternIndex % 2 === 0) {
          this.addWingOrb(seg, 0, 2.55, 2.4);
        } else {
          this.addShard(seg, 0, 2.15, 2.4);
        }
      }

      const lzRow1 = -10.0;
      const lzRow2 = -22.5;
      const lzRow3 = -34.5;
      const hasRow3 = -lzRow3 < length - 7.0;

      if (pattern === 0) {
        this.addBillboard(seg, 0, lzRow1);
        // Reward jumping/vaulting over the billboard with a glowing Wing Orb above it!
        this.addWingOrb(seg, 0, this.bbHeight + 0.72, lzRow1);
        this.addACUnit(seg, 0, lzRow2, true);
        if (hasRow3) {
          this.addACUnit(seg, leftLx, lzRow3, false);
          this.addACUnit(seg, rightLx, lzRow3, false);
          this.addShard(seg, 0, 0.88, lzRow3);
        }
      } else if (pattern === 1) {
        const side: 'left' | 'right' = this.patternIndex % 2 === 0 ? 'right' : 'left';
        const oppLx = side === 'right' ? leftLx : rightLx;
        this.addWallRunPanel(seg, -length * 0.5, 14.0, side);
        this.addWetZone(seg, 0, -6.5, 2.0, 2.6);
        this.addWingOrb(seg, 0, 2.1, -length + 5.5);
        if (hasRow3) {
          this.addACUnit(seg, oppLx, -length + 8.0, true);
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
          const side: 'left' | 'right' = this.nextId % 2 === 0 ? 'left' : 'right';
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

  private addDistrictProps(seg: RooftopSegment): void {
    const outerX = seg.width * 0.5 + 0.28;
    const g = seg.group;

    if (seg.district === 'downtown') {
      // Sleek corner neon signal beacons outside parapets
      for (const side of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.4, 6), this.parapetMat);
        pole.position.set(side * outerX, 1.7, -4.5);
        g.add(pole);
        const tip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, 0.18), this.trimCyanMat);
        tip.position.set(side * outerX, 3.35, -4.5);
        g.add(tip);
      }
    } else if (seg.district === 'industrial') {
      // Industrial outer conduit pipes + exhaust stacks + animated rising steam puffs!
      for (const side of [-1, 1]) {
        const pipe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, seg.length - 3, 8),
          this.industrialPipeMat
        );
        pipe.rotation.x = Math.PI / 2;
        pipe.position.set(side * (outerX + 0.12), 0.36, -seg.length * 0.5);
        g.add(pipe);

        // Exhaust chimneys mounted outside the parapet edge
        for (const zPos of [-8, -seg.length + 8]) {
          const stack = new THREE.Mesh(
            new THREE.CylinderGeometry(0.32, 0.42, 2.8, 8),
            this.industrialPipeMat
          );
          stack.position.set(side * (outerX + 0.45), 1.0, zPos);
          g.add(stack);

          const ring = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.36, 0.14, 8),
            this.trimCyanMat
          );
          ring.position.set(side * (outerX + 0.45), 2.32, zPos);
          g.add(ring);

          // 2 rising steam puffs per vent
          for (let p = 0; p < 2; p++) {
            const puffMat = new THREE.MeshBasicMaterial({
              color: 0xd8d0e4,
              transparent: true,
              opacity: 0.22,
              depthWrite: false,
            });
            const puff = new THREE.Mesh(this.steamPuffGeo, puffMat);
            puff.position.set(side * (outerX + 0.45), 2.55, zPos);
            g.add(puff);
            seg.steamPuffs.push({
              mesh: puff,
              baseY: 2.55,
              phase: p * Math.PI + Math.random() * 2,
              speed: 0.65 + Math.random() * 0.25,
            });
          }
        }
      }
    } else if (seg.district === 'atriums') {
      // Illuminated frosted glass skylight panels recessed flush along outer deck flanks
      const stripLen = Math.max(8, seg.length - 8);
      for (const side of [-1, 1]) {
        const skylight = new THREE.Mesh(
          new THREE.PlaneGeometry(1.15, stripLen),
          this.skylightGlassMat
        );
        skylight.rotation.x = -Math.PI / 2;
        skylight.position.set(side * (seg.width * 0.5 - 0.95), 0.025, -seg.length * 0.5);
        g.add(skylight);
      }

      // Sleek high-overhead holographic glass arches (y = 5.4, completely above jump clearance)
      for (const zPos of [-seg.length * 0.33, -seg.length * 0.68]) {
        const archH = 5.4;
        for (const side of [-1, 1]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, archH, 0.22), this.parapetMat);
          leg.position.set(side * (outerX + 0.05), archH * 0.5, zPos);
          g.add(leg);
        }
        const beam = new THREE.Mesh(
          new THREE.BoxGeometry(seg.width + 0.85, 0.22, 0.32),
          this.holoArchMat
        );
        beam.position.set(0, archH, zPos);
        g.add(beam);
        const trim = new THREE.Mesh(
          new THREE.BoxGeometry(seg.width + 0.9, 0.08, 0.36),
          this.trimPinkMat
        );
        trim.position.set(0, archH + 0.14, zPos);
        g.add(trim);
      }
    } else if (seg.district === 'spire') {
      // Tall glowing antenna array spires & beacon pylons flanking rooftop corners
      for (const side of [-1, 1]) {
        for (const zPos of [-5.5, -seg.length * 0.5, -seg.length + 5.5]) {
          const mastH = zPos === -seg.length * 0.5 ? 7.8 : 5.4;
          const mast = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.22, mastH, 6),
            this.spireMetalMat
          );
          mast.position.set(side * (outerX + 0.24), mastH * 0.5, zPos);
          g.add(mast);

          const beacon = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 8, 6),
            zPos === -seg.length * 0.5 ? this.trimCyanMat : this.trimPinkMat
          );
          beacon.position.set(side * (outerX + 0.24), mastH + 0.12, zPos);
          g.add(beacon);

          // Horizontal crossbar antenna
          const cross = new THREE.Mesh(
            new THREE.BoxGeometry(0.9, 0.06, 0.06),
            this.trimCyanMat
          );
          cross.position.set(side * (outerX + 0.24), mastH * 0.72, zPos);
          g.add(cross);
        }
      }
    }
  }

  private addACUnit(seg: RooftopSegment, lx: number, lz: number, withTopShard: boolean): void {
    const ac = this.assets.acTemplate.clone(true);
    ac.position.set(lx, 0, lz);
    seg.group.add(ac);

    seg.obstacles.push({
      type: 'ac',
      mesh: ac,
      lx,
      y: seg.yTop,
      lz,
      halfWidth: Math.max(0.7, this.acHalfW - 0.08),
      halfDepth: Math.max(0.4, this.acHalfD - 0.08),
      minY: seg.yTop,
      maxY: seg.yTop + this.acHeight - 0.04,
    });

    if (withTopShard) {
      this.addShard(seg, lx, this.acHeight + 1.05, lz);
    }
  }

  private addBillboard(seg: RooftopSegment, lx: number, lz: number): void {
    const bb = this.assets.billboardTemplate.clone(true);
    bb.position.set(lx, 0, lz);

    const tex = this.signTextures[(this.nextId + seg.obstacles.length) % this.signTextures.length];
    bb.traverse((child) => {
      if ((child as THREE.Mesh).isMesh && child.name === 'SignFace') {
        const m = child as THREE.Mesh;
        const signMat = new THREE.MeshStandardMaterial({
          map: tex,
          emissiveMap: tex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.88,
          roughness: 0.25,
        });
        m.material = signMat;
        seg.billboardMats.push(signMat);
      }
    });
    seg.group.add(bb);

    // Tight, fair billboard hitbox: matches sign panel without invisible top overhang
    seg.obstacles.push({
      type: 'billboard',
      mesh: bb,
      lx,
      y: seg.yTop,
      lz,
      halfWidth: Math.max(1.2, this.bbHalfW - 0.16),
      halfDepth: Math.max(0.2, this.bbHalfD - 0.04),
      minY: seg.yTop + 1.22,
      maxY: seg.yTop + this.bbHeight - 0.12,
    });

    const pillarOffset = Math.max(1.25, this.bbHalfW - 0.14);
    for (const side of [-1, 1]) {
      seg.obstacles.push({
        type: 'pillar',
        mesh: bb,
        lx: lx + side * pillarOffset,
        y: seg.yTop,
        lz,
        halfWidth: 0.12,
        halfDepth: 0.16,
        minY: seg.yTop,
        maxY: seg.yTop + this.bbHeight - 0.12,
      });
    }

    this.addShard(seg, lx, 0.56, lz + 1.6);
    this.addShard(seg, lx, 0.56, lz);
    this.addShard(seg, lx, 0.56, lz - 1.6);
  }

  private addWallRunPanel(
    seg: RooftopSegment,
    lzMid: number,
    wallLen: number,
    side: 'left' | 'right'
  ): void {
    const sSign = side === 'left' ? -1 : 1;
    const thickness = 0.52;
    const halfThickness = thickness * 0.5;
    const wallHeight = 3.7;
    const wallLx = sSign * (seg.width * 0.5 - halfThickness - 0.08);

    const wallMesh = new THREE.Mesh(
      new THREE.BoxGeometry(thickness, wallHeight, wallLen),
      this.wallPanelMat
    );
    wallMesh.position.set(wallLx, wallHeight * 0.5, lzMid);
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    seg.group.add(wallMesh);

    for (const hOff of [1.1, 2.0, 2.9]) {
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(thickness + 0.06, 0.1, wallLen - 0.35),
        this.trimCyanMat
      );
      stripe.position.set(wallLx, hOff, lzMid);
      seg.group.add(stripe);
    }

    const entryEdge = new THREE.Mesh(
      new THREE.BoxGeometry(thickness + 0.08, wallHeight, 0.18),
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
      lzEnd: lzMid - wallLen * 0.5 - 0.3,
    });

    for (let k = 0; k < 4; k++) {
      const t = (k / 3 - 0.5) * (wallLen - 2.6);
      this.addShard(seg, lxFace - sSign * 0.55, 1.9, lzMid - t);
    }
  }

  private addWetZone(
    seg: RooftopSegment,
    lx: number,
    lz: number,
    halfWidth: number,
    halfLength: number
  ): void {
    const puddle = new THREE.Mesh(
      new THREE.PlaneGeometry(halfWidth * 2, halfLength * 2),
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
      triggered: false,
    });
  }

  private addShard(seg: RooftopSegment, lx: number, localY: number, lz: number): void {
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
      collected: false,
    });
  }

  private addWingOrb(seg: RooftopSegment, lx: number, localY: number, lz: number): void {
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
      collected: false,
    });
  }

  public updateShards(
    time: number,
    dt = 0.016,
    magnetTarget?: { x: number; y: number; z: number } | null,
    beatPulse = 0
  ): void {
    const magnetRangeSq = 17.0 * 17.0;
    const clampedBeat = Math.max(0, Math.min(1, beatPulse));

    // Smoothly blend rooftop neon & architectural palette toward current district theme
    const blend = Math.min(1, dt * 1.8);
    const theme = this.targetTheme;
    this.baseCyan.lerp(this.tmpColor.setHex(theme.trimPrimaryBase), blend);
    this.peakCyan.lerp(this.tmpColor.setHex(theme.trimPrimaryPeak), blend);
    this.basePink.lerp(this.tmpColor.setHex(theme.trimSecondaryBase), blend);
    this.peakPink.lerp(this.tmpColor.setHex(theme.trimSecondaryPeak), blend);
    this.wallPanelMat.emissive.lerp(this.tmpColor.setHex(theme.wallEmissive), blend);
    this.facadeMat.emissive.lerp(this.tmpColor.setHex(theme.facadeEmissive), blend);
    this.rooftopMat.color.lerp(this.tmpColor.setHex(theme.rooftopTint), blend);

    // Beat-synced neon edge trims (subtle, readable synthwave pulse)
    this.trimCyanMat.color.copy(this.baseCyan).lerp(this.peakCyan, clampedBeat * 0.65);
    this.trimPinkMat.color.copy(this.basePink).lerp(this.peakPink, clampedBeat * 0.65);
    this.trimWarnMat.color.copy(this.baseWarn).lerp(this.peakWarn, clampedBeat * 0.6);

    const arrowOpacity = 0.66 + clampedBeat * 0.32;
    const arrowScale = 1.0 + clampedBeat * 0.045;
    const bbEmissive = 0.78 + clampedBeat * 0.34;

    if (this.recordGateRibbonMat) {
      this.recordGateRibbonMat.opacity = this.recordGatePassed
        ? 0.14
        : 0.22 + clampedBeat * 0.16;
    }

    for (const seg of this.segments) {
      if (seg.turnZone) {
        for (const m of seg.turnZone.chevronMeshes) {
          (m.material as THREE.MeshBasicMaterial).opacity = seg.turnZone.turned ? 0.32 : arrowOpacity;
          m.scale.setScalar(seg.turnZone.turned ? 1.0 : arrowScale);
        }
      }

      for (const bMat of seg.billboardMats) {
        bMat.emissiveIntensity = bbEmissive;
      }

      // Animate decorative rising steam puffs in Industrial Sector
      for (const puff of seg.steamPuffs) {
        const cycle = (time * puff.speed + puff.phase) % 1;
        puff.mesh.position.y = puff.baseY + cycle * 2.6;
        const sc = 0.65 + cycle * 1.4;
        puff.mesh.scale.setScalar(sc);
        (puff.mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin(cycle * Math.PI) * 0.26;
      }

      for (const s of seg.shards) {
        if (s.collected) continue;
        s.mesh.rotation.y = time * 2.8 + s.phase;

        if (magnetTarget) {
          const dx = magnetTarget.x - s.x;
          const dy = magnetTarget.y - s.y;
          const dz = magnetTarget.z - s.z;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < magnetRangeSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const pullSpeed = Math.min(34, 18 + (17 - dist) * 1.1);
            const step = Math.min(dist, pullSpeed * dt);
            s.x += (dx / dist) * step;
            s.y += (dy / dist) * step;
            s.z += (dz / dist) * step;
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
          if (distSq < magnetRangeSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const pullSpeed = Math.min(30, 16 + (17 - dist) * 0.95);
            const step = Math.min(dist, pullSpeed * dt);
            orb.x += (dx / dist) * step;
            orb.y += (dy / dist) * step;
            orb.z += (dz / dist) * step;
            orb.baseY = orb.y;
            orb.mesh.position.set(orb.x, orb.y, orb.z);
            continue;
          }
        }

        orb.mesh.position.set(orb.x, orb.baseY + Math.sin(time * 3.2 + orb.phase) * 0.18, orb.z);
      }
    }
  }

  private drawRecordGateCanvas(label: string, passed: boolean): void {
    if (!this.recordGateCanvas) return;
    const ctx = this.recordGateCanvas.getContext('2d')!;
    const w = this.recordGateCanvas.width;
    const h = this.recordGateCanvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = passed ? 'rgba(18, 38, 22, 0.72)' : 'rgba(10, 16, 36, 0.76)';
    ctx.fillRect(10, 10, w - 20, h - 20);

    const accent = passed ? '#7dffb2' : '#ffd866';
    const accent2 = '#48e5ff';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = accent2;
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.font = '700 44px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#fff9e6';
    ctx.fillText(`★ ${label} ★`, w / 2, h / 2 + 2);

    if (this.recordGateTex) {
      this.recordGateTex.needsUpdate = true;
    }
  }

  public spawnRecordGate(
    wx: number,
    wy: number,
    wz: number,
    dirIndex: number,
    label: string
  ): void {
    this.clearRecordGate();

    const basis = getDirBasis(dirIndex);
    const seg = this.findGroundAt(wx, wz);
    const gateY = seg ? seg.yTop : wy;
    const gateW = seg ? Math.min(8.6, seg.width - 0.6) : 8.0;

    const group = new THREE.Group();
    group.position.set(wx, gateY, wz);
    group.rotation.y = basis.yaw;

    const pillarMat = new THREE.MeshBasicMaterial({
      color: 0xffd866,
      transparent: true,
      opacity: 0.88,
    });
    const pillarGeo = new THREE.BoxGeometry(0.18, 4.4, 0.18);
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(side * (gateW * 0.5), 2.2, 0);
      group.add(pillar);
    }

    // Translucent holographic laser ribbon across the rooftop
    const ribbonMat = new THREE.MeshBasicMaterial({
      color: 0xffd866,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(gateW, 3.6), ribbonMat);
    ribbon.position.set(0, 1.85, 0);
    group.add(ribbon);
    this.recordGateRibbonMat = ribbonMat;

    // Overhead glowing holographic banner
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 144;
    this.recordGateCanvas = canvas;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.recordGateTex = tex;
    this.recordGatePassed = false;
    this.drawRecordGateCanvas(label, false);

    const bannerMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(gateW + 0.4, 1.35), bannerMat);
    banner.position.set(0, 4.25, 0);
    group.add(banner);

    this.recordGateGroup = group;
    this.root.add(group);
  }

  public updateRecordGateLabel(label: string): void {
    if (!this.recordGateGroup) return;
    this.drawRecordGateCanvas(label, this.recordGatePassed);
  }

  public markRecordGatePassed(label: string): void {
    if (!this.recordGateGroup) return;
    this.recordGatePassed = true;
    this.drawRecordGateCanvas(label, true);
    if (this.recordGateRibbonMat) {
      this.recordGateRibbonMat.color.setHex(0x66ffb2);
      this.recordGateRibbonMat.opacity = 0.14;
    }
  }

  public clearRecordGate(): void {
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

  public findGroundAt(wx: number, wz: number): RooftopSegment | null {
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
  public findActiveTurnZone(wx: number, wz: number, activeDirIndex: number): { seg: RooftopSegment; distToCenter: number; inWindow: boolean } | null {
    for (const seg of this.segments) {
      if (!seg.turnZone || seg.turnZone.turned) continue;
      if (seg.dirIndex !== activeDirIndex) continue;
      const { lx, fwd } = this.worldToLocal(seg, wx, wz);
      if (Math.abs(lx) <= seg.width * 0.65 && fwd >= -16 && fwd <= seg.length + 1.0) {
        const distToCenter = seg.length * 0.5 - fwd;
        // Turn input window: from 4.5m before the junction entry through the entire junction plaza!
        const inWindow = fwd >= -4.5 && fwd <= seg.length + 0.6;
        return { seg, distToCenter, inWindow };
      }
    }
    return null;
  }
}
