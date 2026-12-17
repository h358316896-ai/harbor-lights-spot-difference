// paint-harbor.js — Scene 1: Harbor at Dusk.
//
// The easiest scene: ten differences, most of them bold. A lighthouse on
// the left rocks, three boats on a sparkling sea, a pier with string lights
// on the right. paint(g, v) draws variant 0 (original) or 1 (changed copy);
// every branch on v is one entry of DIFFERENCES, in the same order.

import {
  PANEL_W, PANEL_H, fillRect, fillCircle, fillEllipse, fillPoly, drawLine,
  verticalGradient, radialGlow, paintStar, paintBird, paintSparkles,
} from './paint.js';

export const HARBOR_DIFFERENCES = [
  { x: 452, y: 56, r: 22, note: 'the moon loses its crescent shadow' },
  { x: 64, y: 112, r: 16, note: 'the lighthouse lamp changes colour' },
  { x: 208, y: 64, r: 13, note: 'one star is missing' },
  { x: 306, y: 252, r: 16, note: 'the middle boat repaints its sail' },
  { x: 484, y: 211, r: 11, note: 'one pier bulb goes out' },
  { x: 348, y: 92, r: 14, note: 'one gull leaves the sky' },
  { x: 154, y: 273, r: 12, note: 'the small boat loses its flag' },
  { x: 424, y: 330, r: 13, note: 'the buoy changes from red to green' },
  { x: 64, y: 172, r: 11, note: 'one lighthouse stripe deepens in shade' },
  { x: 440, y: 278, r: 12, note: 'one sparkle dash leaves the moonlit water' },
];

const STARS = [
  [36, 40], [88, 84], [128, 30], [168, 96], [208, 64], [248, 36], [292, 88],
  [330, 44], [372, 100], [404, 30], [486, 96], [512, 52], [110, 130], [440, 128],
];

const SPARKLE_ROWS = [
  [410, 262, 44, 0.5], [428, 278, 30, 0.4], [398, 296, 52, 0.35],
  [420, 316, 34, 0.3], [60, 300, 26, 0.3], [84, 322, 20, 0.25],
  [250, 330, 30, 0.28], [270, 348, 22, 0.22], [470, 344, 26, 0.25],
];

function paintBoat(g, x, y, scale, hull, sail) {
  fillPoly(g, [[x - 26 * scale, y], [x + 26 * scale, y], [x + 18 * scale, y + 10 * scale], [x - 18 * scale, y + 10 * scale]], hull);
  drawLine(g, x, y, x, y - 34 * scale, '#4a3423', 2.5);
  fillPoly(g, [[x + 2 * scale, y - 33 * scale], [x + 2 * scale, y - 4 * scale], [x + 20 * scale, y - 4 * scale]], sail);
  fillPoly(g, [[x - 2 * scale, y - 30 * scale], [x - 2 * scale, y - 4 * scale], [x - 15 * scale, y - 4 * scale]], '#f3e9d2');
}

