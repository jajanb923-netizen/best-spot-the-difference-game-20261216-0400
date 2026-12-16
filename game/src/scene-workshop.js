// scene-workshop.js — Scene 1: the midnight toy workshop (8 differences).
// paint(ctx, changed) draws one 600x500 panel; changed(id) is true only on
// the right-hand panel, where that one detail differs from the left.

import { gradientRect, fillRoundRect, circle, ring, glow, starField, woodPlanks, paperLantern, brassGear, buntingString, seededRandom } from './paint-kit.js';

export const workshopScene = {
  id: 'workshop',
  title: 'The Midnight Toy Workshop',
  subtitle: 'Warm lamps, half-mended toys, one sleepy cat.',
  timeLimit: 150,
  differences: [
    { id: 'moon', x: 128, y: 92, r: 34, label: 'the moon changed shape' },
    { id: 'clock', x: 322, y: 74, r: 32, label: 'the wall clock tells another time' },
    { id: 'antenna', x: 516, y: 82, r: 26, label: 'the robot lost its antenna light' },
    { id: 'bow', x: 428, y: 234, r: 26, label: 'the teddy swapped its bow' },
    { id: 'bunting', x: 360, y: 62, r: 28, label: 'one bunting flag changed colour' },
    { id: 'wagon', x: 380, y: 354, r: 34, label: 'the toy train wagon was repainted' },
    { id: 'cat', x: 128, y: 446, r: 34, label: 'the cat grew extra stripes' },
    { id: 'potion', x: 62, y: 262, r: 26, label: 'a potion bottle changed colour' },
  ],
  paint(ctx, changed, t) {
    paintWorkshopRoom(ctx, changed, t);
  },
};

function paintWorkshopRoom(ctx, changed, t) {
  // Wall with faint star wallpaper, wainscot and plank floor.
  gradientRect(ctx, 0, 0, 600, 500, '#274b5c', '#17303e');
  const rand = seededRandom(7101);
  ctx.fillStyle = 'rgba(255,230,170,0.13)';
  for (let i = 0; i < 90; i++) {
    const x = rand() * 600;
    const y = rand() * 360;
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(0, 356, 600, 10);
  woodPlanks(ctx, 0, 366, 600, 62, '#6e4a2c', '#4c3018', 21, 7102);
  woodPlanks(ctx, 0, 428, 600, 72, '#7d5633', '#573a1f', 24, 7103);

  paintArchedWindow(ctx, changed);
  paintWallDecor(ctx, t);
  paintBuntingAndLanterns(ctx, changed);
  paintWallClock(ctx, changed);
  paintRocketPoster(ctx);
  paintPotionShelf(ctx, changed);
  paintToyShelves(ctx, changed, t);
  paintWorkbench(ctx, changed, t);
  paintSleepingCat(ctx, changed);
  paintRugAndBlocks(ctx);
}

function paintArchedWindow(ctx, changed) {
  // Arched window, night sky, rooftops and the moon (difference: crescent).
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(52, 300);
  ctx.lineTo(52, 120);
  ctx.arc(140, 120, 88, Math.PI, 0);
  ctx.lineTo(228, 300);
  ctx.closePath();
  ctx.clip();
  gradientRect(ctx, 40, 20, 200, 290, '#101c44', '#2c3a72');
  starField(ctx, 48, 30, 184, 200, 46, 7201);
  glow(ctx, 128, 92, 74, 'rgba(255,240,200,0.25)');
  circle(ctx, 128, 92, 27, '#f7e8bd');
  circle(ctx, 118, 84, 5, '#e8d49e');
  circle(ctx, 140, 104, 4, '#e8d49e');
  if (changed('moon')) circle(ctx, 144, 82, 24, '#16224e');
  // Distant rooftops with lit windows.
  ctx.fillStyle = '#1b2447';
  ctx.beginPath();
  ctx.moveTo(40, 300); ctx.lineTo(40, 252); ctx.lineTo(84, 226); ctx.lineTo(128, 252);
  ctx.lineTo(160, 236); ctx.lineTo(196, 254); ctx.lineTo(240, 240); ctx.lineTo(240, 300);
  ctx.closePath(); ctx.fill();
  const rand = seededRandom(7202);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = rand() > 0.35 ? 'rgba(255,205,110,0.95)' : 'rgba(120,140,190,0.5)';
    ctx.fillRect(52 + rand() * 168, 252 + rand() * 38, 6, 8);
  }
  ctx.restore();
  // Frame, mullions, sill and curtains.
  ctx.strokeStyle = '#8a5a30';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(52, 300); ctx.lineTo(52, 120); ctx.arc(140, 120, 88, Math.PI, 0); ctx.lineTo(228, 300);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(140, 34); ctx.lineTo(140, 300);
  ctx.moveTo(52, 176); ctx.lineTo(228, 176);
  ctx.stroke();
  ctx.fillStyle = '#7d4f28';
  ctx.fillRect(38, 298, 204, 12);
  for (const side of [0, 1]) {
    const x = side ? 196 : 44;
    ctx.fillStyle = side ? '#a33b4e' : '#b24355';
    ctx.beginPath();
    ctx.moveTo(x, 44);
    ctx.quadraticCurveTo(x + (side ? 34 : 6), 150, x + (side ? 26 : 14), 268);
    ctx.quadraticCurveTo(x + (side ? 4 : 36), 280, x + (side ? -2 : 42), 250);
    ctx.quadraticCurveTo(x + (side ? 8 : 30), 140, x + (side ? 30 : 10), 40);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,20,35,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + 8 + i * 9, 56);
      ctx.quadraticCurveTo(x + 12 + i * 8, 160, x + 14 + i * 7, 252);
      ctx.stroke();
    }
    circle(ctx, x + (side ? 12 : 28), 196, 6, '#e9b558');
  }
  // Plant pot on the sill.
  ctx.fillStyle = '#b85c38';
  ctx.beginPath();
  ctx.moveTo(168, 298); ctx.lineTo(196, 298); ctx.lineTo(190, 274); ctx.lineTo(174, 274);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3f8f5f';
  ctx.lineWidth = 3;
  for (const dx of [-12, -4, 4, 12]) {
    ctx.beginPath();
    ctx.moveTo(182, 276);
    ctx.quadraticCurveTo(182 + dx, 258, 182 + dx * 1.7, 248 + Math.abs(dx));
    ctx.stroke();
    circle(ctx, 182 + dx * 1.7, 248 + Math.abs(dx), 5, '#4fae72');
  }
}

