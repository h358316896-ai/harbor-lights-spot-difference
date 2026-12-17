// paint-aquarium.js — Scene 6: Coral Reef Aquarium.
//
// The deep finale and the densest picture in the game: a reef wall of
// branching coral, sea fans and anemones, a drifting fish school, a sea
// turtle, a manta ray in the blue above, kelp strands, a bubble column, and
// a sand bed scattered with shells, starfish and a sunken treasure chest.
// All ten differences are shade shifts or single small props gone — nothing
// in this scene changes size, moves or swaps for something bold.

import {
  PANEL_W, PANEL_H, fillRect, fillCircle, fillEllipse, fillPoly, drawLine,
  drawPath, verticalGradient, radialGlow,
} from './paint.js';

export const AQUARIUM_DIFFERENCES = [
  { x: 330, y: 128, r: 11, note: 'one small fish leaves the school' },
  { x: 92, y: 178, r: 10, note: 'one bubble leaves the rising column' },
  { x: 128, y: 330, r: 12, note: 'one starfish deepens a shade' },
  { x: 452, y: 262, r: 14, note: 'the anemone pales a shade' },
  { x: 238, y: 342, r: 11, note: 'one gold coin leaves the chest spill' },
  { x: 176, y: 196, r: 13, note: 'one spot fades on the turtle shell' },
  { x: 300, y: 66, r: 13, note: 'one white spot leaves the manta ray' },
  { x: 402, y: 300, r: 11, note: 'one kelp strand grows shorter' },
  { x: 356, y: 238, r: 12, note: 'one coral branch tip pales' },
  { x: 66, y: 296, r: 10, note: 'one shell on the sand changes colour' },
];

// A branching staghorn coral: recursive tapering limbs from a base point.
function paintCoralBranch(g, x, y, angle, len, width, color) {
  if (len < 7 || width < 0.7) return;
  const x2 = x + Math.cos(angle) * len;
  const y2 = y + Math.sin(angle) * len;
  drawLine(g, x, y, x2, y2, color, width);
  fillCircle(g, x2, y2, width * 0.55, color);
  paintCoralBranch(g, x2, y2, angle - 0.42, len * 0.74, width * 0.72, color);
  paintCoralBranch(g, x2, y2, angle + 0.38, len * 0.7, width * 0.7, color);
}

// A sea fan: a quarter-disc of fine radial spokes with two cross arcs.
function paintSeaFan(g, x, y, r, color) {
  g.strokeStyle = color;
  g.lineWidth = 1.1;
  for (let i = 0; i <= 10; i++) {
    const a = -Math.PI / 2 + (i / 10 - 0.5) * 1.9;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    g.stroke();
  }
  for (const rr of [0.45, 0.75]) {
    g.beginPath();
    g.arc(x, y, r * rr, -Math.PI / 2 - 0.95, -Math.PI / 2 + 0.95);
    g.stroke();
  }
}

// An anemone: a soft mound with a crown of short wavy tentacles.
function paintAnemone(g, x, y, s, body, tip) {
  fillEllipse(g, x, y, 20 * s, 9 * s, body);
  g.strokeStyle = body;
  g.lineWidth = 2.4 * s;
  for (let i = -4; i <= 4; i++) {
    const bx = x + i * 4.4 * s;
    g.beginPath();
    g.moveTo(bx, y - 4 * s);
    g.quadraticCurveTo(bx + (i % 2 === 0 ? 3 : -3) * s, y - 13 * s, bx + (i % 2 === 0 ? 5 : -5) * s, y - 17 * s);
    g.stroke();
    fillCircle(g, bx + (i % 2 === 0 ? 5 : -5) * s, y - 17 * s, 1.9 * s, tip);
  }
}

// A small reef fish: lens-shaped body, triangle tail, one eye dot.
function paintFish(g, x, y, s, color, dir) {
  g.save();
  g.translate(x, y);
  g.scale(dir * s, s);
  fillEllipse(g, 0, 0, 11, 5, color);
  fillPoly(g, [[-10, 0], [-17, -5], [-17, 5]], color);
  fillCircle(g, 5.5, -1, 1.2, '#10222e');
  g.restore();
}

