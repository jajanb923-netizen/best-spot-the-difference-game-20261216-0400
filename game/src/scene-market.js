// scene-market.js — Scene 4: the festival night market (11 differences).
// paint(ctx, changed, t) draws one 600x500 panel; changed(id) is true only
// on the right-hand panel, where that one detail differs from the left.

import { gradientRect, fillRoundRect, circle, ring, glow, starField, woodPlanks, paperLantern, buntingString, seededRandom } from './paint-kit.js';

export const marketScene = {
  id: 'market',
  title: 'The Festival Night Market',
  subtitle: 'Lanterns, spice stalls and a very proud cat.',
  timeLimit: 195,
  differences: [
    { id: 'lantern', x: 300, y: 66, r: 34, label: 'the great lantern changed colour' },
    { id: 'awning', x: 108, y: 196, r: 36, label: 'the spice awning changed stripes' },
    { id: 'cat', x: 300, y: 242, r: 30, label: 'the market cat lost its bell' },
    { id: 'oranges', x: 136, y: 324, r: 34, label: 'an orange rolled away' },
    { id: 'kite', x: 492, y: 96, r: 32, label: 'the kite changed its pattern' },
    { id: 'sign', x: 492, y: 274, r: 30, label: 'the tea sign flipped its symbol' },
    { id: 'drum', x: 438, y: 440, r: 32, label: 'the festival drum lost a tassel' },
    { id: 'flowers', x: 216, y: 316, r: 30, label: 'a sunflower turned into a rose' },
    { id: 'bunting', x: 150, y: 138, r: 30, label: 'a bunting flag changed colour' },
    { id: 'teapot', x: 500, y: 322, r: 30, label: 'steam stopped rising from the teapot' },
    { id: 'firework', x: 84, y: 70, r: 34, label: 'a firework burst changed colour' },
  ],
  paint(ctx, changed, t) {
    paintMarket(ctx, changed, t);
  },
};

function paintMarket(ctx, changed, t) {
  // Deep violet night over cobblestones.
  gradientRect(ctx, 0, 0, 600, 330, '#1a1440', '#4a2a5e');
  starField(ctx, 0, 0, 600, 190, 64, 10101);
  paintFireworks(ctx, changed);
  paintRooftops(ctx);
  paintLanternStrings(ctx, changed);
  paintKite(ctx, changed, t);
  paintSpiceStall(ctx, changed);
  paintFlowerStall(ctx, changed);
  paintTeaStall(ctx, changed, t);
  paintCobblestones(ctx);
  paintMarketCat(ctx, changed);
  paintFestivalDrum(ctx, changed);
  paintCratesAndSacks(ctx, changed);
}

function paintFireworks(ctx, changed) {
  const burst = (x, y, r, color, seed) => {
    const rand = seededRandom(seed);
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + rand() * 0.14;
      const inner = r * (0.32 + rand() * 0.14);
      const outer = r * (0.82 + rand() * 0.3);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
      ctx.lineTo(x + Math.cos(a) * outer, y + Math.sin(a) * outer);
      ctx.stroke();
      circle(ctx, x + Math.cos(a) * outer, y + Math.sin(a) * outer, 2.2, color);
    }
    glow(ctx, x, y, r * 1.15, 'rgba(255,220,170,0.16)');
    circle(ctx, x, y, 3.4, '#fff4d6');
  };
  // Difference: the left firework turns from gold to pink.
  burst(84, 70, 40, changed('firework') ? '#f28bb4' : '#f2c14e', 10201);
  burst(522, 52, 30, '#7fc8bc', 10202);
  burst(398, 120, 22, '#b49ae0', 10203);
}

