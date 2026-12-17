// render.js — draws the whole stage onto the canvas: the two panels with
// their captions, the found rings (with a short expanding animation when a
// difference is first found), the hint pulse, wrong-click crosses, progress
// pips under the panels, and the scene-clear celebration confetti.

import { PANEL_W, PANEL_H, fillCircle, strokeCircle } from './paint.js';

export const STAGE_W = 1180;
export const STAGE_H = 486;
export const PANEL_Y = 46;
export const LEFT_X = 20;
export const RIGHT_X = STAGE_W - PANEL_W - 20;

const RING_MS = 480;

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.g = canvas.getContext('2d');
    this.foundAt = new Map(); // diff index -> timestamp of the find
    this.misses = []; // {x, y, at} in stage coordinates
    this.hint = null; // {x, y, until} in panel coordinates
    this.confetti = []; // celebration particles for the clear overlay
  }

  resetScene() {
    this.foundAt.clear();
    this.misses = [];
    this.hint = null;
    this.confetti = [];
  }

  markFound(index, now) {
    this.foundAt.set(index, now);
  }

  addMiss(x, y, now) {
    this.misses.push({ x, y, at: now });
    if (this.misses.length > 6) this.misses.shift();
  }

  showHint(diff, now, durationMs) {
    this.hint = { x: diff.x, y: diff.y, until: now + durationMs };
  }

  celebrate(now) {
    const colors = ['#e2703a', '#e8b13c', '#3f7a8c', '#c0392b', '#7a4a78', '#3f7a5c'];
    this.confetti = [];
    for (let i = 0; i < 90; i++) {
      this.confetti.push({
        x: LEFT_X + Math.random() * (STAGE_W - 40),
        y: PANEL_Y - 10 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 30,
        vy: 40 + Math.random() * 70,
        size: 3 + Math.random() * 4,
        color: colors[i % colors.length],
        spin: Math.random() * Math.PI,
        born: now,
      });
    }
  }

  drawPanel(scene, variant, originX) {
    const g = this.g;
    g.save();
    g.beginPath();
    g.rect(originX, PANEL_Y, PANEL_W, PANEL_H);
    g.clip();
    g.translate(originX, PANEL_Y);
    scene.paint(g, variant);
    g.restore();
    g.strokeStyle = '#20242f';
    g.lineWidth = 3;
    g.strokeRect(originX, PANEL_Y, PANEL_W, PANEL_H);
    g.fillStyle = '#e8e4da';
    g.font = '600 15px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(variant === 0 ? 'ORIGINAL' : 'SPOT THE CHANGES', originX + PANEL_W / 2, PANEL_Y - 16);
  }

  drawFoundRings(scene, found, now) {
    const g = this.g;
    found.forEach((isFound, i) => {
      if (!isFound) return;
      const d = scene.differences[i];
      const age = now - (this.foundAt.get(i) ?? now);
      const pulse = age < RING_MS ? 1 + 0.45 * (1 - age / RING_MS) : 1;
      for (const originX of [LEFT_X, RIGHT_X]) {
        const x = originX + d.x;
        const y = PANEL_Y + d.y;
        // A heavy double ring with a dark keyline, so a found mark stays
        // unmistakable even when the stage is shrunk to a thumbnail.
        g.beginPath();
        g.arc(x, y, (d.r + 8) * pulse, 0, Math.PI * 2);
        g.strokeStyle = 'rgba(6, 40, 20, 0.8)';
        g.lineWidth = 9.5;
        g.stroke();
        g.beginPath();
        g.arc(x, y, (d.r + 8) * pulse, 0, Math.PI * 2);
        g.strokeStyle = 'rgba(46, 224, 120, 0.98)';
        g.lineWidth = 5.5;
        g.stroke();
        g.beginPath();
        g.arc(x, y, (d.r + 8) * pulse + 6, 0, Math.PI * 2);
        g.strokeStyle = 'rgba(255,255,255,0.85)';
        g.lineWidth = 2.2;
        g.stroke();
        g.beginPath();
        g.arc(x, y, Math.max(4, (d.r - 2)) * pulse, 0, Math.PI * 2);
        g.strokeStyle = 'rgba(46, 224, 120, 0.55)';
        g.lineWidth = 2.4;
        g.stroke();
        if (age < RING_MS) {
          g.strokeStyle = 'rgba(255, 233, 160, 0.9)';
          g.lineWidth = 2.4;
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + age / 300;
            const r0 = (d.r + 12) * pulse;
            const r1 = r0 + 8 * (1 - age / RING_MS);
            g.beginPath();
            g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
            g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
            g.stroke();
          }
        }
      }
    });
  }

  drawHint(now) {
    if (!this.hint) return;
    if (now > this.hint.until) { this.hint = null; return; }
    const g = this.g;
    const wave = 1 + 0.18 * Math.sin(now / 90);
    for (const originX of [LEFT_X, RIGHT_X]) {
      const x = originX + this.hint.x;
      const y = PANEL_Y + this.hint.y;
      g.beginPath();
      g.arc(x, y, 26 * wave, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(255, 190, 60, 0.95)';
      g.lineWidth = 3.4;
      g.stroke();
      g.beginPath();
      g.arc(x, y, 34 * wave, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(255, 190, 60, 0.45)';
      g.lineWidth = 2;
      g.stroke();
    }
  }

  drawMisses(now) {
    const g = this.g;
    this.misses = this.misses.filter((m) => now - m.at < 650);
    for (const m of this.misses) {
      const alpha = 1 - (now - m.at) / 650;
      g.strokeStyle = `rgba(231, 76, 60, ${alpha})`;
      g.lineWidth = 3.4;
      const s = 9;
      g.beginPath();
      g.moveTo(m.x - s, m.y - s); g.lineTo(m.x + s, m.y + s);
      g.moveTo(m.x + s, m.y - s); g.lineTo(m.x - s, m.y + s);
      g.stroke();
    }
  }

  drawPips(scene, found) {
    const g = this.g;
    const total = scene.differences.length;
    const gap = 22;
    const startX = STAGE_W / 2 - ((total - 1) * gap) / 2;
    const y = PANEL_Y + PANEL_H + 28;
    found.forEach((isFound, i) => {
      fillCircle(g, startX + i * gap, y, 7, isFound ? '#2ecc71' : '#4a4f5e');
      strokeCircle(g, startX + i * gap, y, 7, 'rgba(255,255,255,0.25)', 1);
      if (isFound) {
        g.strokeStyle = '#eafff2';
        g.lineWidth = 1.8;
        g.beginPath();
        g.moveTo(startX + i * gap - 3.4, y);
        g.lineTo(startX + i * gap - 1, y + 2.6);
        g.lineTo(startX + i * gap + 3.8, y - 3);
        g.stroke();
      }
    });
  }

  drawConfetti(now) {
    const g = this.g;
    for (const p of this.confetti) {
      const t = (now - p.born) / 1000;
      const x = p.x + p.vx * t;
      const y = p.y + p.vy * t + 30 * t * t;
      if (y > PANEL_Y + PANEL_H) continue;
      g.save();
      g.translate(x, y);
      g.rotate(p.spin + t * 3);
      g.fillStyle = p.color;
      g.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      g.restore();
    }
  }

  render(state, now) {
    const g = this.g;
    g.clearRect(0, 0, STAGE_W, STAGE_H);
    g.fillStyle = '#14161d';
    g.fillRect(0, 0, STAGE_W, STAGE_H);
    this.drawPanel(state.scene, 0, LEFT_X);
    this.drawPanel(state.scene, 1, RIGHT_X);
    this.drawFoundRings(state.scene, state.found, now);
    this.drawHint(now);
    this.drawMisses(now);
    this.drawPips(state.scene, state.found);
    if (state.status === 'cleared') this.drawConfetti(now);
  }
}
