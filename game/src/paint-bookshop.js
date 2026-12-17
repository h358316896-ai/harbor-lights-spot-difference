// paint-bookshop.js — Scene 4: Rainy Bookshop Street.
//
// Blue-hour rain on a cobbled lane: a bookshop with glowing windows and a
// cat on the sill, three lamp posts mirrored in the wet street, umbrella
// silhouettes, a bicycle, puddle ripples. Ten differences, deliberately
// subtler — shades, small props, one missing ripple.

import {
  PANEL_W, PANEL_H, fillRect, fillCircle, fillEllipse, fillPoly, drawLine,
  verticalGradient, radialGlow, paintCloud,
} from './paint.js';

export const BOOKSHOP_DIFFERENCES = [
  { x: 128, y: 176, r: 13, note: 'one book spine changes colour' },
  { x: 226, y: 208, r: 13, note: 'the window cat vanishes' },
  { x: 420, y: 128, r: 14, note: 'the middle lamp goes out' },
  { x: 300, y: 224, r: 16, note: 'one umbrella changes colour' },
  { x: 479, y: 247, r: 11, note: 'the bicycle loses its basket' },
  { x: 168, y: 330, r: 14, note: 'one puddle ripple is missing' },
  { x: 84, y: 108, r: 13, note: 'the hanging sign changes colour' },
  { x: 214, y: 176, r: 11, note: 'one book leaves the top shelf stack' },
  { x: 96, y: 314, r: 11, note: 'one rain boot changes colour' },
  { x: 268, y: 214, r: 10, note: 'the shop door loses its brass knob' },
];

const RAIN = [];
for (let i = 0; i < 46; i++) RAIN.push([18 + ((i * 67) % 500), 12 + ((i * 89) % 300)]);

function paintLampPost(g, x, groundY, lit) {
  fillRect(g, x - 2, groundY - 118, 4, 118, '#1d2432');
  fillPoly(g, [[x - 10, groundY - 118], [x + 10, groundY - 118], [x + 6, groundY - 132], [x - 6, groundY - 132]], '#1d2432');
  if (lit) {
    radialGlow(g, x, groundY - 126, 30, 'rgba(255,205,110,0.55)', 'rgba(255,205,110,0)');
    fillCircle(g, x, groundY - 126, 6, '#ffd678');
    fillEllipse(g, x, groundY + 8, 16, 4, 'rgba(255,205,110,0.25)');
  }
}

function paintUmbrellaFigure(g, x, groundY, canopy, boot) {
  fillPoly(g, [[x - 26, groundY - 62], [x, groundY - 84], [x + 26, groundY - 62], [x + 16, groundY - 58], [x + 6, groundY - 62], [x - 4, groundY - 58], [x - 14, groundY - 62]], canopy);
  drawLine(g, x, groundY - 80, x, groundY - 40, '#141a26', 2.2);
  fillRect(g, x - 7, groundY - 42, 14, 30, '#232c3e');
  fillRect(g, x - 7, groundY - 12, 5, 12, '#141a26');
  fillRect(g, x + 3, groundY - 12, 5, 12, '#141a26');
  fillRect(g, x - 9, groundY - 2, 8, 4, boot);
  fillRect(g, x + 2, groundY - 2, 8, 4, boot);
  fillEllipse(g, x, groundY + 6, 30, 4, 'rgba(160,190,230,0.18)');
}

function paintShelfBooks(g, x, y, colors) {
  colors.forEach((c, i) => {
    fillRect(g, x + i * 11, y - 22 - (i % 3) * 2, 8, 24 + (i % 3) * 2, c);
  });
}