function paintRooftops(ctx) {
  ctx.fillStyle = '#241a44';
  const roofs = [
    [0, 196, 110, 150], [96, 172, 96, 174], [404, 182, 100, 164], [492, 158, 108, 188],
  ];
  for (const [x, y, w, h] of roofs) {
    ctx.fillRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 8, y); ctx.lineTo(x + w / 2, y - 34); ctx.lineTo(x + w + 8, y);
    ctx.closePath(); ctx.fill();
  }
  const rand = seededRandom(10301);
  for (let i = 0; i < 30; i++) {
    const leftSide = rand() > 0.5;
    const x = leftSide ? rand() * 180 : 412 + rand() * 176;
    const y = 196 + rand() * 110;
    ctx.fillStyle = rand() > 0.3 ? 'rgba(255,205,110,0.85)' : 'rgba(120,140,190,0.4)';
    ctx.fillRect(x, y, 9, 12);
  }
  // Clock tower silhouette in the middle distance.
  ctx.fillStyle = '#1d1538';
  ctx.fillRect(272, 128, 56, 190);
  ctx.beginPath();
  ctx.moveTo(264, 128); ctx.lineTo(300, 78); ctx.lineTo(336, 128);
  ctx.closePath(); ctx.fill();
  circle(ctx, 300, 158, 19, '#f6ead2');
  ring(ctx, 300, 158, 19, '#8a5a30', 3.4);
  ctx.strokeStyle = '#3a2812'; ctx.lineCap = 'round';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(300, 158); ctx.lineTo(300, 145); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(300, 158); ctx.lineTo(310, 164); ctx.stroke();
  glow(ctx, 300, 158, 40, 'rgba(255,226,160,0.22)');
  ctx.fillStyle = 'rgba(255,205,110,0.9)';
  ctx.fillRect(292, 196, 16, 22);
  ctx.fillRect(292, 236, 16, 22);
}

function paintLanternStrings(ctx, changed) {
  // Two sagging strings of lanterns and the great centre lantern.
  const string = (x1, y1, x2, y2, sag, count, seed) => {
    const rand = seededRandom(seed);
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + sag;
    ctx.strokeStyle = 'rgba(20,14,30,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    const palette = [
      ['#e4572e', '#a83a1d'], ['#f2b33d', '#c07f1d'], ['#e88ca0', '#b8546e'],
      ['#3f9d8f', '#22756a'], ['#b49ae0', '#7c5cbf'],
    ];
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      const c = t * t;
      const x = a * x1 + b * mx + c * x2;
      const y = a * y1 + b * my + c * y2;
      const [body, rib] = palette[Math.floor(rand() * palette.length)];
      paperLantern(ctx, x, y + 26, 14 + rand() * 4, body, rib, true);
    }
  };
  string(-6, 92, 300, 40, 52, 6, 10401);
  string(300, 40, 606, 92, 52, 6, 10402);
  // Bunting below the left string (difference: one flag changes colour).
  const flags = ['#e4572e', '#f2b33d', '#3f9d8f', '#e88ca0', '#57b6c9', '#f2b33d', '#e4572e'];
  if (changed('bunting')) flags[3] = '#3f9d8f';
  buntingString(ctx, 44, 128, 258, 104, 30, flags, 7);
  const flags2 = ['#3f9d8f', '#e88ca0', '#f2b33d', '#e4572e', '#b49ae0', '#3f9d8f'];
  buntingString(ctx, 348, 104, 560, 128, 30, flags2, 6);
  // The great festival lantern (difference: crimson becomes violet).
  ctx.strokeStyle = 'rgba(20,14,30,0.9)';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(300, 0); ctx.lineTo(300, 30); ctx.stroke();
  if (changed('lantern')) paperLantern(ctx, 300, 66, 30, '#8a6fd6', '#5d449e', true);
  else paperLantern(ctx, 300, 66, 30, '#d64541', '#93302c', true);
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('福', 300, 73);
}

