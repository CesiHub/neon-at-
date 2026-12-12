import * as THREE from 'three';
import type { WeatherPhase } from '../types';
import { DISTRICTS, type DistrictTheme } from './districts';

const WEATHER_SEQUENCE: { phase: WeatherPhase; intensity: number; duration: number }[] = [
  { phase: 'drizzle', intensity: 0.28, duration: 20 },
  { phase: 'steady', intensity: 0.62, duration: 24 },
  { phase: 'downpour', intensity: 1.0, duration: 26 },
  { phase: 'clearing', intensity: 0.18, duration: 18 },
];

export interface AtmosphereStepResult {
  rainIntensity: number;
  weatherPhase: WeatherPhase;
  lightningFlash: number;
  thunderDelay: number | null;
  thunderStrength: number;
}

export class NightAtmosphere {
  public readonly skyGroup = new THREE.Group();
  private readonly scene: THREE.Scene;
  private readonly skyMat: THREE.ShaderMaterial;
  private readonly rainLines: THREE.LineSegments;
  private readonly rainMat: THREE.LineBasicMaterial;
  private readonly rainPositions: Float32Array;
  private readonly maxRainCount = 1100;
  private readonly skylineGroup = new THREE.Group();
  private readonly moonMesh: THREE.Mesh;
  private readonly moonHalo: THREE.Sprite;
  private readonly starPoints: THREE.Points;

  // Dynamic weather state
  private weatherTime = 14; // Start mid-way into drizzle transitioning into steady rain
  private weatherPhase: WeatherPhase = 'drizzle';
  private rainIntensity = 0.42;
  private rainOverride: number | null = null;

  // Lightning bolt & flash state
  private readonly lightningBolt: THREE.LineSegments;
  private readonly lightningMat: THREE.LineBasicMaterial;
  private readonly lightningPositions: Float32Array;
  private readonly lightningMaxSegments = 28;
  private lightningCooldown = 9.0;
  private lightningAge = 99;
  private lightningDuration = 0.36;
  private lightningFlash = 0;

  // District theme blending targets
  private targetTheme: DistrictTheme = DISTRICTS.downtown;
  private readonly baseBgColor = new THREE.Color(DISTRICTS.downtown.bgColor);
  private readonly baseFogColor = new THREE.Color(DISTRICTS.downtown.fogColor);
  private readonly flashTintColor = new THREE.Color(0x9ecaff);
  private readonly tmpColor = new THREE.Color();

