import { MusicTrackId } from '../types';

export interface MusicTrackOption {
  id: MusicTrackId;
  name: string;
  description: string;
}

export const MUSIC_TRACKS: MusicTrackOption[] = [
  {
    id: 'focus',
    name: 'Deep Focus',
    description: 'Warm ambient pad that fades into the background',
  },
  {
    id: 'lofi',
    name: 'Lo-fi Keys',
    description: 'Slow mellow chords with a soft, beat-less groove',
  },
  {
    id: 'rain',
    name: 'Rain on the Window',
    description: 'Steady rain wash that masks distracting noise',
  },
  {
    id: 'ocean',
    name: 'Ocean Waves',
    description: 'Long, slow breaking waves for calm concentration',
  },
  {
    id: 'night',
    name: 'Night Study',
    description: 'Deep drone with distant bells for late sessions',
  },
  {
    id: 'noise',
    name: 'Brown Noise',
    description: 'Pure low-frequency noise with nothing else going on',
  },
];

type NoiseColor = 'white' | 'pink' | 'brown';

interface NoiseOptions {
  gain: number;
  filter: BiquadFilterType;
  freq: number;
  q?: number;
}

interface PadOptions {
  gain: number;
  cutoff: number;
  lfo: number;
  sweep: number;
  type?: OscillatorType;
}

interface ArpOptions {
  interval: number;
  gain: number;
  type: OscillatorType;
  decay: number;
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * A tiny procedural ambience engine built on the Web Audio API.
 * Every sound is synthesised on the fly, so the app ships no audio files,
 * works offline, and can be switched off instantly with a smooth fade.
 */
class FocusAudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private sources: AudioScheduledSourceNode[] = [];
  private timers: number[] = [];
  private buffers = new Map<NoiseColor, AudioBuffer>();
  private volume = 0.55;
  private active: MusicTrackId | null = null;
  private gestureArmed = false;

