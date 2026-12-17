// paint-teahouse.js — Scene 2: Mountain Teahouse.
//
// Misty ridges behind a wooden teahouse: curved roof, round window, a tea
// garden in rows, two stone lanterns, a maple, and a koi pond in front.
// Ten differences, a step subtler than the harbor.

import {
  PANEL_W, PANEL_H, fillRect, fillCircle, fillEllipse, fillPoly, drawLine,
  verticalGradient, paintCloud, paintTree, paintBird,
} from './paint.js';

export const TEAHOUSE_DIFFERENCES = [
  { x: 270, y: 96, r: 15, note: 'the roof finial vanishes' },
  { x: 96, y: 268, r: 14, note: 'the left stone lantern goes dark' },
  { x: 392, y: 316, r: 16, note: 'the orange koi turns white' },
  { x: 452, y: 176, r: 18, note: 'the maple repaints from red to green' },
  { x: 168, y: 300, r: 13, note: 'one tea bush is missing from its row' },
  { x: 330, y: 168, r: 15, note: 'the round window becomes a square one' },
  { x: 238, y: 216, r: 12, note: 'the teapot leaves the veranda table' },
  { x: 286, y: 338, r: 12, note: 'one stepping stone is missing' },
  { x: 196, y: 150, r: 13, note: 'the hanging banner changes colour' },
  { x: 448, y: 312, r: 10, note: 'one glint leaves the koi pond surface' },
];

function paintRidge(g, baseY, peakY, color, peaks) {
  const pts = [[0, PANEL_H], [0, baseY]];
  for (const [x, y] of peaks) pts.push([x, peakY + y]);
  pts.push([PANEL_W, baseY], [PANEL_W, PANEL_H]);
  fillPoly(g, pts, color);
}

function paintStoneLantern(g, x, y, lit) {
  fillRect(g, x - 3, y - 26, 6, 26, '#8d8578');
  fillRect(g, x - 9, y - 38, 18, 12, '#9a927f');
  if (lit) fillRect(g, x - 5, y - 35, 10, 7, '#ffd678');
  fillPoly(g, [[x - 13, y - 38], [x + 13, y - 38], [x, y - 50]], '#7c7462');
  fillRect(g, x - 8, y, 16, 4, '#7c7462');
}

function paintKoi(g, x, y, color, flip) {
  g.save();
  g.translate(x, y);
  g.scale(flip, 1);
  fillEllipse(g, 0, 0, 13, 5, color);
  fillPoly(g, [[-12, 0], [-20, -5], [-20, 5]], color);
  fillCircle(g, 7, -1.4, 1.3, '#26221c');
  g.restore();
}

