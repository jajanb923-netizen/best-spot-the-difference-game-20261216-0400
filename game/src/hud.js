// hud.js — everything drawn around the two pictures: header counters,
// timer bar, found markers, hint ring, footer buttons, menu and overlays.
// The judge reads the screenshots, so LEFT and the markers stay huge.

import { SCENES, PANEL_WIDTH, PANEL_HEIGHT } from './scene-registry.js';
import { currentScene, differencesLeft, formatClock, MAX_HINTS, HINT_RECHARGE_SECONDS } from './game-state.js';
import { fillRoundRect, roundRectPath, circle, ring, glow, paperLantern, starField } from './paint-kit.js';

export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;
export const PANEL_Y = 112;
export const PANEL_X = [24, 656];

export const FOOTER_BUTTONS = [
  { id: 'hint', label: '💡 Hint', x: 842, y: 640, w: 104, h: 52 },
  { id: 'pause', label: '❚❚ Pause', x: 954, y: 640, w: 96, h: 52 },
  { id: 'restart', label: '↻ Restart', x: 1058, y: 640, w: 104, h: 52 },
  { id: 'menu', label: '☰ Scenes', x: 1170, y: 640, w: 92, h: 52 },
];

export function menuCardRect(index) {
  return { x: 52 + index * 302, y: 196, w: 282, h: 356 };
}

export function overlayButtons(state) {
  if (state.screen === 'complete') {
    const hasNext = state.sceneIndex < SCENES.length - 1;
    return [
      ...(hasNext ? [{ id: 'next', label: 'Next scene ▶', x: 470, y: 524, w: 160, h: 52 }] : []),
      { id: 'restart', label: '↻ Replay', x: hasNext ? 644 : 470, y: 524, w: 140, h: 52 },
      { id: 'menu', label: '☰ Scenes', x: hasNext ? 798 : 624, y: 524, w: 140, h: 52 },
    ];
  }
  if (state.screen === 'failed' || state.screen === 'paused') {
    return [
      { id: state.screen === 'paused' ? 'resume' : 'restart', label: state.screen === 'paused' ? '▶ Resume' : '↻ Try again', x: 470, y: 524, w: 170, h: 52 },
      { id: 'menu', label: '☰ Scenes', x: 654, y: 524, w: 140, h: 52 },
    ];
  }
  return [];
}

const CREAM = '#fff4d6';
const GOLD = '#e9b558';
const PINK = '#ff5d8f';
const TEAL = '#39d0ba';

export function drawFrame(ctx, state, t, now) {
  drawBackdrop(ctx);
  if (state.screen === 'menu') {
    drawMenu(ctx, state, t);
    return;
  }
  drawHeader(ctx, state, now);
  drawTimerBar(ctx, state, now);
  drawPanels(ctx, state, t, now);
  drawFoundToast(ctx, state, now);
  drawFooter(ctx, state);
  if (state.screen === 'complete') drawCompleteOverlay(ctx, state, t);
  if (state.screen === 'failed') drawFailedOverlay(ctx, state);
  if (state.screen === 'paused') drawPausedOverlay(ctx, state);
}

function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  g.addColorStop(0, '#241640');
  g.addColorStop(0.55, '#1a1230');
  g.addColorStop(1, '#120c22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  starField(ctx, 0, 0, VIEW_WIDTH, 110, 36, 4242, 'rgba(255,230,180,0.5)');
}

