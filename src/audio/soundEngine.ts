import { Howl, Howler } from 'howler';

export type SoundCue =
  | 'tvStartup'
  | 'channelClick'
  | 'whoosh'
  | 'energyCharge'
  | 'portalBurst'
  | 'pop'
  | 'footstep'
  | 'transform'
  | 'fireSneeze'
  | 'starWish'
  | 'pageTurn';

export type AmbientMood = 'none' | 'day' | 'bedroom' | 'arena' | 'stadium' | 'night' | 'sunset';

// Generate crisp PCM WAV blob URLs procedurally so all audio is 100% original & zero external MP3 failures
function encodeWavBlobUrl(samples: Float32Array, sampleRate = 22050): string {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function synthCue(cue: SoundCue): string {
  const sr = 22050;
  const make = (sec: number, fn: (t: number, p: number) => number) => {
    const len = Math.floor(sr * sec);
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      out[i] = fn(t, i / len);
    }
    return encodeWavBlobUrl(out, sr);
  };

  switch (cue) {
    case 'tvStartup':
      return make(1.1, (t, p) => {
        const env = Math.exp(-t * 2.5);
        const zap = Math.sin(2 * Math.PI * (140 + 1800 * Math.exp(-t * 14)) * t) * 0.45;
        const hum = Math.sin(2 * Math.PI * 60 * t) * 0.15;
        const chime = p > 0.35 ? Math.sin(2 * Math.PI * 880 * t) * Math.exp(-(t - 0.38) * 6) * 0.3 : 0;
        return (zap * env + hum * (1 - p) + chime) * 0.7;
      });
    case 'channelClick':
      return make(0.12, (t) => {
        const env = Math.exp(-t * 42);
        const noise = (Math.random() * 2 - 1) * 0.4;
        const click = Math.sin(2 * Math.PI * 1100 * t) * 0.5;
        return (noise + click) * env;
      });
    case 'whoosh':
      return make(0.45, (t, p) => {
        const env = Math.sin(Math.PI * p);
        const noise = (Math.random() * 2 - 1) * 0.55;
        const sweep = Math.sin(2 * Math.PI * (180 + 420 * p) * t) * 0.25;
        return (noise + sweep) * env * 0.55;
      });
    case 'energyCharge':
      return make(0.95, (t, p) => {
        const freq = 260 + p * 840;
        const shimmer = Math.sin(2 * Math.PI * freq * t) + 0.5 * Math.sin(2 * Math.PI * freq * 1.5 * t);
        return shimmer * (0.2 + 0.6 * p) * Math.exp(-Math.max(0, p - 0.85) * 14) * 0.45;
      });
    case 'portalBurst':
      return make(0.9, (t, p) => {
        const env = Math.exp(-t * 3.2);
        const chord =
          Math.sin(2 * Math.PI * 523.25 * t) +
          Math.sin(2 * Math.PI * 659.25 * t) +
          Math.sin(2 * Math.PI * 783.99 * t) +
          Math.sin(2 * Math.PI * 1046.5 * t);
        const sparkle = p < 0.25 ? (Math.random() * 2 - 1) * 0.35 : 0;
        return (chord * 0.22 * env + sparkle) * 0.7;
      });
    case 'pop':
      return make(0.11, (t, p) => {
        const f = 380 + 520 * p;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 28) * 0.55;
      });
    case 'footstep':
      return make(0.1, (t) => (Math.random() * 2 - 1) * 0.4 * Math.exp(-t * 35));
    case 'transform':
      return make(0.85, (t, p) => {
        const env = Math.exp(-t * 2.4);
        const arp = p < 0.25 ? 440 : p < 0.5 ? 554.37 : p < 0.75 ? 659.25 : 880;
        return (Math.sin(2 * Math.PI * arp * t) * 0.5 + Math.sin(2 * Math.PI * arp * 2 * t) * 0.2) * env;
      });
    case 'fireSneeze':
      return make(0.35, (t, p) => {
        const blast = p > 0.22 ? (Math.random() * 2 - 1) * Math.exp(-(t - 0.08) * 10) * 0.7 : 0;
        const squeak = p <= 0.22 ? Math.sin(2 * Math.PI * (720 + p * 900) * t) * 0.45 : 0;
        return blast + squeak;
      });
    case 'starWish':
      return make(0.65, (t, p) => {
        const f = 1046.5 + Math.sin(p * 18) * 140;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 4.5) * 0.45;
      });
    case 'pageTurn':
      return make(0.16, (_t, p) => (Math.random() * 2 - 1) * Math.sin(Math.PI * p) * 0.28);
  }
}

