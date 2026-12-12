export class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmEl: HTMLAudioElement | null = null;
  private muted = false;
  private unlocked = false;
  private fallbackTimer: number | null = null;
  private fallbackStep = 0;

  // Dynamic time-scale (Focus Mode) & rain ambience nodes
  private timeScale = 1.0;
  private rainIntensity = 0.45;
  private rainGain: GainNode | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private rainSrc: AudioBufferSourceNode | null = null;

  constructor(initialMuted = false) {
    this.muted = initialMuted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.85, this.ctx.currentTime, 0.03);
    }
    if (this.bgmEl) {
      this.bgmEl.muted = mute;
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  private getPitchScale(): number {
    return 0.58 + 0.42 * Math.max(0.35, Math.min(1.0, this.timeScale));
  }

  private getDurScale(): number {
    return 1 / Math.max(0.55, this.getPitchScale());
  }

  public unlock(): void {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.bgmEl && this.bgmEl.paused && !this.muted) {
        this.bgmEl.play().catch(() => {});
      }
      return;
    }
    this.unlocked = true;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.85;
        this.masterGain.connect(this.ctx.destination);
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        this.startRainAmbience();
      }
    } catch {
      // WebAudio unavailable
    }

    // Start local generated synthwave/lo-fi BGM loop, with WebAudio synth fallback
    try {
      const audio = new Audio('assets/audio/bgm.mp3');
      audio.loop = true;
      audio.volume = 0.4;
      audio.muted = this.muted;
      this.bgmEl = audio;
      audio.play().catch(() => {
        this.startSynthBgmFallback();
      });
    } catch {
      this.startSynthBgmFallback();
    }
  }

  private startRainAmbience(): void {
    if (!this.ctx || !this.masterGain || this.rainSrc) return;
    try {
      const sr = this.ctx.sampleRate;
      const len = sr * 3;
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      // Pink-ish noise for warm rain ambience
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.14) * 0.55;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const highpass = this.ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 320;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1500;
      lowpass.Q.value = 0.6;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.05;

      src.connect(highpass).connect(lowpass).connect(gain).connect(this.masterGain);
      src.start();

      this.rainSrc = src;
      this.rainFilter = lowpass;
      this.rainGain = gain;
      this.applyRainAmbienceParams();
    } catch {
      // Ignore rain ambience setup errors
    }
  }

  private applyRainAmbienceParams(): void {
    if (!this.ctx || !this.rainGain || !this.rainFilter) return;
    const now = this.ctx.currentTime;
    const r = Math.max(0.1, Math.min(1.0, this.rainIntensity));
    const ts = Math.max(0.4, Math.min(1.0, this.timeScale));
    // Gain scales from soft drizzle (0.024) to heavy downpour (0.145)
    const targetGain = (0.022 + r * r * 0.12) * (0.7 + 0.3 * ts);
    const targetFreq = (850 + r * 1950) * (0.55 + 0.45 * ts);
    this.rainGain.gain.setTargetAtTime(targetGain, now, 0.18);
    this.rainFilter.frequency.setTargetAtTime(targetFreq, now, 0.18);
  }

  public setRainIntensity(intensity: number): void {
    const clamped = Math.max(0.1, Math.min(1.0, intensity));
    if (Math.abs(clamped - this.rainIntensity) > 0.015) {
      this.rainIntensity = clamped;
      this.applyRainAmbienceParams();
    }
  }

  public playThunder(delaySec = 0.75, strength = 0.85): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime + Math.max(0.05, delaySec);
    const s = Math.max(0.4, Math.min(1.2, strength));
    const ps = this.getPitchScale();
    const duration = (2.4 + Math.random() * 1.1) * this.getDurScale();

    try {
      const sr = this.ctx.sampleRate;
      const len = Math.max(1, Math.floor(sr * duration));
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);

      // Rolling thunder noise with double-peak rumble envelope
      let brown = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const white = Math.random() * 2 - 1;
        brown = (brown + 0.045 * white) / 1.045;
        const env =
          Math.pow(1 - t, 1.35) *
          (0.65 + 0.35 * Math.sin(t * Math.PI * 5.2 + 0.6)) *
          Math.min(1, t * 14);
        data[i] = (brown * 2.8 + white * 0.18) * env;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280 * ps, now);
      filter.frequency.exponentialRampToValueAtTime(78 * ps, now + duration);
      filter.Q.value = 1.2;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.32 * s, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);

      src.connect(filter).connect(g).connect(this.masterGain);
      src.start(now);
      src.stop(now + duration + 0.05);

      // Deep sub-bass boom on initial thunder clap
      const sub = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(72 * ps, now);
      sub.frequency.exponentialRampToValueAtTime(32 * ps, now + 0.85 * this.getDurScale());
      sg.gain.setValueAtTime(0.18 * s, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.9 * this.getDurScale());
      sub.connect(sg).connect(this.masterGain);
      sub.start(now);
      sub.stop(now + 0.95 * this.getDurScale());
    } catch {
      // Ignore audio errors
    }
  }

  private startSynthBgmFallback(): void {
    if (this.fallbackTimer !== null || !this.ctx) return;
    // Soft lo-fi synthwave chord/bass arpeggio fallback at 120 BPM (eighth notes = 250ms)
    const bassNotes = [110, 110, 130.81, 146.83, 98, 98, 123.47, 130.81];
    const arpNotes = [440, 523.25, 659.25, 523.25, 392, 493.88, 587.33, 493.88];
    this.fallbackTimer = window.setInterval(() => {
      if (this.muted || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const idx = this.fallbackStep % bassNotes.length;
      this.fallbackStep++;
      const ps = this.getPitchScale();

      // Warm bass pulse
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(bassNotes[idx] * ps, now);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340 * ps, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(filter).connect(gain).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.23);

      // Shimmering synth arp
      const arp = this.ctx.createOscillator();
      const ag = this.ctx.createGain();
      arp.type = 'triangle';
      arp.frequency.setValueAtTime(arpNotes[idx] * ps, now);
      ag.gain.setValueAtTime(0.035, now);
      ag.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      arp.connect(ag).connect(this.masterGain);
      arp.start(now);
      arp.stop(now + 0.21);
    }, 250);
  }

  public playClick(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.06);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public playFootstep(wet = false, rainIntensity = this.rainIntensity): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const jitter = 0.92 + Math.random() * 0.16;

    // Sneaker rubber/concrete low tap
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime((wet ? 138 : 112) * ps * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(42 * ps, now + 0.055);
    g.gain.setValueAtTime(wet ? 0.12 : 0.085, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.062);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.068);

    // Wet rooftop surface splash scales with puddle or current rain intensity
    const splashVol = wet ? 0.085 : 0.025 + rainIntensity * 0.045;
    this.playNoiseBurst(0.048, (wet ? 2500 : 1900) * ps * jitter, splashVol);
  }

  public playWallRunStep(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const jitter = 0.94 + Math.random() * 0.14;
    // Crisp high-traction glass/steel panel foot tap
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(215 * ps * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(88 * ps, now + 0.048);
    g.gain.setValueAtTime(0.095, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.054);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
    this.playNoiseBurst(0.04, 2800 * ps, 0.048);
  }

  public playLand(impactSpeed = 10, wet = false): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const intensity = Math.max(0.35, Math.min(1.25, impactSpeed / 14));

    // Heavy landing thud (sub-bass concrete impact)
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(34 * ps, now + 0.13);
    g.gain.setValueAtTime(0.22 * intensity, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);

    // Wet rooftop impact slap + splash
    this.playNoiseBurst(0.11, (wet ? 1850 : 1200) * ps, 0.11 * intensity);
  }

  public playJump(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();

    // Energetic push-off spring tone
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(205 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(560 * ps, now + 0.14 * ds);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16 * ds);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17 * ds);

    // Upward air whoosh
    this.playSweptNoise(0.15 * ds, 720 * ps, 2400 * ps, 0.085);
  }

  public playVault(isBillboard = false): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();

    // Hand-slap vault transient
    this.playNoiseBurst(0.06, (isBillboard ? 2600 : 1700) * ps, 0.12);

    // Metallic/neon resonance + upward parkour spring
    const freqs = isBillboard ? [320, 640] : [250, 460];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f * ps, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.65 * ps, now + 0.16 * ds);
      g.gain.setValueAtTime(idx === 0 ? 0.14 : 0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.19 * ds);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.21 * ds);
    });
  }

  public playDoubleDash(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();

    // Punchy sub-kick air burst
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(150 * ps, now);
    sub.frequency.exponentialRampToValueAtTime(48 * ps, now + 0.16 * ds);
    sg.gain.setValueAtTime(0.18, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.18 * ds);
    sub.connect(sg).connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.19 * ds);

    // Neon synth chord burst
    [440, 659.25, 880].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq * 0.85 * ps, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.48 * ps, now + 0.22 * ds);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28 * ds);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.3 * ds);
    });
    this.playSweptNoise(0.22 * ds, 1200 * ps, 3600 * ps, 0.13);
  }

  public playSlide(wet = false): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    // Sustained gritty wet-concrete friction slide sweep
    this.playSweptNoise(0.38 * ds, (wet ? 2200 : 1450) * ps, 480 * ps, wet ? 0.16 : 0.14);
  }

  public playWallRun(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(440 * ps, now + 0.1);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);
    this.playNoiseBurst(0.08, 2200 * ps, 0.08);
  }

  public playShard(combo = 0): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
    const base = scale[combo % scale.length] * ps;

    [base, base * 1.5].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.03);
      g.gain.setValueAtTime(0.15, now + i * 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28 + i * 0.05);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.03);
      osc.stop(now + 0.34 + i * 0.05);
    });
  }

  public playWetBoost(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    this.playSweptNoise(0.24, 1800 * ps, 3400 * ps, 0.13);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(760 * ps, now + 0.22);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playCarveTurn(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    // Crisp skate-carve edge scrape + rising neon whoosh
    this.playSweptNoise(0.24, 1400 * ps, 2600 * ps, 0.14);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(620 * ps, now + 0.18);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playDistrictShift(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    [392, 523.25, 659.25].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * ps, now + i * 0.07);
      g.gain.setValueAtTime(0.1, now + i * 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.55);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.58);
    });
  }

  public setTimeScale(scale: number): void {
    const clamped = Math.max(0.35, Math.min(1.0, scale));
    if (Math.abs(clamped - this.timeScale) > 0.01) {
      this.timeScale = clamped;
      this.applyRainAmbienceParams();
    }
    if (this.bgmEl) {
      const targetRate = Math.max(0.7, Math.min(1.0, 0.72 + clamped * 0.28));
      if (Math.abs(this.bgmEl.playbackRate - targetRate) > 0.01) {
        this.bgmEl.playbackRate = targetRate;
      }
    }
  }

  /**
   * Returns a smooth 0..1 synthwave beat pulse synced to the BGM playback position
   * at 120 BPM (2 beats/sec), cleanly falling back to elapsed time when BGM is inactive.
   */
  public getBeatPulse(elapsed: number): number {
    const bpm = 120;
    const beatsPerSec = bpm / 60;
    const t =
      this.bgmEl &&
      !this.bgmEl.paused &&
      Number.isFinite(this.bgmEl.currentTime) &&
      this.bgmEl.currentTime > 0
        ? this.bgmEl.currentTime
        : elapsed;
    const phase = (t * beatsPerSec) % 1;
    return Math.pow(1 - phase, 2.2);
  }

  public playNewRecord(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      g.gain.setValueAtTime(0.14, now + i * 0.055);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.42);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.45);
    });
  }

  public playFocusStart(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.36);
    g.gain.setValueAtTime(0.2, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.44);

    const shimmer = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(880, now);
    shimmer.frequency.exponentialRampToValueAtTime(440, now + 0.32);
    sg.gain.setValueAtTime(0.08, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    shimmer.connect(sg).connect(this.masterGain);
    shimmer.start(now);
    shimmer.stop(now + 0.36);
  }

  public playFocusEnd(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(460, now + 0.2);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playMagnetStart(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * ps, now + i * 0.045);
      g.gain.setValueAtTime(0.13, now + i * 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.28);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.3);
    });
  }

  public playWingOrb(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    [587.33, 880, 1174.66, 1479.98].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * ps, now + i * 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.06 * ps, now + i * 0.04 + 0.36);
      g.gain.setValueAtTime(0.13, now + i * 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.42);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.44);
    });
    this.playSweptNoise(0.24, 1600 * ps, 3800 * ps, 0.085);
  }

  public playWingBoost(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    const ds = this.getDurScale();
    [523.25, 783.99, 1046.5].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq * 0.9 * ps, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.55 * ps, now + 0.28 * ds);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.34 * ds);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.36 * ds);
    });
    this.playSweptNoise(0.26 * ds, 1200 * ps, 3200 * ps, 0.12);
  }

  public playNearMiss(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const ps = this.getPitchScale();
    // Crisp high-speed Doppler air whoosh + sharp neon ping
    this.playSweptNoise(0.18, 2800 * ps, 680 * ps, 0.14);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(740 * ps, now);
    osc.frequency.exponentialRampToValueAtTime(1180 * ps, now + 0.11);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playChallengeComplete(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Celebratory midnight synthwave arpeggio fanfare
    const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      g.gain.setValueAtTime(0.14, now + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.44);
      osc.connect(g).connect(this.masterGain);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.48);
    });
  }

  public playFall(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + 0.9);
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.95);
    g.gain.setValueAtTime(0.2, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    osc.connect(filter).connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.05);
    this.playNoiseBurst(0.65, 500, 0.12);
  }

  private playNoiseBurst(duration: number, filterFreq: number, volume: number): void {
    if (!this.ctx || !this.masterGain) return;
    const sampleRate = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = Math.max(120, filterFreq);
    filter.Q.value = 0.9;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    src.connect(filter).connect(g).connect(this.masterGain);
    src.start();
  }

  private playSweptNoise(
    duration: number,
    startFreq: number,
    endFreq: number,
    volume: number
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const sampleRate = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      data[i] = (Math.random() * 2 - 1) * Math.sin(Math.min(1, t * 8) * (Math.PI * 0.5)) * (1 - t);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(Math.max(120, startFreq), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(120, endFreq), now + duration);
    filter.Q.value = 1.1;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter).connect(g).connect(this.masterGain);
    src.start(now);
  }

  public dispose(): void {
    if (this.fallbackTimer !== null) {
      clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.rainSrc) {
      try {
        this.rainSrc.stop();
      } catch {
        // ignore
      }
      this.rainSrc = null;
    }
    if (this.bgmEl) {
      this.bgmEl.pause();
      this.bgmEl = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
