// game.js — the rules of the hunt: state, clicks, scoring, hints, timer.
// Nothing here touches the DOM or the canvas; render.js draws this state
// and main.js feeds it input, which keeps the rules testable headlessly.

import { SCENES } from './scenes.js';

export const POINTS_FIND = 100;
export const POINTS_WRONG = -25;
export const POINTS_HINT = -40;
export const HINT_MS = 2000;

export class Game {
  constructor() {
    this.resetAll();
  }

  resetAll() {
    this.sceneIndex = 0;
    this.foundByScene = SCENES.map(() => new Set());
    this.score = 0;
    this.mistakes = 0;
    this.hintIndex = -1;
    this.hintUntil = 0;
    this.wrong = null;
    this.startedAt = null;   // ms timestamp of the first click
    this.finishedAt = null;  // ms timestamp of the last find
    this.message = 'Find all 7 differences in this scene.';
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get found() { return this.foundByScene[this.sceneIndex]; }
  get finished() { return this.finishedAt !== null; }
  remaining() { return this.scene.diffs.length - this.found.size; }
  totalFound() { return this.foundByScene.reduce((n, s) => n + s.size, 0); }

  gotoScene(i) {
    if (i < 0 || i >= SCENES.length) return;
    this.sceneIndex = i;
    this.hintIndex = -1;
    this.message = `Scene ${i + 1}: ${this.scene.title} — ${this.remaining()} difference${this.remaining() === 1 ? '' : 's'} to find.`;
  }

  restartScene() {
    this.found.clear();
    this.hintIndex = -1;
    if (this.finished) this.resetAll();
    this.message = `Scene restarted — find all ${this.scene.diffs.length} differences.`;
  }

  // A click in panel coordinates (side: 0 left panel, 1 right panel, used
  // only to place the wrong-click cross). Returns 'found' | 'wrong' | 'done'.
  click(x, y, nowMs, side = 0) {
    if (this.finished) return 'done';
    if (this.startedAt === null) this.startedAt = nowMs;
    const hit = this.scene.diffs.findIndex((d, i) => {
      if (this.found.has(i)) return false;
      const dx = x - d.x, dy = y - d.y;
      return dx * dx + dy * dy <= (d.r + 8) * (d.r + 8);
    });
    if (hit >= 0) {
      this.found.add(hit);
      this.hintIndex = -1;
      this.score += POINTS_FIND;
      const label = this.scene.diffs[hit].label;
      if (this.remaining() === 0) {
        if (this.totalFound() === 21) {
          this.finishedAt = nowMs;
          this.message = `Finished! You found ${label} — and every other difference too.`;
        } else {
          this.message = `Scene clear! Last one: ${label}. Press N for the next scene.`;
        }
      } else {
        this.message = `Found: ${label}. ${this.remaining()} to go.`;
      }
      return 'found';
    }
    this.mistakes += 1;
    this.score = Math.max(0, this.score + POINTS_WRONG);
    this.wrong = { side, x, y, until: nowMs + 700 };
    this.message = 'Not a difference — that cost 25 points. Look closer!';
    return 'wrong';
  }

  hint(nowMs) {
    if (this.finished) return -1;
    const open = this.scene.diffs.map((d, i) => i).filter((i) => !this.found.has(i));
    if (open.length === 0) return -1;
    this.hintIndex = open[0];
    this.hintUntil = nowMs + HINT_MS;
    this.score = Math.max(0, this.score + POINTS_HINT);
    this.message = 'A hint glows gold for two seconds — that cost 40 points.';
    return this.hintIndex;
  }

  elapsedMs(nowMs) {
    if (this.startedAt === null) return 0;
    return (this.finishedAt ?? nowMs) - this.startedAt;
  }

  timeText(nowMs = 0) {
    const total = Math.floor(this.elapsedMs(nowMs || (this.finishedAt ?? 0)) / 1000);
    const mm = String(Math.floor(total / 60)).padStart(2, '0');
    const ss = String(total % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }
}
