// paint-kit.js — small canvas painting helpers shared by every scene painter.
// Everything is procedural: gradients, seeded scatter and hand-drawn shapes.
// No image, font or sound file is ever loaded; the game runs fully offline.

/** Deterministic pseudo-random generator so both panels scatter identically. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Vertical two-stop gradient fill over a rectangle. */
export function gradientRect(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** Rounded rectangle path (caller fills or strokes). */
export function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, color) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

/** Soft radial glow, used for lanterns, lamps and the moon. */
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** A field of tiny four-point sparkle stars, identical in both panels. */
export function starField(ctx, x, y, w, h, count, seed, color) {
  const rand = seededRandom(seed);
  ctx.fillStyle = color || 'rgba(255,244,214,0.85)';
  for (let i = 0; i < count; i++) {
    const sx = x + rand() * w;
    const sy = y + rand() * h;
    const s = 1 + rand() * 2.4;
    ctx.beginPath();
    ctx.moveTo(sx, sy - s * 2);
    ctx.lineTo(sx + s * 0.55, sy - s * 0.55);
    ctx.lineTo(sx + s * 2, sy);
    ctx.lineTo(sx + s * 0.55, sy + s * 0.55);
    ctx.lineTo(sx, sy + s * 2);
    ctx.lineTo(sx - s * 0.55, sy + s * 0.55);
    ctx.lineTo(sx - s * 2, sy);
    ctx.lineTo(sx - s * 0.55, sy - s * 0.55);
    ctx.closePath();
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Wooden planks with grain lines and nail heads. */
export function woodPlanks(ctx, x, y, w, h, base, dark, plankH, seed) {
  const rand = seededRandom(seed);
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  for (let py = y; py < y + h; py += plankH) {
    ctx.fillStyle = dark;
    ctx.fillRect(x, py + plankH - 2, w, 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const gy = py + 3 + rand() * (plankH - 7);
      ctx.beginPath();
      ctx.moveTo(x + rand() * 40, gy);
      ctx.bezierCurveTo(x + w * 0.35, gy + rand() * 3 - 1.5, x + w * 0.7, gy + rand() * 3 - 1.5, x + w - rand() * 40, gy);
      ctx.stroke();
    }
    circle(ctx, x + 9, py + plankH / 2, 2, 'rgba(30,18,10,0.55)');
    circle(ctx, x + w - 9, py + plankH / 2, 2, 'rgba(30,18,10,0.55)');
  }
}

/** A hanging paper lantern with ribs, cap and tassel. */
export function paperLantern(ctx, x, y, r, body, rib, lit) {
  if (lit) glow(ctx, x, y, r * 3.1, 'rgba(255,190,90,0.30)');
  ctx.strokeStyle = 'rgba(40,26,16,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y - r * 2.6);
  ctx.lineTo(x, y - r * 0.92);
  ctx.stroke();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.15);
  g.addColorStop(0, lit ? '#ffe9b8' : body);
  g.addColorStop(0.55, body);
  g.addColorStop(1, rib);
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.92, r, 0, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.2;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1.5, r * 0.92 * Math.sqrt(1 - f * f) * 0.42), r * 0.98, 0, 0, Math.PI * 2);
    ctx.globalAlpha = 0.45;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = '#5b3a1e';
  ctx.fillRect(x - r * 0.34, y - r * 1.08, r * 0.68, r * 0.2);
  ctx.fillRect(x - r * 0.34, y + r * 0.9, r * 0.68, r * 0.2);
  ctx.strokeStyle = '#c8433c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.1);
  ctx.lineTo(x, y + r * 1.55);
  ctx.stroke();
}

/** A brass gear with teeth, hub and spokes; angle rotates it. */
export function brassGear(ctx, x, y, r, teeth, angle, brass, shade) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = brass;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.13, -r * 1.18, r * 0.26, r * 0.34);
    ctx.restore();
  }
  circle(ctx, 0, 0, r * 0.92, brass);
  circle(ctx, 0, 0, r * 0.74, shade);
  ctx.strokeStyle = brass;
  ctx.lineWidth = r * 0.16;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2);
    ctx.lineTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
    ctx.stroke();
  }
  circle(ctx, 0, 0, r * 0.24, brass);
  circle(ctx, 0, 0, r * 0.11, '#2c1e10');
  ctx.restore();
}

/** A string of triangular bunting between two points, sagging in the middle. */
export function buntingString(ctx, x1, y1, x2, y2, sag, colors, flagCount) {
  const mx = (x1 + x2) / 2;
  const my = Math.max(y1, y2) + sag;
  ctx.strokeStyle = 'rgba(30,20,14,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flagCount; i++) {
    const t0 = (i + 0.12) / flagCount;
    const t1 = (i + 0.88) / flagCount;
    const p = (t) => {
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      const c = t * t;
      return [a * x1 + b * mx + c * x2, a * y1 + b * my + c * y2];
    };
    const [ax, ay] = p(t0);
    const [bx, by] = p(t1);
    const [cx, cy] = p((t0 + t1) / 2);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(cx, cy + 17);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
  }
}

/** Simple pine / fir silhouette with layered branches. */
export function pineTree(ctx, x, y, h, color, trunk) {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - h * 0.035, y - h * 0.16, h * 0.07, h * 0.16);
  ctx.fillStyle = color;
  for (let i = 0; i < 4; i++) {
    const w = h * (0.52 - i * 0.1);
    const ty = y - h * 0.12 - i * h * 0.21;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, ty);
    ctx.lineTo(x + w / 2, ty);
    ctx.lineTo(x, ty - h * 0.34);
    ctx.closePath();
    ctx.fill();
  }
}

/** Crescent-or-full moon with craters. */
export function moonDisc(ctx, x, y, r, crescent) {
  glow(ctx, x, y, r * 3.4, 'rgba(255,240,200,0.22)');
  circle(ctx, x, y, r, '#f7e8bd');
  circle(ctx, x - r * 0.32, y - r * 0.2, r * 0.16, '#e8d49e');
  circle(ctx, x + r * 0.28, y + r * 0.34, r * 0.12, '#e8d49e');
  circle(ctx, x + r * 0.42, y - r * 0.38, r * 0.09, '#e8d49e');
  if (crescent) circle(ctx, x + r * 0.52, y - r * 0.3, r * 0.86, 'rgba(24,28,58,0.96)');
}