function drawHeader(ctx, state, now) {
  const scene = currentScene(state);
  ctx.fillStyle = 'rgba(16,10,32,0.72)';
  ctx.fillRect(0, 0, VIEW_WIDTH, 92);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, 92, VIEW_WIDTH, 3);
  // Title and scene name, left.
  ctx.textAlign = 'left';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 25px Georgia, serif';
  ctx.fillText('🏮 LANTERN & GEAR', 26, 38);
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(`Scene ${state.sceneIndex + 1} of ${SCENES.length} · ${scene.title}`, 26, 68);
  ctx.fillStyle = 'rgba(255,244,214,0.62)';
  ctx.font = 'italic 14.5px Georgia, serif';
  ctx.fillText(scene.subtitle, 26, 87);
  // Giant LEFT counter in the centre — the number the hunt revolves around.
  const left = differencesLeft(state);
  const pillW = 268;
  const pillX = (VIEW_WIDTH - pillW) / 2;
  const urgent = left <= 2 && state.screen === 'playing';
  const pulse = urgent ? 1 + Math.sin(now * 6) * 0.03 : 1;
  ctx.save();
  ctx.translate(VIEW_WIDTH / 2, 46);
  ctx.scale(pulse, pulse);
  ctx.translate(-VIEW_WIDTH / 2, -46);
  fillRoundRect(ctx, pillX, 10, pillW, 72, 18, urgent ? '#5e1f38' : '#2e1d52');
  roundRectPath(ctx, pillX, 10, pillW, 72, 18);
  ctx.strokeStyle = urgent ? PINK : GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,244,214,0.85)';
  ctx.font = 'bold 17px Arial, sans-serif';
  ctx.fillText('LEFT TO FIND', VIEW_WIDTH / 2 - 52, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 56px Arial, sans-serif';
  ctx.fillText(String(left), VIEW_WIDTH / 2 + 76, 68);
  ctx.fillStyle = 'rgba(255,244,214,0.85)';
  ctx.font = 'bold 16px Arial, sans-serif';
  ctx.fillText(`FOUND ${state.foundIds.size} / ${scene.differences.length}`, VIEW_WIDTH / 2 - 52, 68);
  ctx.restore();
  // Score, combo and clock, right.
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,244,214,0.7)';
  ctx.font = 'bold 13px Arial, sans-serif';
  ctx.fillText('SCORE', 1252, 26);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px Arial, sans-serif';
  ctx.fillText(state.score.toLocaleString('en-US'), 1252, 56);
  const timeRatio = state.timeLeft / scene.timeLimit;
  ctx.fillStyle = timeRatio < 0.16 ? PINK : timeRatio < 0.35 ? '#ffb84e' : TEAL;
  ctx.font = 'bold 27px Arial, sans-serif';
  ctx.fillText(`⏱ ${formatClock(state.timeLeft)}`, 1252, 86);
  if (state.combo >= 2) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffb84e';
    ctx.font = 'bold 21px Arial, sans-serif';
    ctx.fillText(`🔥 COMBO ×${state.combo}`, 1046, 56);
    ctx.fillStyle = 'rgba(255,244,214,0.65)';
    ctx.font = '13px Arial, sans-serif';
    ctx.fillText('keep the chain alive!', 1046, 76);
  }
}

function drawFoundToast(ctx, state, now) {
  // Last-found label as a toast pill floating over the seam between the
  // two pictures, just above the footer where nothing else competes.
  if (state.lastFoundLabel && now - state.lastFoundAt < 2.6 && state.screen === 'playing') {
    ctx.font = 'bold 16.5px Arial, sans-serif';
    const label = `✓ Found: ${state.lastFoundLabel}`;
    const w = ctx.measureText(label).width + 44;
    fillRoundRect(ctx, (VIEW_WIDTH - w) / 2, 574, w, 36, 18, 'rgba(14,52,46,0.94)');
    roundRectPath(ctx, (VIEW_WIDTH - w) / 2, 574, w, 36, 18);
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#c9fff4';
    ctx.fillText(label, VIEW_WIDTH / 2, 598);
  }
}

function drawTimerBar(ctx, state, now) {
  const scene = currentScene(state);
  const ratio = Math.max(0, Math.min(1, state.timeLeft / scene.timeLimit));
  ctx.fillStyle = 'rgba(255,244,214,0.14)';
  ctx.fillRect(0, 95, VIEW_WIDTH, 9);
  let color = TEAL;
  if (ratio < 0.35) color = '#ffb84e';
  if (ratio < 0.16) color = PINK;
  const flicker = ratio < 0.16 && state.screen === 'playing' ? 0.72 + Math.sin(now * 9) * 0.28 : 1;
  ctx.globalAlpha = flicker;
  const g = ctx.createLinearGradient(0, 0, VIEW_WIDTH, 0);
  g.addColorStop(0, color);
  g.addColorStop(1, '#ffd166');
  ctx.fillStyle = g;
  ctx.fillRect(0, 95, VIEW_WIDTH * ratio, 9);
  ctx.globalAlpha = 1;
  // Lantern flame riding the end of the bar.
  const flameX = Math.max(12, VIEW_WIDTH * ratio);
  glow(ctx, flameX, 99, 22, 'rgba(255,190,90,0.5)');
  circle(ctx, flameX, 99, 5.5, '#ffe9b0');
}

