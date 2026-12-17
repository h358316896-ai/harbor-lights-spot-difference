// paint-market.js — Scene 3: Night Market.
//
// A crowded lane after dark: striped awnings, strings of paper lanterns, a
// fruit cart, steam curling off a noodle stall, silhouetted shoppers and a
// cat watching from a rooftop. Ten differences.

import {
  PANEL_W, PANEL_H, fillRect, fillCircle, fillEllipse, fillPoly, drawLine,
  verticalGradient, radialGlow, paintStar, paintLantern,
} from './paint.js';

export const MARKET_DIFFERENCES = [
  { x: 268, y: 96, r: 13, note: 'one lantern in the string changes colour' },
  { x: 118, y: 128, r: 17, note: 'the left awning repaints its stripes' },
  { x: 456, y: 200, r: 18, note: 'the apples turn from red to green' },
  { x: 330, y: 192, r: 13, note: 'one curl of steam is missing' },
  { x: 66, y: 92, r: 13, note: 'the rooftop cat vanishes' },
  { x: 470, y: 160, r: 13, note: 'the tall sign loses its gold dot' },
  { x: 190, y: 303, r: 12, note: 'one shopper loses their hat' },
  { x: 382, y: 44, r: 12, note: 'one star is missing' },
  { x: 238, y: 246, r: 13, note: 'the noodle stall lantern goes out' },
  { x: 464, y: 238, r: 11, note: 'one lemon on the cart turns gold' },
];

const STARS = [[40, 30], [120, 52], [210, 26], [300, 58], [382, 44], [470, 30], [520, 64]];

function paintAwning(g, x, y, w, stripeA, stripeB) {
  for (let i = 0; i < 6; i++) {
    fillRect(g, x + (w / 6) * i, y, w / 6, 16, i % 2 === 0 ? stripeA : stripeB);
  }
  fillPoly(g, [[x - 4, y + 16], [x + w + 4, y + 16], [x + w, y + 24], [x, y + 24]], stripeA);
}

function paintShopper(g, x, groundY, coat, hat) {
  fillCircle(g, x, groundY - 34, 7, '#2c2434');
  fillPoly(g, [[x - 9, groundY], [x + 9, groundY], [x + 6, groundY - 28], [x - 6, groundY - 28]], coat);
  if (hat) fillEllipse(g, x, groundY - 39, 10, 3.4, hat);
}

function paintSteam(g, x, y, s) {
  g.strokeStyle = 'rgba(240,240,245,0.65)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(x, y, 7 * s, Math.PI * 0.2, Math.PI * 1.3);
  g.stroke();
  g.beginPath();
  g.arc(x + 3 * s, y - 12 * s, 6 * s, Math.PI * 1.1, Math.PI * 2.2);
  g.stroke();
}

