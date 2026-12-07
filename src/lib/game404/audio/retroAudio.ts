import { MUTE_STORAGE_KEY } from '../config/constants';

export class RetroAudio {
  private ctx: AudioContext | null = null;
  private muted = false;

  constructor() {
    try {
      this.muted = localStorage.getItem(MUTE_STORAGE_KEY) === '1';
    } catch {
      this.muted = false;
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, this.muted ? '1' : '0');
    } catch {
      // Ignore storage failures in private browsing
    }
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'square',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  jump() {
    this.tone(240, 520, 0.12, 'square', 0.065);
  }

  doubleJump() {
    this.tone(420, 780, 0.11, 'triangle', 0.09);
    this.tone(620, 960, 0.1, 'square', 0.05, 0.04);
  }

  pickup(rare = false) {
    if (rare) {
      this.tone(587.33, 587.33, 0.08, 'triangle', 0.09, 0);
      this.tone(880, 880, 0.08, 'triangle', 0.09, 0.06);
      this.tone(1174.66, 1318.5, 0.16, 'triangle', 0.1, 0.12);
    } else {
      this.tone(523.25, 659.25, 0.08, 'triangle', 0.08, 0);
      this.tone(783.99, 1046.5, 0.12, 'triangle', 0.075, 0.06);
    }
  }

  splash() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;

    const gain = ctx.createGain();
    gain.gain.value = 0.05;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  hurt() {
    this.tone(210, 72, 0.22, 'sawtooth', 0.09);
    this.tone(140, 58, 0.18, 'square', 0.06, 0.05);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, n * 1.02, 0.16, 'triangle', 0.09, idx * 0.09);
    });
  }

  lose() {
    this.tone(330, 260, 0.15, 'sawtooth', 0.07, 0);
    this.tone(240, 170, 0.18, 'sawtooth', 0.07, 0.14);
    this.tone(160, 95, 0.26, 'square', 0.06, 0.3);
  }
}