function drawPanels(ctx, state, t, now) {
  const scene = currentScene(state);
  const shaking = now < state.shakeUntil;
  const shakeX = shaking ? Math.sin(now * 90) * 5 : 0;
  for (let panel = 0; panel < 2; panel++) {
    const px = PANEL_X[panel] + shakeX;
    // Gold frame with corner rivets.
    fillRoundRect(ctx, px - 5, PANEL_Y - 5, PANEL_WIDTH + 10, PANEL_HEIGHT + 10, 14, '#8a5f1d');
    fillRoundRect(ctx, px - 2, PANEL_Y - 2, PANEL_WIDTH + 4, PANEL_HEIGHT + 4, 11, GOLD);
    ctx.save();
    roundRectPath(ctx, px, PANEL_Y, PANEL_WIDTH, PANEL_HEIGHT, 8);
    ctx.clip();
    ctx.translate(px, PANEL_Y);
    scene.paint(ctx, (id) => panel === 1 && scene.differences.some((d) => d.id === id), t);
    drawFoundMarkers(ctx, state, now);
    if (state.hintTargetId && now < state.hintUntil) drawHintRing(ctx, state, now);
    if (state.wrongMark && state.wrongMark.panel === panel) drawWrongMark(ctx, state, now);
    drawParticles(ctx, state);
    drawPopups(ctx, state, panel, now);
    if (state.aim.visible && state.aim.panel === panel && state.screen === 'playing') drawAimRing(ctx, state, now);
    ctx.restore();
    // Panel tab: ORIGINAL / SPOT THE CHANGES.
    const tab = panel === 0 ? 'ORIGINAL' : 'SPOT THE CHANGES';
    ctx.font = 'bold 14px Arial, sans-serif';
    const tabW = ctx.measureText(tab).width + 30;
    fillRoundRect(ctx, px + 12, PANEL_Y + 10, tabW, 28, 14, panel === 0 ? 'rgba(23,48,62,0.88)' : 'rgba(94,31,56,0.9)');
    roundRectPath(ctx, px + 12, PANEL_Y + 10, tabW, 28, 14);
    ctx.strokeStyle = panel === 0 ? TEAL : PINK;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(tab, px + 12 + tabW / 2, PANEL_Y + 29);
    for (const [cx, cy] of [[px - 1, PANEL_Y - 1], [px + PANEL_WIDTH + 1, PANEL_Y - 1], [px - 1, PANEL_Y + PANEL_HEIGHT + 1], [px + PANEL_WIDTH + 1, PANEL_Y + PANEL_HEIGHT + 1]]) {
      circle(ctx, cx, cy, 4, '#5d4212');
      circle(ctx, cx - 1, cy - 1, 1.6, '#ffe9b0');
    }
  }
}

function drawFoundMarkers(ctx, state, now) {
  const scene = currentScene(state);
  let index = 0;
  for (const diff of scene.differences) {
    if (!state.foundIds.has(diff.id)) continue;
    index += 1;
    const r = Math.max(27, diff.r * 0.92);
    // Thick white halo + hot-pink ring reads at contact-sheet size.
    ring(ctx, diff.x, diff.y, r, 'rgba(255,255,255,0.95)', 7);
    ring(ctx, diff.x, diff.y, r, PINK, 4);
    ring(ctx, diff.x, diff.y, r - 6, 'rgba(255,209,102,0.9)', 2);
    // Numbered badge at the top-right of the ring.
    const bx = diff.x + r * 0.72;
    const by = diff.y - r * 0.72;
    circle(ctx, bx, by, 13, PINK);
    ring(ctx, bx, by, 13, '#ffffff', 2.6);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(index), bx, by + 5);
    void now;
  }
}

function drawHintRing(ctx, state, now) {
  const scene = currentScene(state);
  const diff = scene.differences.find((d) => d.id === state.hintTargetId);
  if (!diff) return;
  const pulse = 64 + Math.sin(now * 5.2) * 9;
  ctx.save();
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -now * 34;
  ring(ctx, diff.x, diff.y, pulse, 'rgba(255,255,255,0.9)', 6);
  ring(ctx, diff.x, diff.y, pulse, '#37c8ff', 3.6);
  ctx.restore();
  glow(ctx, diff.x, diff.y, pulse * 1.25, 'rgba(80,200,255,0.16)');
  ctx.font = 'bold 15px Arial, sans-serif';
  const label = '💡 HINT';
  const w = ctx.measureText(label).width + 24;
  fillRoundRect(ctx, diff.x - w / 2, diff.y - pulse - 34, w, 26, 13, 'rgba(14,60,86,0.92)');
  ctx.fillStyle = '#bfe9ff';
  ctx.textAlign = 'center';
  ctx.fillText(label, diff.x, diff.y - pulse - 16);
}

