// scene-observatory.js — Scene 3: the clocktower observatory (10 differences).
// paint(ctx, changed, t) draws one 600x500 panel; changed(id) is true only
// on the right-hand panel, where that one detail differs from the left.

import { gradientRect, fillRoundRect, circle, ring, glow, starField, woodPlanks, paperLantern, brassGear, seededRandom } from './paint-kit.js';

export const observatoryScene = {
  id: 'observatory',
  title: 'The Clocktower Observatory',
  subtitle: 'Brass gears, star charts and a telescope aimed at Saturn.',
  timeLimit: 180,
  differences: [
    { id: 'saturn', x: 300, y: 108, r: 38, label: 'Saturn lost its ring' },
    { id: 'gear', x: 96, y: 210, r: 34, label: 'a brass gear changed size' },
    { id: 'chart', x: 478, y: 120, r: 32, label: 'a constellation gained a star' },
    { id: 'candle', x: 150, y: 372, r: 28, label: 'a candle went out' },
    { id: 'book', x: 508, y: 330, r: 30, label: 'a book vanished from the shelf' },
    { id: 'globe', x: 404, y: 386, r: 34, label: 'the globe turned to another ocean' },
    { id: 'owl', x: 548, y: 210, r: 28, label: 'the owl opened its eyes' },
    { id: 'pendulum', x: 235, y: 403, r: 30, label: 'the pendulum bob changed shape' },
    { id: 'comet', x: 150, y: 84, r: 32, label: 'the comet tail flipped' },
    { id: 'mug', x: 318, y: 430, r: 26, label: 'the astronomer mug changed colour' },
  ],
  paint(ctx, changed, t) {
    paintObservatory(ctx, changed, t);
  },
};

function paintObservatory(ctx, changed, t) {
  // Stone tower wall with arched dome opening to the night sky.
  gradientRect(ctx, 0, 0, 600, 500, '#2a2f4a', '#1b1f33');
  paintStoneWall(ctx);
  paintDomeSky(ctx, changed, t);
  paintGearWall(ctx, changed, t);
  paintStarChart(ctx, changed);
  paintOwlPerch(ctx, changed);
  paintTelescope(ctx);
  paintPendulumClock(ctx, changed, t);
  paintDesk(ctx, changed);
  paintBookShelf(ctx, changed);
  woodPlanks(ctx, 0, 452, 600, 48, '#5d4028', '#402a16', 24, 9101);
}

