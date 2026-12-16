// hud.js — everything the player reads outside the canvas: the big
// remaining counter, found/score/streak cells, the countdown clock and its
// draining time bar, the hint budget, the scene tabs, the message line and
// the overlay card shown when a scene is cleared, time runs out, or the
// whole game is finished.

import { SCENES, TOTAL_DIFFERENCES } from './scenes.js';
import { HINTS_PER_SCENE } from './game.js';
import { formatClock } from './timer.js';

export class Hud {
  constructor(doc) {
    this.el = {
      scene: doc.getElementById('hud-scene'),
      sceneTitle: doc.getElementById('hud-scene-title'),
      found: doc.getElementById('hud-found'),
      remaining: doc.getElementById('hud-remaining'),
      time: doc.getElementById('hud-time'),
      timeBar: doc.getElementById('time-bar-fill'),
      score: doc.getElementById('hud-score'),
      streak: doc.getElementById('hud-streak'),
      hints: doc.getElementById('hud-hints'),
      message: doc.getElementById('message'),
      overlay: doc.getElementById('overlay'),
      overlayTitle: doc.getElementById('overlay-title'),
      overlayBody: doc.getElementById('overlay-body'),
      overlayStars: doc.getElementById('overlay-stars'),
      overlayNext: doc.getElementById('overlay-next'),
      overlayReplay: doc.getElementById('overlay-replay'),
      hintButton: doc.getElementById('btn-hint'),
      tabs: [...doc.querySelectorAll('[data-scene]')],
    };
    this.lastRemaining = null;
  }

  setMessage(text) {
    this.el.message.textContent = text;
  }

  refresh(game) {
    const scene = game.scene;
    this.el.scene.textContent = `${game.sceneIndex + 1} / ${SCENES.length}`;
    this.el.sceneTitle.textContent = `${scene.title} — ${scene.subtitle}`;
    this.el.found.textContent = `${game.foundCount} / ${scene.differences.length}`;
    this.el.remaining.textContent = String(game.remaining);
    this.el.score.textContent = String(game.totalScore);
    this.el.streak.textContent = game.streak >= 2 ? `x${game.streak} streak` : '—';
    this.el.time.textContent = formatClock(game.secondsLeft);
    const fraction = Math.max(0, game.secondsLeft / scene.timeLimit);
    this.el.timeBar.style.width = `${fraction * 100}%`;
    this.el.timeBar.style.background = fraction < 0.18 ? '#e74c3c' : fraction < 0.4 ? '#f39c12' : '#2ecc71';
    this.el.hints.textContent = '●'.repeat(game.hintsLeft) + '○'.repeat(HINTS_PER_SCENE - game.hintsLeft);
    this.el.hintButton.disabled = game.hintsLeft <= 0 || game.status !== 'playing';
    this.el.tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === game.sceneIndex);
    });
    if (this.lastRemaining !== game.remaining) {
      this.el.remaining.classList.remove('pop');
      void this.el.remaining.offsetWidth; // restart the pop animation
      this.el.remaining.classList.add('pop');
      this.lastRemaining = game.remaining;
    }
  }

  showOverlay({ title, body, stars, nextLabel }) {
    this.el.overlayTitle.textContent = title;
    this.el.overlayBody.textContent = body;
    this.el.overlayStars.textContent = stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
    this.el.overlayNext.textContent = nextLabel;
    this.el.overlayNext.style.display = nextLabel ? '' : 'none';
    this.el.overlay.classList.add('visible');
  }

  hideOverlay() {
    this.el.overlay.classList.remove('visible');
  }
}

export function finalSummary(game) {
  return `All ${SCENES.length} scenes cleared — ${TOTAL_DIFFERENCES} differences found. ` +
    `Final score ${game.totalScore}. Best streak x${game.bestStreak}.`;
}