function paintKite(ctx, changed, t) {
  // Diamond kite with a bow tail (difference: stripes become a star).
  const x = 492 + Math.sin(t * 0.8) * 4;
  const y = 96 + Math.cos(t * 1.1) * 3;
  ctx.strokeStyle = 'rgba(240,240,245,0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y + 34);
  ctx.quadraticCurveTo(452, 210, 428, 300);
  ctx.stroke();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.16 + Math.sin(t * 0.9) * 0.04);
  ctx.beginPath();
  ctx.moveTo(0, -38); ctx.lineTo(28, 0); ctx.lineTo(0, 42); ctx.lineTo(-28, 0);
  ctx.closePath();
  ctx.save();
  ctx.clip();
  if (changed('kite')) {
    ctx.fillStyle = '#2e6f8e';
    ctx.fillRect(-30, -40, 60, 84);
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 19 : 8.5;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r + 2;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else {
    const cols = ['#e4572e', '#f2b33d', '#3f9d8f', '#57b6c9'];
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(-30, -40 + i * 21, 60, 21);
    });
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(60,35,20,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -38); ctx.lineTo(28, 0); ctx.lineTo(0, 42); ctx.lineTo(-28, 0);
  ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(0, 42); ctx.moveTo(-28, 0); ctx.lineTo(28, 0); ctx.stroke();
  // Bow tail.
  ctx.strokeStyle = 'rgba(60,35,20,0.7)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 42);
  ctx.quadraticCurveTo(-16, 74, -4, 104);
  ctx.stroke();
  const bowCols = ['#e88ca0', '#f2b33d', '#3f9d8f'];
  bowCols.forEach((c, i) => {
    const bx = -8 + Math.sin(i * 1.7) * 7;
    const by = 58 + i * 22;
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 11, by - 6); ctx.lineTo(bx - 11, by + 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 11, by - 6); ctx.lineTo(bx + 11, by + 6); ctx.closePath(); ctx.fill();
  });
  ctx.restore();
}

function stallFrame(ctx, x, y, w, awningA, awningB) {
  // Posts, counter and a scalloped striped awning.
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(x + 4, y, 9, 196);
  ctx.fillRect(x + w - 13, y, 9, 196);
  woodPlanks(ctx, x - 6, y + 118, w + 12, 14, '#8a5f36', '#5d3d24', 14, x);
  ctx.fillStyle = '#6e4a2c';
  ctx.fillRect(x, y + 132, w, 64);
  ctx.strokeStyle = 'rgba(40,24,12,0.5)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + (w / 4) * i, y + 134); ctx.lineTo(x + (w / 4) * i, y + 194); ctx.stroke();
  }
  // Awning: trapezoid with stripes and a scalloped valance.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 34);
  ctx.lineTo(x + 10, y - 26);
  ctx.lineTo(x + w - 10, y - 26);
  ctx.lineTo(x + w + 16, y + 34);
  ctx.closePath();
  ctx.clip();
  const stripeW = (w + 32) / 9;
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.fillRect(x - 16 + i * stripeW, y - 30, stripeW + 1, 68);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x - 16, y + 18, w + 32, 18);
  ctx.restore();
  for (let i = 0; i < 9; i++) {
    const cx = x - 16 + (i + 0.5) * ((w + 32) / 9);
    ctx.beginPath();
    ctx.arc(cx, y + 34, (w + 32) / 18, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(60,35,20,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 34); ctx.lineTo(x + 10, y - 26); ctx.lineTo(x + w - 10, y - 26); ctx.lineTo(x + w + 16, y + 34);
  ctx.stroke();
}

function paintSpiceStall(ctx, changed) {
  // Left stall: pyramids of spice, hanging garlic and oranges below.
  // Difference: the awning stripes swap crimson/cream for teal/cream.
  if (changed('awning')) stallFrame(ctx, 24, 196, 168, '#2e8f83', '#f2ead8');
  else stallFrame(ctx, 24, 196, 168, '#c8433c', '#f2ead8');
  const spicePyramid = (x, y, color, dark) => {
    ctx.beginPath();
    ctx.moveTo(x - 24, y); ctx.lineTo(x, y - 30); ctx.lineTo(x + 24, y);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y - 30); ctx.lineTo(x + 24, y); ctx.lineTo(x + 4, y);
    ctx.closePath();
    ctx.fillStyle = dark; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y, 27, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#8a5a30'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y - 2, 24, 5.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
  };
  spicePyramid(62, 314, '#e08a2e', '#b86a1d');
  spicePyramid(112, 314, '#c8433c', '#93302c');
  spicePyramid(160, 314, '#7a9a3d', '#5d7a2c');
  // Hanging strings of chillies and garlic under the awning.
  const chilliString = (x) => {
    ctx.strokeStyle = 'rgba(60,35,20,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, 238); ctx.lineTo(x, 292); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const y = 246 + i * 11;
      ctx.fillStyle = i % 2 ? '#d64541' : '#b83a34';
      ctx.beginPath();
      ctx.ellipse(x + (i % 2 ? 5 : -5), y, 4, 8, i % 2 ? 0.5 : -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3f7a52';
      ctx.fillRect(x + (i % 2 ? 3 : -7), y - 9, 4, 4);
    }
  };
  chilliString(44);
  chilliString(176);
  const garlicString = (x) => {
    ctx.strokeStyle = 'rgba(60,35,20,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, 238); ctx.lineTo(x, 286); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const y = 248 + i * 12;
      ctx.beginPath(); ctx.ellipse(x, y, 6.5, 8, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#f0e6d2'; ctx.fill();
      ctx.strokeStyle = 'rgba(170,150,120,0.8)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x - 3, y - 6); ctx.lineTo(x - 3, y + 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 3, y - 6); ctx.lineTo(x + 3, y + 6); ctx.stroke();
    }
  };
  garlicString(86);
  garlicString(140);
  // Jars of preserves on the counter edge.
  for (const [jx, jc] of [[36, '#e88ca0'], [160, '#f2b33d']]) {
    fillRoundRect(ctx, jx, 282, 20, 32, 5, 'rgba(210,235,245,0.4)');
    fillRoundRect(ctx, jx + 2, 292, 16, 20, 4, jc);
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(jx - 1, 276, 22, 7);
  }
}

