import { isCoarsePointer } from '../platform';

export interface InputState {
  steer: number;            // -1 (left) to +1 (right)
  turnLeftPressed: boolean; // edge-triggered A / Left / swipe left
  turnRightPressed: boolean;// edge-triggered D / Right / swipe right
  jumpPressed: boolean;     // edge-triggered
  jumpHeld: boolean;        // held for mid-air glide when Wing Orb is active
  slidePressed: boolean;    // edge-triggered
  slideHeld: boolean;
  focusPressed: boolean;    // Q - Time-Slow (Odak Modu toggle)
  magnetPressed: boolean;   // E - Star Magnet (Yıldız Mıknatısı)
}

const SWIPE_VERTICAL_THRESHOLD = 20;
const SWIPE_HORIZONTAL_THRESHOLD = 18;
const SWIPE_TURN_THRESHOLD = 26;
const TAP_MAX_DURATION_MS = 260;

export class InputController {
  private keys = new Set<string>();
  private jumpQueued = false;
  private slideQueued = false;
  private focusQueued = false;
  private magnetQueued = false;
  private turnLeftQueued = false;
  private turnRightQueued = false;

  // Touch gesture state (tracked per active finger ID for multi-touch safety)
  private activeTouchId: number | null = null;
  private touchStartX = 0;
  private touchStartY = 0;
  private touchStartTime = 0;
  private touchActive = false;
  private touchMoved = false;
  private touchVerticalFired = false;
  private touchHoldingJump = false;
  private touchHoldingSlide = false;
  private touchSwipeTurnDir: -1 | 0 | 1 = 0;
  private touchSteer = 0;
  private touchSteerTimer = 0;

  private touchMode = isCoarsePointer();

  private prevGpJump = false;
  private prevGpSlide = false;
  private prevGpFocus = false;
  private prevGpMagnet = false;
  private prevGpLeft = false;
  private prevGpRight = false;
  private onAnyAction?: () => void;
  private onInputModeChange?: (isTouch: boolean) => void;

