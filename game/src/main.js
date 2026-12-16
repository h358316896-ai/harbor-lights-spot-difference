// main.js — page wiring: canvas input, buttons, keys, the HUD, the render
// loop, and the deterministic ?shot= states the screenshots are taken from
// (shots.json beside the kit lists them; they change nothing in normal play).

import { Game } from './game.js';
import { drawFrame, PANEL_X, PANEL_Y } from './render.js';
import { PANEL_W, PANEL_H } from './scenes.js';

const canvas = document.getElementById('stage');
const g = canvas.getContext('2d');
const game = new Game();

const hud = {
  scene: document.getElementById('hud-scene'),
  found: document.getElementById('hud-found'),
  remaining: document.getElementById('hud-remaining'),
  time: document.getElementById('hud-time'),
  score: document.getElementById('hud-score'),
  message: document.getElementById('message'),
};
const sceneTabs = [...document.querySelectorAll('[data-scene]')];

function syncHud(nowMs) {
  hud.scene.textContent = `${game.sceneIndex + 1} / 3`;
  hud.found.textContent = `${game.found.size} / 7`;
  hud.remaining.textContent = String(game.remaining());
  hud.time.textContent = game.timeText(nowMs);
  hud.score.textContent = String(game.score);
  hud.message.textContent = game.message;
  sceneTabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === game.sceneIndex)));
}

function panelPoint(evt) {
  const rect = canvas.getBoundingClientRect();
  const sx = canvas.width / rect.width;
  const sy = canvas.height / rect.height;
  const cx = (evt.clientX - rect.left) * sx;
  const cy = (evt.clientY - rect.top) * sy;
  for (let side = 0; side < 2; side++) {
    const x = cx - PANEL_X[side];
    const y = cy - PANEL_Y;
    if (x >= 0 && x < PANEL_W && y >= 0 && y < PANEL_H) return { x, y, side };
  }
  return null;
}

canvas.addEventListener('click', (evt) => {
  const p = panelPoint(evt);
  if (!p) return;
  game.click(p.x, p.y, performance.now(), p.side);
  syncHud(performance.now());
});

document.getElementById('btn-hint').addEventListener('click', () => { game.hint(performance.now()); syncHud(performance.now()); });
document.getElementById('btn-restart').addEventListener('click', () => { game.restartScene(); syncHud(performance.now()); });
document.getElementById('btn-next').addEventListener('click', () => { game.gotoScene(Math.min(2, game.sceneIndex + 1)); syncHud(performance.now()); });
document.getElementById('btn-prev').addEventListener('click', () => { game.gotoScene(Math.max(0, game.sceneIndex - 1)); syncHud(performance.now()); });
sceneTabs.forEach((b) => b.addEventListener('click', () => { game.gotoScene(Number(b.dataset.scene)); syncHud(performance.now()); }));

window.addEventListener('keydown', (evt) => {
  const k = evt.key.toLowerCase();
  if (k === 'h') game.hint(performance.now());
  else if (k === 'r') game.restartScene();
  else if (k === 'n') game.gotoScene(Math.min(2, game.sceneIndex + 1));
  else if (k === '1' || k === '2' || k === '3') game.gotoScene(Number(k) - 1);
  else return;
  syncHud(performance.now());
});

// Screenshot states: a frozen mid-game moment per scene, plus the win
// screen. `now` is pinned so the clock and the marker pulse never drift
// between takes.
function applyShot(name) {
  const base = 100000;
  game.startedAt = base;
  if (name === 'play1') {
    game.foundByScene[0] = new Set([0, 2, 5]);
    game.score = 300; game.mistakes = 1;
    game.message = 'Found: the sail changed colour. 4 to go.';
    return base + 72000;
  }
  if (name === 'play2') {
    game.gotoScene(1);
    game.foundByScene[1] = new Set([1, 4]);
    game.score = 485; game.mistakes = 2;
    game.message = 'Found: the kite vanished. 5 to go in the teahouse.';
    return base + 154000;
  }
  if (name === 'play3') {
    game.gotoScene(2);
    game.foundByScene[2] = new Set([0, 3, 4, 6]);
    game.score = 1060; game.mistakes = 3;
    game.message = 'Found: the window cat vanished. 3 to go in the market.';
    return base + 268000;
  }
  if (name === 'win') {
    game.foundByScene = game.foundByScene.map(() => new Set([0, 1, 2, 3, 4, 5, 6]));
    game.score = 1875; game.mistakes = 5;
    game.finishedAt = base + 401000;
    game.message = 'Finished! Every difference in all three scenes found.';
    return base + 401000;
  }
  return performance.now();
}

const shotName = new URLSearchParams(location.search).get('shot');
if (shotName) {
  const frozen = applyShot(shotName);
  drawFrame(g, game, frozen);
  syncHud(frozen);
} else {
  const loop = (nowMs) => {
    drawFrame(g, game, nowMs);
    syncHud(nowMs);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