function synthAmbientLoop(mood: Exclude<AmbientMood, 'none'>): string {
  const sr = 22050;
  const sec = 4.0;
  const len = Math.floor(sr * sec);
  const out = new Float32Array(len);

  const chordMap: Record<Exclude<AmbientMood, 'none'>, number[]> = {
    day: [261.63, 329.63, 392.0, 523.25],
    bedroom: [220.0, 277.18, 329.63, 440.0],
    arena: [146.83, 220.0, 293.66, 440.0],
    stadium: [196.0, 246.94, 293.66, 392.0],
    night: [174.61, 207.65, 261.63, 349.23],
    sunset: [196.0, 246.94, 329.63, 392.0],
  };

  const freqs = chordMap[mood];
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const loopEnv = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / len);
    let sum = 0;
    for (let k = 0; k < freqs.length; k++) {
      const f = freqs[k];
      sum += Math.sin(2 * Math.PI * f * t + k) * (0.14 - k * 0.02);
    }
    if (mood === 'day') {
      // Gentle cartoon bird chirp accent
      const chirpWindow = t > 1.2 && t < 1.38 ? Math.sin(((t - 1.2) / 0.18) * Math.PI) : 0;
      sum += Math.sin(2 * Math.PI * (1650 + (t - 1.2) * 1800) * t) * chirpWindow * 0.06;
    } else if (mood === 'stadium') {
      sum += (Math.random() * 2 - 1) * 0.035;
    }
    out[i] = sum * (0.35 + 0.65 * loopEnv) * 0.38;
  }
  return encodeWavBlobUrl(out, sr);
}

class SoundManager {
  private muted = true;
  private cues = new Map<SoundCue, Howl>();
  private ambients = new Map<Exclude<AmbientMood, 'none'>, Howl>();
  private currentAmbient: AmbientMood = 'none';
  private listeners = new Set<(muted: boolean) => void>();

  constructor() {
    Howler.mute(true);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public subscribe(fn: (muted: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    Howler.mute(nextMuted);
    if (!nextMuted && this.currentAmbient !== 'none') {
      this.playAmbient(this.currentAmbient);
    }
    this.listeners.forEach((fn) => fn(this.muted));
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    if (!this.muted) {
      this.play('pop');
    }
    return this.muted;
  }

  public play(cue: SoundCue, volume = 0.45): void {
    if (this.muted) return;
    let howl = this.cues.get(cue);
    if (!howl) {
      howl = new Howl({ src: [synthCue(cue)], format: ['wav'], volume });
      this.cues.set(cue, howl);
    }
    howl.volume(volume);
    howl.play();
  }

  public playAmbient(mood: AmbientMood): void {
    if (this.currentAmbient === mood && !this.muted) return;
    if (this.currentAmbient !== 'none') {
      const prev = this.ambients.get(this.currentAmbient);
      prev?.fade(prev.volume(), 0, 400);
      setTimeout(() => prev?.pause(), 420);
    }
    this.currentAmbient = mood;
    if (mood === 'none' || this.muted) return;

    let howl = this.ambients.get(mood);
    if (!howl) {
      howl = new Howl({
        src: [synthAmbientLoop(mood)],
        format: ['wav'],
        loop: true,
        volume: 0.22,
      });
      this.ambients.set(mood, howl);
    }
    if (!howl.playing()) {
      howl.volume(0);
      howl.play();
      howl.fade(0, 0.22, 650);
    }
  }
}

export const soundEngine = new SoundManager();
