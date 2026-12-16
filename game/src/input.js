// input.js — mouse and keyboard controls. Pointer positions are converted
// into the 1280x720 logical view; panel clicks become panel-local points.

import { VIEW_WIDTH, VIEW_HEIGHT, PANEL_X, PANEL_Y } from './hud.js';
import { PANEL_WIDTH, PANEL_HEIGHT } from './scene-registry.js';

/** Fit the logical view inside the window, letterboxed and centred. */
export function viewTransform(canvas) {
  const scale = Math.min(canvas.clientWidth / VIEW_WIDTH, canvas.clientHeight / VIEW_HEIGHT);
  return {
    scale,
    offsetX: (canvas.clientWidth - VIEW_WIDTH * scale) / 2,
    offsetY: (canvas.clientHeight - VIEW_HEIGHT * scale) / 2,
  };
}

export function toViewPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const { scale, offsetX, offsetY } = viewTransform(canvas);
  return {
    x: (clientX - rect.left - offsetX) / scale,
    y: (clientY - rect.top - offsetY) / scale,
  };
}

/** Which panel a view point falls in, and where inside it. Null outside. */
export function panelPointAt(viewX, viewY) {
  for (let panel = 0; panel < 2; panel++) {
    const localX = viewX - PANEL_X[panel];
    const localY = viewY - PANEL_Y;
    if (localX >= 0 && localX <= PANEL_WIDTH && localY >= 0 && localY <= PANEL_HEIGHT) {
      return { panel, x: localX, y: localY };
    }
  }
  return null;
}

export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

/**
 * Wire pointer and keyboard events to handler callbacks:
 * onPanelMark(panel, x, y), onViewClick(x, y), onAimMove(dx, dy),
 * onSwapPanel(), onAimMark(), onKeyAction(action), onSceneKey(index).
 */
export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const point = toViewPoint(canvas, event.clientX, event.clientY);
    const panelPoint = panelPointAt(point.x, point.y);
    if (panelPoint && handlers.onPanelMark(panelPoint.panel, panelPoint.x, panelPoint.y)) return;
    handlers.onViewClick(point.x, point.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = toViewPoint(canvas, event.clientX, event.clientY);
    handlers.onHover(point.x, point.y);
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const aimStep = event.shiftKey ? 42 : 16;
    if (key === 'arrowleft' || key === 'a') { event.preventDefault(); handlers.onAimMove(-aimStep, 0); }
    else if (key === 'arrowright' || key === 'd') { event.preventDefault(); handlers.onAimMove(aimStep, 0); }
    else if (key === 'arrowup' || key === 'w') { event.preventDefault(); handlers.onAimMove(0, -aimStep); }
    else if (key === 'arrowdown' || key === 's') { event.preventDefault(); handlers.onAimMove(0, aimStep); }
    else if (key === 'tab' || key === 'q') { event.preventDefault(); handlers.onSwapPanel(); }
    else if (key === 'enter' || key === ' ') { event.preventDefault(); handlers.onAimMark(); }
    else if (key === 'h') handlers.onKeyAction('hint');
    else if (key === 'p' || key === 'escape') handlers.onKeyAction('pause');
    else if (key === 'r') handlers.onKeyAction('restart');
    else if (key === 'm') handlers.onKeyAction('mute');
    else if (key >= '1' && key <= '4') handlers.onSceneKey(Number(key) - 1);
  });
}