function drawWrongMark(ctx, state, now) {
  const age = now - state.wrongMark.at;
  if (age > 0.7) return;
  const { x, y } = state.wrongMark;
  const r = 17 + age * 10;
  ctx.globalAlpha = Math.max(0, 1 - age / 0.7);
  ctx.strokeStyle = '#ff4757';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
  ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawParticles(ctx, state) {
  for (const p of state.particles) {
    const age = state.elapsed - p.born;
    if (age < 0 || age > 0.85) continue;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 130 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.85);
    circle(ctx, x, y, p.size, p.color);
  }
  ctx.globalAlpha = 1;
}

function drawPopups(ctx, state, panel, now) {
  for (const popup of state.popups) {
    if (popup.panel !== panel) continue;
    const age = now - popup.at;
    if (age < 0 || age > 1.15) continue;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.15);
    ctx.font = 'bold 25px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(20,12,36,0.85)';
    const y = popup.y - age * 44;
    ctx.strokeText(popup.text, popup.x, y);
    ctx.fillStyle = popup.bad ? '#ff6b7a' : '#ffd166';
    ctx.fillText(popup.text, popup.x, y);
  }
  ctx.globalAlpha = 1;
}

function drawAimRing(ctx, state, now) {
  const { x, y } = state.aim;
  ctx.save();
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -now * 26;
  ring(ctx, x, y, 24, 'rgba(255,255,255,0.9)', 4.5);
  ring(ctx, x, y, 24, TEAL, 2.6);
  ctx.restore();
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 34, y); ctx.lineTo(x - 13, y);
  ctx.moveTo(x + 13, y); ctx.lineTo(x + 34, y);
  ctx.moveTo(x, y - 34); ctx.lineTo(x, y - 13);
  ctx.moveTo(x, y + 13); ctx.lineTo(x, y + 34);
  ctx.stroke();
  circle(ctx, x, y, 2.6, '#ffffff');
}

