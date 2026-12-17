// paint-balloons.js — Scene 5: Balloon Festival at Dawn.
//
// The hardest sky scene: eleven small differences over a dawn sky full of hot air
// balloons, layered clouds, a bird flock, patchwork fields, tents and flag
// bunting below. Shade shifts and single missing details, nothing bold.

import {
  PANEL_W, PANEL_H, fillRect, fillCircle, fillEllipse, fillPoly, drawLine,
  verticalGradient, radialGlow, paintCloud, paintBird,
} from './paint.js';

export const BALLOONS_DIFFERENCES = [
  { x: 150, y: 108, r: 15, note: 'the big balloon repaints one stripe' },
  { x: 428, y: 58, r: 11, note: 'the smallest balloon vanishes' },
  { x: 262, y: 148, r: 13, note: 'one cloud drifts away' },
  { x: 330, y: 96, r: 12, note: 'one bird leaves the flock' },
  { x: 102, y: 252, r: 10, note: 'a tent flag changes colour' },
  { x: 356, y: 330, r: 16, note: 'one field patch changes shade' },
  { x: 238, y: 190, r: 12, note: 'one balloon loses its basket' },
  { x: 470, y: 128, r: 20, note: 'the striped balloon turns to dots' },
  { x: 198, y: 289, r: 10, note: 'one bunting flag changes colour' },
  { x: 60, y: 200, r: 13, note: 'the far balloon changes colour' },
  { x: 488, y: 320, r: 10, note: 'one festival-goer leaves the field edge' },
];

function paintBalloon(g, x, y, r, stripes, withBasket, dotted) {
  const [a, b, c] = stripes;
  fillEllipse(g, x, y, r, r * 1.18, a);
  g.save();
  g.beginPath();
  g.ellipse(x, y, r, r * 1.18, 0, 0, Math.PI * 2);
  g.clip();
  if (dotted) {
    fillRect(g, x - r, y - r * 1.2, r * 0.66, r * 2.4, b);
    fillRect(g, x + r * 0.34, y - r * 1.2, r * 0.66, r * 2.4, b);
    for (let i = -1; i < 2; i++) for (let j = -2; j < 3; j++) {
      fillCircle(g, x + i * r * 0.5, y + j * r * 0.42, r * 0.09, c);
    }
  } else {
    fillRect(g, x - r * 0.62, y - r * 1.2, r * 0.4, r * 2.4, b);
    fillRect(g, x + r * 0.22, y - r * 1.2, r * 0.4, r * 2.4, b);
    fillRect(g, x - r * 0.2, y - r * 1.2, r * 0.4, r * 2.4, c);
  }
  g.restore();
  fillPoly(g, [[x - r * 0.42, y + r * 1.05], [x + r * 0.42, y + r * 1.05], [x + r * 0.2, y + r * 1.38], [x - r * 0.2, y + r * 1.38]], 'rgba(90,58,28,0.85)');
  if (withBasket) fillRect(g, x - r * 0.2, y + r * 1.38, r * 0.4, r * 0.3, '#7a5a34');
}

