// paint.js — small canvas drawing helpers shared by every scene painter.
//
// A scene painter receives a 2D context already translated to the top-left
// of one 540x380 panel and a variant flag: 0 paints the original picture,
// 1 paints the changed copy. Helpers here know nothing about variants; the
// scene painters branch on the flag at exactly the spots listed in their
// differences table, so the picture and the click map can never drift apart.

export const PANEL_W = 540;
export const PANEL_H = 380;

export function fillRect(g, x, y, w, h, fill) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
}

export function fillCircle(g, x, y, r, fill) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function strokeCircle(g, x, y, r, stroke, width) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.stroke();
}

export function fillEllipse(g, x, y, rx, ry, fill) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function fillPoly(g, points, fill) {
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
}

export function drawLine(g, x1, y1, x2, y2, stroke, width) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.stroke();
}

export function drawPath(g, points, stroke, width) {
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.stroke();
}

export function verticalGradient(g, y0, y1, stops) {
  const grad = g.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  return grad;
}

export function radialGlow(g, x, y, r, inner, outer) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

// A soft-edged cloud made of overlapping ellipses.
export function paintCloud(g, x, y, scale, fill) {
  fillEllipse(g, x, y, 34 * scale, 13 * scale, fill);
  fillEllipse(g, x - 20 * scale, y + 3 * scale, 22 * scale, 10 * scale, fill);
  fillEllipse(g, x + 21 * scale, y + 3 * scale, 24 * scale, 11 * scale, fill);
  fillEllipse(g, x + 2 * scale, y - 7 * scale, 20 * scale, 11 * scale, fill);
}

// A simple five-point star, used for skies and for rating displays.
export function paintStar(g, x, y, r, fill) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = fill;
  g.fill();
}

// A leafy tree: layered canopy circles over a tapered trunk.
export function paintTree(g, x, y, scale, leafA, leafB) {
  fillPoly(g, [[x - 4 * scale, y], [x + 4 * scale, y], [x + 2 * scale, y - 26 * scale], [x - 2 * scale, y - 26 * scale]], '#6b4a2f');
  fillCircle(g, x, y - 38 * scale, 17 * scale, leafA);
  fillCircle(g, x - 13 * scale, y - 28 * scale, 12 * scale, leafB);
  fillCircle(g, x + 13 * scale, y - 28 * scale, 12 * scale, leafA);
  fillCircle(g, x, y - 50 * scale, 12 * scale, leafB);
}

// A round paper lantern with a warm core and hanging tassel.
export function paintLantern(g, x, y, r, body, core) {
  drawLine(g, x, y - r - 7, x, y - r, '#3a2c22', 1.5);
  fillEllipse(g, x, y, r, r * 0.82, body);
  fillEllipse(g, x, y, r * 0.45, r * 0.4, core);
  fillRect(g, x - r * 0.3, y - r * 0.82 - 3, r * 0.6, 4, '#3a2c22');
  drawLine(g, x, y + r * 0.82, x, y + r * 0.82 + 6, '#c0392b', 1.5);
}

// A distant bird: two short arcs meeting in the middle.
export function paintBird(g, x, y, size, stroke) {
  g.beginPath();
  g.arc(x - size * 0.55, y, size * 0.55, Math.PI * 1.15, Math.PI * 1.85);
  g.strokeStyle = stroke;
  g.lineWidth = 1.6;
  g.stroke();
  g.beginPath();
  g.arc(x + size * 0.55, y, size * 0.55, Math.PI * 1.15, Math.PI * 1.85);
  g.stroke();
}

// Sparkles on water: short horizontal dashes of varying length and alpha.
export function paintSparkles(g, rows, color) {
  for (const [x, y, len, alpha] of rows) {
    g.strokeStyle = color;
    g.globalAlpha = alpha;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + len, y);
    g.stroke();
  }
  g.globalAlpha = 1;
}
