import { RADIO_TRACKS, RadioTrack } from './campusCatalog';

class AfrobeatsAudioController {
  private ctx: AudioContext | null = null;
  private muted = false;
  private radioPlaying = false;
  private currentTrackIndex = 0;
  private step = 0;
  private intervalId: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute && this.radioPlaying) {
      this.stopRadioLoop();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public getRadioState(): { playing: boolean; trackIndex: number; track: RadioTrack } {
    return {
      playing: this.radioPlaying && !this.muted,
      trackIndex: this.currentTrackIndex,
      track: RADIO_TRACKS[this.currentTrackIndex],
    };
  }

  public playSfx(type: 'tap' | 'good' | 'perfect' | 'miss' | 'coin' | 'tick' | 'win' | 'hit'): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.12;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    switch (type) {
      case 'tap':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420 * jitter, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.075);
        break;
      case 'tick':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880 * jitter, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.start(now);
        osc.stop(now + 0.04);
        break;
      case 'good':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25 * jitter, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
        break;
      case 'perfect':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(659.25, now);
        osc.frequency.setValueAtTime(880, now + 0.045);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
        break;
      case 'coin':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(784, now);
        osc.frequency.setValueAtTime(1046.5, now + 0.05);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
        break;
      case 'miss':
      case 'hit':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(type === 'hit' ? 140 : 195, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.16);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
        break;
      case 'win':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        osc.frequency.setValueAtTime(1046.5, now + 0.24);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
        osc.start(now);
        osc.stop(now + 0.45);
        break;
    }
  }

  public playLaneNote(lane: number): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [261.63, 329.63, 392.0, 523.25];
    const freq = notes[lane % notes.length];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  public startRadio(trackIndex?: number): void {
    if (typeof trackIndex === 'number') {
      this.currentTrackIndex = ((trackIndex % RADIO_TRACKS.length) + RADIO_TRACKS.length) % RADIO_TRACKS.length;
    }
    this.muted = false;
    this.radioPlaying = true;
    this.restartRadioLoop();
  }

  public stopRadio(): void {
    this.radioPlaying = false;
    this.stopRadioLoop();
  }

  public selectTrack(index: number): void {
    this.currentTrackIndex = ((index % RADIO_TRACKS.length) + RADIO_TRACKS.length) % RADIO_TRACKS.length;
    if (this.radioPlaying && !this.muted) {
      this.restartRadioLoop();
    }
  }

  private stopRadioLoop(): void {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private restartRadioLoop(): void {
    this.stopRadioLoop();
    const track = RADIO_TRACKS[this.currentTrackIndex];
    const eighthMs = Math.round((60 / track.bpm / 2) * 1000);
    this.step = 0;

    this.intervalId = window.setInterval(() => {
      if (this.muted || !this.radioPlaying) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const idx = this.step % 8;

      // Afrobeats kick on 0, 3, 6 (classic Tresillo / Afro-bounce feel)
      if (idx === 0 || idx === 3 || idx === 6) {
        const kick = ctx.createOscillator();
        const kGain = ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(128, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
        kGain.gain.setValueAtTime(0.14, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        kick.connect(kGain);
        kGain.connect(ctx.destination);
        kick.start(now);
        kick.stop(now + 0.14);
      }

      // Rimshot / shaker on off-beats 2, 4, 7
      if (idx === 2 || idx === 4 || idx === 7) {
        const rim = ctx.createOscillator();
        const rGain = ctx.createGain();
        rim.type = 'square';
        rim.frequency.setValueAtTime(920, now);
        rim.frequency.exponentialRampToValueAtTime(340, now + 0.03);
        rGain.gain.setValueAtTime(0.035, now);
        rGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        rim.connect(rGain);
        rGain.connect(ctx.destination);
        rim.start(now);
        rim.stop(now + 0.045);
      }

      // Log drum bass
      const bassFreq = track.bassPattern[idx];
      if (bassFreq > 0) {
        const bass = ctx.createOscillator();
        const bGain = ctx.createGain();
        bass.type = 'triangle';
        bass.frequency.setValueAtTime(bassFreq * 1.4, now);
        bass.frequency.exponentialRampToValueAtTime(bassFreq, now + 0.06);
        bGain.gain.setValueAtTime(0.11, now);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        bass.connect(bGain);
        bGain.connect(ctx.destination);
        bass.start(now);
        bass.stop(now + 0.21);
      }

      // Marimba / Rhodes pluck melody
      if (idx === 0 || idx === 2 || idx === 5) {
        const note = track.scaleNotes[(this.step + idx) % track.scaleNotes.length];
        const pluck = ctx.createOscillator();
        const pGain = ctx.createGain();
        pluck.type = 'sine';
        pluck.frequency.setValueAtTime(note, now);
        pGain.gain.setValueAtTime(0.055, now);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        pluck.connect(pGain);
        pGain.connect(ctx.destination);
        pluck.start(now);
        pluck.stop(now + 0.19);
      }

      this.step += 1;
    }, eighthMs);
  }
}

export const audioEngine = new AfrobeatsAudioController();
