import { birthdayContent } from "../../data/birthdayContent";

class EnchantedSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgAudio: HTMLAudioElement | null = null;
  private synthTimer: number | null = null;
  private padOscs: OscillatorNode[] = [];
  private isMusicPlaying = false;
  private volume = 0.45;
  private sfxEnabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.08
      );
    }
    if (this.bgAudio) {
      this.bgAudio.volume = this.volume;
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  private async checkAudioFile(url: string): Promise<boolean> {
    try {
      const res = await fetch(url, { method: "HEAD" });
      if (!res.ok) return false;
      const type = res.headers.get("content-type") ?? "";
      return type.startsWith("audio/") || type === "application/octet-stream";
    } catch {
      return false;
    }
  }

  public startMusic(): void {
    if (this.isMusicPlaying) return;
    const ctx = this.ensureContext();
    this.isMusicPlaying = true;

    if (!this.bgAudio) {
      this.bgAudio = new Audio(birthdayContent.audio.backgroundMusic);
      this.bgAudio.loop = true;
      this.bgAudio.preload = "auto";
      this.bgAudio.volume = this.volume;
      this.bgAudio.addEventListener("error", () => {
        if (this.isMusicPlaying && ctx && this.masterGain) {
          this.startAmbientPad(ctx);
        }
      });
    }

    this.bgAudio.volume = this.volume;
    const playPromise = this.bgAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        if (this.isMusicPlaying && ctx && this.masterGain) {
          this.startAmbientPad(ctx);
        }
      });
    }
  }

  private startAmbientPad(ctx: AudioContext) {
    this.stopSynthPad();
    if (!this.masterGain) return;

    // Warm, velvety low-passed chord pad (Dmaj9)
    const freqs = [146.83, 220.0, 277.18, 329.63];
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 620;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.001, ctx.currentTime);
    padGain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 2.5);

    padFilter.connect(padGain);
    padGain.connect(this.masterGain);

    this.padOscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4;
      osc.connect(padFilter);
      osc.start();
      return osc;
    });

    // Gentle celesta arpeggio notes
    const scale = [587.33, 659.25, 739.99, 880.0, 987.77, 1108.73, 1174.66];
    let step = 0;
    const pattern = [0, 2, 4, 3, 5, 4, 2, 1];

    const playNote = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = scale[pattern[step % pattern.length]];
      step += 1;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1800;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.065, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.7);
    };

    playNote();
    this.synthTimer = window.setInterval(playNote, 1750);
  }

  private stopSynthPad() {
    if (this.synthTimer !== null) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    this.padOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.padOscs = [];
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.bgAudio) {
      this.bgAudio.pause();
    }
    this.stopSynthPad();
  }

  public async playPortalChime() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const customAvailable = await this.checkAudioFile(
      birthdayContent.audio.portalChime
    );
    if (customAvailable) {
      const sfx = new Audio(birthdayContent.audio.portalChime);
      sfx.volume = Math.min(1, this.volume * 1.1);
      void sfx.play().catch(() => undefined);
      return;
    }

    // Rising crystalline harp glissando
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.09);

      gain.gain.setValueAtTime(0.0001, now + i * 0.09);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.09 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 1.8);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 1.9);
    });
  }

  public playBloomChime() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const notes = [739.99, 987.77, 1318.5];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      gain.gain.setValueAtTime(0.0001, now + i * 0.06);
      gain.gain.linearRampToValueAtTime(0.09, now + i * 0.06 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 1.1);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 1.2);
    });
  }

  public async playCelebrationSound() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const customAvailable = await this.checkAudioFile(
      birthdayContent.audio.celebrationSound
    );
    if (customAvailable) {
      const sfx = new Audio(birthdayContent.audio.celebrationSound);
      sfx.volume = Math.min(1, this.volume * 1.15);
      void sfx.play().catch(() => undefined);
      return;
    }

    // Shimmering celebration chord cascade
    const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.0001, now + i * 0.07);
      gain.gain.linearRampToValueAtTime(0.15, now + i * 0.07 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 2.4);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 2.5);
    });
  }

  public playEnvelopeChime() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const notes = [659.25, 830.61, 987.77];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.1, now + i * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.3);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.4);
    });
  }
}

export const soundEngine = new EnchantedSoundEngine();
