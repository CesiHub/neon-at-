import * as THREE from 'three';

interface TrafficCar {
  axis: 'x' | 'z';
  dir: 1 | -1;
  laneCoord: number;   // fixed road-lane coordinate perpendicular to travel (offset from grid)
  gridIndex: number;   // which street line (-2..+2)
  posAlong: number;    // coordinate along travel axis
  speed: number;
  length: number;
  width: number;
  height: number;
}

interface Pedestrian {
  axis: 'x' | 'z';
  dir: 1 | -1;
  sidewalkOffset: number;
  gridIndex: number;
  posAlong: number;
  speed: number;
  phase: number;
}

const STREET_Y = -44;
const TILE_SIZE = 48; // Distance between parallel avenues (matches city block scale)
const ROAD_HALF_W = 6.2;
const SIDEWALK_EDGE = 7.4;

export class LivingCityStreet {
  public readonly root = new THREE.Group();
  private readonly snappedGroup = new THREE.Group();

  // Instanced traffic meshes
  private readonly carCount = 48;
  private readonly cars: TrafficCar[] = [];
  private readonly carBodyInst: THREE.InstancedMesh;
  private readonly carCabinInst: THREE.InstancedMesh;
  private readonly headlightInst: THREE.InstancedMesh;
  private readonly headlightBeamInst: THREE.InstancedMesh;
  private readonly taillightInst: THREE.InstancedMesh;

  // Instanced pedestrian meshes
  private readonly pedCount = 64;
  private readonly peds: Pedestrian[] = [];
  private readonly pedBodyInst: THREE.InstancedMesh;
  private readonly pedHeadInst: THREE.InstancedMesh;

  private readonly dummy = new THREE.Object3D();
  private lastSnapX = Number.NaN;
  private lastSnapZ = Number.NaN;
  private animTime = 0;

