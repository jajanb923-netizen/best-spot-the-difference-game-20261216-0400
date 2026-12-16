// game-state.js — rules of the hunt: timer, scoring, combo chain, hints,
// stars and scene unlocking. Pure state transitions; drawing lives in hud.js.

import { SCENES } from './scene-registry.js';

export const WRONG_CLICK_PENALTY_SECONDS = 5;
export const HINT_RECHARGE_SECONDS = 20;
export const MAX_HINTS = 3;

export function createGameState() {
  return {
    screen: 'menu', // menu | playing | paused | complete | failed
    sceneIndex: 0,
    foundIds: new Set(),
    timeLeft: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: MAX_HINTS,
    hintRecharge: 0,
    hintTargetId: null,
    hintUntil: 0,
    lastFoundLabel: '',
    lastFoundAt: -10,
    wrongMark: null, // { panel, x, y, at }
    shakeUntil: 0,
    particles: [],
    popups: [],
    aim: { panel: 0, x: 300, y: 250, visible: false },
    starsByScene: [0, 0, 0, 0],
    unlockedScenes: 1,
    totalScore: 0,
    elapsed: 0,
    finishedTimeLeft: 0,
    finishedBonus: 0,
  };
}

export function currentScene(state) {
  return SCENES[state.sceneIndex];
}

export function differencesLeft(state) {
  return currentScene(state).differences.length - state.foundIds.size;
}

export function startScene(state, sceneIndex) {
  state.sceneIndex = sceneIndex;
  state.screen = 'playing';
  state.foundIds = new Set();
  state.timeLeft = currentScene(state).timeLimit;
  state.score = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.mistakes = 0;
  state.hintsLeft = MAX_HINTS;
  state.hintRecharge = 0;
  state.hintTargetId = null;
  state.lastFoundLabel = '';
  state.wrongMark = null;
  state.particles = [];
  state.popups = [];
  state.elapsed = 0;
  state.aim = { panel: 0, x: 300, y: 250, visible: false };
}

/**
 * Try to mark a point (panel-local coordinates) on either picture.
 * Returns 'found', 'already', 'wrong' or 'ignored'.
 */
export function markAt(state, panel, x, y, now) {
  if (state.screen !== 'playing') return 'ignored';
  const scene = currentScene(state);
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of scene.differences) {
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = diff;
    }
  }
  if (nearest && nearestDist <= Math.max(nearest.r, 30)) {
    if (state.foundIds.has(nearest.id)) return 'already';
    state.foundIds.add(nearest.id);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    state.lastFoundLabel = nearest.label;
    state.lastFoundAt = now;
    if (state.hintTargetId === nearest.id) state.hintTargetId = null;
    spawnFindParticles(state, nearest);
    state.popups.push({ x: nearest.x, y: nearest.y - 34, text: `+${points}`, at: now, panel });
    if (differencesLeft(state) === 0) finishScene(state);
    return 'found';
  }
  state.mistakes += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_CLICK_PENALTY_SECONDS);
  state.wrongMark = { panel, x, y, at: now };
  state.shakeUntil = now + 0.32;
  state.popups.push({ x, y: y - 26, text: `-${WRONG_CLICK_PENALTY_SECONDS}s`, at: now, panel, bad: true });
  if (state.timeLeft <= 0) failScene(state);
  return 'wrong';
}

function spawnFindParticles(state, diff) {
  const colors = ['#ffd166', '#ff6b9d', '#7fe0c3', '#fff4d6'];
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2;
    const speed = 46 + (i % 5) * 17;
    state.particles.push({
      x: diff.x,
      y: diff.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 26,
      born: state.elapsed,
      color: colors[i % colors.length],
      size: 2.4 + (i % 3),
    });
  }
}

/** Light a hint lantern over one unfound difference. Returns true if used. */
export function useHint(state, now) {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return false;
  const scene = currentScene(state);
  const unfound = scene.differences.filter((d) => !state.foundIds.has(d.id));
  if (unfound.length === 0) return false;
  // Hint the difference nearest the middle of the remaining hunt order so
  // repeated hints walk across the picture instead of clustering.
  const target = unfound[Math.floor(unfound.length / 2)];
  state.hintTargetId = target.id;
  state.hintUntil = now + 2.8;
  state.hintsLeft -= 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - 40);
  return true;
}

export function tickState(state, dt, now) {
  state.particles = state.particles.filter((p) => state.elapsed - p.born < 0.85);
  state.popups = state.popups.filter((p) => now - p.at < 1.15);
  if (state.screen !== 'playing') return;
  state.elapsed += dt;
  state.timeLeft -= dt;
  if (state.hintsLeft < MAX_HINTS) {
    state.hintRecharge += dt;
    if (state.hintRecharge >= HINT_RECHARGE_SECONDS) {
      state.hintRecharge = 0;
      state.hintsLeft += 1;
    }
  }
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    failScene(state);
  }
}

export function starsForRun(state) {
  const scene = currentScene(state);
  const timeRatio = state.finishedTimeLeft / scene.timeLimit;
  if (timeRatio >= 0.34 && state.mistakes <= 2) return 3;
  if (timeRatio >= 0.15 && state.mistakes <= 5) return 2;
  return 1;
}

function finishScene(state) {
  state.screen = 'complete';
  state.finishedTimeLeft = Math.max(0, state.timeLeft);
  state.finishedBonus = Math.round(state.finishedTimeLeft) * 5;
  state.score += state.finishedBonus;
  state.totalScore += state.score;
  const stars = starsForRun(state);
  state.starsByScene[state.sceneIndex] = Math.max(state.starsByScene[state.sceneIndex], stars);
  state.unlockedScenes = Math.max(state.unlockedScenes, Math.min(SCENES.length, state.sceneIndex + 2));
}

function failScene(state) {
  if (state.screen !== 'playing') return;
  state.screen = 'failed';
  state.finishedTimeLeft = 0;
  state.finishedBonus = 0;
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