// A wavy kelp strand of stacked segments, drawn up from the sand.
function paintKelp(g, x, baseY, height, color) {
  const segs = Math.max(3, Math.round(height / 16));
  g.strokeStyle = color;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x, baseY);
  for (let i = 1; i <= segs; i++) {
    const y = baseY - (height / segs) * i;
    const sway = Math.sin(i * 1.2 + x) * 5;
    g.lineTo(x + sway, y);
  }
  g.stroke();
  for (let i = 1; i < segs; i += 2) {
    const y = baseY - (height / segs) * i;
    const sway = Math.sin(i * 1.2 + x) * 5;
    fillEllipse(g, x + sway + 6, y, 6, 2.6, color);
  }
}

export function paintAquarium(g, v) {
  // Deep water: dark teal above, a lit blue-green over the reef.
  fillRect(g, 0, 0, PANEL_W, PANEL_H, verticalGradient(g, 0, PANEL_H, [[0, '#0d2f4a'], [0.55, '#155e75'], [1, '#1d7a72']]));

  // Slanted light rays from the surface.
  for (const [x, w] of [[70, 34], [190, 22], [330, 40], [470, 26]]) {
    fillPoly(g, [[x, 0], [x + w, 0], [x + w - 26, 300], [x - 34, 300]], 'rgba(190,235,255,0.055)');
  }
  radialGlow(g, 270, 40, 190, 'rgba(160,220,255,0.16)', 'rgba(160,220,255,0)');

  // Distant rock silhouettes behind the reef.
  fillPoly(g, [[0, 300], [0, 226], [90, 196], [170, 238], [240, 214], [240, 300]], 'rgba(10,42,58,0.55)');
  fillPoly(g, [[540, 300], [540, 210], [452, 186], [392, 228], [330, 206], [330, 300]], 'rgba(10,42,58,0.5)');

  // Manta ray gliding above — difference 7: one white spot is gone.
  g.save();
  g.translate(300, 66);
  fillPoly(g, [[-64, 6], [-30, -12], [0, -16], [30, -12], [64, 6], [26, 10], [0, 16], [-26, 10]], '#123a52');
  drawPath(g, [[0, 14], [6, 30], [2, 46]], '#123a52', 2.4);
  for (const [sx, sy] of [[-26, -4], [0, -8], [26, -4]]) {
    if (v === 1 && sx === 0) continue;
    fillCircle(g, sx, sy, 3, 'rgba(230,244,250,0.75)');
  }
  g.restore();

  // Fish school drifting mid-water — difference 1: one fish is gone.
  const school = [
    [286, 118, '#e8b13c'], [308, 108, '#e8b13c'], [330, 128, '#e8b13c'], [352, 112, '#e8b13c'],
    [298, 140, '#e2703a'], [322, 150, '#e2703a'], [346, 138, '#e2703a'], [368, 124, '#e8b13c'],
    [262, 132, '#e2703a'],
  ];
  school.forEach(([x, y, c], i) => {
    if (v === 1 && i === 2) return;
    paintFish(g, x, y, 0.9, c, 1);
  });
  // A second, paler school far behind.
  for (const [x, y] of [[120, 84], [142, 76], [164, 88], [186, 78]]) paintFish(g, x, y, 0.55, 'rgba(160,205,225,0.5)', 1);

  // Sea turtle cruising left — difference 6: one shell spot fades away.
  g.save();
  g.translate(176, 196);
  fillEllipse(g, 0, 0, 30, 19, '#3f7a5c');
  fillEllipse(g, 0, 0, 23, 13.5, '#548c68');
  for (const [sx, sy] of [[-10, -5], [4, -7], [12, 2], [-4, 5]]) {
    if (v === 1 && sx === 4 && sy === -7) continue;
    fillCircle(g, sx, sy, 3.4, '#2e5c42');
  }
  fillCircle(g, 36, -3, 7.5, '#548c68');
  fillCircle(g, 38.5, -4.5, 1.3, '#10222e');
  fillEllipse(g, -26, -14, 10, 4.5, '#548c68');
  fillEllipse(g, 20, 14, 10, 4.5, '#3f7a5c');
  g.restore();

  // Bubble column from a crack in the rocks — difference 2: one bubble gone.
  const bubbles = [[84, 268, 3.4], [90, 238, 2.6], [84, 208, 3.8], [92, 178, 2.4], [84, 148, 3], [90, 118, 2.2]];
  bubbles.forEach(([x, y, r], i) => {
    if (v === 1 && i === 3) return;
    g.strokeStyle = 'rgba(215,240,252,0.8)';
    g.lineWidth = 1.2;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
    fillCircle(g, x - r * 0.35, y - r * 0.35, r * 0.32, 'rgba(255,255,255,0.75)');
  });

  // Coral garden on the left rocks.
  paintCoralBranch(g, 66, 300, -Math.PI / 2, 34, 5, '#c4502e');
  paintCoralBranch(g, 118, 306, -Math.PI / 2.2, 26, 4.2, '#e2703a');
  paintSeaFan(g, 150, 292, 40, 'rgba(214,120,160,0.75)');
  paintAnemone(g, 96, 316, 1, '#7a4a78', '#e8a2c8');

  // Coral garden on the right rocks — difference 9: one branch tip pales.
  paintCoralBranch(g, 486, 302, -Math.PI / 2, 30, 4.6, '#c4502e');
  paintCoralBranch(g, 356, 268, -Math.PI / 2, 24, 4, v === 1 ? '#d98a68' : '#e2703a');
  paintSeaFan(g, 428, 286, 34, 'rgba(140,170,220,0.7)');

  // The anemone on the right — difference 4: it pales a shade in the copy.
  paintAnemone(g, 452, 268, 1.15, v === 1 ? '#8a5f8c' : '#7a4a78', v === 1 ? '#d98fba' : '#e8a2c8');
  // Two clownfish tucked into it, identical in both copies.
  paintFish(g, 446, 246, 0.62, '#e2703a', -1);
  paintFish(g, 462, 252, 0.55, '#e8b13c', -1);

  // Kelp strands — difference 8: the tall strand at (402) is shorter.
  paintKelp(g, 30, 330, 74, '#2e7a4f');
  paintKelp(g, 402, 318, v === 1 ? 44 : 78, '#2e7a4f');
  paintKelp(g, 516, 326, 60, '#35915e');

  // Sand bed with ripples.
  fillRect(g, 0, 318, PANEL_W, PANEL_H - 318, verticalGradient(g, 318, PANEL_H, [[0, '#c2a878'], [1, '#a68d5c']]));
  g.strokeStyle = 'rgba(120,96,54,0.5)';
  g.lineWidth = 1.6;
  for (const [x, y, w] of [[60, 340, 52], [180, 356, 64], [330, 344, 58], [452, 358, 52], [250, 330, 40]]) {
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 4, x + w, y); g.stroke();
  }

  // Treasure chest with its coin spill — difference 5: one coin is gone.
  fillRect(g, 196, 322, 56, 26, '#6b4a2f');
  fillPoly(g, [[196, 322], [252, 322], [246, 306], [202, 306]], '#7a5a34');
  fillRect(g, 218, 306, 12, 42, '#4a3423');
  fillCircle(g, 224, 326, 4, '#e8b13c');
  const coins = [[206, 344, 4.4], [224, 348, 4], [238, 342, 4.6], [252, 350, 3.8], [216, 354, 3.6]];
  coins.forEach(([x, y, r], i) => {
    if (v === 1 && i === 2) return;
    fillCircle(g, x, y, r, '#e8b13c');
    fillCircle(g, x - r * 0.3, y - r * 0.3, r * 0.35, '#f7dd8f');
  });

  // Starfish and shells on the sand — differences 3 and 10 live here.
  paintStarfish(g, 128, 330, 13, v === 1 ? '#c4502e' : '#e2703a');
  paintStarfish(g, 330, 356, 10, '#b0526b');
  paintShell(g, 66, 296, v === 1 ? '#e8b13c' : '#e8a2c8');
  paintShell(g, 292, 322, '#d9c9a8');
  paintShell(g, 486, 338, '#c4502e');

  // Fine sand specks to keep the bed from looking flat.
  for (const [x, y] of [[40, 352], [150, 366], [272, 366], [382, 330], [508, 322], [104, 322], [428, 372], [196, 372]]) {
    fillCircle(g, x, y, 1.6, 'rgba(90,72,38,0.55)');
  }
}

// A five-armed starfish: a fat star with a dotted spine per arm.
function paintStarfish(g, x, y, r, fill) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.52;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius * 0.82;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  fillCircle(g, x, y, r * 0.18, 'rgba(255,240,210,0.5)');
}

// A scallop shell: a fan of ribs over a half-disc.
function paintShell(g, x, y, fill) {
  fillPoly(g, [[x - 10, y + 4], [x + 10, y + 4], [x + 5, y - 8], [x - 5, y - 8]], fill);
  g.strokeStyle = 'rgba(90,60,40,0.45)';
  g.lineWidth = 1.1;
  for (const dx of [-6, 0, 6]) drawLine(g, x, y + 4, x + dx, y - 7);
}