export function paintMarket(g, v) {
  // Night sky and rooftops.
  fillRect(g, 0, 0, PANEL_W, PANEL_H, verticalGradient(g, 0, PANEL_H, [[0, '#141a38'], [0.6, '#2c2350'], [1, '#3a2a52']]));
  for (const [x, y] of STARS) {
    if (v === 1 && x === 382 && y === 44) continue; // difference 8
    paintStar(g, x, y, 3, '#ffeeb0');
  }
  fillCircle(g, 508, 40, 17, '#f7e8b0');
  fillPoly(g, [[0, 118], [150, 96], [300, 118], [300, 140], [0, 140]], '#241c38');
  fillPoly(g, [[280, 112], [420, 88], [540, 112], [540, 140], [280, 140]], '#2c2244');

  // The rooftop cat — difference 5: gone in the copy.
  if (v === 0) {
    fillEllipse(g, 66, 96, 11, 6, '#14101f');
    fillCircle(g, 76, 90, 5.5, '#14101f');
    fillPoly(g, [[72, 86], [74, 79], [77, 85]], '#14101f');
    fillPoly(g, [[79, 85], [82, 79], [83, 86]], '#14101f');
    drawLine(g, 56, 98, 46, 92, '#14101f', 2.4);
  }

  // Lantern strings across the lane; one lantern changes colour (diff 1).
  drawLine(g, 20, 58, 270, 84, '#0f0c1c', 1.6);
  drawLine(g, 270, 84, 520, 56, '#0f0c1c', 1.6);
  const stringA = [[70, 66], [130, 73], [196, 79], [268, 84]];
  const stringB = [[330, 79], [392, 73], [452, 66], [500, 61]];
  stringA.forEach(([x, y], i) => {
    const body = v === 1 && i === 3 ? '#7a9cc4' : (i % 2 === 0 ? '#e2703a' : '#e8b13c');
    paintLantern(g, x, y + 12, 10, body, '#ffe9b0');
  });
  stringB.forEach(([x, y], i) => {
    paintLantern(g, x, y + 12, 10, i % 2 === 0 ? '#c4502e' : '#e8b13c', '#ffe9b0');
  });

  // Ground: lamplit cobbles.
  fillRect(g, 0, 300, PANEL_W, 80, '#241c33');
  for (let i = 0; i < 9; i++) fillEllipse(g, 30 + i * 60, 330 + (i % 3) * 16, 22, 5, 'rgba(255,190,90,0.08)');

  // Left stall — difference 2: its awning stripes change colour.
  fillRect(g, 40, 150, 150, 108, '#4a3423');
  paintAwning(g, 34, 128, 162, v === 1 ? '#3f7a9e' : '#c0392b', '#f3e9d2');
  fillRect(g, 52, 190, 126, 8, '#6b4a2f');
  for (let i = 0; i < 5; i++) paintLantern(g, 66 + i * 26, 176, 8, i % 2 ? '#e8b13c' : '#e2703a', '#ffe9b0');
  fillRect(g, 58, 226, 30, 22, '#31456e');
  fillRect(g, 96, 226, 30, 22, '#7a4a78');
  fillRect(g, 134, 226, 30, 22, '#3f7a5c');

  // Noodle stall in the middle, with steam — difference 4: one curl missing.
  fillRect(g, 252, 196, 120, 66, '#3d2c1e');
  paintAwning(g, 246, 176, 132, '#3f7a5c', '#f3e9d2');
  fillEllipse(g, 300, 232, 26, 9, '#e8e0cc');
  fillEllipse(g, 300, 229, 21, 6, '#d9a441');
  paintSteam(g, 288, 204, 1.0);
  if (v === 0) paintSteam(g, 330, 196, 0.8);
  paintSteam(g, 262, 196, 0.7);
  // Its hanging lantern — difference 9: lit in the original, out in the copy.
  if (v === 0) radialGlow(g, 238, 300 - 62, 20, 'rgba(255,170,80,0.5)', 'rgba(255,170,80,0)');
  paintLantern(g, 238, 246, 11, v === 1 ? '#6a6258' : '#e2703a', v === 1 ? '#8a8175' : '#ffe9b0');

  // Fruit cart on the right — difference 3: apples change colour.
  fillRect(g, 402, 218, 108, 10, '#6b4a2f');
  fillRect(g, 410, 228, 8, 34, '#4a3423');
  fillRect(g, 494, 228, 8, 34, '#4a3423');
  fillCircle(g, 414, 270, 11, '#2c2434');
  fillCircle(g, 498, 270, 11, '#2c2434');
  const apple = v === 1 ? '#7ab648' : '#c0392b';
  const pile = [[420, 210], [438, 206], [456, 210], [474, 206], [492, 210], [438, 196], [456, 194], [474, 196], [456, 184]];
  for (const [x, y] of pile) fillCircle(g, x, y, 8.5, apple);
  fillCircle(g, 428, 238, 8.5, '#e8b13c');
  fillCircle(g, 446, 240, 8.5, '#e8b13c');
  // Difference 10: the odd orange fruit ripens to gold in the copy.
  fillCircle(g, 464, 238, 8.5, v === 1 ? '#d9a441' : '#e2703a');

  // Tall sign on the right — difference 6: its gold dot is gone in the copy.
  fillRect(g, 462, 118, 16, 62, '#7a2430');
  fillRect(g, 466, 124, 8, 8, '#f3e9d2');
  fillRect(g, 466, 138, 8, 8, '#f3e9d2');
  if (v === 0) fillCircle(g, 470, 160, 4.6, '#e8b13c');

  // Shoppers in the lane — difference 7: one loses their hat.
  paintShopper(g, 216, 330, '#31456e', '#e8b13c');
  paintShopper(g, 190, 342, '#5d4a68', v === 0 ? '#c0392b' : null);
  paintShopper(g, 356, 336, '#3f5a46', '#e2703a');
  paintShopper(g, 392, 326, '#6e3145', null);
}