  constructor(scene: THREE.Scene, windowTexture: THREE.Texture) {
    this.scene = scene;
    scene.background = new THREE.Color(DISTRICTS.downtown.bgColor);
    scene.fog = new THREE.FogExp2(DISTRICTS.downtown.fogColor, DISTRICTS.downtown.fogDensity);

    // 1. Sky Dome with vertical midnight gradient + dynamic lightning flash uniform
    const skyGeo = new THREE.SphereGeometry(280, 24, 16);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(DISTRICTS.downtown.skyTop) },
        midColor: { value: new THREE.Color(DISTRICTS.downtown.skyMid) },
        horizonColor: { value: new THREE.Color(DISTRICTS.downtown.skyHorizon) },
        flashAmount: { value: 0.0 },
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
      `,
    });
    const skyDome = new THREE.Mesh(skyGeo, this.skyMat);
    this.skyGroup.add(skyDome);

    // 2. Twinkling Starfield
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
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xd8ecff,
      size: 1.45,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.88,
      fog: false,
    });
    this.starPoints = new THREE.Points(starGeo, starMat);
    this.skyGroup.add(this.starPoints);

    // 3. Glowing Full Moon
    const moonCanvas = document.createElement('canvas');
    moonCanvas.width = 256;
    moonCanvas.height = 256;
    const mctx = moonCanvas.getContext('2d')!;
    const grad = mctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.75, '#dceeff');
    grad.addColorStop(1, '#9fc8f0');
    mctx.fillStyle = grad;
    mctx.fillRect(0, 0, 256, 256);
    mctx.fillStyle = 'rgba(130, 165, 205, 0.25)';
    const craters = [
      [96, 86, 26],
      [154, 118, 32],
      [112, 162, 22],
      [166, 74, 16],
      [82, 138, 18],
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

    // Soft Moon Halo Sprite
    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = 256;
    haloCanvas.height = 256;
    const hctx = haloCanvas.getContext('2d')!;
    const hgrad = hctx.createRadialGradient(128, 128, 18, 128, 128, 126);
    hgrad.addColorStop(0, 'rgba(210, 238, 255, 0.65)');
    hgrad.addColorStop(0.35, 'rgba(110, 185, 255, 0.24)');
    hgrad.addColorStop(1, 'rgba(40, 100, 200, 0.0)');
    hctx.fillStyle = hgrad;
    hctx.fillRect(0, 0, 256, 256);
    const haloTex = new THREE.CanvasTexture(haloCanvas);
    this.moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    this.moonHalo.position.copy(this.moonMesh.position);
    this.moonHalo.scale.set(86, 86, 1);
    this.skyGroup.add(this.moonHalo);

    // 4. Distant Jagged Sky Lightning Bolt
    this.lightningPositions = new Float32Array(this.lightningMaxSegments * 6);
    const boltGeo = new THREE.BufferGeometry();
    boltGeo.setAttribute('position', new THREE.BufferAttribute(this.lightningPositions, 3));
    this.lightningMat = new THREE.LineBasicMaterial({
      color: 0xeaf8ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    this.lightningBolt = new THREE.LineSegments(boltGeo, this.lightningMat);
    this.lightningBolt.frustumCulled = false;
    this.lightningBolt.visible = false;
    this.skyGroup.add(this.lightningBolt);

    // 5. Distant City Skyline
    this.buildDistantSkyline(windowTexture);
    this.skyGroup.add(this.skylineGroup);
    scene.add(this.skyGroup);

    // 6. Dynamic 3D Rain Streaks around the runner (scales active draw range with rainIntensity)
    this.rainPositions = new Float32Array(this.maxRainCount * 6);
    for (let i = 0; i < this.maxRainCount; i++) {
      this.resetDrop(i, 0, 0, true);
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 0xaad8ff,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    this.rainLines = new THREE.LineSegments(rainGeo, this.rainMat);
    this.rainLines.frustumCulled = false;
    scene.add(this.rainLines);
  }

  private buildDistantSkyline(windowTexture: THREE.Texture): void {
    const facadeTex = windowTexture.clone();
    facadeTex.needsUpdate = true;
    facadeTex.wrapS = THREE.RepeatWrapping;
    facadeTex.wrapT = THREE.RepeatWrapping;
    facadeTex.repeat.set(2, 5);
    facadeTex.colorSpace = THREE.SRGBColorSpace;

    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x26385c,
      map: facadeTex,
      emissive: new THREE.Color(0x1b3a66),
      emissiveMap: facadeTex,
      emissiveIntensity: 0.85,
      roughness: 0.65,
      metalness: 0.25,
    });

    const spireLightCyan = new THREE.MeshBasicMaterial({ color: 0x52e8ff });
    const spireLightPink = new THREE.MeshBasicMaterial({ color: 0xff52b8 });
    const spireLightWarm = new THREE.MeshBasicMaterial({ color: 0xffcf70 });

    const towerCount = 44;
    for (let i = 0; i < towerCount; i++) {
      const angle = (i / towerCount) * Math.PI * 2 + (i % 3) * 0.04;
      const radius = 108 + (i % 4) * 18 + Math.random() * 14;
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

    // Iconic tall illuminated broadcast spire
    const spireGroup = new THREE.Group();
    const baseCone = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 5.2, 76, 8),
      new THREE.MeshStandardMaterial({
        color: 0x243452,
        emissive: 0x1a3b68,
        emissiveIntensity: 0.75,
        roughness: 0.4,
        metalness: 0.6,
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

  public setDistrictTheme(theme: DistrictTheme): void {
    this.targetTheme = theme;
  }

  public setRainIntensityOverride(intensity: number | null): void {
    this.rainOverride = intensity === null ? null : Math.max(0.1, Math.min(1.0, intensity));
  }

  public getRainIntensity(): number {
    return this.rainIntensity;
  }

  public getWeatherPhase(): WeatherPhase {
    return this.weatherPhase;
  }

  public getLightningFlash(): number {
    return this.lightningFlash;
  }

  public triggerLightning(yaw = 0): { thunderDelay: number; thunderStrength: number } {
    this.lightningAge = 0;
    this.lightningDuration = 0.34 + Math.random() * 0.14;
    this.buildJaggedBolt(yaw);
    this.lightningBolt.visible = true;
    // Reset next storm cooldown based on rain intensity
    this.lightningCooldown = this.rainIntensity > 0.75 ? 5.5 + Math.random() * 5.5 : 11 + Math.random() * 9;
    return {
      thunderDelay: 0.55 + Math.random() * 0.75,
      thunderStrength: 0.65 + this.rainIntensity * 0.5,
    };
  }

  private buildJaggedBolt(yaw: number): void {
    // Place bolt in the forward sky cone relative to the runner's facing yaw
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
    const writeSeg = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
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

      // Occasional jagged fork branch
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
    (this.lightningBolt.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  private resetDrop(i: number, centerX: number, centerZ: number, randomY: boolean): void {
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

  public update(
    dt: number,
    focusX: number,
    focusY: number,
    focusZ: number,
    speed: number,
    yaw = 0,
    distanceMeters = 0
  ): AtmosphereStepResult {
    // 1. Dynamic weather cycle over time + distance
    this.weatherTime += dt;
    const totalCycle = WEATHER_SEQUENCE.reduce((acc, s) => acc + s.duration, 0);
    // Combine elapsed time with distance progress so longer runs naturally cycle through storms
    const cyclePos = (this.weatherTime + distanceMeters * 0.045) % totalCycle;
    let accum = 0;
    let targetIntensity = 0.5;
    let phase: WeatherPhase = 'steady';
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
      phase =
        targetIntensity > 0.8
          ? 'downpour'
          : targetIntensity > 0.45
            ? 'steady'
            : targetIntensity > 0.24
              ? 'drizzle'
              : 'clearing';
    }
    this.weatherPhase = phase;
    this.rainIntensity = THREE.MathUtils.lerp(
      this.rainIntensity,
      targetIntensity,
      Math.min(1, dt * 0.45)
    );

    // 2. Atmospheric Lightning Flash & Delayed Thunder Trigger
    let thunderDelay: number | null = null;
    let thunderStrength = 0;
    this.lightningCooldown -= dt * (0.45 + this.rainIntensity * 1.15);
    if (this.lightningCooldown <= 0 && this.rainIntensity >= 0.35) {
      const res = this.triggerLightning(yaw);
      thunderDelay = res.thunderDelay;
      thunderStrength = res.thunderStrength;
    }

    if (this.lightningAge < this.lightningDuration) {
      this.lightningAge += dt;
      const t = this.lightningAge / this.lightningDuration;
      // Crisp double-flicker envelope: sharp initial strike -> brief dip -> secondary flash -> fade
      if (t < 0.16) {
        this.lightningFlash = Math.sin((t / 0.16) * Math.PI * 0.5);
      } else if (t < 0.34) {
        this.lightningFlash = THREE.MathUtils.lerp(1.0, 0.28, (t - 0.16) / 0.18);
      } else if (t < 0.52) {
        this.lightningFlash = THREE.MathUtils.lerp(0.28, 0.92, (t - 0.34) / 0.18);
      } else {
        this.lightningFlash = Math.max(0, 0.92 * Math.pow(1 - (t - 0.52) / 0.48, 1.8));
      }
      this.lightningMat.opacity = Math.min(1, this.lightningFlash * 1.15);
      this.lightningBolt.visible = this.lightningFlash > 0.03;
    } else {
      this.lightningFlash = 0;
      this.lightningBolt.visible = false;
    }

    // 3. Smoothly blend sky dome, fog, and background toward current district + lightning flash
    const blend = Math.min(1, dt * 1.4);
    const t = this.targetTheme;
    this.baseBgColor.lerp(this.tmpColor.setHex(t.bgColor), blend);
    this.baseFogColor.lerp(this.tmpColor.setHex(t.fogColor), blend);
    (this.skyMat.uniforms.topColor.value as THREE.Color).lerp(this.tmpColor.setHex(t.skyTop), blend);
    (this.skyMat.uniforms.midColor.value as THREE.Color).lerp(this.tmpColor.setHex(t.skyMid), blend);
    (this.skyMat.uniforms.horizonColor.value as THREE.Color).lerp(
      this.tmpColor.setHex(t.skyHorizon),
      blend
    );
    this.skyMat.uniforms.flashAmount.value = this.lightningFlash;

    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.copy(this.baseBgColor).lerp(this.flashTintColor, this.lightningFlash * 0.55);
    }
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(this.baseFogColor).lerp(this.flashTintColor, this.lightningFlash * 0.48);
      const rainFogBoost = this.rainIntensity * 0.0014;
      this.scene.fog.density = THREE.MathUtils.lerp(
        this.scene.fog.density,
        t.fogDensity + rainFogBoost,
        blend
      );
    }

    // Dim stars slightly during heavy downpour
    const starMat = this.starPoints.material as THREE.PointsMaterial;
    starMat.opacity = THREE.MathUtils.lerp(0.92, 0.35, this.rainIntensity);

    // Keep sky dome, moon, stars, lightning, and 360-degree skyline anchored around runner
    this.skyGroup.position.set(focusX, 0, focusZ);

    // 4. Animate dynamic rain streaks (density, speed, wind slant, streak length scale with rainIntensity)
    const activeDrops = Math.floor(220 + this.rainIntensity * (this.maxRainCount - 220));
    this.rainLines.geometry.setDrawRange(0, activeDrops * 2);
    this.rainMat.opacity = Math.min(0.82, 0.16 + this.rainIntensity * 0.38 + this.lightningFlash * 0.25);

    const fallSpeed = (22 + this.rainIntensity * 22) + speed * 0.48;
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

      if (
        pos[idx + 1] < focusY - 5 ||
        Math.abs(pos[idx] - focusX) > 25 ||
        Math.abs(pos[idx + 2] - focusZ) > 25
      ) {
        this.resetDrop(i, focusX, focusZ, false);
      }
    }
    (this.rainLines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    return {
      rainIntensity: this.rainIntensity,
      weatherPhase: this.weatherPhase,
      lightningFlash: this.lightningFlash,
      thunderDelay,
      thunderStrength,
    };
  }
}