function paintWallDecor(ctx, t) {
  // String lights sagging across the back wall, each bulb a warm dot.
  const bulbColors = ['#ffd166', '#ff8fab', '#7fe0c3', '#9fd8ff'];
  for (const [x1, y1, x2, y2, sag] of [[16, 150, 330, 118, 40], [330, 118, 588, 142, 36]]) {
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + sag;
    ctx.strokeStyle = 'rgba(20,16,24,0.7)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    for (let i = 0; i < 11; i++) {
      const tt = (i + 0.5) / 11;
      const a = (1 - tt) * (1 - tt);
      const b = 2 * (1 - tt) * tt;
      const c = tt * tt;
      const x = a * x1 + b * mx + c * x2;
      const y = a * y1 + b * my + c * y2;
      const twinkle = 0.75 + Math.sin(t * 2.4 + i * 1.7 + x1) * 0.25;
      glow(ctx, x, y + 7, 17 * twinkle, 'rgba(255,205,120,0.35)');
      circle(ctx, x, y + 7, 4.2, bulbColors[i % bulbColors.length]);
      ctx.fillStyle = '#3c2c1c';
      ctx.fillRect(x - 2, y, 4, 5);
    }
  }
  // Framed pictures: a sailboat sketch and a gear blueprint.
  const frame = (x, y, w, h, draw) => {
    fillRoundRect(ctx, x, y, w, h, 4, '#8a5a30');
    fillRoundRect(ctx, x + 5, y + 5, w - 10, h - 10, 3, '#e8dcc0');
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    draw();
    ctx.restore();
  };
  frame(238, 222, 58, 70, () => {
    gradientRect(ctx, -24, -30, 48, 60, '#bfe0ea', '#e8f2e2');
    ctx.fillStyle = '#2e6f8e';
    ctx.fillRect(-24, 12, 48, 18);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(16, 8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-3, -18); ctx.lineTo(-15, 8); ctx.lineTo(-3, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7c4a21';
    ctx.beginPath(); ctx.moveTo(-18, 10); ctx.lineTo(18, 10); ctx.lineTo(11, 20); ctx.lineTo(-11, 20); ctx.closePath(); ctx.fill();
    circle(ctx, 15, -20, 6, '#f2c14e');
  });
  frame(306, 232, 44, 56, () => {
    gradientRect(ctx, -17, -23, 34, 46, '#2e4a72', '#22355e');
    brassGear(ctx, 0, -4, 13, 9, 0.4, '#e9d9ae', '#2e4a72');
    ctx.strokeStyle = 'rgba(180,220,255,0.8)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-13, 16); ctx.lineTo(13, 16); ctx.moveTo(-13, 21); ctx.lineTo(6, 21); ctx.stroke();
  });
  // Hanging plant trailing from the top-right corner.
  ctx.strokeStyle = 'rgba(40,26,16,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(560, 0); ctx.lineTo(548, 34); ctx.moveTo(560, 0); ctx.lineTo(572, 34); ctx.stroke();
  ctx.fillStyle = '#b85c38';
  ctx.beginPath();
  ctx.moveTo(540, 34); ctx.lineTo(580, 34); ctx.lineTo(572, 58); ctx.lineTo(548, 58);
  ctx.closePath(); ctx.fill();
  const rand = seededRandom(7151);
  ctx.strokeStyle = '#3f8f5f';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 7; i++) {
    const x = 544 + rand() * 32;
    const len = 26 + rand() * 44;
    ctx.beginPath();
    ctx.moveTo(x, 40);
    ctx.quadraticCurveTo(x + rand() * 14 - 7, 40 + len * 0.6, x + rand() * 18 - 9, 40 + len);
    ctx.stroke();
    circle(ctx, x + rand() * 12 - 6, 44 + len * 0.7, 4.6, '#4fae72');
    circle(ctx, x + rand() * 10 - 5, 42 + len, 4, '#3f8f5f');
  }
  // Wall-mounted spare gears and a coiled rope by the bench.
  brassGear(ctx, 214, 330, 15, 9, t * 0.2, '#c98d2e', '#4a3410');
  brassGear(ctx, 244, 344, 10, 8, -t * 0.3, '#d9a441', '#4a3410');
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 4;
  for (const r of [15, 10, 5.5]) {
    ctx.beginPath(); ctx.ellipse(560, 342, r, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

function paintBuntingAndLanterns(ctx, changed) {
  // Bunting across the top; one flag changes colour (difference).
  const colors = ['#e4572e', '#f2b33d', '#3f9d8f', '#7c5cbf', '#e4572e', '#f2b33d', '#3f9d8f'];
  if (changed('bunting')) colors[3] = '#e4572e';
  buntingString(ctx, 236, 34, 452, 26, 34, colors, 7);
  paperLantern(ctx, 262, 96, 17, '#e88ca0', '#b8546e', true);
  paperLantern(ctx, 566, 66, 15, '#f2b33d', '#c07f1d', true);
  paperLantern(ctx, 34, 52, 13, '#7fc8bc', '#3f8f7f', true);
}

function paintWallClock(ctx, changed) {
  // Cuckoo-style wall clock; the hands move (difference).
  circle(ctx, 322, 74, 31, '#8a5a30');
  circle(ctx, 322, 74, 26, '#f6ead2');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 322 + Math.cos(a) * 21, 74 + Math.sin(a) * 21, i % 3 === 0 ? 2.6 : 1.4, '#5d3d24');
  }
  const hourA = changed('clock') ? -0.5 : -2.2;
  const minA = changed('clock') ? 2.4 : 0.9;
  ctx.strokeStyle = '#3a2812';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(322, 74); ctx.lineTo(322 + Math.cos(hourA) * 14, 74 + Math.sin(hourA) * 14); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(322, 74); ctx.lineTo(322 + Math.cos(minA) * 20, 74 + Math.sin(minA) * 20); ctx.stroke();
  circle(ctx, 322, 74, 3.4, '#c8433c');
  ctx.strokeStyle = '#8a5a30';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(322, 105); ctx.lineTo(322, 126); ctx.stroke();
  circle(ctx, 322, 132, 7, '#e9b558');
  ring(ctx, 322, 132, 7, '#a8742a', 2);
}