  private readonly handleKeyDown: (e: KeyboardEvent) => void;
  private readonly handleKeyUp: (e: KeyboardEvent) => void;
  private readonly handleTouchStart: (e: TouchEvent) => void;
  private readonly handleTouchMove: (e: TouchEvent) => void;
  private readonly handleTouchEnd: (e: TouchEvent) => void;
  private readonly handleTouchCancel: (e: TouchEvent) => void;
  private readonly handleWindowTouchDetect: () => void;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    onAnyAction?: () => void,
    onInputModeChange?: (isTouch: boolean) => void
  ) {
    this.onAnyAction = onAnyAction;
    this.onInputModeChange = onInputModeChange;

    this.handleWindowTouchDetect = () => {
      this.setTouchMode(true);
    };

    this.handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (
        [
          'ArrowLeft',
          'ArrowRight',
          'ArrowUp',
          'ArrowDown',
          'KeyA',
          'KeyD',
          'KeyW',
          'KeyS',
          'Space',
          'KeyQ',
          'KeyE',
        ].includes(e.code)
      ) {
        this.setTouchMode(false);
      }
      if (!this.keys.has(e.code)) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
          this.turnLeftQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === 'ArrowRight' || e.code === 'KeyD') {
          this.turnRightQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          this.jumpQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === 'ArrowDown' || e.code === 'KeyS' || e.code === 'ShiftLeft' || e.code === 'KeyC') {
          this.slideQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === 'KeyQ') {
          this.focusQueued = true;
          this.onAnyAction?.();
        }
        if (e.code === 'KeyE') {
          this.magnetQueued = true;
          this.onAnyAction?.();
        }
      }
      this.keys.add(e.code);
    };

    this.handleKeyUp = (e: KeyboardEvent) => {
      this.keys.delete(e.code);
    };

    this.handleTouchStart = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      this.setTouchMode(true);
      this.onAnyAction?.();

      if (this.activeTouchId !== null || e.changedTouches.length === 0) return;
      const t = e.changedTouches[0];
      this.activeTouchId = t.identifier;
      this.touchStartX = t.clientX;
      this.touchStartY = t.clientY;
      this.touchStartTime = performance.now();
      this.touchActive = true;
      this.touchMoved = false;
      this.touchVerticalFired = false;
      this.touchHoldingJump = false;
      this.touchHoldingSlide = false;
      this.touchSwipeTurnDir = 0;
    };

    this.handleTouchMove = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      if (!this.touchActive || this.activeTouchId === null) return;
      const t = this.findTouchById(e.touches, this.activeTouchId);
      if (!t) return;

      const dx = t.clientX - this.touchStartX;
      const dy = t.clientY - this.touchStartY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      // Vertical swipe (Up = Jump/Dash + optional hold-to-glide, Down = Instant Slide / Fast-Fall)
      if (!this.touchVerticalFired && absDy >= SWIPE_VERTICAL_THRESHOLD && absDy > absDx * 1.05) {
        this.touchMoved = true;
        this.touchVerticalFired = true;
        if (dy < 0) {
          this.jumpQueued = true;
          this.touchHoldingJump = true;
          this.touchHoldingSlide = false;
        } else {
          this.slideQueued = true;
          this.touchHoldingSlide = true;
          this.touchHoldingJump = false;
        }
        return;
      }

      // Horizontal swipe / drag (Left / Right lane switching & 90° turn carving)
      if (absDx >= SWIPE_HORIZONTAL_THRESHOLD && absDx >= absDy * 0.85) {
        this.touchMoved = true;
        this.touchSteer = Math.max(-1, Math.min(1, dx / 58));
        this.touchSteerTimer = 0.24;

        if (absDx >= SWIPE_TURN_THRESHOLD) {
          const dir: -1 | 1 = dx < 0 ? -1 : 1;
          if (this.touchSwipeTurnDir !== dir) {
            this.touchSwipeTurnDir = dir;
            if (dir < 0) this.turnLeftQueued = true;
            else this.turnRightQueued = true;
            // Re-anchor horizontal start so player can quickly flick the opposite way if needed
            this.touchStartX = t.clientX;
          }
        }
      }
    };

    this.handleTouchEnd = (e: TouchEvent) => {
      if (this.activeTouchId === null) return;
      const ended = this.findTouchById(e.changedTouches, this.activeTouchId);
      if (!ended) return;

      const elapsedMs = performance.now() - this.touchStartTime;
      // Crisp tap triggers Jump / Double-Jump Dash / Wing Orb Dash.
      // Holding longer (e.g. airborne glide) releases cleanly without triggering an accidental extra dash.
      if (this.touchActive && !this.touchMoved && elapsedMs < TAP_MAX_DURATION_MS) {
        this.jumpQueued = true;
      }
      this.resetTouchState();
    };

    this.handleTouchCancel = (e: TouchEvent) => {
      if (this.activeTouchId === null) return;
      if (this.findTouchById(e.changedTouches, this.activeTouchId)) {
        this.resetTouchState();
      }
    };

    window.addEventListener('keydown', this.handleKeyDown, { passive: false });
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('touchstart', this.handleWindowTouchDetect, { passive: true });
    this.canvas.addEventListener('touchstart', this.handleTouchStart, { passive: false });
    this.canvas.addEventListener('touchmove', this.handleTouchMove, { passive: false });
    this.canvas.addEventListener('touchend', this.handleTouchEnd, { passive: true });
    this.canvas.addEventListener('touchcancel', this.handleTouchCancel, { passive: true });
  }

  private findTouchById(list: TouchList, id: number): Touch | null {
    for (let i = 0; i < list.length; i++) {
      if (list[i].identifier === id) return list[i];
    }
    return null;
  }

  private resetTouchState(): void {
    this.activeTouchId = null;
    this.touchActive = false;
    this.touchMoved = false;
    this.touchVerticalFired = false;
    this.touchHoldingJump = false;
    this.touchHoldingSlide = false;
    this.touchSwipeTurnDir = 0;
  }

  private setTouchMode(isTouch: boolean): void {
    if (this.touchMode === isTouch) return;
    this.touchMode = isTouch;
    this.onInputModeChange?.(isTouch);
  }

  public isTouchMode(): boolean {
    return this.touchMode;
  }

  public triggerFocus(): void {
    this.focusQueued = true;
    this.onAnyAction?.();
  }

  public triggerMagnet(): void {
    this.magnetQueued = true;
    this.onAnyAction?.();
  }

  public poll(dt: number): InputState {
    let steer = 0;
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) steer -= 1;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) steer += 1;

    if (this.touchSteerTimer > 0) {
      this.touchSteerTimer = Math.max(0, this.touchSteerTimer - dt);
      if (steer === 0) steer = this.touchSteer;
    }

    let jumpHeld =
      this.keys.has('Space') ||
      this.keys.has('ArrowUp') ||
      this.keys.has('KeyW') ||
      (this.touchActive && (!this.touchMoved || this.touchHoldingJump));

    let slideHeld =
      this.keys.has('ArrowDown') ||
      this.keys.has('KeyS') ||
      this.keys.has('ShiftLeft') ||
      this.keys.has('KeyC') ||
      (this.touchActive && this.touchHoldingSlide);

    // Hardware gamepad support
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        const axisX = pad.axes[0] ?? 0;
        if (Math.abs(axisX) > 0.2) {
          steer = Math.max(-1, Math.min(1, axisX));
        }
        if (pad.buttons[14]?.pressed) steer = -1;
        if (pad.buttons[15]?.pressed) steer = 1;

        const gpLeft = Boolean(pad.buttons[14]?.pressed || axisX < -0.55);
        const gpRight = Boolean(pad.buttons[15]?.pressed || axisX > 0.55);
        const gpJump = Boolean(pad.buttons[0]?.pressed || pad.buttons[12]?.pressed);
        const gpSlide = Boolean(pad.buttons[1]?.pressed || pad.buttons[13]?.pressed);
        const gpFocus = Boolean(pad.buttons[4]?.pressed || pad.buttons[2]?.pressed);
        const gpMagnet = Boolean(pad.buttons[5]?.pressed || pad.buttons[3]?.pressed);
        if (gpLeft && !this.prevGpLeft) this.turnLeftQueued = true;
        if (gpRight && !this.prevGpRight) this.turnRightQueued = true;
        if (gpJump && !this.prevGpJump) this.jumpQueued = true;
        if (gpSlide && !this.prevGpSlide) this.slideQueued = true;
        if (gpFocus && !this.prevGpFocus) this.focusQueued = true;
        if (gpMagnet && !this.prevGpMagnet) this.magnetQueued = true;
        if (gpJump) jumpHeld = true;
        if (gpSlide) slideHeld = true;
        this.prevGpLeft = gpLeft;
        this.prevGpRight = gpRight;
        this.prevGpJump = gpJump;
        this.prevGpSlide = gpSlide;
        this.prevGpFocus = gpFocus;
        this.prevGpMagnet = gpMagnet;
        break;
      }
    } catch {
      // Ignore gamepad errors
    }

    const state: InputState = {
      steer,
      turnLeftPressed: this.turnLeftQueued,
      turnRightPressed: this.turnRightQueued,
      jumpPressed: this.jumpQueued,
      jumpHeld,
      slidePressed: this.slideQueued,
      slideHeld,
      focusPressed: this.focusQueued,
      magnetPressed: this.magnetQueued,
    };
    this.jumpQueued = false;
    this.slideQueued = false;
    this.focusQueued = false;
    this.magnetQueued = false;
    this.turnLeftQueued = false;
    this.turnRightQueued = false;
    return state;
  }

  public clearQueued(): void {
    this.jumpQueued = false;
    this.slideQueued = false;
    this.focusQueued = false;
    this.magnetQueued = false;
    this.turnLeftQueued = false;
    this.turnRightQueued = false;
    this.touchSteer = 0;
    this.touchSteerTimer = 0;
    this.resetTouchState();
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('touchstart', this.handleWindowTouchDetect);
    this.canvas.removeEventListener('touchstart', this.handleTouchStart);
    this.canvas.removeEventListener('touchmove', this.handleTouchMove);
    this.canvas.removeEventListener('touchend', this.handleTouchEnd);
    this.canvas.removeEventListener('touchcancel', this.handleTouchCancel);
  }
}
