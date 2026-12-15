"use client";

/**
 * Chrono-Archive Acoustic Engine
 * Physical-modeling Web Audio Foley + Stereo Museum Chamber Reverb +
 * Generative Felt-Piano Vinyl Soundscape (zero harsh raw synth beeps).
 */
class ArchiveSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private wetBus: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private pinkNoiseBuf: AudioBuffer | null = null;

  private enabled = false;
  private chimeStep = 0;
  private lastTickAt = 0;
  private lastRustleAt = 0;
  private vinylSession: { stop: () => void } | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Master chain: Warmth EQ -> Gentle High Roll-Off -> Soft Limiter -> Output
      const warmthShelf = ctx.createBiquadFilter();
      warmthShelf.type = "lowshelf";
      warmthShelf.frequency.value = 180;
      warmthShelf.gain.value = 1.8;

      const silkShelf = ctx.createBiquadFilter();
      silkShelf.type = "highshelf";
      silkShelf.frequency.value = 5800;
      silkShelf.gain.value = -5.5;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 24;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      const master = ctx.createGain();
      master.gain.value = 0.85;

      // Dry + Wet Reverb Send Buses
      const dry = ctx.createGain();
      dry.gain.value = 1.0;

      const wet = ctx.createGain();
      wet.gain.value = 0.36;

      const convolver = ctx.createConvolver();
      convolver.buffer = this.buildChamberImpulse(ctx, 1.85);

      const reverbLp = ctx.createBiquadFilter();
      reverbLp.type = "lowpass";
      reverbLp.frequency.value = 2600;

      dry.connect(warmthShelf);
      wet.connect(convolver);
      convolver.connect(reverbLp);
      reverbLp.connect(warmthShelf);

      warmthShelf.connect(silkShelf);
      silkShelf.connect(compressor);
      compressor.connect(master);
      master.connect(ctx.destination);

      this.masterGain = master;
      this.dryBus = dry;
      this.wetBus = wet;
      this.convolver = convolver;
      this.pinkNoiseBuf = this.buildPinkNoiseBuffer(ctx, 2.5);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Warm stereo museum hall impulse response with subtle early wood/stone reflections */
  private buildChamberImpulse(ctx: AudioContext, seconds: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, len, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const decay = Math.pow(1 - t, 3.1);
        const white = Math.random() * 2 - 1;
        // One-pole low-pass inside tail for warm architectural stone absorption
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * decay * 0.55;
      }
      // Subtle early reflections
      const earlyOffsets = ch === 0 ? [0.017, 0.033, 0.052] : [0.021, 0.039, 0.058];
      earlyOffsets.forEach((sec, idx) => {
        const idxSample = Math.floor(sec * rate);
        if (idxSample < len) {
          data[idxSample] += (0.28 - idx * 0.07) * (idx % 2 === 0 ? 1 : -1);
        }
      });
    }
    return impulse;
  }

  /** Smooth Paul Kellet 1/f pink noise buffer for organic paper & mechanical foley */
  private buildPinkNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const out = buf.getChannelData(0);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.153852;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
      b6 = white * 0.115926;
    }
    return buf;
  }

  private route(node: AudioNode, wetAmount = 0.25) {
    if (!this.dryBus || !this.wetBus || !this.ctx) return;
    node.connect(this.dryBus);
    if (wetAmount > 0) {
      const send = this.ctx.createGain();
      send.gain.value = wetAmount;
      node.connect(send);
      send.connect(this.wetBus);
    }
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (!next) {
      this.stopVinylAmbience();
    } else {
      this.playBrassChime();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * 1. Swiss Horological Escapement Tick
   * Crisp dual micro-transient like a mechanical watch crown or Leica aperture detent.
   */
  public playWatchTick(intensity = 1) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.pinkNoiseBuf) return;

    const nowMs = performance.now();
    if (nowMs - this.lastTickAt < 38) return;
    this.lastTickAt = nowMs;

    const now = ctx.currentTime;
    const jitter = 0.95 + Math.random() * 0.1;
    const vol = Math.min(1, Math.max(0.25, intensity));

    // Pallet-fork micro impulse (2 staggered crisp clicks 6ms apart)
    [0, 0.0065].forEach((offset, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkNoiseBuf!;
      const startOff = Math.random() * 1.6;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime((idx === 0 ? 2900 : 4200) * jitter, now + offset);
      bp.Q.setValueAtTime(3.6, now + offset);

      const g = ctx.createGain();
      const peak = (idx === 0 ? 0.14 : 0.075) * vol;
      g.gain.setValueAtTime(0.0001, now + offset);
      g.gain.linearRampToValueAtTime(peak, now + offset + 0.0012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.014);

      src.connect(bp);
      bp.connect(g);
      this.route(g, 0.16);
      src.start(now + offset, startOff, 0.025);
    });

    // Subtle damped brass housing body resonance
    const body = ctx.createOscillator();
    body.type = "sine";
    body.frequency.setValueAtTime(420 * jitter, now);
    body.frequency.exponentialRampToValueAtTime(240 * jitter, now + 0.018);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.022 * vol, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
    body.connect(bg);
    this.route(bg, 0.1);
    body.start(now);
    body.stop(now + 0.024);
  }

  /**
   * 2. Velvet Cotton-Rag Paper Brush
   * Soft 1/f pink-filtered friction sweep — zero harsh white-noise static.
   */
  public playPageRustle() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.pinkNoiseBuf) return;

    const nowMs = performance.now();
    if (nowMs - this.lastRustleAt < 70) return;
    this.lastRustleAt = nowMs;

    const now = ctx.currentTime;
    const dur = 0.165;
    const jitter = 0.92 + Math.random() * 0.16;

    const src = ctx.createBufferSource();
    src.buffer = this.pinkNoiseBuf;
    const offset = Math.random() * 1.5;

    // Warm resonant paper formant sweep (low -> gentle crest -> soft velvet tail)
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(640 * jitter, now);
    bp.frequency.exponentialRampToValueAtTime(1180 * jitter, now + 0.055);
    bp.frequency.exponentialRampToValueAtTime(520 * jitter, now + dur);
    bp.Q.setValueAtTime(0.95, now);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2200, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.032);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(bp);
    bp.connect(lp);
    lp.connect(g);
    this.route(g, 0.22);
    src.start(now, offset, dur + 0.02);
  }

  /**
   * 3. Tactile Hardware / Wooden Desk Detent (Replaces old Atari boop!)
   * Short, grounded damped mechanical tap — zero tonal cartoon pitch sweep.
   */
  public playStampClick() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.pinkNoiseBuf) return;

    const now = ctx.currentTime;
    const jitter = 0.96 + Math.random() * 0.08;

    // Warm sub-woody physical weight
    const thud = ctx.createOscillator();
    thud.type = "sine";
    thud.frequency.setValueAtTime(145 * jitter, now);
    thud.frequency.exponentialRampToValueAtTime(64 * jitter, now + 0.032);

    const thudLp = ctx.createBiquadFilter();
    thudLp.type = "lowpass";
    thudLp.frequency.setValueAtTime(260, now);

    const thudGain = ctx.createGain();
    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.linearRampToValueAtTime(0.11, now + 0.003);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);

    thud.connect(thudLp);
    thudLp.connect(thudGain);
    this.route(thudGain, 0.14);
    thud.start(now);
    thud.stop(now + 0.05);

    // Crisp 4ms surface contact transient
    const click = ctx.createBufferSource();
    click.buffer = this.pinkNoiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1650 * jitter, now);
    bp.Q.setValueAtTime(1.8, now);

    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.0001, now);
    cg.gain.linearRampToValueAtTime(0.12, now + 0.0015);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

    click.connect(bp);
    bp.connect(cg);
    this.route(cg, 0.12);
    click.start(now, Math.random() * 1.4, 0.02);
  }

  /**
   * 4. Heavy Carved Stone Seal Impression (Ex-Libris Stamp)
   */
  public playSealThump() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.pinkNoiseBuf) return;

    const now = ctx.currentTime;

    // Deep resonant desk impact
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(112, now);
    osc.frequency.exponentialRampToValueAtTime(46, now + 0.065);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.19, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    osc.connect(g);
    this.route(g, 0.25);
    osc.start(now);
    osc.stop(now + 0.11);

    // Subtle damp inkpad cushion press
    const pad = ctx.createBufferSource();
    pad.buffer = this.pinkNoiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(920, now);
    const pg = ctx.createGain();
    pg.gain.setValueAtTime(0.0001, now);
    pg.gain.linearRampToValueAtTime(0.14, now + 0.008);
    pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    pad.connect(lp);
    lp.connect(pg);
    this.route(pg, 0.18);
    pad.start(now, Math.random() * 1.2, 0.07);
  }

  /**
   * 5. 35mm Cinema Gate / Leica Mechanical Shutter Advance (Film Corridor)
   */
  public playFilmShutter() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.pinkNoiseBuf) return;

    const now = ctx.currentTime;
    // Two-curtain mechanical shutter snap (0ms open, 19ms close)
    [
      { t: 0, freq: 2400, gain: 0.13, dur: 0.016 },
      { t: 0.019, freq: 1850, gain: 0.1, dur: 0.022 },
    ].forEach((c) => {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkNoiseBuf!;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(c.freq, now + c.t);
      bp.Q.setValueAtTime(2.4, now + c.t);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + c.t);
      g.gain.linearRampToValueAtTime(c.gain, now + c.t + 0.0015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + c.t + c.dur);

      src.connect(bp);
      bp.connect(g);
      this.route(g, 0.18);
      src.start(now + c.t, Math.random() * 1.4, c.dur + 0.01);
    });
  }

  /**
   * 6. Singing-Bowl / Felt-Mallet Glass Celesta Harmonic Chime
   * Warm D-Lydian harmonic progression with natural upper-partial decay inside chamber reverb.
   */
  public playBrassChime() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Rotate subtly through a serene Dmaj9 / Lydian dyad sequence so clicks feel musical
    const voicings: [number, number][] = [
      [293.66, 440.0], // D4 + A4
      [329.63, 493.88], // E4 + B4
      [369.99, 554.37], // F#4 + C#5
      [440.0, 659.25], // A4 + E5
    ];
    const [root, fifth] = voicings[this.chimeStep % voicings.length];
    this.chimeStep++;

    this.triggerFeltNote(ctx, root, now, 0.055, 1.45, 0.55);
    this.triggerFeltNote(ctx, fifth, now + 0.032, 0.032, 1.25, 0.65);
  }

  /**
   * 7. Cinematic Day <-> Night Theme Transition Bloom
   */
  public playThemeShift(toTheme: "dark" | "light") {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes =
      toTheme === "light"
        ? [293.66, 369.99, 440.0, 587.33] // Ascending warm morning Dmaj
        : [440.0, 329.63, 293.66, 220.0]; // Descending obsidian nocturnal A-D

    notes.forEach((freq, i) => {
      this.triggerFeltNote(ctx, freq, now + i * 0.048, 0.036 - i * 0.004, 1.6, 0.72);
    });
  }

  /** Helper: Felt-hammer piano / celesta acoustic note with decaying low-pass filter */
  private triggerFeltNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    volume: number,
    duration: number,
    wetSend = 0.55
  ) {
    const noteFilter = ctx.createBiquadFilter();
    noteFilter.type = "lowpass";
    noteFilter.frequency.setValueAtTime(Math.min(2800, freq * 5.2), startTime);
    noteFilter.frequency.exponentialRampToValueAtTime(
      Math.max(280, freq * 1.35),
      startTime + duration * 0.75
    );
    noteFilter.Q.setValueAtTime(0.7, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(volume * 0.34, startTime + duration * 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    noteFilter.connect(env);
    this.route(env, wetSend);

    // Subtle stereo binaural detuned fundamental + soft 2nd harmonic
    const partials = [
      { mult: 1, detune: -1.8, amp: 0.72 },
      { mult: 1, detune: 1.8, amp: 0.68 },
      { mult: 2, detune: 0.5, amp: 0.16 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.mult, startTime);
      osc.detune.setValueAtTime(p.detune, startTime);

      const pg = ctx.createGain();
      pg.gain.value = p.amp;
      osc.connect(pg);
      pg.connect(noteFilter);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.04);
    });
  }

  /**
   * 8. Generative Felt-Piano & Warm Silk Vinyl Soundscape (3D Turntable)
   * Inspired by Ryuichi Sakamoto / Erik Satie ambient room recordings.
   * Each of the 10 records plays in its own serene harmonic voicing over whisper-quiet vinyl warmth.
   */
  public startVinylAmbience(seedIndex = 0) {
    this.stopVinylAmbience();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    let stopped = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    // 1. Whisper-soft vinyl warmth floor with rare organic low-passed dust speckles
    const loopLen = Math.floor(ctx.sampleRate * 3.5);
    const dustBuf = ctx.createBuffer(2, loopLen, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = dustBuf.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < loopLen; i++) {
        // Soft low-passed surface hiss
        const w = (Math.random() * 2 - 1) * 0.008;
        prev = prev * 0.85 + w * 0.15;
        // Very rare, gentle warm crackle (never harsh spikes)
        const pop = Math.random() > 0.99955 ? (Math.random() * 2 - 1) * 0.16 : 0;
        d[i] = prev + pop;
      }
    }

    const dustSrc = ctx.createBufferSource();
    dustSrc.buffer = dustBuf;
    dustSrc.loop = true;

    const dustHp = ctx.createBiquadFilter();
    dustHp.type = "highpass";
    dustHp.frequency.value = 320;
    const dustLp = ctx.createBiquadFilter();
    dustLp.type = "lowpass";
    dustLp.frequency.value = 2400;

    const dustGain = ctx.createGain();
    dustGain.gain.setValueAtTime(0.0001, now);
    dustGain.gain.linearRampToValueAtTime(0.18, now + 0.8);

    dustSrc.connect(dustHp);
    dustHp.connect(dustLp);
    dustLp.connect(dustGain);
    this.route(dustGain, 0.1);
    dustSrc.start(now);

    // 2. Gentle warm needle-settle touch
    this.playSealThump();

    // 3. Bespoke impressionist harmonic scales per album
    const palettes: number[][] = [
      [146.83, 220.0, 277.18, 293.66, 329.63, 369.99, 440.0, 554.37], // Dmaj9 (Sakamoto / Quiet Piano)
      [174.61, 220.0, 261.63, 329.63, 349.23, 392.0, 440.0, 523.25], // Fmaj9 (Bill Evans)
      [155.56, 196.0, 233.08, 293.66, 311.13, 349.23, 392.0, 466.16], // Ebmaj9 (Ambient Tape)
      [164.81, 196.0, 246.94, 293.66, 329.63, 369.99, 440.0, 493.88], // Em9 (Nocturne)
      [196.0, 246.94, 293.66, 369.99, 392.0, 440.0, 493.88, 587.33], // Gmaj9 (Pastoral)
    ];
    const scale = palettes[seedIndex % palettes.length];

    // Subtle breathing warm bass/fifth room drone (extremely quiet, filtered by slow LFO)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 340;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.022, now + 1.8);

    padFilter.connect(padGain);
    this.route(padGain, 0.65);

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start(now);

    const droneOscs = [scale[0], scale[1]].map((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now);
      o.detune.setValueAtTime(i === 0 ? -2 : 2, now);
      o.connect(padFilter);
      o.start(now);
      return o;
    });

    // 4. Living Felt-Piano Phrase Generator
    let step = 0;
    const phrasePattern = [0, 3, 5, 4, 2, 6, 3, 7, 1, 5, 4, 2];

    const scheduleNextNote = () => {
      if (stopped || !this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime + 0.05;
      const idx = phrasePattern[step % phrasePattern.length];
      const mainFreq = scale[idx % scale.length];

      // Main melodic felt-piano touch
      this.triggerFeltNote(this.ctx, mainFreq, t, 0.042, 3.4, 0.72);

      // Every 3rd step, softly voice a warm harmony interval 120ms later
      if (step % 3 === 0) {
        const harmFreq = scale[(idx + 2) % scale.length];
        this.triggerFeltNote(this.ctx, harmFreq, t + 0.14, 0.026, 3.8, 0.78);
      }

      step++;
      const nextDelayMs = 1550 + Math.random() * 1450;
      timerId = setTimeout(scheduleNextNote, nextDelayMs);
    };

    timerId = setTimeout(scheduleNextNote, 360);

    this.vinylSession = {
      stop: () => {
        stopped = true;
        if (timerId) clearTimeout(timerId);
        const t = ctx.currentTime;
        try {
          dustGain.gain.cancelScheduledValues(t);
          dustGain.gain.linearRampToValueAtTime(0.0001, t + 0.35);
          padGain.gain.cancelScheduledValues(t);
          padGain.gain.linearRampToValueAtTime(0.0001, t + 0.35);
          setTimeout(() => {
            try {
              dustSrc.stop();
              lfo.stop();
              droneOscs.forEach((o) => o.stop());
            } catch {
              // ignore already stopped
            }
          }, 400);
        } catch {
          // ignore
        }
      },
    };
  }

  public stopVinylAmbience() {
    if (this.vinylSession) {
      this.vinylSession.stop();
      this.vinylSession = null;
    }
  }
}

export const soundEngine = new ArchiveSoundEngine();