function paintRocketPoster(ctx) {
  fillRoundRect(ctx, 252, 118, 62, 84, 4, '#e8dcc0');
  fillRoundRect(ctx, 257, 123, 52, 74, 3, '#22355e');
  starField(ctx, 260, 126, 46, 60, 12, 7301);
  ctx.save();
  ctx.translate(283, 158);
  ctx.rotate(0.5);
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(0, -26); ctx.quadraticCurveTo(11, -8, 10, 14); ctx.lineTo(-10, 14); ctx.quadraticCurveTo(-11, -8, 0, -26);
  ctx.fill();
  circle(ctx, 0, -6, 5.5, '#57b6c9');
  ctx.fillStyle = '#c8433c';
  ctx.beginPath(); ctx.moveTo(-10, 6); ctx.lineTo(-19, 20); ctx.lineTo(-9, 17); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(10, 6); ctx.lineTo(19, 20); ctx.lineTo(9, 17); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2b33d';
  ctx.beginPath(); ctx.moveTo(-5, 15); ctx.lineTo(0, 30); ctx.lineTo(5, 15); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#5d3d24';
  ctx.font = 'bold 9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TO THE MOON', 283, 194);
}

function paintPotionShelf(ctx, changed) {
  // Little shelf of glowing bottles; one changes colour (difference).
  ctx.fillStyle = '#6e4a2c';
  ctx.fillRect(18, 288, 96, 8);
  ctx.fillRect(26, 296, 8, 16);
  ctx.fillRect(98, 296, 8, 16);
  const bottles = [
    { x: 34, h: 34, c: '#57b6c9' },
    { x: 62, h: 44, c: changed('potion') ? '#e4572e' : '#7c5cbf' },
    { x: 90, h: 30, c: '#3f9d8f' },
  ];
  for (const b of bottles) {
    glow(ctx, b.x, 288 - b.h / 2, 26, 'rgba(150,220,255,0.14)');
    fillRoundRect(ctx, b.x - 10, 288 - b.h, 20, b.h, 7, 'rgba(210,235,245,0.35)');
    fillRoundRect(ctx, b.x - 8, 288 - b.h * 0.62, 16, b.h * 0.58, 6, b.c);
    ctx.fillStyle = '#c9a35f';
    ctx.fillRect(b.x - 4, 288 - b.h - 7, 8, 8);
    circle(ctx, b.x - 3, 288 - b.h * 0.4, 2.4, 'rgba(255,255,255,0.75)');
    circle(ctx, b.x + 3, 288 - b.h * 0.22, 1.7, 'rgba(255,255,255,0.6)');
  }
  // Stack of story books beside the bottles.
  const bookColors = ['#a33b4e', '#2e6f8e', '#d99a2b'];
  bookColors.forEach((c, i) => {
    fillRoundRect(ctx, 122, 288 - 12 - i * 13, 46 - i * 5, 12, 2, c);
    ctx.fillStyle = 'rgba(255,244,214,0.85)';
    ctx.fillRect(126, 288 - 9 - i * 13, 30 - i * 5, 3);
  });
}