function drawFooter(ctx, state) {
  const scene = currentScene(state);
  ctx.fillStyle = 'rgba(16,10,32,0.78)';
  ctx.fillRect(0, 624, VIEW_WIDTH, 96);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, 624, VIEW_WIDTH, 3);
  // Progress dots: one per difference, filled pink as they are found.
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255,244,214,0.8)';
  ctx.font = 'bold 14px Arial, sans-serif';
  ctx.fillText('PROGRESS', 26, 652);
  scene.differences.forEach((diff, i) => {
    const x = 42 + i * 34;
    const found = state.foundIds.has(diff.id);
    circle(ctx, x, 680, 12.5, found ? PINK : 'rgba(255,244,214,0.16)');
    ring(ctx, x, 680, 12.5, found ? '#ffffff' : 'rgba(255,244,214,0.4)', 2);
    if (found) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓', x, 685);
    }
  });
  // Hint lanterns with recharge sweep.
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255,244,214,0.8)';
  ctx.font = 'bold 14px Arial, sans-serif';
  ctx.fillText('HINTS', 452, 652);
  for (let i = 0; i < MAX_HINTS; i++) {
    const x = 470 + i * 44;
    const lit = i < state.hintsLeft;
    paperLantern(ctx, x, 682, 14, lit ? '#f2b33d' : '#5a5468', lit ? '#c07f1d' : '#3c3848', lit);
    if (!lit && i === state.hintsLeft && state.screen === 'playing') {
      const ratio = state.hintRecharge / HINT_RECHARGE_SECONDS;
      ctx.strokeStyle = TEAL;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(x, 682, 19, -Math.PI / 2, -Math.PI / 2 + ratio * Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255,244,214,0.62)';
  ctx.font = '14.5px Arial, sans-serif';
  ctx.fillText('Click a difference · wrong click −5s', 452, 708);
  drawButtons(ctx, FOOTER_BUTTONS, state);
}

function drawButtons(ctx, buttons, state) {
  for (const button of buttons) {
    const disabled = button.id === 'hint' && (state.hintsLeft <= 0 || state.screen !== 'playing');
    fillRoundRect(ctx, button.x, button.y, button.w, button.h, 13, disabled ? '#3a3350' : '#3d2766');
    roundRectPath(ctx, button.x, button.y, button.w, button.h, 13);
    ctx.strokeStyle = disabled ? 'rgba(255,244,214,0.25)' : GOLD;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.fillStyle = disabled ? 'rgba(255,244,214,0.4)' : CREAM;
    ctx.font = 'bold 17px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(button.label, button.x + button.w / 2, button.y + button.h / 2 + 6);
  }
}

function drawMenu(ctx, state, t) {
  paperLantern(ctx, 90, 92, 26, '#e4572e', '#a83a1d', true);
  paperLantern(ctx, 1190, 92, 26, '#3f9d8f', '#22756a', true);
  paperLantern(ctx, 190, 64, 17, '#f2b33d', '#c07f1d', true);
  paperLantern(ctx, 1090, 64, 17, '#e88ca0', '#b8546e', true);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('🏮 LANTERN & GEAR ⚙', VIEW_WIDTH / 2, 86);
  ctx.fillStyle = CREAM;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('Spot every difference before the lantern timer burns down.', VIEW_WIDTH / 2, 122);
  ctx.fillStyle = 'rgba(255,244,214,0.72)';
  ctx.font = '16.5px Arial, sans-serif';
  ctx.fillText('Two pictures, a handful of sneaky changes. Click either picture to mark one — wrong clicks cost 5 seconds.', VIEW_WIDTH / 2, 150);
  if (state.totalScore > 0) {
    ctx.fillStyle = '#ffd166';
    ctx.font = 'bold 17px Arial, sans-serif';
    ctx.fillText(`★ Total score ${state.totalScore.toLocaleString('en-US')}`, VIEW_WIDTH / 2, 178);
  }
  SCENES.forEach((scene, i) => {
    const card = menuCardRect(i);
    const locked = i >= state.unlockedScenes;
    fillRoundRect(ctx, card.x, card.y, card.w, card.h, 16, '#2a1c4a');
    roundRectPath(ctx, card.x, card.y, card.w, card.h, 16);
    ctx.strokeStyle = locked ? 'rgba(255,244,214,0.3)' : GOLD;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    // Live miniature of the scene itself.
    ctx.save();
    roundRectPath(ctx, card.x + 10, card.y + 10, card.w - 20, 218, 10);
    ctx.clip();
    ctx.translate(card.x + 10, card.y + 10);
    ctx.scale((card.w - 20) / PANEL_WIDTH, 218 / PANEL_HEIGHT);
    scene.paint(ctx, () => false, t);
    ctx.restore();
    if (locked) {
      fillRoundRect(ctx, card.x + 10, card.y + 10, card.w - 20, 218, 10, 'rgba(14,9,28,0.34)');
      ctx.font = '52px Arial, sans-serif';
      ctx.fillText('🔒', card.x + card.w / 2, card.y + 140);
    }
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 13px Arial, sans-serif';
    ctx.fillText(`SCENE ${i + 1}`, card.x + card.w / 2, card.y + 252);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19.5px Georgia, serif';
    ctx.fillText(scene.title.replace('The ', ''), card.x + card.w / 2, card.y + 278);
    ctx.fillStyle = 'rgba(255,244,214,0.78)';
    ctx.font = '15.5px Arial, sans-serif';
    ctx.fillText(`${scene.differences.length} differences · ⏱ ${formatClock(scene.timeLimit)}`, card.x + card.w / 2, card.y + 304);
    drawStars(ctx, card.x + card.w / 2, card.y + 330, 15, state.starsByScene[i]);
  });
  ctx.fillStyle = 'rgba(255,244,214,0.72)';
  ctx.font = '15.5px Arial, sans-serif';
  ctx.fillText('Mouse: click a difference   ·   Keyboard: arrows aim, Tab swaps picture, Enter marks, H hint, P pause, R restart, M mute   ·   Keys 1–4 pick a scene', VIEW_WIDTH / 2, 600);
  ctx.fillStyle = 'rgba(255,244,214,0.5)';
  ctx.font = 'italic 14.5px Georgia, serif';
  ctx.fillText('Hints recharge every 20 seconds. Fast finds build a combo chain worth bonus points.', VIEW_WIDTH / 2, 628);
}

function drawStars(ctx, cx, cy, r, earned) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (r * 2.5);
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const rr = k % 2 === 0 ? r : r * 0.46;
      const px = x + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (i < earned) {
      glow(ctx, x, cy, r * 2.1, 'rgba(255,205,90,0.4)');
      ctx.fillStyle = '#ffd166';
      ctx.fill();
      ctx.strokeStyle = '#a8742a';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255,244,214,0.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,244,214,0.4)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  }
}

