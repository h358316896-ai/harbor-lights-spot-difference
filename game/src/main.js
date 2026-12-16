// main.js — page wiring: builds the game, the renderer, the HUD and the
// sound kit; feeds pointer and keyboard input into the rules; runs the
// render loop; and drives the overlay flow when a scene is cleared, time
// runs out, or the last scene finishes the game.

import { Game, HINT_MS } from './game.js';
import { SCENES } from './scenes.js';
import { Renderer } from './render.js';
import { Hud, finalSummary } from './hud.js';
import { CountdownTimer } from './timer.js';
import { SoundKit } from './audio.js';
import { bindPointer, bindKeys } from './input.js';

const canvas = document.getElementById('stage');
const game = new Game();
const renderer = new Renderer(canvas);
const hud = new Hud(document);
const sounds = new SoundKit();
let celebratedStatus = null;

const timer = new CountdownTimer(
  (elapsed) => {
    const was = game.status;
    game.tick(elapsed);
    if (game.status === 'timeup' && was === 'playing') onTimeUp();
  },
  () => {},
);
timer.start();

function nowMs() {
  return performance.now();
}

function refreshHud() {
  hud.refresh(game);
}

function startScene(index) {
  game.jumpToScene(index);
  renderer.resetScene();
  celebratedStatus = null;
  hud.hideOverlay();
  hud.setMessage(`Find all ${game.scene.differences.length} differences. ` +
    'Click a difference on either picture to ring it on both.');
  refreshHud();
}

function onFound(result) {
  renderer.markFound(result.index, nowMs());
  sounds.playFind(game.streak);
  if (game.status === 'cleared' || game.status === 'finished') {
    onSceneCleared();
  } else {
    hud.setMessage(`Found it! +${result.points} points. ${game.remaining} to find.`);
  }
  refreshHud();
}

function onSceneCleared() {
  sounds.playClear();
  renderer.celebrate(nowMs());
  hud.setMessage(game.status === 'finished'
    ? 'Every difference in every scene — found. Game complete!'
    : `${game.scene.title} cleared — every difference found.`);
  celebratedStatus = game.status;
  const stars = game.starRating();
  if (game.status === 'finished') {
    hud.showOverlay({
      title: 'You found them all!',
      body: finalSummary(game),
      stars,
      nextLabel: '',
    });
  } else {
    hud.showOverlay({
      title: `${game.scene.title} — cleared!`,
      body: `Time bonus +${game.lastBonus} points. Scene score ${game.sceneScore}. ` +
        `Total so far: ${game.totalScore}.`,
      stars,
      nextLabel: `Next: ${SCENES[game.sceneIndex + 1].title}`,
    });
  }
  refreshHud();
}

function onTimeUp() {
  sounds.playTimeUp();
  hud.showOverlay({
    title: 'Time is up!',
    body: `The clock ran out with ${game.remaining} differences still hidden in ${game.scene.title}. ` +
      'Replay the scene to try again, or move on.',
    stars: 0,
    nextLabel: game.sceneIndex < SCENES.length - 1 ? `Skip to: ${SCENES[game.sceneIndex + 1].title}` : '',
  });
  refreshHud();
}

function handlePanelClick(panelPoint, stagePoint) {
  sounds.ensureContext();
  const result = game.click(panelPoint.x, panelPoint.y);
  if (result.kind === 'found') onFound(result);
  else if (result.kind === 'miss') {
    renderer.addMiss(stagePoint.x, stagePoint.y, nowMs());
    sounds.playMiss();
    hud.setMessage('Not there — minus 25 points, 5 seconds gone. Streak lost.');
    refreshHud();
  } else if (result.kind === 'already') {
    hud.setMessage('Already found — its ring is showing.');
  }
}

function handleHint() {
  const hint = game.useHint();
  if (!hint) {
    hud.setMessage(game.hintsLeft <= 0 ? 'No hints left in this scene.' : 'Nothing to hint at right now.');
    return;
  }
  renderer.showHint(hint.diff, nowMs(), HINT_MS);
  sounds.playHint();
  hud.setMessage(`Hint: watch the gold pulse. Minus 60 points, ${game.hintsLeft} hints left.`);
  refreshHud();
}

function handleRestart() {
  game.restartScene();
  renderer.resetScene();
  celebratedStatus = null;
  hud.hideOverlay();
  hud.setMessage(`Scene restarted. Find all ${game.scene.differences.length} differences.`);
  refreshHud();
}

function handleNext() {
  if (game.sceneIndex < SCENES.length - 1) startScene(game.sceneIndex + 1);
}

function handlePrev() {
  if (game.sceneIndex > 0) startScene(game.sceneIndex - 1);
}

bindPointer(canvas, handlePanelClick);
bindKeys(document, {
  hint: handleHint,
  restart: handleRestart,
  next: handleNext,
  prev: handlePrev,
  mute: () => {
    const muted = sounds.toggleMute();
    hud.setMessage(muted ? 'Sound off.' : 'Sound on.');
  },
  jump: (index) => startScene(index),
});

document.getElementById('btn-hint').addEventListener('click', handleHint);
document.getElementById('btn-restart').addEventListener('click', handleRestart);
document.getElementById('btn-next').addEventListener('click', handleNext);
document.getElementById('btn-prev').addEventListener('click', handlePrev);
document.querySelectorAll('[data-scene]').forEach((tab) => {
  tab.addEventListener('click', () => startScene(Number(tab.dataset.scene)));
});
hud.el.overlayNext.addEventListener('click', handleNext);
hud.el.overlayReplay.addEventListener('click', () => {
  if (game.status === 'finished') {
    // A full replay starts a fresh run of all five scenes.
    game.totalScore = 0;
    game.totalFound = 0;
    startScene(0);
  } else {
    handleRestart();
  }
});

hud.setMessage(`Find all ${game.scene.differences.length} differences. ` +
  'Click a difference on either picture to ring it on both.');
refreshHud();

function frame(now) {
  renderer.render(game, now);
  hud.refresh(game);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