function paintToyShelves(ctx, changed, t) {
  // Two long shelves on the right wall, crowded with toys.
  for (const shelfY of [168, 262]) {
    ctx.fillStyle = '#6e4a2c';
    ctx.fillRect(356, shelfY, 232, 9);
    ctx.fillStyle = '#573a1f';
    ctx.fillRect(356, shelfY + 9, 232, 3);
    for (const bx of [372, 556]) {
      ctx.beginPath();
      ctx.moveTo(bx, shelfY + 12); ctx.lineTo(bx + 16, shelfY + 12); ctx.lineTo(bx, shelfY + 30);
      ctx.closePath(); ctx.fill();
    }
  }
  paintRobotToy(ctx, changed, t);
  paintRocketToy(ctx);
  paintJarOfMarbles(ctx);
  paintTeddyBear(ctx, changed);
  paintWoodenHorse(ctx);
  paintStackedRings(ctx);
  paintToyDrum(ctx);
}

function paintRobotToy(ctx, changed, t) {
  const x = 516;
  const y = 168;
  // Antenna with a glowing tip (difference: tip light gone).
  ctx.strokeStyle = '#9fb4c0';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - 62); ctx.lineTo(x, y - 84); ctx.stroke();
  if (changed('antenna')) {
    circle(ctx, x, y - 88, 6, '#5a6b74');
  } else {
    glow(ctx, x, y - 88, 20, 'rgba(255,120,110,0.4)');
    circle(ctx, x, y - 88, 6.5, '#ff6b5e');
    circle(ctx, x - 2, y - 90, 2.2, '#ffd9d4');
  }
  fillRoundRect(ctx, x - 24, y - 62, 48, 40, 8, '#7fa6b8');
  fillRoundRect(ctx, x - 24, y - 62, 48, 12, 6, '#9dc2d4');
  circle(ctx, x - 11, y - 42, 6, '#17303e');
  circle(ctx, x + 11, y - 42, 6, '#17303e');
  circle(ctx, x - 9, y - 44, 2, '#bfe9ff');
  circle(ctx, x + 13, y - 44, 2, '#bfe9ff');
  ctx.fillStyle = '#17303e';
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 12 + i * 7, y - 31, 4, 6);
  fillRoundRect(ctx, x - 20, y - 22, 40, 22, 5, '#5d8a9e');
  circle(ctx, x - 10, y - 11, 4, '#e4572e');
  circle(ctx, x + 2, y - 11, 4, '#f2b33d');
  circle(ctx, x + 13, y - 11, 4, '#3f9d8f');
  ctx.strokeStyle = '#7fa6b8';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const wave = Math.sin(t * 1.6) * 3;
  ctx.beginPath(); ctx.moveTo(x - 20, y - 16); ctx.lineTo(x - 34, y - 4 + wave); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 20, y - 16); ctx.lineTo(x + 34, y - 26 - wave); ctx.stroke();
  circle(ctx, x - 35, y - 3 + wave, 5, '#c9d8df');
  circle(ctx, x + 35, y - 27 - wave, 5, '#c9d8df');
}