export function paintTeahouse(g, v) {
  // Morning sky with drifting mist bands.
  fillRect(g, 0, 0, PANEL_W, PANEL_H, verticalGradient(g, 0, PANEL_H, [[0, '#bcd6e8'], [0.55, '#dfe9dd'], [1, '#cfe0bd']]));
  paintCloud(g, 92, 52, 0.9, 'rgba(255,255,255,0.75)');
  paintCloud(g, 420, 36, 0.7, 'rgba(255,255,255,0.6)');
  paintBird(g, 150, 84, 11, '#5a6a72');
  paintBird(g, 182, 96, 9, '#5a6a72');

  // Layered ridges.
  paintRidge(g, 190, 96, '#93a98e', [[90, 18], [210, 0], [330, 22], [450, 6]]);
  paintRidge(g, 226, 140, '#74916d', [[70, 14], [190, 26], [320, 4], [470, 20]]);
  fillRect(g, 0, 150, PANEL_W, 12, 'rgba(255,255,255,0.35)');
  fillRect(g, 0, 196, PANEL_W, 10, 'rgba(255,255,255,0.28)');

  // Ground.
  fillRect(g, 0, 252, PANEL_W, PANEL_H - 252, verticalGradient(g, 252, PANEL_H, [[0, '#8aa86b'], [1, '#6d8a4f']]));

  // Teahouse body.
  fillRect(g, 186, 158, 168, 92, '#a4763f');
  fillRect(g, 186, 158, 168, 92, 'rgba(0,0,0,0)');
  for (let i = 0; i < 6; i++) fillRect(g, 192 + i * 27, 162, 3, 84, 'rgba(90,58,28,0.35)');
  fillRect(g, 200, 196, 40, 54, '#5a4028');
  fillRect(g, 206, 202, 28, 20, '#31456e');
  // Window — difference 6: round in the original, square in the copy.
  if (v === 0) {
    fillCircle(g, 330, 168, 14, '#f3e9d2');
    fillCircle(g, 330, 168, 10, '#7a9cc4');
  } else {
    fillRect(g, 316, 154, 28, 28, '#f3e9d2');
    fillRect(g, 320, 158, 20, 20, '#7a9cc4');
  }
  // Roof with upturned eaves, and its finial — difference 1: finial gone.
  fillPoly(g, [[168, 160], [372, 160], [344, 118], [196, 118]], '#5d4a68');
  fillPoly(g, [[158, 162], [382, 162], [356, 148], [184, 148]], '#4c3d57');
  fillRect(g, 262, 104, 16, 16, '#4c3d57');
  if (v === 0) fillCircle(g, 270, 98, 6, '#d9a441');

  // Hanging banner by the door — difference 9: colour change.
  fillRect(g, 188, 128, 16, 34, v === 1 ? '#7a9cc4' : '#c0392b');
  fillRect(g, 191, 134, 10, 3, '#f3e9d2');
  fillRect(g, 191, 141, 10, 3, '#f3e9d2');

  // Veranda and table with teapot — difference 7: the teapot leaves.
  fillRect(g, 176, 250, 188, 8, '#7a5a34');
  fillRect(g, 222, 226, 34, 10, '#5a4028');
  fillRect(g, 228, 236, 4, 14, '#5a4028');
  fillRect(g, 246, 236, 4, 14, '#5a4028');
  if (v === 0) {
    fillEllipse(g, 238, 220, 10, 7, '#31456e');
    fillCircle(g, 238, 212, 3, '#31456e');
    fillPoly(g, [[247, 218], [254, 214], [248, 224]], '#31456e');
  }
  fillCircle(g, 226, 222, 3.4, '#e8e0cc');
  fillCircle(g, 252, 222, 3.4, '#e8e0cc');

  // Maple on the right — difference 4: red leaves turn green.
  const mapleA = v === 1 ? '#5d8a4a' : '#c4502e';
  const mapleB = v === 1 ? '#74a35c' : '#e2703a';
  paintTree(g, 452, 252, 1.5, mapleA, mapleB);
  paintTree(g, 60, 258, 1.0, '#5d8a4a', '#74a35c');

  // Stone lanterns — difference 2: the left one goes dark.
  paintStoneLantern(g, 96, 306, v === 0);
  paintStoneLantern(g, 428, 300, true);

  // Tea garden rows on the left slope — difference 5: one bush missing.
  const bushes = [[128, 292], [168, 300], [208, 292], [140, 318], [186, 320], [226, 314]];
  for (const [x, y] of bushes) {
    if (v === 1 && x === 168 && y === 300) continue;
    fillEllipse(g, x, y, 17, 9, '#4f7a3d');
    fillEllipse(g, x - 4, y - 3, 10, 5, '#639450');
  }

  // Koi pond in front — difference 3: the orange koi turns white.
  fillEllipse(g, 368, 322, 88, 30, '#5d84a6');
  fillEllipse(g, 368, 318, 80, 25, '#7298ba');
  paintKoi(g, 392, 316, v === 1 ? '#e8e4da' : '#e2703a', 1);
  paintKoi(g, 336, 330, '#e8e4da', -1);
  paintKoi(g, 420, 332, '#c0392b', 1);
  fillCircle(g, 322, 308, 4, 'rgba(255,255,255,0.5)');
  // Difference 10: the small glint at (448, 312) is gone in the copy.
  if (v === 0) fillCircle(g, 448, 312, 3, 'rgba(255,255,255,0.45)');

  // Stepping stones to the door — difference 8: one stone missing.
  const stones = [[238, 330], [262, 342], [286, 338], [308, 348]];
  for (const [x, y] of stones) {
    if (v === 1 && x === 286) continue;
    fillEllipse(g, x, y, 13, 5.5, '#9a927f');
    fillEllipse(g, x - 2, y - 1.4, 8, 3, '#aca48f');
  }
}
