// timer.js — the per-scene countdown. Ticks in tenths of a second so the
// HUD time bar drains smoothly, pauses whenever the game is not playing,
// and reports through callbacks so game.js owns the rules.

export class CountdownTimer {
  constructor(onTick, onExpire) {
    this.onTick = onTick;
    this.onExpire = onExpire;
    this.handle = null;
    this.lastStamp = 0;
  }

  start() {
    this.stop();
    this.lastStamp = performance.now();
    const step = (now) => {
      const elapsed = (now - this.lastStamp) / 1000;
      this.lastStamp = now;
      this.onTick(elapsed);
      this.handle = requestAnimationFrame(step);
    };
    this.handle = requestAnimationFrame(step);
  }

  stop() {
    if (this.handle !== null) cancelAnimationFrame(this.handle);
    this.handle = null;
  }
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}