export function paintBalloons(g, v) {
  // Dawn sky and low sun.
  fillRect(g, 0, 0, PANEL_W, PANEL_H, verticalGradient(g, 0, PANEL_H, [[0, '#7a86c4'], [0.45, '#d98a7a'], [0.72, '#f2c184'], [1, '#a8bf7a']]));
  radialGlow(g, 452, 218, 90, 'rgba(255,224,150,0.65)', 'rgba(255,224,150,0)');
  fillCircle(g, 452, 218, 30, '#ffe9a8');

  // Clouds — difference 3: the cloud at (262, 148) drifts away in the copy.
  paintCloud(g, 96, 66, 0.9, 'rgba(255,240,225,0.8)');
  if (v === 0) paintCloud(g, 262, 148, 0.75, 'rgba(255,240,225,0.7)');
  paintCloud(g, 392, 190, 0.85, 'rgba(255,240,225,0.65)');
  paintCloud(g, 500, 96, 0.6, 'rgba(255,240,225,0.7)');
  paintCloud(g, 168, 216, 0.55, 'rgba(255,240,225,0.5)');

  // Bird flock — difference 4: one bird leaves.
  const flock = [[306, 84], [330, 96], [354, 84], [318, 108], [342, 110]];
  flock.forEach(([x, y], i) => {
    if (v === 1 && i === 1) return;
    paintBird(g, x, y, 9, '#4a3a52');
  });

  // Balloons. Difference 1: the big balloon's middle stripe changes shade.
  paintBalloon(g, 150, 108, 34, ['#c0392b', v === 1 ? '#3f7a8c' : '#e8b13c', '#f3e9d2'], true, false);
  // Difference 10: the far balloon changes colour.
  paintBalloon(g, 60, 200, 15, [v === 1 ? '#7a4a78' : '#3f7a5c', '#f3e9d2', '#e2703a'], true, false);
  paintBalloon(g, 238, 66, 22, ['#31456e', '#e2703a', '#f3e9d2'], true, false);
  // Difference 7: this balloon loses its basket.
  paintBalloon(g, 238, 168, 17, ['#e8b13c', '#c0392b', '#f3e9d2'], v === 0, false);
  // Difference 9 (in list order 8): stripes become dots.
  paintBalloon(g, 470, 128, 24, ['#3f7a8c', '#f3e9d2', '#e8b13c'], true, v === 1);
  paintBalloon(g, 352, 210, 13, ['#7a4a78', '#f3e9d2', '#e8b13c'], true, false);
  // Difference 2: the smallest balloon vanishes.
  if (v === 0) paintBalloon(g, 428, 56, 10, ['#e2703a', '#f3e9d2', '#31456e'], true, false);

  // Patchwork fields — difference 6: one patch changes shade.
  fillRect(g, 0, 268, PANEL_W, PANEL_H - 268, '#8aa860');
  fillPoly(g, [[0, 268], [150, 268], [130, 380], [0, 380]], '#7a9a50');
  fillPoly(g, [[150, 268], [300, 268], [310, 380], [130, 380]], '#a8bf6a');
  fillPoly(g, [[300, 268], [430, 268], [450, 380], [310, 380]], v === 1 ? '#8fae56' : '#c2a95e');
  fillPoly(g, [[430, 268], [540, 268], [540, 380], [450, 380]], '#7a9a50');
  drawLine(g, 0, 300, 540, 292, 'rgba(90,110,50,0.5)', 2);
  drawLine(g, 0, 340, 540, 336, 'rgba(90,110,50,0.4)', 2);

  // Tents — difference 5: the left tent's flag changes colour.
  for (const [x, flag] of [[96, v === 1 ? '#31456e' : '#c0392b'], [452, '#e8b13c']]) {
    fillPoly(g, [[x - 30, 300], [x + 30, 300], [x, 262]], '#f3e9d2');
    fillPoly(g, [[x - 30, 300], [x, 300], [x, 262]], '#e0d2b2');
    drawLine(g, x, 262, x, 248, '#5a4028', 2);
    fillPoly(g, [[x, 248], [x, 257], [x + 13, 252]], flag);
  }

  // Bunting between two poles — difference 9: one flag changes colour.
  drawLine(g, 168, 282, 168, 322, '#5a4028', 2.4);
  drawLine(g, 228, 282, 228, 322, '#5a4028', 2.4);
  drawLine(g, 168, 284, 228, 284, '#4a3423', 1.4);
  const bunt = ['#c0392b', '#e8b13c', v === 1 ? '#c0392b' : '#3f7a8c', '#e2703a', '#7a4a78'];
  bunt.forEach((c, i) => {
    const x = 174 + i * 11;
    fillPoly(g, [[x, 285], [x + 9, 285], [x + 4.5, 294]], c);
  });

  // Tiny crowd dots along the field edge — difference 11: the last figure
  // at (488, 316) is gone in the copy.
  for (const [x, c] of [[140, '#31456e'], [158, '#c0392b'], [330, '#5d4a68'], [348, '#31456e'], [366, '#e2703a'], [488, '#3f5a46']]) {
    if (v === 1 && x === 488) continue;
    fillCircle(g, x, 316, 3, c);
    fillRect(g, x - 2.4, 318, 4.8, 8, c);
  }
}