export function paintBookshop(g, v) {
  // Wet dusk sky and rooftops.
  fillRect(g, 0, 0, PANEL_W, PANEL_H, verticalGradient(g, 0, PANEL_H, [[0, '#2c3a5e'], [0.55, '#46598a'], [1, '#5d6f9e']]));
  paintCloud(g, 120, 40, 1.0, 'rgba(30,40,70,0.5)');
  paintCloud(g, 430, 28, 0.8, 'rgba(30,40,70,0.45)');
  fillPoly(g, [[0, 96], [120, 74], [250, 96], [250, 116], [0, 116]], '#232f4d');
  fillPoly(g, [[240, 104], [390, 80], [540, 104], [540, 122], [240, 122]], '#1d2742');

  // Bookshop front, left of centre.
  fillRect(g, 56, 116, 232, 138, '#3a3f5c');
  fillPoly(g, [[44, 118], [300, 118], [272, 88], [72, 88]], '#2a2f47');
  // Hanging sign — difference 7: its colour changes.
  drawLine(g, 84, 88, 84, 100, '#141a26', 2);
  fillCircle(g, 84, 108, 11, v === 1 ? '#7a9cc4' : '#e8b13c');
  fillCircle(g, 84, 108, 5, '#2a2f47');
  // Awning.
  for (let i = 0; i < 8; i++) fillRect(g, 60 + i * 28, 128, 28, 10, i % 2 ? '#e8e0cc' : '#7a4a68');
  // Windows with shelves of books — differences 1 and 8 live here.
  fillRect(g, 72, 146, 96, 76, '#ffd98f');
  fillRect(g, 72, 146, 96, 76, 'rgba(255,190,90,0.12)');
  fillRect(g, 76, 218, 88, 5, '#5a4028');
  fillRect(g, 76, 186, 88, 5, '#5a4028');
  paintShelfBooks(g, 80, 186, ['#c0392b', '#31456e', '#3f7a5c', '#e8b13c', v === 1 ? '#3f7a5c' : '#7a4a78', '#c4502e', '#31456e']);
  paintShelfBooks(g, 80, 218, ['#3f7a5c', '#e2703a', '#31456e', '#c0392b', '#e8b13c', '#5d4a68', '#3f7a5c']);
  fillRect(g, 184, 146, 88, 76, '#ffdf9e');
  fillRect(g, 188, 186, 80, 5, '#5a4028');
  // Top-shelf stack — difference 8: one book leaves the stack in the copy.
  const stack = ['#c0392b', '#31456e', '#e8b13c', '#3f7a5c'];
  stack.forEach((c, i) => { if (!(v === 1 && i === 3)) fillRect(g, 196 + i * 4, 160 + i * 6, 34 - i * 5, 5, c); });
  paintShelfBooks(g, 192, 218, ['#7a4a78', '#c4502e', '#31456e', '#3f7a5c', '#e8b13c', '#c0392b']);
  // The window cat — difference 2: gone in the copy.
  if (v === 0) {
    fillEllipse(g, 226, 210, 12, 6.5, '#1c2233');
    fillCircle(g, 236, 204, 5.6, '#1c2233');
    fillPoly(g, [[232, 200], [233, 193], [236, 199]], '#1c2233');
    fillPoly(g, [[239, 199], [241, 193], [242, 200]], '#1c2233');
    drawLine(g, 215, 212, 206, 205, '#1c2233', 2.2);
  }
  fillRect(g, 66, 222, 216, 6, '#2a2f47');
  // Door — difference 10: its brass knob is gone in the copy.
  fillRect(g, 240, 168, 34, 86, '#4a3423');
  if (v === 0) fillCircle(g, 268, 214, 2.6, '#e8b13c');

  // Lamp posts — difference 3: the middle lamp is out in the copy.
  paintLampPost(g, 330, 254, true);
  paintLampPost(g, 420, 254, v === 0);
  paintLampPost(g, 500, 254, true);

  // Bicycle by the right lamp — difference 5: its basket is gone in the copy.
  g.strokeStyle = '#39445e'; g.lineWidth = 2.4;
  g.beginPath(); g.arc(430, 266, 12, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(478, 266, 12, 0, Math.PI * 2); g.stroke();
  drawLine(g, 430, 266, 452, 244, '#39445e', 2.4);
  drawLine(g, 452, 244, 478, 266, '#39445e', 2.4);
  drawLine(g, 452, 244, 448, 266, '#39445e', 2.4);
  drawLine(g, 476, 240, 484, 240, '#39445e', 2.4);
  if (v === 0) fillRect(g, 472, 242, 15, 10, '#a8824f');

  // Wet street.
  fillRect(g, 0, 254, PANEL_W, PANEL_H - 254, verticalGradient(g, 254, PANEL_H, [[0, '#39466a'], [1, '#2a3554']]));
  fillEllipse(g, 120, 300, 90, 10, 'rgba(255,205,110,0.13)');
  fillEllipse(g, 420, 296, 70, 8, 'rgba(255,205,110,0.12)');
  // Puddle ripples — difference 6: one ring missing in the copy.
  g.strokeStyle = 'rgba(190,215,245,0.6)'; g.lineWidth = 1.6;
  for (const [x, y, r] of [[168, 330, 15], [168, 330, 8], [352, 344, 12], [478, 322, 10]]) {
    if (v === 1 && x === 168 && r === 15) continue;
    g.beginPath(); g.ellipse(x, y, r, r * 0.36, 0, 0, Math.PI * 2); g.stroke();
  }

  // Umbrella figures — difference 4: canopy colour; difference 9: boot colour.
  paintUmbrellaFigure(g, 300, 300, v === 1 ? '#7a4a78' : '#3f7a8c', '#e8b13c');
  paintUmbrellaFigure(g, 96, 316, '#8c3f54', v === 1 ? '#e8b13c' : '#c0392b');
  paintUmbrellaFigure(g, 420, 306, '#3f5a46', '#31456e');

  // Rain streaks over everything.
  g.strokeStyle = 'rgba(190,215,245,0.4)';
  g.lineWidth = 1.2;
  for (const [x, y] of RAIN) {
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 11); g.stroke();
  }
}