  get currentTrack(): MusicTrackId | null {
    return this.active;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      try {
        this.ctx = new Ctor();
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  private noiseBuffer(color: NoiseColor): AudioBuffer | null {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    const cached = this.buffers.get(color);
    if (cached) return cached;

    const length = Math.floor(ctx.sampleRate * 4);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let last = 0;

    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      if (color === 'white') {
        data[i] = white * 0.55;
      } else if (color === 'pink') {
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
      } else {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
    }

    this.buffers.set(color, buffer);
    return buffer;
  }

  private noiseBed(dest: AudioNode, color: NoiseColor, options: NoiseOptions): GainNode | null {
    const ctx = this.ensureContext();
    const buffer = this.noiseBuffer(color);
    if (!ctx || !buffer) return null;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = options.filter;
    filter.frequency.value = options.freq;
    filter.Q.value = options.q ?? 0.7;

    const gain = ctx.createGain();
    gain.gain.value = options.gain;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    source.start();
    this.sources.push(source);
    this.nodes.push(filter, gain);
    return gain;
  }

  private pad(dest: AudioNode, notes: number[], options: PadOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = options.cutoff;
    filter.Q.value = 0.6;
    filter.connect(dest);
    this.nodes.push(filter);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = options.lfo;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = options.sweep;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.sources.push(lfo);
    this.nodes.push(lfoGain);

    const level = options.gain / Math.max(1, notes.length);

    for (const midi of notes) {
      for (const detune of [-7, 7]) {
        const osc = ctx.createOscillator();
        osc.type = options.type ?? 'sine';
        osc.frequency.value = midiToHz(midi);
        osc.detune.value = detune;

        const voice = ctx.createGain();
        voice.gain.value = level * (detune > 0 ? 0.7 : 1);

        osc.connect(voice);
        voice.connect(filter);
        osc.start();

        this.sources.push(osc);
        this.nodes.push(voice);
      }
    }
  }

  private arp(dest: AudioNode, notes: number[], options: ArpOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    let step = 0;
    const playNote = () => {
      const activeCtx = this.ctx;
      if (!activeCtx) return;
      const start = activeCtx.currentTime + 0.06;
      const midi = notes[step % notes.length];
      step += 1;

      const osc = activeCtx.createOscillator();
      osc.type = options.type;
      osc.frequency.value = midiToHz(midi);

      const gain = activeCtx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(options.gain, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + options.decay);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(start);
      osc.stop(start + options.decay + 0.05);
      osc.onended = () => {
        try {
          gain.disconnect();
        } catch {
          // Node already torn down.
        }
      };
    };

    playNote();
    this.timers.push(window.setInterval(playNote, options.interval));
  }

  private waves(dest: AudioNode): void {
    const ctx = this.ensureContext();
    const buffer = this.noiseBuffer('brown');
    if (!ctx || !buffer) return;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    filter.Q.value = 0.4;

    const swell = ctx.createGain();
    swell.gain.value = 0.16;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.075;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.12;
    lfo.connect(lfoGain);
    lfoGain.connect(swell.gain);

    source.connect(filter);
    filter.connect(swell);
    swell.connect(dest);
    source.start();
    lfo.start();

    this.sources.push(source, lfo);
    this.nodes.push(filter, swell, lfoGain);
  }

  private build(track: MusicTrackId, dest: AudioNode): void {
    switch (track) {
      case 'focus':
        this.noiseBed(dest, 'pink', { gain: 0.035, filter: 'lowpass', freq: 1500 });
        this.pad(dest, [45, 52, 57, 64], {
          gain: 0.17,
          cutoff: 780,
          lfo: 0.05,
          sweep: 260,
        });
        this.pad(dest, [69, 76], { gain: 0.07, cutoff: 1600, lfo: 0.09, sweep: 420, type: 'triangle' });
        break;
      case 'lofi':
        this.noiseBed(dest, 'brown', { gain: 0.05, filter: 'lowpass', freq: 850 });
        this.pad(dest, [41, 48, 55, 60], { gain: 0.15, cutoff: 620, lfo: 0.04, sweep: 180 });
        this.arp(dest, [60, 64, 67, 71, 72, 67, 64, 67], {
          interval: 640,
          gain: 0.085,
          type: 'triangle',
          decay: 1.9,
        });
        break;
      case 'rain':
        this.noiseBed(dest, 'white', { gain: 0.13, filter: 'bandpass', freq: 2500, q: 0.55 });
        this.noiseBed(dest, 'pink', { gain: 0.1, filter: 'lowpass', freq: 950 });
        this.pad(dest, [45, 52], { gain: 0.055, cutoff: 520, lfo: 0.03, sweep: 120 });
        break;
      case 'ocean':
        this.waves(dest);
        break;
      case 'night':
        this.noiseBed(dest, 'brown', { gain: 0.045, filter: 'lowpass', freq: 520 });
        this.pad(dest, [36, 43, 48], { gain: 0.17, cutoff: 430, lfo: 0.03, sweep: 160 });
        this.arp(dest, [74, 79, 81, 86], {
          interval: 2400,
          gain: 0.055,
          type: 'sine',
          decay: 3.4,
        });
        break;
      case 'noise':
        this.noiseBed(dest, 'brown', { gain: 0.18, filter: 'lowpass', freq: 1100 });
        break;
      default:
        break;
    }
  }

  private armGestureResume(): void {
    if (this.gestureArmed || typeof document === 'undefined') return;
    this.gestureArmed = true;
    const resume = () => {
      this.gestureArmed = false;
      document.removeEventListener('pointerdown', resume);
      document.removeEventListener('keydown', resume);
      if (this.ctx && this.ctx.state !== 'running') {
        void this.ctx.resume().catch(() => undefined);
      }
    };
    document.addEventListener('pointerdown', resume);
    document.addEventListener('keydown', resume);
  }

  async play(track: MusicTrackId, volume = this.volume): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.volume = volume;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Autoplay policy — retried on the next user gesture.
      }
    }
    if (ctx.state !== 'running') {
      this.armGestureResume();
    }

    this.disposeGraph(0.08);
    this.active = track;

    const master = ctx.createGain();
    const now = ctx.currentTime;
    const target = Math.max(0.0001, volume);
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(target, now + 0.9);
    master.connect(ctx.destination);
    this.master = master;

    this.build(track, master);
  }

  setVolume(volume: number): void {
    this.volume = volume;
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    try {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), now + 0.18);
    } catch {
      master.gain.value = volume;
    }
  }

  private disposeGraph(fade: number): void {
    for (const timer of this.timers) window.clearInterval(timer);
    this.timers = [];

    const ctx = this.ctx;
    const master = this.master;
    const sources = this.sources;
    const nodes = this.nodes;
    this.sources = [];
    this.nodes = [];
    this.master = null;

    const teardown = () => {
      for (const source of sources) {
        try {
          source.stop();
        } catch {
          // Already stopped.
        }
      }
      for (const node of nodes) {
        try {
          node.disconnect();
        } catch {
          // Already disconnected.
        }
      }
      if (master) {
        try {
          master.disconnect();
        } catch {
          // Already disconnected.
        }
      }
    };

    if (!ctx || !master) {
      teardown();
      return;
    }

    const now = ctx.currentTime;
    try {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + fade);
    } catch {
      // Ignore ramp errors on a closed context.
    }
    window.setTimeout(teardown, Math.ceil(fade * 1000) + 80);
  }

  stop(): void {
    this.disposeGraph(0.3);
    this.active = null;
  }
}

export const focusAudio = new FocusAudioEngine();