function paintFlowerStall(ctx, changed) {
  // Middle-left buckets of flowers in front of the tower.
  const bucket = (x, y, flower) => {
    ctx.fillStyle = '#7a8a94';
    ctx.beginPath();
    ctx.moveTo(x - 22, y); ctx.lineTo(x + 22, y); ctx.lineTo(x + 17, y + 44); ctx.lineTo(x - 17, y + 44);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(x - 16, y + 4, 7, 36);
    ctx.strokeStyle = '#5a6b74'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x - 22, y + 12); ctx.lineTo(x + 22, y + 12); ctx.stroke();
    const rand = seededRandom(x * 7 + y);
    for (let i = 0; i < 7; i++) {
      const fx = x - 18 + rand() * 36;
      const fy = y - 16 - rand() * 26;
      ctx.strokeStyle = '#3f7a52'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.quadraticCurveTo(fx, y - 8, fx, fy + 6); ctx.stroke();
      flower(fx, fy, rand);
    }
  };
  const tulip = (x, y) => {
    ctx.fillStyle = '#e4572e';
    ctx.beginPath();
    ctx.moveTo(x - 6, y - 8); ctx.lineTo(x - 2, y - 2); ctx.lineTo(x, y - 9); ctx.lineTo(x + 2, y - 2); ctx.lineTo(x + 6, y - 8);
    ctx.quadraticCurveTo(x + 7, y + 7, x, y + 8);
    ctx.quadraticCurveTo(x - 7, y + 7, x - 6, y - 8);
    ctx.fill();
  };
  const daisy = (x, y) => {
    ctx.fillStyle = '#f6f0e2';
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * 6.5, y + Math.sin(a) * 6.5, 5, 2.8, a, 0, Math.PI * 2);
      ctx.fill();
    }
    circle(ctx, x, y, 4, '#f2b33d');
  };
  bucket(216, 356, tulip);
  bucket(272, 366, daisy);
  // The hero sunflower (difference: it becomes a pink rose).
  const sx = 216;
  const sy = 316;
  ctx.strokeStyle = '#3f7a52'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx, 360); ctx.quadraticCurveTo(sx - 4, 338, sx, sy + 12); ctx.stroke();
  ctx.fillStyle = '#4a8a5c';
  ctx.beginPath(); ctx.ellipse(sx - 13, 342, 12, 5.5, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(sx + 13, 350, 12, 5.5, 0.6, 0, Math.PI * 2); ctx.fill();
  if (changed('flowers')) {
    for (let layer = 0; layer < 3; layer++) {
      const petals = 8 - layer * 2;
      const r = 17 - layer * 5;
      ctx.fillStyle = ['#d66a92', '#e88cae', '#f2aec6'][layer];
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + layer * 0.5;
        ctx.beginPath();
        ctx.ellipse(sx + Math.cos(a) * r * 0.62, sy + Math.sin(a) * r * 0.62, r * 0.52, r * 0.38, a, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    circle(ctx, sx, sy, 5.5, '#c94f7c');
    ctx.strokeStyle = '#a83a63'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(sx, sy, 3.4, 0, Math.PI * 1.6); ctx.stroke();
  } else {
    ctx.fillStyle = '#f2b33d';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(17, 0, 11, 4.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    circle(ctx, sx, sy, 12.5, '#6e4a2c');
    const rand = seededRandom(10501);
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2;
      const r = rand() * 10;
      circle(ctx, sx + Math.cos(a) * r, sy + Math.sin(a) * r, 1.6, '#4c3018');
    }
  }
}

function paintTeaStall(ctx, changed, t) {
  // Right stall: teapots, cups, hanging sign and paper umbrellas.
  stallFrame(ctx, 408, 196, 168, '#7c5cbf', '#f2ead8');
  // Hanging sign (difference: moon symbol becomes a star).
  ctx.strokeStyle = 'rgba(60,35,20,0.85)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(470, 238); ctx.lineTo(470, 252); ctx.moveTo(514, 238); ctx.lineTo(514, 252); ctx.stroke();
  fillRoundRect(ctx, 460, 252, 64, 44, 6, '#4c3018');
  fillRoundRect(ctx, 464, 256, 56, 36, 4, '#6e4a2c');
  if (changed('sign')) {
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 13 : 6;
      const px = 492 + Math.cos(a) * r;
      const py = 274 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else {
    circle(ctx, 492, 274, 12, '#ffe9b0');
    circle(ctx, 499, 269, 10, '#6e4a2c');
  }
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TEA', 492, 291);
  // Teapot with steam (difference: the steam is gone).
  const tx = 500;
  const ty = 348;
  if (!changed('teapot')) {
    ctx.strokeStyle = 'rgba(240,244,248,0.8)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const dx of [-8, 4]) {
      ctx.beginPath();
      ctx.moveTo(tx + dx, ty - 34);
      ctx.bezierCurveTo(tx + dx - 7, ty - 48, tx + dx + 7, ty - 56, tx + dx, ty - 70);
      ctx.stroke();
    }
  }
  ctx.beginPath(); ctx.ellipse(tx, ty, 30, 23, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#2e7d8f'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(tx - 8, ty - 8, 16, 10, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();
  ctx.fillStyle = '#256a7a';
  ctx.beginPath();
  ctx.moveTo(tx - 26, ty - 6); ctx.quadraticCurveTo(tx - 48, ty - 18, tx - 52, ty - 30);
  ctx.lineTo(tx - 40, ty - 34); ctx.quadraticCurveTo(tx - 34, ty - 18, tx - 20, ty + 2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#256a7a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(tx + 32, ty - 2, 13, -1.25, 1.25); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(tx, ty - 22, 15, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#3a97ab'; ctx.fill();
  circle(ctx, tx, ty - 29, 5, '#e9b558');
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('茶', tx, ty + 5);
  // Stack of cups and a second small pot.
  for (let i = 0; i < 3; i++) {
    fillRoundRect(ctx, 428, 356 - i * 15, 26, 15, 3, ['#e88ca0', '#f2ead8', '#7fc8bc'][i]);
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(428, 356 - i * 15, 26, 3);
  }
  ctx.beginPath(); ctx.ellipse(556, 356, 20, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#b8433c'; ctx.fill();
  circle(ctx, 556, 340, 4, '#e9b558');
  ctx.strokeStyle = '#93302c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(578, 354, 9, -1.2, 1.2); ctx.stroke();
  // Paper umbrella leaning on the stall.
  ctx.save();
  ctx.translate(420, 330);
  ctx.rotate(0.32);
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 92); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a0 = Math.PI + (i / 8) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 8) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 44, a0, a1);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#e88ca0' : '#f2d7e0';
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,80,105,0.6)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 44, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.restore();
  void t;
}

function paintCobblestones(ctx) {
  gradientRect(ctx, 0, 392, 600, 108, '#3a2c50', '#241a38');
  const rand = seededRandom(10601);
  for (let row = 0; row < 4; row++) {
    const y = 404 + row * 26;
    const offset = row % 2 ? 26 : 0;
    for (let x = -20 + offset; x < 620; x += 52) {
      const w = 44 + rand() * 8;
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y, w / 2, 11 + row * 1.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${86 + rand() * 30},${70 + rand() * 24},${110 + rand() * 34},0.85)`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(16,10,28,0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  // Warm pools of lantern light on the stones.
  glow(ctx, 120, 440, 130, 'rgba(255,180,90,0.16)');
  glow(ctx, 480, 440, 130, 'rgba(255,180,90,0.16)');
  glow(ctx, 300, 470, 150, 'rgba(255,160,110,0.13)');
}

function paintMarketCat(ctx, changed) {
  // The proud market cat on a crate (difference: its bell is gone).
  fillRoundRect(ctx, 262, 272, 76, 52, 4, '#9c6a38');
  ctx.strokeStyle = '#6e4a2c'; ctx.lineWidth = 2.6;
  ctx.strokeRect(262, 272, 76, 52);
  ctx.beginPath();
  ctx.moveTo(262, 272); ctx.lineTo(338, 324);
  ctx.moveTo(338, 272); ctx.lineTo(262, 324);
  ctx.stroke();
  const x = 300;
  const y = 272;
  // Tail curled up with a striped tip.
  ctx.strokeStyle = '#3c3a4a'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 24, y - 6);
  ctx.quadraticCurveTo(x + 52, y - 16, x + 46, y - 52);
  ctx.stroke();
  ctx.strokeStyle = '#f2ead8'; ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(x + 47, y - 44);
  ctx.quadraticCurveTo(x + 46, y - 52, x + 44, y - 58);
  ctx.stroke();
  // Sitting body, chest patch and front legs.
  ctx.beginPath(); ctx.ellipse(x, y - 26, 27, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#45425a'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 18, 14, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2ead8'; ctx.fill();
  ctx.fillStyle = '#45425a';
  fillRoundRect(ctx, x - 16, y - 26, 11, 28, 5, '#45425a');
  fillRoundRect(ctx, x + 5, y - 26, 11, 28, 5, '#45425a');
  ctx.beginPath(); ctx.ellipse(x - 11, y + 1, 9, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2ead8'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 11, y + 1, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
  // Head, ears, face.
  circle(ctx, x, y - 66, 22, '#45425a');
  ctx.fillStyle = '#45425a';
  ctx.beginPath(); ctx.moveTo(x - 19, y - 78); ctx.lineTo(x - 17, y - 100); ctx.lineTo(x - 4, y - 84); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 19, y - 78); ctx.lineTo(x + 17, y - 100); ctx.lineTo(x + 4, y - 84); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8a0a8';
  ctx.beginPath(); ctx.moveTo(x - 15, y - 82); ctx.lineTo(x - 14, y - 93); ctx.lineTo(x - 7, y - 84); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 15, y - 82); ctx.lineTo(x + 14, y - 93); ctx.lineTo(x + 7, y - 84); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 56, 11, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2ead8'; ctx.fill();
  circle(ctx, x - 8, y - 70, 4.4, '#8fd45e');
  circle(ctx, x + 8, y - 70, 4.4, '#8fd45e');
  ctx.fillStyle = '#14101f';
  ctx.beginPath(); ctx.ellipse(x - 8, y - 70, 1.7, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 8, y - 70, 1.7, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x - 9.5, y - 72, 1.3, '#ffffff');
  circle(ctx, x + 6.5, y - 72, 1.3, '#ffffff');
  ctx.fillStyle = '#c96a72';
  ctx.beginPath(); ctx.moveTo(x - 3.4, y - 60); ctx.lineTo(x + 3.4, y - 60); ctx.lineTo(x, y - 55.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(240,240,245,0.8)'; ctx.lineWidth = 1.4;
  for (const dy of [-3, 1]) {
    ctx.beginPath(); ctx.moveTo(x - 10, y - 57 + dy); ctx.lineTo(x - 28, y - 59 + dy * 1.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 10, y - 57 + dy); ctx.lineTo(x + 28, y - 59 + dy * 1.8); ctx.stroke();
  }
  // Collar and bell (difference: bell missing).
  ctx.strokeStyle = '#c8433c'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, y - 50, 17, 0.25, Math.PI - 0.25); ctx.stroke();
  if (!changed('cat')) {
    glow(ctx, x, y - 32, 18, 'rgba(255,210,110,0.4)');
    circle(ctx, x, y - 32, 7, '#f2c14e');
    ring(ctx, x, y - 32, 7, '#a8742a', 2);
    ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x - 6, y - 29); ctx.lineTo(x + 6, y - 29); ctx.stroke();
    circle(ctx, x, y - 26.5, 1.8, '#7c5518');
  }
  // Fish skeleton prize beside the crate.
  ctx.strokeStyle = 'rgba(230,235,240,0.9)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(346, 318); ctx.lineTo(382, 318); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const fx = 354 + i * 7;
    ctx.beginPath(); ctx.moveTo(fx, 318); ctx.lineTo(fx - 4, 310); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx, 318); ctx.lineTo(fx - 4, 326); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(382, 318); ctx.lineTo(392, 310); ctx.lineTo(392, 326); ctx.closePath();
  ctx.fillStyle = 'rgba(230,235,240,0.9)'; ctx.fill();
  circle(ctx, 350, 316, 2, '#241a38');
}

function paintFestivalDrum(ctx, changed) {
  // Big festival drum on a stand (difference: one tassel missing).
  const x = 404;
  const y = 392;
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 30, y + 34); ctx.lineTo(x - 42, y + 84); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 30, y + 34); ctx.lineTo(x + 42, y + 84); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 38, y + 66); ctx.lineTo(x + 38, y + 66); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, 52, 46, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#b83a34'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 4, 44, 38, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2e2c4'; ctx.fill();
  ring(ctx, x, y - 4, 30, 'rgba(184,58,52,0.55)', 3);
  ctx.fillStyle = '#b83a34';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('鼓', x, y + 5);
  // Studs around the rim.
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 48, y + Math.sin(a) * 42, 3.2, '#e9b558');
  }
  // Rope lacing and tassels (difference: right tassel gone).
  ctx.strokeStyle = '#e9d9ae'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 8; i++) {
    const px = x - 44 + i * 11;
    const py = y + 30 + (i % 2 ? 10 : 0);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  const tassel = (tx) => {
    ctx.strokeStyle = '#f2b33d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(tx, y + 38); ctx.lineTo(tx, y + 52); ctx.stroke();
    ctx.fillStyle = '#e4572e';
    ctx.beginPath();
    ctx.moveTo(tx - 7, y + 52); ctx.lineTo(tx + 7, y + 52); ctx.lineTo(tx + 4, y + 78); ctx.lineTo(tx - 4, y + 78);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,40,20,0.6)'; ctx.lineWidth = 1.6;
    for (const dx of [-4, 0, 4]) {
      ctx.beginPath(); ctx.moveTo(tx + dx, y + 54); ctx.lineTo(tx + dx * 0.7, y + 77); ctx.stroke();
    }
  };
  tassel(x - 38);
  if (!changed('drum')) tassel(x + 38);
  // Drumsticks resting on top.
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 58, y - 52); ctx.lineTo(x - 16, y - 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 58, y - 52); ctx.lineTo(x + 16, y - 30); ctx.stroke();
  circle(ctx, x - 60, y - 54, 6.5, '#e4572e');
  circle(ctx, x + 60, y - 54, 6.5, '#e4572e');
}

function paintCratesAndSacks(ctx, changed) {
  // Orange crate (difference: the top orange is missing).
  fillRoundRect(ctx, 66, 356, 108, 62, 4, '#9c6a38');
  ctx.strokeStyle = '#6e4a2c'; ctx.lineWidth = 3;
  ctx.strokeRect(66, 356, 108, 62);
  ctx.beginPath();
  ctx.moveTo(66, 377); ctx.lineTo(174, 377);
  ctx.moveTo(66, 398); ctx.lineTo(174, 398);
  ctx.stroke();
  const orange = (x, y) => {
    circle(ctx, x, y, 15, '#f08a2e');
    circle(ctx, x - 5, y - 5, 5, 'rgba(255,220,170,0.55)');
    ctx.fillStyle = '#3f7a52';
    ctx.beginPath(); ctx.ellipse(x + 5, y - 14, 7, 3.6, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5d7a2c'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x, y - 13); ctx.lineTo(x + 2, y - 19); ctx.stroke();
  };
  orange(92, 348);
  orange(122, 342);
  orange(150, 348);
  orange(107, 322);
  if (!changed('oranges')) orange(136, 320);
  // Spice sacks with folded tops.
  const sack = (x, y, color, label) => {
    ctx.beginPath();
    ctx.moveTo(x - 26, y + 40);
    ctx.quadraticCurveTo(x - 30, y - 6, x - 14, y - 16);
    ctx.lineTo(x + 14, y - 16);
    ctx.quadraticCurveTo(x + 30, y - 6, x + 26, y + 40);
    ctx.closePath();
    ctx.fillStyle = '#c9b18a'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y - 16, 17, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,55,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 24, y + 8); ctx.quadraticCurveTo(x, y + 16, x + 24, y + 8); ctx.stroke();
    ctx.fillStyle = 'rgba(90,60,30,0.85)';
    ctx.font = 'bold 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 30);
  };
  sack(224, 430, '#c8433c', 'CHILLI');
  sack(282, 438, '#e0a83d', 'TURMERIC');
  // Melon pile at the right.
  const melon = (x, y) => {
    ctx.beginPath(); ctx.ellipse(x, y, 24, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#3f8f5f'; ctx.fill();
    ctx.strokeStyle = 'rgba(24,80,44,0.75)'; ctx.lineWidth = 3;
    for (const dx of [-14, -5, 5, 14]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y - 16);
      ctx.quadraticCurveTo(x + dx * 1.3, y, x + dx, y + 16);
      ctx.stroke();
    }
    ctx.strokeStyle = '#5d7a2c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y - 17); ctx.quadraticCurveTo(x + 6, y - 26, x + 12, y - 24); ctx.stroke();
  };
  melon(508, 456);
  melon(556, 456);
  melon(532, 428);
  // A cut melon slice showing red flesh.
  ctx.beginPath();
  ctx.moveTo(462, 470); ctx.arc(486, 470, 24, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#3f8f5f'; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(467, 470); ctx.arc(486, 470, 19, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#e8f0d8'; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(471, 470); ctx.arc(486, 470, 15, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#e4576e'; ctx.fill();
  for (const [dx, dy] of [[-8, -6], [0, -10], [8, -6], [-4, -3], [5, -3]]) {
    ctx.beginPath(); ctx.ellipse(486 + dx, 470 + dy, 1.8, 2.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#3a2812'; ctx.fill();
  }
}