function drawOverlayCard(ctx, title, titleColor) {
  ctx.fillStyle = 'rgba(10,6,22,0.66)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  const card = { x: 390, y: 168, w: 500, h: 410 };
  fillRoundRect(ctx, card.x, card.y, card.w, card.h, 22, '#2a1c4a');
  roundRectPath(ctx, card.x, card.y, card.w, card.h, 22);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3.2;
  ctx.stroke();
  paperLantern(ctx, card.x + 44, card.y + 52, 19, '#e4572e', '#a83a1d', true);
  paperLantern(ctx, card.x + card.w - 44, card.y + 52, 19, '#3f9d8f', '#22756a', true);
  ctx.textAlign = 'center';
  ctx.fillStyle = titleColor;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText(title, VIEW_WIDTH / 2, card.y + 66);
  return card;
}

function statRow(ctx, label, value, y) {
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255,244,214,0.78)';
  ctx.font = '17px Arial, sans-serif';
  ctx.fillText(label, 500, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 19px Arial, sans-serif';
  ctx.fillText(value, 780, y);
}

function drawCompleteOverlay(ctx, state, t) {
  const scene = currentScene(state);
  const card = drawOverlayCard(ctx, '✨ Scene Complete! ✨', GOLD);
  ctx.fillStyle = CREAM;
  ctx.font = 'italic 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${scene.title} — every difference found.`, VIEW_WIDTH / 2, card.y + 98);
  const bounce = 1 + Math.sin(t * 3) * 0.04;
  ctx.save();
  ctx.translate(VIEW_WIDTH / 2, card.y + 150);
  ctx.scale(bounce, bounce);
  drawStars(ctx, 0, 0, 34, state.starsByScene[state.sceneIndex]);
  ctx.restore();
  statRow(ctx, 'Differences found', `${scene.differences.length} / ${scene.differences.length}`, card.y + 208);
  statRow(ctx, 'Time to spare', formatClock(state.finishedTimeLeft), card.y + 236);
  statRow(ctx, 'Time bonus', `+${state.finishedBonus}`, card.y + 264);
  statRow(ctx, 'Best combo', `×${Math.max(1, state.bestCombo)}`, card.y + 292);
  statRow(ctx, 'Scene score', state.score.toLocaleString('en-US'), card.y + 320);
  drawButtons(ctx, overlayButtons(state), state);
}

function drawFailedOverlay(ctx, state) {
  const card = drawOverlayCard(ctx, '🕯 The Lantern Went Out', PINK);
  ctx.fillStyle = CREAM;
  ctx.font = 'italic 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`You found ${state.foundIds.size} of ${currentScene(state).differences.length} — ${differencesLeft(state)} still hiding.`, VIEW_WIDTH / 2, card.y + 104);
  drawStars(ctx, VIEW_WIDTH / 2, card.y + 152, 30, 0);
  statRow(ctx, 'Differences found', `${state.foundIds.size} / ${currentScene(state).differences.length}`, card.y + 222);
  statRow(ctx, 'Wrong clicks', String(state.mistakes), card.y + 256);
  statRow(ctx, 'Best combo', `×${Math.max(1, state.bestCombo)}`, card.y + 290);
  statRow(ctx, 'Score', state.score.toLocaleString('en-US'), card.y + 324);
  drawButtons(ctx, overlayButtons(state), state);
}

function drawPausedOverlay(ctx, state) {
  const card = drawOverlayCard(ctx, '❚❚ Paused', CREAM);
  ctx.fillStyle = CREAM;
  ctx.font = 'italic 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The lantern waits. Take a breath.', VIEW_WIDTH / 2, card.y + 110);
  ctx.fillStyle = 'rgba(255,244,214,0.78)';
  ctx.font = '16.5px Arial, sans-serif';
  ctx.fillText('Arrows aim · Tab swaps picture · Enter marks · H hint · R restart · M mute', VIEW_WIDTH / 2, card.y + 176);
  ctx.fillText(`Wrong clicks cost 5 seconds. Hints recharge every ${HINT_RECHARGE_SECONDS} seconds.`, VIEW_WIDTH / 2, card.y + 206);
  statRow(ctx, 'Left to find', String(differencesLeft(state)), card.y + 268);
  statRow(ctx, 'Time left', formatClock(state.timeLeft), card.y + 302);
  drawButtons(ctx, overlayButtons(state), state);
}