export function paintHarbor(g, v) {
  // Sky and sea.
  fillRect(g, 0, 0, PANEL_W, 252, verticalGradient(g, 0, 252, [[0, '#26336b'], [0.62, '#7a4a78'], [1, '#e8975a']]));
  fillRect(g, 0, 252, PANEL_W, PANEL_H - 252, verticalGradient(g, 252, PANEL_H, [[0, '#3d4a7d'], [1, '#20294e']]));

  // Stars — difference 3: the star at (208, 64) is gone in the copy.
  for (const [x, y] of STARS) {
    if (v === 1 && x === 208 && y === 64) continue;
    paintStar(g, x, y, 3.4, '#ffeeb0');
  }

  // Moon — difference 1: the copy is a crescent.
  radialGlow(g, 452, 56, 44, 'rgba(247,232,176,0.5)', 'rgba(247,232,176,0)');
  fillCircle(g, 452, 56, 25, '#f7e8b0');
  if (v === 1) fillCircle(g, 466, 48, 21, '#4a3f74');

  // Gulls — difference 6: the gull at (348, 92) is gone in the copy.
  paintBird(g, 318, 108, 13, '#2c2c44');
  if (v === 0) paintBird(g, 348, 92, 11, '#2c2c44');
  paintBird(g, 386, 118, 10, '#2c2c44');

  // Far hills.
  fillPoly(g, [[0, 252], [110, 208], [250, 252]], '#4a3560');
  fillPoly(g, [[210, 252], [370, 200], [540, 252]], '#41305a');

  // Lighthouse on the left rocks.
  fillPoly(g, [[0, 252], [0, 196], [52, 178], [104, 196], [118, 252]], '#2e2440');
  fillPoly(g, [[46, 182], [82, 182], [76, 128], [52, 128]], '#e8e0cc');
  fillRect(g, 50, 148, 28, 9, '#c0392b');
  // Lower stripe — difference 9: a deeper red in the copy.
  fillRect(g, 53, 168, 22, 9, v === 1 ? '#a93226' : '#c0392b');
  fillRect(g, 44, 122, 40, 8, '#3a2c22');
  // Lamp — difference 2: warm gold in the original, red in the copy.
  radialGlow(g, 64, 112, 30, v === 1 ? 'rgba(255,90,70,0.55)' : 'rgba(255,214,120,0.6)', 'rgba(255,214,120,0)');
  fillCircle(g, 64, 112, 8, v === 1 ? '#ff5a46' : '#ffd678');
  fillPoly(g, [[72, 106], [150, 88], [150, 122], [72, 118]], v === 1 ? 'rgba(255,120,90,0.13)' : 'rgba(255,220,140,0.16)');

  // Boats. The middle boat's sail is difference 4; the small boat's flag is 7.
  paintBoat(g, 180, 292, 1.0, '#5a3a26', '#e8e0cc');
  paintBoat(g, 296, 268, 0.8, '#31456e', v === 1 ? '#e2703a' : '#f3e9d2');
  paintBoat(g, 420, 306, 0.65, '#5a3a26', '#d9c9a8');
  drawLine(g, 148, 268, 148, 292, '#4a3423', 2);
  if (v === 0) fillPoly(g, [[148, 268], [148, 278], [160, 273]], '#c0392b');

  // Buoy — difference 8: red in the original, green in the copy.
  fillPoly(g, [[412, 338], [436, 338], [430, 322], [418, 322]], v === 1 ? '#3f9e63' : '#c0392b');
  drawLine(g, 424, 322, 424, 312, '#d8d2c0', 2);
  fillCircle(g, 424, 310, 3.4, '#ffeeb0');

  // Pier on the right with a string of bulbs — difference 5: one bulb out.
  fillRect(g, 452, 236, 88, 8, '#3a2a1e');
  for (let i = 0; i < 5; i++) fillRect(g, 462 + i * 18, 244, 5, 26, '#2c2016');
  drawLine(g, 452, 208, 540, 200, '#241a12', 1.6);
  const bulbs = [[462, 210], [484, 207], [506, 204], [526, 202]];
  bulbs.forEach(([x, y], i) => {
    if (v === 1 && i === 1) { fillCircle(g, x, y + 4, 3.4, '#5a5148'); return; }
    radialGlow(g, x, y + 4, 11, 'rgba(255,190,90,0.55)', 'rgba(255,190,90,0)');
    fillCircle(g, x, y + 4, 3.4, '#ffbe5a');
  });

  // Reflections and sparkles on the water.
  fillEllipse(g, 452, 268, 30, 4, 'rgba(247,232,176,0.35)');
  fillEllipse(g, 64, 262, 22, 3.4, 'rgba(255,214,120,0.3)');
  // Difference 10: the dash at (428, 278) is missing from the copy.
  paintSparkles(g, v === 1 ? SPARKLE_ROWS.filter(([sx, sy]) => !(sx === 428 && sy === 278)) : SPARKLE_ROWS, '#ffdc9f');
}