function paintRocketToy(ctx) {
  ctx.save();
  ctx.translate(392, 132);
  ctx.rotate(-0.12);
  ctx.fillStyle = '#d8d2c4';
  ctx.beginPath();
  ctx.moveTo(0, -38); ctx.quadraticCurveTo(15, -14, 13, 22); ctx.lineTo(-13, 22); ctx.quadraticCurveTo(-15, -14, 0, -38);
  ctx.fill();
  circle(ctx, 0, -12, 7, '#57b6c9');
  ring(ctx, 0, -12, 7, '#8a5a30', 2.5);
  ctx.fillStyle = '#c8433c';
  ctx.beginPath(); ctx.moveTo(-13, 8); ctx.lineTo(-25, 30); ctx.lineTo(-12, 26); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(13, 8); ctx.lineTo(25, 30); ctx.lineTo(12, 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2b33d';
  ctx.fillRect(-13, 22, 26, 6);
  ctx.restore();
}

function paintJarOfMarbles(ctx) {
  fillRoundRect(ctx, 436, 112, 42, 56, 9, 'rgba(205,232,242,0.4)');
  const rand = seededRandom(7401);
  const cols = ['#e4572e', '#f2b33d', '#3f9d8f', '#7c5cbf', '#57b6c9', '#e88ca0'];
  for (let i = 0; i < 22; i++) {
    circle(ctx, 443 + rand() * 28, 126 + rand() * 36, 4.6, cols[i % cols.length]);
  }
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(434, 104, 46, 9);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(442, 118, 5, 40);
}

function paintTeddyBear(ctx, changed) {
  const x = 428;
  const y = 262;
  circle(ctx, x - 17, y - 58, 11, '#a9743f');
  circle(ctx, x + 17, y - 58, 11, '#a9743f');
  circle(ctx, x - 17, y - 58, 5.5, '#d9a86c');
  circle(ctx, x + 17, y - 58, 5.5, '#d9a86c');
  ctx.beginPath(); ctx.ellipse(x, y - 20, 24, 26, 0, 0, Math.PI * 2); ctx.fillStyle = '#b57f47'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 16, 14, 17, 0, 0, Math.PI * 2); ctx.fillStyle = '#e3bc85'; ctx.fill();
  circle(ctx, x, y - 48, 20, '#b57f47');
  ctx.beginPath(); ctx.ellipse(x, y - 40, 10, 7.5, 0, 0, Math.PI * 2); ctx.fillStyle = '#e3bc85'; ctx.fill();
  circle(ctx, x - 7, y - 52, 2.8, '#2c1e10');
  circle(ctx, x + 7, y - 52, 2.8, '#2c1e10');
  ctx.beginPath(); ctx.ellipse(x, y - 44, 4, 3, 0, 0, Math.PI * 2); ctx.fillStyle = '#5d3d24'; ctx.fill();
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(x, y - 41); ctx.quadraticCurveTo(x, y - 36, x - 5, y - 35); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 41); ctx.quadraticCurveTo(x, y - 36, x + 5, y - 35); ctx.stroke();
  // Bow tie (difference: crimson becomes teal).
  const bow = changed('bow') ? '#2e9d8f' : '#c8433c';
  ctx.fillStyle = bow;
  ctx.beginPath(); ctx.moveTo(x, y - 28); ctx.lineTo(x - 15, y - 36); ctx.lineTo(x - 15, y - 20); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y - 28); ctx.lineTo(x + 15, y - 36); ctx.lineTo(x + 15, y - 20); ctx.closePath(); ctx.fill();
  circle(ctx, x, y - 28, 4.5, bow);
  ctx.strokeStyle = '#a9743f'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 20, y - 30); ctx.lineTo(x - 32, y - 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 20, y - 30); ctx.lineTo(x + 32, y - 12); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - 16, y - 2, 12, 7, -0.4, 0, Math.PI * 2); ctx.fillStyle = '#a9743f'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 16, y - 2, 12, 7, 0.4, 0, Math.PI * 2); ctx.fill();
}

