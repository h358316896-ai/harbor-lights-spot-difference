// game.js — the rules of the hunt: state, scoring, streaks, hints, scene
// flow. Nothing here touches the DOM or the canvas; the renderer draws this
// state and main.js feeds it input, which keeps the rules testable headlessly.
//
// Scoring: a find is worth 100, plus 15 for every step of the current streak
// beyond the first. A wrong click costs 25 points, breaks the streak and
// burns 5 seconds of the countdown. A hint costs 60 points, is limited to
// three per scene, and pulses the spot for two and a half seconds. Clearing
// a scene pays a time bonus of 2 points per second left on the clock.

import { SCENES } from './scenes.js';

export const POINTS_FIND = 100;
export const STREAK_STEP = 15;
export const POINTS_WRONG = -25;
export const WRONG_TIME_PENALTY = 5;
export const POINTS_HINT = -60;
export const HINTS_PER_SCENE = 3;
export const HINT_MS = 2500;
export const TIME_BONUS_PER_SECOND = 2;

export class Game {
  constructor() {
    this.sceneIndex = 0;
    this.totalScore = 0;
    this.totalFound = 0;
    this.status = 'playing'; // playing | cleared | timeup | finished
    this.loadScene(0);
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  loadScene(index) {
    this.sceneIndex = index;
    this.found = this.scene.differences.map(() => false);
    this.streak = 0;
    this.bestStreak = 0;
    this.mistakes = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.secondsLeft = this.scene.timeLimit;
    this.sceneScore = 0;
    this.status = 'playing';
  }

  restartScene() {
    this.totalScore -= this.sceneScore;
    this.totalFound -= this.found.filter(Boolean).length;
    this.loadScene(this.sceneIndex);
  }

  get foundCount() {
    return this.found.filter(Boolean).length;
  }

  get remaining() {
    return this.found.length - this.foundCount;
  }

  // A click in panel coordinates. Returns {kind:'found', index, points},
  // {kind:'already'}, {kind:'miss'} or {kind:'idle'} when not playing.
  click(x, y) {
    if (this.status !== 'playing') return { kind: 'idle' };
    const diffs = this.scene.differences;
    for (let i = 0; i < diffs.length; i++) {
      const d = diffs[i];
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= Math.max(d.r, 13)) {
        if (this.found[i]) return { kind: 'already', index: i };
        this.found[i] = true;
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        const points = POINTS_FIND + STREAK_STEP * (this.streak - 1);
        this.sceneScore += points;
        this.totalScore += points;
        this.totalFound += 1;
        if (this.remaining === 0) this.clearScene();
        return { kind: 'found', index: i, points };
      }
    }
    this.streak = 0;
    this.mistakes += 1;
    this.sceneScore += POINTS_WRONG;
    this.totalScore += POINTS_WRONG;
    this.secondsLeft = Math.max(0, this.secondsLeft - WRONG_TIME_PENALTY);
    if (this.secondsLeft === 0) this.status = 'timeup';
    return { kind: 'miss' };
  }

  useHint() {
    if (this.status !== 'playing' || this.hintsLeft <= 0) return null;
    const index = this.found.findIndex((f) => !f);
    if (index === -1) return null;
    this.hintsLeft -= 1;
    this.sceneScore += POINTS_HINT;
    this.totalScore += POINTS_HINT;
    return { index, diff: this.scene.differences[index] };
  }

  clearScene() {
    const bonus = Math.floor(this.secondsLeft) * TIME_BONUS_PER_SECOND;
    this.sceneScore += bonus;
    this.totalScore += bonus;
    this.lastBonus = bonus;
    this.status = this.sceneIndex === SCENES.length - 1 ? 'finished' : 'cleared';
  }

  // Star rating for a cleared scene: 3 for a clean fast run, fewer for
  // mistakes, hints and a nearly empty clock.
  starRating() {
    let stars = 3;
    if (this.mistakes >= 2) stars -= 1;
    if (this.mistakes >= 5) stars -= 1;
    if (this.secondsLeft < this.scene.timeLimit * 0.15) stars = Math.min(stars, 2);
    return Math.max(1, stars);
  }

  tick(seconds) {
    if (this.status !== 'playing') return;
    this.secondsLeft = Math.max(0, this.secondsLeft - seconds);
    if (this.secondsLeft === 0) this.status = 'timeup';
  }

  nextScene() {
    if (this.sceneIndex < SCENES.length - 1) this.loadScene(this.sceneIndex + 1);
  }

  prevScene() {
    if (this.sceneIndex > 0) this.loadScene(this.sceneIndex - 1);
  }

  jumpToScene(index) {
    if (index >= 0 && index < SCENES.length) this.loadScene(index);
  }
}