function paintStoneWall(ctx) {
  const rand = seededRandom(9201);
  ctx.strokeStyle = 'rgba(10,12,24,0.45)';
  ctx.lineWidth = 2;
  for (let y = 26; y < 452; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
    const offset = (y / 34) % 2 ? 40 : 0;
    for (let x = offset; x < 600; x += 84) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 34); ctx.stroke();
    }
  }
  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.02 + rand() * 0.04})`;
    ctx.fillRect(rand() * 600, rand() * 452, 8 + rand() * 26, 3 + rand() * 6);
  }
  // Wooden beams.
  ctx.fillStyle = '#4c3018';
  ctx.fillRect(0, 0, 600, 16);
  ctx.fillRect(28, 0, 18, 452);
  ctx.fillRect(554, 0, 18, 452);
  ctx.fillStyle = 'rgba(255,220,170,0.08)';
  ctx.fillRect(28, 0, 4, 452);
  ctx.fillRect(554, 0, 4, 452);
}

function paintDomeSky(ctx, changed, t) {
  // Big arched opening: Saturn, comet, moon and shooting stars.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(120, 252);
  ctx.lineTo(120, 128);
  ctx.arc(300, 128, 180, Math.PI, 0);
  ctx.lineTo(480, 252);
  ctx.closePath();
  ctx.clip();
  gradientRect(ctx, 110, 0, 380, 260, '#0a1130', '#2c2a5e');
  starField(ctx, 118, 6, 364, 240, 110, 9301);
  // Milky-way band.
  ctx.save();
  ctx.translate(300, 120);
  ctx.rotate(-0.5);
  const band = ctx.createLinearGradient(0, -46, 0, 46);
  band.addColorStop(0, 'rgba(200,215,255,0)');
  band.addColorStop(0.5, 'rgba(200,215,255,0.20)');
  band.addColorStop(1, 'rgba(200,215,255,0)');
  ctx.fillStyle = band;
  ctx.fillRect(-230, -46, 460, 92);
  ctx.restore();
  starField(ctx, 150, 30, 300, 150, 60, 9302, 'rgba(210,226,255,0.9)');
  paintSaturn(ctx, changed);
  paintComet(ctx, changed);
  // Small crescent moon and a distant planet.
  glow(ctx, 424, 66, 44, 'rgba(255,240,200,0.25)');
  circle(ctx, 424, 66, 17, '#f7e8bd');
  circle(ctx, 433, 60, 14.5, '#141a3e');
  circle(ctx, 196, 196, 8, '#c97b5a');
  circle(ctx, 193, 193, 2.6, '#e0a184');
  // Rooftop silhouettes at the sill.
  ctx.fillStyle = '#131830';
  ctx.beginPath();
  ctx.moveTo(110, 252); ctx.lineTo(110, 226); ctx.lineTo(150, 208); ctx.lineTo(190, 226);
  ctx.lineTo(226, 214); ctx.lineTo(262, 228); ctx.lineTo(330, 220); ctx.lineTo(376, 204);
  ctx.lineTo(420, 224); ctx.lineTo(490, 216); ctx.lineTo(490, 252);
  ctx.closePath(); ctx.fill();
  const rand = seededRandom(9303);
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = rand() > 0.3 ? 'rgba(255,205,110,0.9)' : 'rgba(120,140,190,0.45)';
    ctx.fillRect(126 + rand() * 340, 226 + rand() * 18, 5, 7);
  }
  ctx.restore();
  // Arch frame with rivets and a keystone.
  ctx.strokeStyle = '#8a5a30';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(120, 252); ctx.lineTo(120, 128); ctx.arc(300, 128, 180, Math.PI, 0); ctx.lineTo(480, 252);
  ctx.stroke();
  ctx.strokeStyle = '#6e4a2c';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(300, 128); ctx.lineTo(300, 252); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(122, 196); ctx.lineTo(478, 196); ctx.stroke();
  fillRoundRect(ctx, 284, 30, 32, 40, 5, '#a9743f');
  circle(ctx, 300, 50, 7, '#e9b558');
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI + (i / 10) * Math.PI;
    circle(ctx, 300 + Math.cos(a) * 180, 128 + Math.sin(a) * 180, 3.4, '#e9b558');
  }
  ctx.fillStyle = '#7d4f28';
  ctx.fillRect(104, 250, 392, 12);
  void t;
}

function paintSaturn(ctx, changed) {
  const x = 300;
  const y = 108;
  glow(ctx, x, y, 72, 'rgba(240,205,150,0.28)');
  // Ring behind the planet (difference: the whole ring is gone).
  if (!changed('saturn')) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.28);
    ctx.strokeStyle = 'rgba(232,205,160,0.95)';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.ellipse(0, 0, 52, 15, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    ctx.strokeStyle = 'rgba(196,164,110,0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 18, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    ctx.restore();
  }
  const g = ctx.createRadialGradient(x - 12, y - 14, 6, x, y, 36);
  g.addColorStop(0, '#f6ddae');
  g.addColorStop(0.6, '#e0b878');
  g.addColorStop(1, '#b8894a');
  circle(ctx, x, y, 33, '#e0b878');
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, 33, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = g;
  ctx.fillRect(x - 34, y - 34, 68, 68);
  ctx.fillStyle = 'rgba(160,110,60,0.4)';
  ctx.fillRect(x - 34, y - 16, 68, 7);
  ctx.fillRect(x - 34, y + 2, 68, 9);
  ctx.fillRect(x - 34, y + 18, 68, 6);
  ctx.fillStyle = 'rgba(255,244,214,0.35)';
  ctx.fillRect(x - 34, y - 6, 68, 5);
  ctx.restore();
  if (!changed('saturn')) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.28);
    ctx.strokeStyle = 'rgba(240,216,172,0.98)';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.ellipse(0, 0, 52, 15, 0, Math.PI * 0.02, Math.PI * 0.98); ctx.stroke();
    ctx.strokeStyle = 'rgba(205,172,116,0.95)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 18, 0, Math.PI * 0.02, Math.PI * 0.98); ctx.stroke();
    ctx.restore();
  }
  circle(ctx, x + 58, y - 34, 4.5, '#d8d2c4');
  circle(ctx, x - 66, y + 22, 3.4, '#b8c4d8');
}

function paintComet(ctx, changed) {
  // Comet with a two-tone tail (difference: tail points the other way).
  const x = 150;
  const y = 84;
  const dir = changed('comet') ? 1 : -1;
  glow(ctx, x, y, 40, 'rgba(170,225,255,0.4)');
  for (const [len, wid, col] of [[86, 13, 'rgba(140,200,245,0.4)'], [64, 8, 'rgba(190,230,255,0.55)'], [42, 4.5, 'rgba(240,250,255,0.8)']]) {
    ctx.beginPath();
    ctx.moveTo(x, y - wid / 2);
    ctx.quadraticCurveTo(x + dir * len * 0.6, y - wid * 0.2 - 8, x + dir * len, y - 16);
    ctx.quadraticCurveTo(x + dir * len * 0.6, y + wid * 0.4, x, y + wid / 2);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  }
  circle(ctx, x, y, 9, '#eaf7ff');
  circle(ctx, x - 2, y - 2, 4, '#ffffff');
}

function paintGearWall(ctx, changed, t) {
  // Exposed clockwork on the left wall; one gear changes size (difference).
  const bigR = changed('gear') ? 24 : 34;
  brassGear(ctx, 96, 210, bigR, 11, t * 0.3, '#d9a441', '#6e4f16');
  brassGear(ctx, 96, 292, 23, 9, -t * 0.45, '#c98d2e', '#5d4212');
  brassGear(ctx, 52, 140, 17, 8, -t * 0.6, '#e0b558', '#7c5518');
  brassGear(ctx, 150, 150, 13, 8, t * 0.8, '#c98d2e', '#5d4212');
  // Drive chain and weights.
  ctx.strokeStyle = 'rgba(220,190,140,0.75)';
  ctx.lineWidth = 3;
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(52, 140); ctx.lineTo(96, 210); ctx.lineTo(96, 292); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#9fb4c0'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(140, 292); ctx.lineTo(140, 348); ctx.stroke();
  fillRoundRect(ctx, 128, 348, 24, 38, 9, '#8a5f1d');
  ring(ctx, 140, 348, 6, '#c9a35f', 3);
  paperLantern(ctx, 66, 372, 16, '#e88ca0', '#b8546e', true);
}

function paintStarChart(ctx, changed) {
  // Pinned constellation chart (difference: an extra star appears).
  ctx.save();
  ctx.translate(478, 120);
  ctx.rotate(0.03);
  fillRoundRect(ctx, -52, -62, 104, 124, 4, '#e8dcc0');
  fillRoundRect(ctx, -46, -56, 92, 112, 3, '#22355e');
  starField(ctx, -42, -52, 84, 104, 30, 9401);
  const pts = [[-30, 34], [-16, 12], [-2, 20], [10, -2], [24, -22], [34, -40]];
  ctx.strokeStyle = 'rgba(255,226,160,0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.stroke();
  for (const [px, py] of pts) {
    glow(ctx, px, py, 12, 'rgba(255,226,160,0.5)');
    circle(ctx, px, py, 3.4, '#ffe9b0');
  }
  if (changed('chart')) {
    ctx.beginPath(); ctx.moveTo(10, -2); ctx.lineTo(-26, -34); ctx.stroke();
    glow(ctx, -26, -34, 13, 'rgba(255,226,160,0.55)');
    circle(ctx, -26, -34, 3.8, '#ffe9b0');
  }
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CYGNUS', 0, 52);
  circle(ctx, -46, -56, 4, '#c8433c');
  circle(ctx, 46, -56, 4, '#c8433c');
  ctx.restore();
}

function paintOwlPerch(ctx, changed) {
  // The observatory owl on its perch (difference: eyes open wide).
  const x = 548;
  const y = 222;
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(506, 262); ctx.quadraticCurveTo(548, 252, 590, 260); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(560, 256); ctx.quadraticCurveTo(574, 240, 586, 238); ctx.stroke();
  ctx.fillStyle = '#3f7a52';
  for (const [lx, ly, a] of [[584, 236, 0.6], [574, 244, -0.4], [518, 252, 2.6]]) {
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(a);
    ctx.beginPath(); ctx.ellipse(8, 0, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Body, belly scallops, wings and ear tufts.
  ctx.beginPath(); ctx.ellipse(x, y + 12, 24, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#7c5a3a'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y + 20, 15, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#d9bc8e'; ctx.fill();
  ctx.strokeStyle = 'rgba(124,90,58,0.7)'; ctx.lineWidth = 1.8;
  for (let row = 0; row < 3; row++) {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(x + i * 10, y + 10 + row * 11, 5.5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.beginPath(); ctx.ellipse(x - 22, y + 14, 9, 22, 0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#66482c'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 22, y + 14, 9, 22, -0.25, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x, y - 18, 21, '#8a6844');
  ctx.fillStyle = '#7c5a3a';
  ctx.beginPath(); ctx.moveTo(x - 18, y - 30); ctx.lineTo(x - 22, y - 46); ctx.lineTo(x - 6, y - 36); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 18, y - 30); ctx.lineTo(x + 22, y - 46); ctx.lineTo(x + 6, y - 36); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - 9, y - 18, 9.5, 10.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#e8d3ac'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 9, y - 18, 9.5, 10.5, 0, 0, Math.PI * 2); ctx.fill();
  if (changed('owl')) {
    circle(ctx, x - 9, y - 18, 5.6, '#f2b33d');
    circle(ctx, x + 9, y - 18, 5.6, '#f2b33d');
    circle(ctx, x - 9, y - 18, 2.8, '#1c1408');
    circle(ctx, x + 9, y - 18, 2.8, '#1c1408');
    circle(ctx, x - 10.5, y - 20, 1.2, '#ffffff');
    circle(ctx, x + 7.5, y - 20, 1.2, '#ffffff');
  } else {
    ctx.strokeStyle = '#3a2812'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x - 9, y - 20, 5.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 9, y - 20, 5.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  ctx.fillStyle = '#e08a2e';
  ctx.beginPath(); ctx.moveTo(x - 4, y - 10); ctx.lineTo(x + 4, y - 10); ctx.lineTo(x, y - 3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e08a2e'; ctx.lineWidth = 3;
  for (const dx of [-9, 9]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + 40); ctx.lineTo(x + dx, y + 48);
    ctx.moveTo(x + dx - 5, y + 50); ctx.lineTo(x + dx, y + 46); ctx.lineTo(x + dx + 5, y + 50);
    ctx.stroke();
  }
}

function paintTelescope(ctx) {
  // Brass telescope on a tripod, aimed through the arch at Saturn.
  ctx.save();
  ctx.translate(300, 356);
  ctx.rotate(-0.62);
  const tube = ctx.createLinearGradient(0, -16, 0, 16);
  tube.addColorStop(0, '#e8bc66');
  tube.addColorStop(0.5, '#c98d2e');
  tube.addColorStop(1, '#8a5f1d');
  fillRoundRect(ctx, -86, -15, 172, 30, 12, '#c98d2e');
  ctx.fillStyle = tube;
  ctx.fillRect(-86, -15, 172, 30);
  ctx.fillStyle = '#7c4a21';
  ctx.fillRect(-86, -17, 14, 34);
  ctx.fillRect(66, -18, 16, 36);
  ctx.fillRect(-30, -17, 10, 34);
  ctx.fillRect(24, -17, 10, 34);
  circle(ctx, 88, 0, 13, '#9fd8e8');
  ring(ctx, 88, 0, 13, '#5d3d24', 4);
  circle(ctx, 84, -4, 4, 'rgba(255,255,255,0.8)');
  fillRoundRect(ctx, -104, -6, 20, 12, 5, '#3c4a52');
  // Finder scope on top.
  fillRoundRect(ctx, -10, -30, 74, 11, 5, '#a8742a');
  circle(ctx, 66, -24.5, 5.5, '#9fd8e8');
  ctx.restore();
  // Mount and tripod legs.
  circle(ctx, 300, 356, 13, '#5d3d24');
  circle(ctx, 300, 356, 6, '#e9b558');
  ctx.strokeStyle = '#6e4a2c'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(300, 362); ctx.lineTo(248, 456); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(300, 362); ctx.lineTo(352, 456); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(300, 362); ctx.lineTo(300, 458); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(268, 420); ctx.lineTo(332, 420); ctx.stroke();
  // Step stool beside it.
  fillRoundRect(ctx, 372, 420, 52, 10, 3, '#7d5633');
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(378, 430, 8, 26);
  ctx.fillRect(410, 430, 8, 26);
  fillRoundRect(ctx, 384, 396, 40, 9, 3, '#8a5f36');
  ctx.fillRect(390, 405, 7, 16);
  ctx.fillRect(412, 405, 7, 16);
}

function paintPendulumClock(ctx, changed, t) {
  // Tall case clock; the pendulum bob changes shape (difference).
  const x = 238;
  fillRoundRect(ctx, x - 34, 262, 68, 196, 6, '#5d3d24');
  fillRoundRect(ctx, x - 28, 268, 56, 184, 4, '#6e4a2c');
  circle(ctx, x, 302, 25, '#8a5a30');
  circle(ctx, x, 302, 20.5, '#f6ead2');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 16, 302 + Math.sin(a) * 16, i % 3 === 0 ? 2.2 : 1.2, '#5d3d24');
  }
  ctx.strokeStyle = '#3a2812'; ctx.lineCap = 'round';
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.moveTo(x, 302); ctx.lineTo(x - 9, 293); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(x, 302); ctx.lineTo(x + 13, 310); ctx.stroke();
  circle(ctx, x, 302, 3, '#c8433c');
  // Glass door with the swinging pendulum.
  fillRoundRect(ctx, x - 20, 336, 40, 104, 16, 'rgba(170,210,230,0.16)');
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 20, 336, 40, 104);
  const swing = Math.sin(t * 1.5) * 0.16;
  ctx.save();
  ctx.translate(x, 340);
  ctx.rotate(swing);
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 54); ctx.stroke();
  if (changed('pendulum')) {
    ctx.fillStyle = '#e9b558';
    ctx.beginPath();
    ctx.moveTo(0, 44); ctx.lineTo(14, 62); ctx.lineTo(0, 82); ctx.lineTo(-14, 62);
    ctx.closePath(); ctx.fill();
    ring(ctx, 0, 63, 5, '#a8742a', 2);
  } else {
    circle(ctx, 0, 63, 15, '#e9b558');
    ring(ctx, 0, 63, 15, '#a8742a', 2.4);
    circle(ctx, -4, 58, 4, '#ffe9b0');
  }
  ctx.restore();
  // Weights either side of the pendulum.
  for (const dx of [-15, 15]) {
    ctx.strokeStyle = 'rgba(201,163,95,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + dx, 336); ctx.lineTo(x + dx, 392); ctx.stroke();
    fillRoundRect(ctx, x + dx - 5, 392, 10, 30, 5, '#8a5f1d');
  }
}

function paintDesk(ctx, changed) {
  // Astronomer's desk: candles, globe, mug, papers and an armillary sphere.
  woodPlanks(ctx, 96, 420, 408, 16, '#7d5633', '#573a1f', 16, 9501);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(108, 436, 14, 24);
  ctx.fillRect(478, 436, 14, 24);
  paintCandles(ctx, changed);
  paintGlobe(ctx, changed);
  paintArmillary(ctx);
  // Scattered star papers and a quill in an ink pot.
  ctx.save();
  ctx.translate(252, 414); ctx.rotate(-0.08);
  fillRoundRect(ctx, -30, -12, 60, 24, 2, '#e8dcc0');
  ctx.strokeStyle = 'rgba(90,90,140,0.7)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-24, -5 + i * 6); ctx.lineTo(16 - i * 6, -5 + i * 6); ctx.stroke();
  }
  circle(ctx, 20, 4, 4, '#7c5cbf');
  ctx.restore();
  fillRoundRect(ctx, 292, 402, 16, 18, 3, '#2c3550');
  ctx.strokeStyle = '#e8e4da'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(300, 404); ctx.quadraticCurveTo(312, 384, 326, 378); ctx.stroke();
  ctx.fillStyle = 'rgba(240,240,245,0.9)';
  ctx.beginPath();
  ctx.moveTo(300, 404); ctx.quadraticCurveTo(306, 382, 328, 376); ctx.quadraticCurveTo(318, 394, 304, 406);
  ctx.closePath(); ctx.fill();
  // Mug (difference: crimson becomes teal).
  const mug = changed('mug') ? '#2e9d8f' : '#c8433c';
  fillRoundRect(ctx, 306, 416, 24, 22, 4, mug);
  ctx.strokeStyle = mug; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(334, 427, 8, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#4c2c14';
  ctx.beginPath(); ctx.ellipse(318, 418, 11, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff4d6';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', 318, 433);
  ctx.strokeStyle = 'rgba(240,240,245,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(312, 410); ctx.quadraticCurveTo(308, 400, 313, 392); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(322, 410); ctx.quadraticCurveTo(318, 400, 323, 392); ctx.stroke();
}

function paintCandles(ctx, changed) {
  // Three candles in a brass holder; the middle one goes out (difference).
  ctx.fillStyle = '#8a5f1d';
  ctx.beginPath(); ctx.ellipse(150, 420, 42, 7, 0, 0, Math.PI * 2); ctx.fill();
  const candle = (x, h, lit) => {
    fillRoundRect(ctx, x - 7, 420 - h, 14, h, 4, '#f2ead8');
    ctx.fillStyle = 'rgba(190,170,140,0.6)';
    ctx.fillRect(x + 2, 420 - h, 5, h);
    ctx.fillStyle = '#f2ead8';
    ctx.beginPath(); ctx.ellipse(x, 420 - h, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
    if (lit) {
      glow(ctx, x, 414 - h, 34, 'rgba(255,190,90,0.4)');
      ctx.fillStyle = '#ffb84e';
      ctx.beginPath();
      ctx.moveTo(x, 398 - h);
      ctx.quadraticCurveTo(x + 6, 410 - h, x, 416 - h);
      ctx.quadraticCurveTo(x - 6, 410 - h, x, 398 - h);
      ctx.fill();
      ctx.fillStyle = '#fff0c0';
      ctx.beginPath();
      ctx.moveTo(x, 406 - h);
      ctx.quadraticCurveTo(x + 3, 412 - h, x, 416 - h);
      ctx.quadraticCurveTo(x - 3, 412 - h, x, 406 - h);
      ctx.fill();
    } else {
      ctx.strokeStyle = 'rgba(200,205,215,0.75)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 418 - h);
      ctx.quadraticCurveTo(x + 6, 406 - h, x - 2, 396 - h);
      ctx.stroke();
    }
    ctx.strokeStyle = '#3a2812'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x, 420 - h); ctx.lineTo(x, 415 - h); ctx.stroke();
  };
  candle(126, 40, true);
  candle(150, 54, !changed('candle'));
  candle(174, 34, true);
}

function paintGlobe(ctx, changed) {
  // Desk globe (difference: it has turned to a different ocean).
  const x = 404;
  const y = 386;
  ctx.strokeStyle = '#8a5f1d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, 420); ctx.lineTo(x, 406); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, 422, 24, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#6e4a2c'; ctx.fill();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.41);
  const g = ctx.createRadialGradient(-10, -12, 6, 0, 0, 34);
  g.addColorStop(0, '#7fc4de');
  g.addColorStop(1, '#2e6f9e');
  circle(ctx, 0, 0, 32, '#3a86b8');
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = g; ctx.fillRect(-33, -33, 66, 66);
  ctx.fillStyle = '#5da464';
  if (changed('globe')) {
    ctx.beginPath(); ctx.ellipse(-14, -8, 15, 11, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, 14, 12, 9, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(18, -16, 8, 6, 0.2, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.ellipse(8, -12, 16, 12, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-16, 12, 11, 14, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-4, 24, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.4;
  for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) {
    ctx.beginPath(); ctx.ellipse(0, 0, Math.max(2, 32 * Math.sqrt(1 - f * f)), 32, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-32, f * 44); ctx.lineTo(32, f * 44); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(0, 0, 36, Math.PI * 0.62, Math.PI * 1.72); ctx.stroke();
  ctx.restore();
}

function paintArmillary(ctx) {
  const x = 472;
  const y = 388;
  ctx.strokeStyle = '#8a5f1d'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, 420); ctx.lineTo(x, 406); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, 422, 20, 5.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#6e4a2c'; ctx.fill();
  ring(ctx, x, y, 24, '#d9a441', 3);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.6);
  ctx.strokeStyle = '#c98d2e'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.ellipse(0, 0, 24, 9, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.rotate(1.15);
  ctx.beginPath(); ctx.ellipse(0, 0, 24, 9, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  circle(ctx, x, y, 6, '#e9b558');
  ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x - 20, y + 20); ctx.lineTo(x + 20, y - 20); ctx.stroke();
}

function paintBookShelf(ctx, changed) {
  // Shelf of astronomy tomes (difference: one book is missing).
  ctx.fillStyle = '#6e4a2c';
  ctx.fillRect(440, 356, 140, 9);
  ctx.fillStyle = '#573a1f';
  ctx.fillRect(440, 365, 140, 3);
  const books = [
    { x: 448, w: 17, h: 52, c: '#a33b4e' },
    { x: 467, w: 14, h: 46, c: '#2e6f8e' },
    { x: 483, w: 18, h: 56, c: '#7c5cbf' },
    { x: 503, w: 15, h: 48, c: '#2e7d6b', key: 'book' },
    { x: 520, w: 17, h: 54, c: '#d99a2b' },
    { x: 539, w: 14, h: 44, c: '#b8433c' },
  ];
  for (const b of books) {
    if (b.key && changed('book')) continue;
    fillRoundRect(ctx, b.x, 356 - b.h, b.w, b.h, 2, b.c);
    ctx.fillStyle = 'rgba(255,226,160,0.85)';
    ctx.fillRect(b.x + 2.5, 356 - b.h + 7, b.w - 5, 3);
    ctx.fillRect(b.x + 2.5, 356 - 12, b.w - 5, 3);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(b.x + b.w - 4, 356 - b.h, 4, b.h);
  }
  // Leaning book and a small hourglass at the end.
  ctx.save();
  ctx.translate(566, 356); ctx.rotate(0.22);
  fillRoundRect(ctx, -7, -46, 14, 46, 2, '#3f9d8f');
  ctx.fillStyle = 'rgba(255,226,160,0.85)';
  ctx.fillRect(-4.5, -39, 9, 3);
  ctx.restore();
  paperLantern(ctx, 452, 300, 14, '#7fc8bc', '#3f8f7f', true);
}