function paintWoodenHorse(ctx) {
  const x = 520;
  const y = 262;
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - 4, 34, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.fillStyle = '#c98d4e';
  ctx.beginPath(); ctx.ellipse(x, y - 34, 30, 15, -0.06, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(x + 26, y - 48); ctx.rotate(0.5);
  fillRoundRect(ctx, -8, -22, 17, 34, 7, '#c98d4e');
  ctx.restore();
  circle(ctx, x + 38, y - 62, 10, '#c98d4e');
  ctx.fillStyle = '#8a5a30';
  ctx.beginPath(); ctx.moveTo(x + 30, y - 70); ctx.lineTo(x + 36, y - 82); ctx.lineTo(x + 40, y - 68); ctx.closePath(); ctx.fill();
  circle(ctx, x + 41, y - 64, 2.2, '#2c1e10');
  ctx.strokeStyle = '#7c4a21'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x + 28, y - 66); ctx.quadraticCurveTo(x + 16, y - 50, x + 20, y - 34); ctx.stroke();
  ctx.strokeStyle = '#b57f47'; ctx.lineWidth = 6;
  for (const dx of [-20, -8, 12, 22]) {
    ctx.beginPath(); ctx.moveTo(x + dx, y - 24); ctx.lineTo(x + dx + (dx < 0 ? -5 : 5), y - 6); ctx.stroke();
  }
  fillRoundRect(ctx, x - 12, y - 50, 26, 13, 4, '#a33b4e');
  ctx.strokeStyle = '#7c4a21'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 29, y - 40); ctx.quadraticCurveTo(x - 42, y - 28, x - 38, y - 12); ctx.stroke();
}

function paintStackedRings(ctx) {
  const x = 566;
  const cols = ['#e4572e', '#f2b33d', '#3f9d8f', '#57b6c9'];
  cols.forEach((c, i) => {
    ctx.beginPath();
    ctx.ellipse(x, 256 - i * 13, 20 - i * 3.4, 7.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
  });
  circle(ctx, x, 196, 7, '#c8433c');
}

function paintToyDrum(ctx) {
  const x = 372;
  ctx.fillStyle = '#c8433c';
  ctx.fillRect(x - 20, 228, 40, 30);
  ctx.beginPath(); ctx.ellipse(x, 228, 20, 6, 0, 0, Math.PI * 2); ctx.fillStyle = '#f6ead2'; ctx.fill();
  ctx.strokeStyle = '#f2b33d'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 4; i++) {
    const px = x - 20 + i * 10;
    ctx.moveTo(px, 232); ctx.lineTo(px + 5, 254); ctx.lineTo(px + 10, 232);
  }
  ctx.stroke();
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, 206); ctx.lineTo(x - 8, 224); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, 206); ctx.lineTo(x + 8, 224); ctx.stroke();
  circle(ctx, x - 27, 205, 4, '#e4572e');
  circle(ctx, x + 27, 205, 4, '#e4572e');
}