  constructor(scene: THREE.Scene) {
    this.root.position.y = STREET_Y;
    this.root.add(this.snappedGroup);

    // 1. Textured asphalt road network + sidewalks + lane markings + crosswalks
    const streetTex = this.createCityBlockTexture();
    streetTex.wrapS = THREE.RepeatWrapping;
    streetTex.wrapT = THREE.RepeatWrapping;
    const tilesAcross = 7;
    streetTex.repeat.set(tilesAcross, tilesAcross);
    streetTex.colorSpace = THREE.SRGBColorSpace;

    const planeSize = TILE_SIZE * tilesAcross;
    const groundMat = new THREE.MeshStandardMaterial({
      map: streetTex,
      roughness: 0.42,
      metalness: 0.18,
      emissive: new THREE.Color(0x101c34),
      emissiveMap: streetTex,
      emissiveIntensity: 0.55,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(planeSize, planeSize), groundMat);
    ground.rotation.x = -Math.PI / 2;
    this.snappedGroup.add(ground);

    // 2. Instanced street lamps & glowing asphalt light pools along the snapped grid
    this.buildStreetLamps();

    // 3. Instanced moving cars (bodies, cabins, glowing headlights, headlight ground beams, red taillights)
    const bodyGeo = new THREE.BoxGeometry(1.9, 0.72, 4.1);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.65,
    });
    this.carBodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, this.carCount);
    this.carBodyInst.frustumCulled = false;

    const cabinGeo = new THREE.BoxGeometry(1.62, 0.54, 2.05);
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x0c1628,
      roughness: 0.15,
      metalness: 0.8,
    });
    this.carCabinInst = new THREE.InstancedMesh(cabinGeo, cabinMat, this.carCount);
    this.carCabinInst.frustumCulled = false;

    const lightGeo = new THREE.BoxGeometry(0.42, 0.24, 0.18);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff3cc });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
    // 2 headlights & 2 taillights per car
    this.headlightInst = new THREE.InstancedMesh(lightGeo, headMat, this.carCount * 2);
    this.headlightInst.frustumCulled = false;
    this.taillightInst = new THREE.InstancedMesh(lightGeo, tailMat, this.carCount * 2);
    this.taillightInst.frustumCulled = false;

    // Soft additive headlight cone on wet asphalt ahead of each car
    const beamTex = this.createHeadlightBeamTexture();
    const beamGeo = new THREE.PlaneGeometry(3.2, 7.5);
    beamGeo.rotateX(-Math.PI / 2);
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.headlightBeamInst = new THREE.InstancedMesh(beamGeo, beamMat, this.carCount);
    this.headlightBeamInst.frustumCulled = false;

    this.root.add(
      this.carBodyInst,
      this.carCabinInst,
      this.headlightInst,
      this.headlightBeamInst,
      this.taillightInst
    );

    this.initTraffic();

    // 4. Instanced stylized pedestrians walking along sidewalks
    const pedBodyGeo = new THREE.CapsuleGeometry(0.24, 0.72, 4, 6);
    const pedBodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0x182a44),
      emissiveIntensity: 0.45,
      roughness: 0.6,
    });
    this.pedBodyInst = new THREE.InstancedMesh(pedBodyGeo, pedBodyMat, this.pedCount);
    this.pedBodyInst.frustumCulled = false;

    const pedHeadGeo = new THREE.SphereGeometry(0.2, 6, 6);
    const pedHeadMat = new THREE.MeshBasicMaterial({ color: 0xe6d6c8 });
    this.pedHeadInst = new THREE.InstancedMesh(pedHeadGeo, pedHeadMat, this.pedCount);
    this.pedHeadInst.frustumCulled = false;

    this.root.add(this.pedBodyInst, this.pedHeadInst);
    this.initPedestrians();

    scene.add(this.root);
    this.update(0.016, 0, 0);
  }

  private createCityBlockTexture(): THREE.CanvasTexture {
    const size = 1024;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;

    // Base dark urban courtyard / building plinth
    ctx.fillStyle = '#090e1c';
    ctx.fillRect(0, 0, size, size);

    // Subtle concrete block grid on plazas
    ctx.strokeStyle = 'rgba(70, 110, 165, 0.12)';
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

    // Road band runs through the center (0.5 * size) along both X and Y axes
    const cx = size * 0.5;
    const roadHalfPx = (ROAD_HALF_W / TILE_SIZE) * size;      // ~132px
    const walkHalfPx = ((SIDEWALK_EDGE + 1.8) / TILE_SIZE) * size; // ~196px

    // Sidewalks (lighter cool slate concrete)
    ctx.fillStyle = '#1b273e';
    ctx.fillRect(cx - walkHalfPx, 0, walkHalfPx * 2, size);
    ctx.fillRect(0, cx - walkHalfPx, size, walkHalfPx * 2);

    // Subtle sidewalk curb highlight
    ctx.strokeStyle = 'rgba(110, 175, 235, 0.28)';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - roadHalfPx - 2, 0, roadHalfPx * 2 + 4, size);
    ctx.strokeRect(0, cx - roadHalfPx - 2, size, roadHalfPx * 2 + 4);

    // Dark wet asphalt roads
    ctx.fillStyle = '#0b101b';
    ctx.fillRect(cx - roadHalfPx, 0, roadHalfPx * 2, size);
    ctx.fillRect(0, cx - roadHalfPx, size, roadHalfPx * 2);

    // Subtle wet asphalt sheen streaks
    ctx.fillStyle = 'rgba(65, 130, 210, 0.08)';
    ctx.fillRect(cx - roadHalfPx + 14, 0, 26, size);
    ctx.fillRect(cx + roadHalfPx - 40, 0, 26, size);
    ctx.fillRect(0, cx - roadHalfPx + 14, size, 26);
    ctx.fillRect(0, cx + roadHalfPx - 40, size, 26);

    // Yellow/amber double center divider lines (stopping before intersection)
    const interMargin = roadHalfPx + 32;
    ctx.fillStyle = '#e5b84b';
    const drawCenterLines = (vertical: boolean) => {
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

    // Dashed white lane markings on outer lanes
    ctx.fillStyle = 'rgba(205, 230, 255, 0.55)';
    const laneOff = roadHalfPx * 0.52;
    for (let pos = 12; pos < size; pos += 44) {
      if (Math.abs(pos - cx) < interMargin) continue;
      ctx.fillRect(cx - laneOff - 1.5, pos, 3, 22);
      ctx.fillRect(cx + laneOff - 1.5, pos, 3, 22);
      ctx.fillRect(pos, cx - laneOff - 1.5, 22, 3);
      ctx.fillRect(pos, cx + laneOff - 1.5, 22, 3);
    }

    // Crisp illuminated crosswalk zebra stripes at all 4 sides of the intersection
    ctx.fillStyle = 'rgba(220, 240, 255, 0.72)';
    const stripeCount = 7;
    const span = roadHalfPx * 1.72;
    for (let i = 0; i < stripeCount; i++) {
      const t = -span * 0.5 + (i / (stripeCount - 1)) * span;
      // Top & bottom crosswalks
      ctx.fillRect(cx + t - 7, cx - roadHalfPx - 24, 14, 22);
      ctx.fillRect(cx + t - 7, cx + roadHalfPx + 2, 14, 22);
      // Left & right crosswalks
      ctx.fillRect(cx - roadHalfPx - 24, cx + t - 7, 22, 14);
      ctx.fillRect(cx + roadHalfPx + 2, cx + t - 7, 22, 14);
    }

    return new THREE.CanvasTexture(c);
  }

  private createLightPoolTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(255, 215, 140, 0.85)');
    g.addColorStop(0.45, 'rgba(130, 200, 255, 0.32)');
    g.addColorStop(1, 'rgba(30, 80, 160, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  private createHeadlightBeamTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createLinearGradient(64, 128, 64, 0);
    g.addColorStop(0, 'rgba(255, 244, 200, 0.85)');
    g.addColorStop(0.55, 'rgba(200, 232, 255, 0.25)');
    g.addColorStop(1, 'rgba(120, 190, 255, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(42, 128);
    ctx.lineTo(86, 128);
    ctx.lineTo(124, 0);
    ctx.lineTo(4, 0);
    ctx.closePath();
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  private buildStreetLamps(): void {
    const positions: { x: number; z: number; armDx: number; armDz: number; warm: boolean }[] = [];
    // Place street lamps along roads in a 5x5 tile radius around snapped center
    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        const cx = gx * TILE_SIZE;
        const cz = gz * TILE_SIZE;
        // 4 corner lamps near each intersection + 2 mid-block lamps
        const offsets = [
          { x: cx - SIDEWALK_EDGE, z: cz - 14, armDx: 1.1, armDz: 0, warm: true },
          { x: cx + SIDEWALK_EDGE, z: cz + 14, armDx: -1.1, armDz: 0, warm: false },
          { x: cx - 16, z: cz + SIDEWALK_EDGE, armDx: 0, armDz: -1.1, warm: true },
          { x: cx + 16, z: cz - SIDEWALK_EDGE, armDx: 0, armDz: 1.1, warm: false },
        ];
        for (const o of offsets) {
          positions.push(o);
        }
      }
    }

    const count = positions.length;
    const poleGeo = new THREE.CylinderGeometry(0.12, 0.16, 6.2, 6);
    const poleMat = new THREE.MeshStandardMaterial({
      color: 0x263550,
      roughness: 0.4,
      metalness: 0.7,
    });
    const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, count);

    const bulbGeo = new THREE.SphereGeometry(0.36, 8, 6);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const bulbInst = new THREE.InstancedMesh(bulbGeo, bulbMat, count);

    const poolTex = this.createLightPoolTexture();
    const poolGeo = new THREE.PlaneGeometry(11.5, 11.5);
    poolGeo.rotateX(-Math.PI / 2);
    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const poolInst = new THREE.InstancedMesh(poolGeo, poolMat, count);

    const warmCol = new THREE.Color(0xffd48a);
    const cyanCol = new THREE.Color(0x7beeff);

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

  private initTraffic(): void {
    const carPalette = [
      new THREE.Color(0x283a5c),
      new THREE.Color(0x1f2b42),
      new THREE.Color(0x4a2444),
      new THREE.Color(0x1d4558),
      new THREE.Color(0x3a4864),
      new THREE.Color(0x523142),
    ];

    for (let i = 0; i < this.carCount; i++) {
      const axis: 'x' | 'z' = i % 2 === 0 ? 'z' : 'x';
      const dir: 1 | -1 = (i >> 1) % 2 === 0 ? 1 : -1;
      const gridIndex = (i % 5) - 2; // -2, -1, 0, +1, +2
      const outerLane = (i % 3 === 0 ? 1.85 : 4.2);
      // Right-hand traffic lane offset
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
        height: 0.7 + Math.random() * 0.22,
      });

      this.carBodyInst.setColorAt(i, carPalette[i % carPalette.length]);
    }
    if (this.carBodyInst.instanceColor) {
      this.carBodyInst.instanceColor.needsUpdate = true;
    }
  }

  private initPedestrians(): void {
    const coatPalette = [
      new THREE.Color(0x48b8ff),
      new THREE.Color(0xff68b8),
      new THREE.Color(0x9cb8d8),
      new THREE.Color(0xffc978),
      new THREE.Color(0x7c86ff),
      new THREE.Color(0xd8e6f8),
    ];

    for (let i = 0; i < this.pedCount; i++) {
      const axis: 'x' | 'z' = i % 2 === 0 ? 'z' : 'x';
      const dir: 1 | -1 = (i >> 1) % 2 === 0 ? 1 : -1;
      const gridIndex = (i % 5) - 2;
      const side = (i % 4 < 2 ? 1 : -1);
      const sidewalkOffset = side * (SIDEWALK_EDGE + 0.5 + Math.random() * 1.1);
      this.peds.push({
        axis,
        dir,
        sidewalkOffset,
        gridIndex,
        posAlong: (Math.random() - 0.5) * 190,
        speed: 1.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      });
      this.pedBodyInst.setColorAt(i, coatPalette[i % coatPalette.length]);
    }
    if (this.pedBodyInst.instanceColor) {
      this.pedBodyInst.instanceColor.needsUpdate = true;
    }
  }

  public update(dt: number, focusX: number, focusZ: number): void {
    this.animTime += dt;

    // Snap static street block grid to nearest TILE_SIZE around focusX, focusZ
    const snapX = Math.round(focusX / TILE_SIZE) * TILE_SIZE;
    const snapZ = Math.round(focusZ / TILE_SIZE) * TILE_SIZE;
    if (snapX !== this.lastSnapX || snapZ !== this.lastSnapZ) {
      this.snappedGroup.position.set(snapX, 0, snapZ);
      this.lastSnapX = snapX;
      this.lastSnapZ = snapZ;
    }

    const wrapHalf = 115;

    // Update moving traffic cars
    for (let i = 0; i < this.carCount; i++) {
      const car = this.cars[i];
      car.posAlong += car.dir * car.speed * dt;

      // Wrap relative to focus along the travel axis
      const focusAlong = car.axis === 'z' ? focusZ : focusX;
      while (car.posAlong > focusAlong + wrapHalf) car.posAlong -= wrapHalf * 2;
      while (car.posAlong < focusAlong - wrapHalf) car.posAlong += wrapHalf * 2;

      const roadCenter = (car.axis === 'z' ? snapX : snapZ) + car.gridIndex * TILE_SIZE;
      let wx: number;
      let wz: number;
      let rotY: number;
      if (car.axis === 'z') {
        wx = roadCenter - car.laneCoord;
        wz = car.posAlong;
        rotY = car.dir > 0 ? 0 : Math.PI; // +Z forward when rotY=0
      } else {
        wx = car.posAlong;
        wz = roadCenter + car.laneCoord;
        rotY = car.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      }

      const fwdX = Math.sin(rotY);
      const fwdZ = Math.cos(rotY);
      const rightX = Math.cos(rotY);
      const rightZ = -Math.sin(rotY);

      // Car lower body
      this.dummy.position.set(wx, 0.55, wz);
      this.dummy.rotation.set(0, rotY, 0);
      this.dummy.scale.set(car.width / 1.9, car.height / 0.72, car.length / 4.1);
      this.dummy.updateMatrix();
      this.carBodyInst.setMatrixAt(i, this.dummy.matrix);

      // Car cabin
      this.dummy.position.set(wx - fwdX * 0.2, 0.55 + car.height * 0.68, wz - fwdZ * 0.2);
      this.dummy.scale.set(car.width / 1.9, 1, car.length / 4.1);
      this.dummy.updateMatrix();
      this.carCabinInst.setMatrixAt(i, this.dummy.matrix);

      // Headlights (2 front lamps)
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

        // Taillights (2 rear red lamps)
        this.dummy.position.set(
          wx - fwdX * halfL + rightX * side * halfW,
          0.58,
          wz - fwdZ * halfL + rightZ * side * halfW
        );
        this.dummy.updateMatrix();
        this.taillightInst.setMatrixAt(i * 2 + s, this.dummy.matrix);
      }

      // Glowing headlight beam on wet asphalt ahead of car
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

    // Update stylized walking pedestrians on sidewalks
    const pedWrap = 95;
    for (let i = 0; i < this.pedCount; i++) {
      const p = this.peds[i];
      p.posAlong += p.dir * p.speed * dt;

      const focusAlong = p.axis === 'z' ? focusZ : focusX;
      while (p.posAlong > focusAlong + pedWrap) p.posAlong -= pedWrap * 2;
      while (p.posAlong < focusAlong - pedWrap) p.posAlong += pedWrap * 2;

      const roadCenter = (p.axis === 'z' ? snapX : snapZ) + p.gridIndex * TILE_SIZE;
      const wx = p.axis === 'z' ? roadCenter + p.sidewalkOffset : p.posAlong;
      const wz = p.axis === 'z' ? p.posAlong : roadCenter + p.sidewalkOffset;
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
}
