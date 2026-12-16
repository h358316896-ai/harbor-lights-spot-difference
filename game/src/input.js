// input.js — turns pointer and keyboard events into game actions.
// A click on either panel maps to panel coordinates (the canvas may be
// scaled by the page, so the bounding rect is honoured); clicks in the gap
// or on the captions are ignored. Keys: H hint, R restart scene, N next
// scene, P previous scene, M mute, 1-5 jump straight to a scene.

import { PANEL_W, PANEL_H } from './paint.js';
import { LEFT_X, RIGHT_X, PANEL_Y } from './render.js';

export function stagePointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

export function panelPointFromStage(point) {
  const y = point.y - PANEL_Y;
  if (y < 0 || y >= PANEL_H) return null;
  if (point.x >= LEFT_X && point.x < LEFT_X + PANEL_W) {
    return { x: point.x - LEFT_X, y, panel: 0 };
  }
  if (point.x >= RIGHT_X && point.x < RIGHT_X + PANEL_W) {
    return { x: point.x - RIGHT_X, y, panel: 1 };
  }
  return null;
}

export function bindPointer(canvas, onPanelClick) {
  canvas.addEventListener('pointerdown', (event) => {
    const stage = stagePointFromEvent(canvas, event);
    const panelPoint = panelPointFromStage(stage);
    if (panelPoint) onPanelClick(panelPoint, stage);
  });
}

export function bindKeys(doc, actions) {
  doc.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'h') actions.hint();
    else if (key === 'r') actions.restart();
    else if (key === 'n') actions.next();
    else if (key === 'p') actions.prev();
    else if (key === 'm') actions.mute();
    else if (key >= '1' && key <= '5') actions.jump(Number(key) - 1);
  });
}