function paintWorkbench(ctx, changed, t) {
  // Bench top, legs, drawers with brass pulls.
  woodPlanks(ctx, 196, 372, 372, 18, '#8a5f36', '#5d3d24', 18, 7501);
  ctx.fillStyle = '#6e4a2c';
  ctx.fillRect(206, 390, 356, 66);
  for (let i = 0; i < 3; i++) {
    fillRoundRect(ctx, 218 + i * 116, 398, 104, 24, 3, '#7d5633');
    fillRoundRect(ctx, 218 + i * 116, 428, 104, 22, 3, '#75502e');
    circle(ctx, 270 + i * 116, 410, 4, '#e9b558');
    circle(ctx, 270 + i * 116, 439, 4, '#e9b558');
  }
  ctx.fillStyle = '#573a1f';
  ctx.fillRect(200, 456, 14, 30);
  ctx.fillRect(550, 456, 14, 30);
  // Garland of paper stars pinned along the bench front, drawer labels.
  ctx.strokeStyle = 'rgba(60,35,20,0.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(210, 394);
  ctx.quadraticCurveTo(382, 422, 554, 394);
  ctx.stroke();
  const starCols = ['#ffd166', '#ff8fab', '#7fe0c3', '#9fd8ff', '#f2b33d'];
  for (let i = 0; i < 9; i++) {
    const tt = (i + 0.5) / 9;
    const x = 210 + tt * 344;
    const y = 394 + Math.sin(tt * Math.PI) * 17 + 8;
    ctx.fillStyle = starCols[i % starCols.length];
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const r = k % 2 === 0 ? 8.5 : 3.8;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(246,234,210,0.9)';
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('GEARS', 270, 446);
  ctx.fillText('SPRINGS', 386, 446);
  ctx.fillText('BUTTONS', 502, 446);
  paintDeskLamp(ctx);
  paintToyTrain(ctx, changed);
  brassGear(ctx, 486, 344, 21, 9, t * 0.25, '#d9a441', '#8a5f1d');
  brassGear(ctx, 522, 356, 14, 8, -t * 0.4, '#c98d2e', '#7c5518');
  paintToolCup(ctx);
  paintOpenBlueprint(ctx);
}

function paintDeskLamp(ctx) {
  glow(ctx, 252, 322, 92, 'rgba(255,196,96,0.28)');
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(226, 372); ctx.lineTo(240, 322); ctx.lineTo(268, 306); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(226, 374, 20, 6, 0, 0, Math.PI * 2); ctx.fillStyle = '#3c4a52'; ctx.fill();
  ctx.save();
  ctx.translate(272, 308); ctx.rotate(0.7);
  ctx.fillStyle = '#2e7d6b';
  ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(16, 12); ctx.lineTo(8, -16); ctx.lineTo(-8, -16); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 12, 16, 5, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffe2a0'; ctx.fill();
  ctx.restore();
  circle(ctx, 240, 322, 5, '#e9b558');
}

function paintToyTrain(ctx, changed) {
  const y = 372;
  // Engine.
  fillRoundRect(ctx, 292, y - 30, 52, 24, 5, '#2e7d6b');
  fillRoundRect(ctx, 326, y - 52, 24, 28, 4, '#256a5a');
  fillRoundRect(ctx, 330, y - 46, 15, 14, 2, '#bfe9ff');
  ctx.fillStyle = '#3c4a52';
  ctx.fillRect(298, y - 46, 9, 18);
  ctx.fillRect(294, y - 50, 17, 6);
  circle(ctx, 316, y - 38, 7, '#e9b558');
  ctx.fillStyle = 'rgba(240,244,248,0.75)';
  circle(ctx, 300, y - 60, 6, 'rgba(240,244,248,0.7)');
  circle(ctx, 292, y - 72, 8, 'rgba(240,244,248,0.5)');
  circle(ctx, 282, y - 86, 10, 'rgba(240,244,248,0.35)');
  // Wagon (difference: repainted from crimson to royal blue).
  const wagon = changed('wagon') ? '#3a5fb8' : '#b8433c';
  fillRoundRect(ctx, 356, y - 34, 48, 28, 4, wagon);
  ctx.fillStyle = 'rgba(255,244,214,0.9)';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', 380, y - 15);
  // Logs in the wagon.
  ctx.fillStyle = '#8a5a30';
  circle(ctx, 366, y - 38, 7, '#a9743f');
  circle(ctx, 380, y - 42, 7, '#b57f47');
  circle(ctx, 394, y - 38, 7, '#a9743f');
  circle(ctx, 366, y - 38, 3, '#e3bc85');
  circle(ctx, 380, y - 42, 3, '#e3bc85');
  circle(ctx, 394, y - 38, 3, '#e3bc85');
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(344, y - 14); ctx.lineTo(356, y - 14); ctx.stroke();
  for (const wx of [304, 332, 366, 392]) {
    circle(ctx, wx, y - 4, 8, '#3c4a52');
    circle(ctx, wx, y - 4, 3.4, '#c9d8df');
  }
}

function paintToolCup(ctx) {
  fillRoundRect(ctx, 430, 336, 30, 36, 4, '#7c5cbf');
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(438, 338); ctx.lineTo(430, 308); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(448, 338); ctx.lineTo(450, 304); ctx.stroke();
  ctx.strokeStyle = '#9fb4c0';
  ctx.beginPath(); ctx.moveTo(454, 338); ctx.lineTo(464, 312); ctx.stroke();
  circle(ctx, 429, 306, 5, '#e4572e');
  circle(ctx, 450, 302, 5, '#f2b33d');
  ctx.fillStyle = 'rgba(255,244,214,0.9)';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✿', 445, 360);
}

function paintOpenBlueprint(ctx) {
  ctx.save();
  ctx.translate(540, 352);
  ctx.rotate(-0.05);
  fillRoundRect(ctx, -34, -20, 68, 40, 3, '#2e4a72');
  ctx.strokeStyle = 'rgba(180,220,255,0.8)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(-26, -13, 30, 24);
  circle(ctx, 16, 0, 11, 'rgba(0,0,0,0)');
  ring(ctx, 16, 0, 11, 'rgba(180,220,255,0.8)', 1.6);
  ring(ctx, 16, 0, 5, 'rgba(180,220,255,0.8)', 1.4);
  ctx.beginPath();
  ctx.moveTo(-26, 16); ctx.lineTo(26, 16);
  ctx.moveTo(-26, -17); ctx.lineTo(4, -17);
  ctx.stroke();
  ctx.restore();
}

function paintSleepingCat(ctx, changed) {
  const x = 118;
  const y = 452;
  ctx.beginPath(); ctx.ellipse(x, y, 52, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#8a5a30'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - 4, y + 4, 42, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#9c6a38'; ctx.fill();
  // Tail curled around, with stripes (difference: extra stripe bands).
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x + 6, y + 2, 46, 0.5, 2.5); ctx.stroke();
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 4;
  const stripes = changed('cat') ? [0.8, 1.2, 1.6, 2.0, 2.35] : [1.0, 1.7, 2.3];
  for (const a of stripes) {
    const sx = x + 6 + Math.cos(a) * 46;
    const sy = y + 2 + Math.sin(a) * 46;
    ctx.beginPath();
    ctx.moveTo(sx - Math.cos(a) * 7, sy - Math.sin(a) * 7);
    ctx.lineTo(sx + Math.cos(a) * 7, sy + Math.sin(a) * 7);
    ctx.stroke();
  }
  // Head resting on paws.
  circle(ctx, x - 38, y - 12, 21, '#9c6a38');
  ctx.fillStyle = '#9c6a38';
  ctx.beginPath(); ctx.moveTo(x - 54, y - 24); ctx.lineTo(x - 50, y - 42); ctx.lineTo(x - 38, y - 29); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 34, y - 30); ctx.lineTo(x - 24, y - 44); ctx.lineTo(x - 20, y - 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8a0a8';
  ctx.beginPath(); ctx.moveTo(x - 50, y - 28); ctx.lineTo(x - 48, y - 37); ctx.lineTo(x - 42, y - 29); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2812'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x - 46, y - 14, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 30, y - 14, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#c96a72';
  ctx.beginPath(); ctx.moveTo(x - 41, y - 6); ctx.lineTo(x - 35, y - 6); ctx.lineTo(x - 38, y - 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,244,214,0.7)'; ctx.lineWidth = 1.3;
  for (const dy of [-4, 0, 4]) {
    ctx.beginPath(); ctx.moveTo(x - 44, y - 4 + dy); ctx.lineTo(x - 62, y - 6 + dy * 1.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 32, y - 4 + dy); ctx.lineTo(x - 16, y - 6 + dy * 1.6); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(190,225,255,0.85)';
  ctx.font = 'italic bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('z', x - 66, y - 44);
  ctx.font = 'italic bold 20px Georgia, serif';
  ctx.fillText('z', x - 76, y - 62);
}

function paintRugAndBlocks(ctx) {
  ctx.beginPath(); ctx.ellipse(330, 478, 190, 24, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#7c3a4e'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(330, 478, 160, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#93465c'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(330, 478, 118, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#a8546e'; ctx.fill();
  const blocks = [
    { x: 238, c: '#e4572e', letter: 'L' },
    { x: 264, c: '#2e7d6b', letter: '&' },
    { x: 290, c: '#d99a2b', letter: 'G' },
  ];
  for (const b of blocks) {
    fillRoundRect(ctx, b.x, 452, 24, 24, 3, b.c);
    ctx.strokeStyle = 'rgba(255,244,214,0.85)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(b.x + 3.5, 455.5, 17, 17);
    ctx.fillStyle = '#fff4d6';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.letter, b.x + 12, 470);
  }
  // Wooden duck pull-toy at the right edge.
  ctx.beginPath(); ctx.ellipse(560, 462, 24, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c14e'; ctx.fill();
  circle(ctx, 580, 446, 11, '#f2c14e');
  ctx.fillStyle = '#e4572e';
  ctx.beginPath(); ctx.moveTo(589, 446); ctx.lineTo(602, 450); ctx.lineTo(589, 453); ctx.closePath(); ctx.fill();
  circle(ctx, 583, 443, 2.2, '#2c1e10');
  ctx.beginPath(); ctx.ellipse(556, 460, 13, 8, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = '#d99a2b'; ctx.fill();
  circle(ctx, 546, 480, 7, '#8a5a30');
  circle(ctx, 574, 480, 7, '#8a5a30');
}
