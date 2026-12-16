// main.js — boot, the animation loop and wiring between input, state,
// sound and drawing for Lantern & Gear, a spot-the-difference game.

import { createGameState, startScene, markAt, useHint, tickState, differencesLeft } from './game-state.js';
import { SCENES } from './scene-registry.js';
import { drawFrame, FOOTER_BUTTONS, menuCardRect, overlayButtons, VIEW_WIDTH, VIEW_HEIGHT } from './hud.js';
import { attachInput, viewTransform, pointInRect } from './input.js';
import { applyScreenshotPose, POSE_TIME } from './screenshot-poses.js';
import { playFindChime, playWrongThunk, playHintSparkle, playSceneFanfare, playTimerTick, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const state = createGameState();

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const frozenPose = shotName ? applyScreenshotPose(state, shotName, POSE_TIME) : false;

let lastTimestamp = performance.now();
let lastWholeSecond = -1;

function announce(message) {
  statusLine.textContent = message;
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * ratio);
  canvas.height = Math.round(window.innerHeight * ratio);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function render(nowSeconds) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = '#120c22';
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
  const { scale, offsetX, offsetY } = viewTransform(canvas);
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);
  const sceneTime = frozenPose ? POSE_TIME : nowSeconds;
  drawFrame(ctx, state, sceneTime, sceneTime);
  if (isMuted() && state.screen !== 'menu') {
    ctx.fillStyle = 'rgba(255,244,214,0.75)';
    ctx.font = 'bold 15px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('🔇 muted (M)', 26, VIEW_HEIGHT - 8);
  }
  void VIEW_WIDTH;
}

function frame(timestamp) {
  const nowSeconds = timestamp / 1000;
  const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;
  if (!frozenPose) {
    tickState(state, dt, nowSeconds);
    const whole = Math.ceil(state.timeLeft);
    if (state.screen === 'playing' && whole <= 10 && whole !== lastWholeSecond && whole > 0) {
      playTimerTick();
    }
    lastWholeSecond = whole;
  }
  render(nowSeconds);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function tryMark(panel, x, y) {
  if (state.screen !== 'playing') return false;
  const now = performance.now() / 1000;
  const result = markAt(state, panel, x, y, now);
  if (result === 'found') {
    playFindChime(state.combo);
    announce(`Found: ${state.lastFoundLabel}. ${differencesLeft(state)} left.`);
    if (state.screen === 'complete') {
      playSceneFanfare(state.starsByScene[state.sceneIndex]);
      announce('Scene complete. Every difference found.');
    }
  } else if (result === 'wrong') {
    playWrongThunk();
    announce(`Not a difference. Five seconds lost. ${differencesLeft(state)} left.`);
    if (state.screen === 'failed') announce('Time up. The lantern went out.');
  }
  return true;
}

function doAction(action) {
  const now = performance.now() / 1000;
  if (action === 'hint') {
    if (useHint(state, now)) {
      playHintSparkle();
      announce('Hint lantern lit over one difference.');
    }
  } else if (action === 'pause') {
    if (state.screen === 'playing') state.screen = 'paused';
    else if (state.screen === 'paused') state.screen = 'playing';
  } else if (action === 'resume') {
    if (state.screen === 'paused') state.screen = 'playing';
  } else if (action === 'restart') {
    if (state.screen !== 'menu') startScene(state, state.sceneIndex);
  } else if (action === 'menu') {
    state.screen = 'menu';
  } else if (action === 'next') {
    if (state.sceneIndex < SCENES.length - 1) startScene(state, state.sceneIndex + 1);
  } else if (action === 'mute') {
    setMuted(!isMuted());
    announce(isMuted() ? 'Sound muted.' : 'Sound on.');
  }
}

attachInput(canvas, {
  onPanelMark: tryMark,
  onHover() {},
  onViewClick(x, y) {
    if (state.screen === 'menu') {
      for (let i = 0; i < SCENES.length; i++) {
        if (pointInRect(x, y, menuCardRect(i)) && i < state.unlockedScenes) {
          startScene(state, i);
          announce(`${SCENES[i].title}. Find ${SCENES[i].differences.length} differences.`);
          return;
        }
      }
      return;
    }
    for (const button of overlayButtons(state)) {
      if (pointInRect(x, y, button)) {
        doAction(button.id);
        return;
      }
    }
    if (state.screen === 'playing' || state.screen === 'paused') {
      for (const button of FOOTER_BUTTONS) {
        if (pointInRect(x, y, button)) {
          doAction(button.id);
          return;
        }
      }
    }
  },
  onAimMove(dx, dy) {
    if (state.screen !== 'playing') return;
    state.aim.visible = true;
    state.aim.x = Math.max(8, Math.min(592, state.aim.x + dx));
    state.aim.y = Math.max(8, Math.min(492, state.aim.y + dy));
  },
  onSwapPanel() {
    if (state.screen !== 'playing') return;
    state.aim.visible = true;
    state.aim.panel = state.aim.panel === 0 ? 1 : 0;
  },
  onAimMark() {
    if (state.screen === 'playing' && state.aim.visible) {
      tryMark(state.aim.panel, state.aim.x, state.aim.y);
    } else if (state.screen === 'menu') {
      startScene(state, 0);
    }
  },
  onKeyAction: doAction,
  onSceneKey(index) {
    if (state.screen === 'menu' && index < state.unlockedScenes) startScene(state, index);
  },
});

announce(frozenPose
  ? 'Lantern and Gear screenshot pose.'
  : 'Lantern and Gear. Pick a scene and spot every difference.');
