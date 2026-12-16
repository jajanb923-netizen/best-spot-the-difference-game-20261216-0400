// screenshot-poses.js — deterministic poses for the entry screenshots,
// reached with ?shot=cover|workshop|observatory|complete. Each pose freezes
// the clock mid-hunt with markers placed, so the renders are reproducible.

import { startScene, currentScene } from './game-state.js';

export const POSE_TIME = 2.4;

const POSES = {
  // Cover: the richest scene mid-hunt, five found, six still hiding,
  // combo chain alive and the timer turning amber.
  cover(state, now) {
    startScene(state, 3);
    markFound(state, ['lantern', 'cat', 'kite', 'flowers', 'firework']);
    state.timeLeft = 47;
    state.score = 825;
    state.combo = 3;
    state.bestCombo = 4;
    state.mistakes = 1;
    state.hintsLeft = 2;
    state.lastFoundLabel = 'the market cat lost its bell';
    state.lastFoundAt = now - 0.8;
    state.aim = { panel: 1, x: 492, y: 348, visible: true };
  },
  // Scene 1 mid-hunt with the keyboard aim ring on the right picture.
  workshop(state, now) {
    startScene(state, 0);
    markFound(state, ['moon', 'bow', 'wagon']);
    state.timeLeft = 96;
    state.score = 350;
    state.combo = 2;
    state.bestCombo = 2;
    state.hintsLeft = 3;
    state.lastFoundLabel = 'the toy train wagon was repainted';
    state.lastFoundAt = now - 0.8;
    state.aim = { panel: 1, x: 322, y: 74, visible: true };
  },
  // Scene 3 with a hint ring lit over one unfound difference.
  observatory(state, now) {
    startScene(state, 2);
    markFound(state, ['saturn', 'chart', 'owl', 'mug']);
    state.timeLeft = 74;
    state.score = 610;
    state.combo = 0;
    state.bestCombo = 3;
    state.mistakes = 2;
    state.hintsLeft = 1;
    state.hintTargetId = 'pendulum';
    state.hintUntil = now + 60;
    state.lastFoundLabel = 'the astronomer mug changed colour';
    state.lastFoundAt = now - 0.8;
  },
  // Scene 2 finished: every marker placed, stars and time bonus shown.
  complete(state) {
    startScene(state, 1);
    markFound(state, currentScene(state).differences.map((d) => d.id));
    state.screen = 'complete';
    state.timeLeft = 63;
    state.finishedTimeLeft = 63;
    state.finishedBonus = 315;
    state.score = 1565;
    state.combo = 9;
    state.bestCombo = 9;
    state.mistakes = 1;
    state.hintsLeft = 2;
    state.starsByScene = [3, 3, 0, 0];
    state.unlockedScenes = 3;
  },
};

function markFound(state, ids) {
  for (const id of ids) state.foundIds.add(id);
}

/** Apply a named pose; returns false when the name is unknown. */
export function applyScreenshotPose(state, name, now) {
  const pose = POSES[name];
  if (!pose) return false;
  pose(state, now);
  state.elapsed = POSE_TIME;
  return true;
}

export function poseNames() {
  return Object.keys(POSES);
}
