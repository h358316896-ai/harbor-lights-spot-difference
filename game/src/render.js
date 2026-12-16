// render.js — draws one frame: both panels, panel labels, found rings,
// hint glow, wrong-click cross, the bottom status bar and the win overlay.

import { PANEL_W, PANEL_H, SCENES } from './scenes.js';

export const PANEL_X = [10, 610];
export const PANEL_Y = 46;

function panelLabel(g, x, text) {
  g.fillStyle = '#f3ead8';
  g.font = '700 17px "Segoe UI", Arial, sans-serif';
  g.textAlign = 'left';
  g.fillText(text, x, 30);
}

function foundRing(g, cx, cy, r, pulse) {
  const rr = r + 5 + Math.sin(pulse) * 1.5;
  g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2);
  g.strokeStyle = '#58d68a'; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1.5; g.stroke();
  // Little check at the top-right of the ring.
  g.beginPath();
  g.moveTo(cx + rr * 0.62, cy - rr * 0.78);
  g.lineTo(cx + rr * 0.78, cy - rr * 0.6);
  g.lineTo(cx + rr * 1.06, cy - rr * 0.94);
  g.strokeStyle = '#58d68a'; g.lineWidth = 4; g.stroke();
}

function hintGlow(g, cx, cy, r, pulse) {
  const rr = r + 10 + Math.sin(pulse * 3) * 4;
  g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255, 200, 40, 0.95)'; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.arc(cx, cy, rr + 8, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255, 200, 40, 0.4)'; g.lineWidth = 3; g.stroke();
}

function wrongCross(g, x, y, alpha) {
  g.strokeStyle = `rgba(232, 74, 60, ${alpha})`; g.lineWidth = 5;
  g.beginPath();
  g.moveTo(x - 13, y - 13); g.lineTo(x + 13, y + 13);
  g.moveTo(x + 13, y - 13); g.lineTo(x - 13, y + 13);
  g.stroke();
}

export function drawFrame(g, state, nowMs) {
  const scene = SCENES[state.sceneIndex];
  const pulse = nowMs / 280;
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.fillStyle = '#10162c';
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);

  panelLabel(g, PANEL_X[0], `ORIGINAL — ${scene.title}`);
  panelLabel(g, PANEL_X[1], 'CHANGED COPY — find what differs');

  for (let side = 0; side < 2; side++) {
    const x0 = PANEL_X[side];
    g.save();
    g.beginPath(); g.rect(x0, PANEL_Y, PANEL_W, PANEL_H); g.clip();
    g.translate(x0, PANEL_Y);
    scene.paint(g, side);
    // Found rings live in panel space, drawn on both copies.
    scene.diffs.forEach((d, i) => {
      if (state.found.has(i)) foundRing(g, d.x, d.y, d.r, pulse + i);
    });
    if (state.hintIndex >= 0 && !state.found.has(state.hintIndex) && nowMs < state.hintUntil) {
      const d = scene.diffs[state.hintIndex];
      hintGlow(g, d.x, d.y, d.r, pulse);
    }
    if (state.wrong && state.wrong.side === side && nowMs < state.wrong.until) {
      wrongCross(g, state.wrong.x, state.wrong.y, 1 - (state.wrong.until - nowMs) / 900 * 0.5);
    }
    g.restore();
    g.strokeStyle = '#3a4670'; g.lineWidth = 2;
    g.strokeRect(x0, PANEL_Y, PANEL_W, PANEL_H);
  }

  drawStatusBar(g, state);
  if (state.finished) drawWinOverlay(g, state);
}

function drawStatusBar(g, state) {
  const scene = SCENES[state.sceneIndex];
  const remaining = scene.diffs.length - state.found.size;
  g.fillStyle = '#f3ead8';
  g.font = '700 19px "Segoe UI", Arial, sans-serif';
  g.textAlign = 'left';
  g.fillText(`Remaining in this scene: ${remaining} of ${scene.diffs.length}`, 12, 456);
  // One dot per difference in this scene: green once found, hollow until then.
  scene.diffs.forEach((d, i) => {
    const x = 470 + i * 26;
    g.beginPath(); g.arc(x, 449, 9, 0, Math.PI * 2);
    if (state.found.has(i)) { g.fillStyle = '#58d68a'; g.fill(); }
    else { g.strokeStyle = '#8a93b8'; g.lineWidth = 2; g.stroke(); }
  });
  const totalFound = state.totalFound();
  g.textAlign = 'right';
  g.fillStyle = '#ffb340';
  g.fillText(`Total found: ${totalFound} / 21 · Mistakes: ${state.mistakes} · Score: ${state.score}`, 1148, 456);
}

function drawWinOverlay(g, state) {
  g.fillStyle = 'rgba(13, 18, 38, 0.82)';
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.textAlign = 'center';
  g.fillStyle = '#ffb340';
  g.font = '800 44px "Segoe UI", Arial, sans-serif';
  g.fillText('All 21 differences found!', 580, 190);
  g.fillStyle = '#f3ead8';
  g.font = '22px "Segoe UI", Arial, sans-serif';
  g.fillText(`Time ${state.timeText()} · Mistakes ${state.mistakes} · Final score ${state.score}`, 580, 240);
  g.fillText('Press R or click Restart to play again.', 580, 282);
}
