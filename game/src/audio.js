// audio.js — procedural WebAudio chimes; no sound files, no network.
// The context is created lazily on the first user gesture so browsers allow it.

let audioContext = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

/** One soft sine/triangle note with a gentle decay envelope. */
function tone(freq, startIn, dur, type, gainPeak) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + startIn;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Rising chime on a find; pitch climbs with the combo chain. */
export function playFindChime(combo) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = scale[Math.min(combo, scale.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.16);
  tone(base * 2, 0.02, 0.22, 'triangle', 0.05);
}

/** Low wooden thunk for a wrong click. */
export function playWrongThunk() {
  tone(146.83, 0, 0.18, 'triangle', 0.14);
  tone(110, 0.03, 0.22, 'sine', 0.12);
}

/** Sparkly arpeggio when a hint lantern lights. */
export function playHintSparkle() {
  tone(1318.51, 0, 0.16, 'sine', 0.07);
  tone(1567.98, 0.07, 0.16, 'sine', 0.07);
  tone(2093, 0.14, 0.24, 'sine', 0.06);
}

/** Little fanfare for finishing a scene. */
export function playSceneFanfare(stars) {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => tone(n, i * 0.11, 0.4, 'triangle', 0.13));
  if (stars >= 3) tone(1567.98, 0.48, 0.55, 'sine', 0.12);
}

/** Soft tick used in the last ten seconds. */
export function playTimerTick() {
  tone(987.77, 0, 0.06, 'square', 0.025);
}
