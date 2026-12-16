// audio.js — tiny synthesized feedback sounds, made with WebAudio alone:
// no audio files, nothing to load. A bright pop when a difference is found
// (rising with the streak), a low buzz for a miss, a soft blip for a hint
// and a little arpeggio when a scene clears. M toggles mute.

export class SoundKit {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, startOffset, duration, type, volume) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  playFind(streak) {
    const base = 520 + Math.min(streak, 8) * 40;
    this.tone(base, 0, 0.12, 'sine', 0.16);
    this.tone(base * 1.5, 0.05, 0.16, 'sine', 0.12);
  }

  playMiss() {
    this.tone(140, 0, 0.16, 'sawtooth', 0.07);
  }

  playHint() {
    this.tone(880, 0, 0.1, 'triangle', 0.1);
    this.tone(880, 0.14, 0.1, 'triangle', 0.08);
  }

  playClear() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.09, 0.22, 'sine', 0.13));
  }

  playTimeUp() {
    [392, 330, 262].forEach((f, i) => this.tone(f, i * 0.13, 0.2, 'triangle', 0.11));
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}
