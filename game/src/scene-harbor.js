// scene-harbor.js — Scene 2: the lantern harbour at dusk (9 differences).
// paint(ctx, changed, t) draws one 600x500 panel; changed(id) is true only
// on the right-hand panel, where that one detail differs from the left.

import { gradientRect, fillRoundRect, circle, ring, glow, starField, woodPlanks, paperLantern, buntingString, seededRandom, moonDisc } from './paint-kit.js';

export const harborScene = {
  id: 'harbor',
  title: 'Lantern Harbour at Dusk',
  subtitle: 'Fishing boats, gulls and the lighthouse beam.',
  timeLimit: 165,
  differences: [
    { id: 'sail', x: 198, y: 252, r: 36, label: 'the big sail changed its emblem' },
    { id: 'lighthouse', x: 512, y: 196, r: 36, label: 'the lighthouse stripes changed colour' },
    { id: 'gull', x: 330, y: 92, r: 28, label: 'a gull flew away' },
    { id: 'window', x: 82, y: 238, r: 28, label: 'a cottage window went dark' },
    { id: 'buoy', x: 452, y: 402, r: 30, label: 'the buoy lost a stripe' },
    { id: 'flag', x: 298, y: 275, r: 28, label: 'the little boat flag changed colour' },
    { id: 'lantern', x: 96, y: 330, r: 30, label: 'a pier lantern changed colour' },
    { id: 'fish', x: 216, y: 398, r: 32, label: 'a fish vanished from the crate' },
    { id: 'moon', x: 74, y: 66, r: 34, label: 'the moon became a crescent' },
  ],
  paint(ctx, changed, t) {
    paintHarbor(ctx, changed, t);
  },
};

function paintHarbor(ctx, changed, t) {
  // Dusk sky melting into the sea.
  gradientRect(ctx, 0, 0, 600, 300, '#1c2450', '#7a4a72');
  gradientRect(ctx, 0, 210, 600, 110, 'rgba(240,140,90,0.55)', 'rgba(240,140,90,0)');
  starField(ctx, 0, 0, 600, 170, 70, 8101);
  moonDisc(ctx, 74, 66, 26, changed('moon'));
  paintClouds(ctx);
  paintGulls(ctx, changed, t);
  paintCottages(ctx, changed);
  paintLighthouse(ctx, changed, t);
  paintSea(ctx, t);
  paintBigBoat(ctx, changed, t);
  paintLittleBoat(ctx, changed, t);
  paintPier(ctx, changed);
}

function paintClouds(ctx) {
  ctx.fillStyle = 'rgba(58,52,96,0.85)';
  const cloud = (x, y, s) => {
    ctx.beginPath();
    ctx.ellipse(x, y, 52 * s, 15 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 30 * s, y + 5 * s, 34 * s, 11 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 34 * s, y + 4 * s, 38 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  cloud(210, 58, 1);
  cloud(430, 40, 0.8);
  cloud(520, 96, 0.65);
  ctx.fillStyle = 'rgba(240,160,130,0.35)';
  ctx.beginPath(); ctx.ellipse(210, 70, 52, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(430, 50, 42, 6, 0, 0, Math.PI * 2); ctx.fill();
}

function paintGulls(ctx, changed, t) {
  const gull = (x, y, s, flap) => {
    ctx.strokeStyle = 'rgba(240,240,245,0.92)';
    ctx.lineWidth = 2.6 * s;
    ctx.lineCap = 'round';
    const lift = Math.sin(t * 2.2 + x) * 3 * flap;
    ctx.beginPath();
    ctx.moveTo(x - 14 * s, y - lift);
    ctx.quadraticCurveTo(x - 5 * s, y - 6 * s - lift, x, y);
    ctx.quadraticCurveTo(x + 5 * s, y - 6 * s - lift, x + 14 * s, y - lift);
    ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y + 2 * s, 6 * s, 3.4 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f2f2f5'; ctx.fill();
    circle(ctx, x + 6 * s, y, 3 * s, '#f2f2f5');
    ctx.fillStyle = '#f2b33d';
    ctx.beginPath();
    ctx.moveTo(x + 8.5 * s, y - 1); ctx.lineTo(x + 14 * s, y + 1); ctx.lineTo(x + 8.5 * s, y + 2.5);
    ctx.closePath(); ctx.fill();
  };
  gull(180, 118, 1, 1);
  gull(232, 140, 0.8, 1);
  if (!changed('gull')) gull(330, 92, 1.1, 1);
  gull(392, 128, 0.85, 1);
  gull(140, 82, 0.7, 1);
}

function paintCottages(ctx, changed) {
  // A row of harbour cottages on the left shore.
  const cottage = (x, w, h, wall, roof, litWindows) => {
    const base = 300;
    ctx.fillStyle = wall;
    ctx.fillRect(x, base - h, w, h);
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(x - 7, base - h);
    ctx.lineTo(x + w / 2, base - h - 30);
    ctx.lineTo(x + w + 7, base - h);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x, base - h, w, 5);
    // Chimney with a curl of smoke.
    ctx.fillStyle = '#6b4a3a';
    ctx.fillRect(x + w - 18, base - h - 34, 11, 26);
    ctx.fillStyle = 'rgba(235,238,245,0.5)';
    circle(ctx, x + w - 10, base - h - 44, 6, 'rgba(235,238,245,0.45)');
    circle(ctx, x + w - 2, base - h - 56, 8, 'rgba(235,238,245,0.32)');
    circle(ctx, x + w + 9, base - h - 70, 10, 'rgba(235,238,245,0.2)');
    // Door and windows.
    fillRoundRect(ctx, x + w / 2 - 9, base - 34, 18, 34, 8, '#4c3018');
    circle(ctx, x + w / 2 + 5, base - 17, 2, '#e9b558');
    litWindows.forEach((lit, i) => {
      const wx = x + 10 + i * (w - 34);
      const wy = base - h + 20;
      if (lit) glow(ctx, wx + 8, wy + 10, 26, 'rgba(255,196,96,0.35)');
      fillRoundRect(ctx, wx, wy, 16, 20, 2, lit ? '#ffd98a' : '#2c3550');
      ctx.strokeStyle = '#4c3018'; ctx.lineWidth = 2;
      ctx.strokeRect(wx, wy, 16, 20);
      ctx.beginPath();
      ctx.moveTo(wx + 8, wy); ctx.lineTo(wx + 8, wy + 20);
      ctx.moveTo(wx, wy + 10); ctx.lineTo(wx + 16, wy + 10);
      ctx.stroke();
    });
  };
  cottage(14, 84, 92, '#e8d9c0', '#a33b4e', [true, !changed('window')]);
  cottage(104, 72, 74, '#cfe0da', '#2e6f8e', [true, true]);
  cottage(182, 64, 60, '#f0dfba', '#7c4a21', [false, true]);
  // Shore rocks and grass tufts under the cottages.
  ctx.fillStyle = '#3d4458';
  ctx.beginPath();
  ctx.moveTo(0, 312); ctx.lineTo(60, 298); ctx.lineTo(150, 306); ctx.lineTo(252, 300); ctx.lineTo(268, 318); ctx.lineTo(0, 322);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a7a52'; ctx.lineWidth = 2;
  const rand = seededRandom(8201);
  for (let i = 0; i < 26; i++) {
    const x = rand() * 250;
    const y = 302 + rand() * 10;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y - 8 - rand() * 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 7 - rand() * 5); ctx.stroke();
  }
}

function paintLighthouse(ctx, changed, t) {
  const x = 512;
  // Rocky point.
  ctx.fillStyle = '#343c50';
  ctx.beginPath();
  ctx.moveTo(428, 500); ctx.lineTo(452, 372); ctx.lineTo(486, 330); ctx.lineTo(548, 330); ctx.lineTo(584, 386); ctx.lineTo(600, 500);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(486, 330); ctx.lineTo(520, 330); ctx.lineTo(500, 430); ctx.lineTo(470, 430);
  ctx.closePath(); ctx.fill();
  // Rotating beam (frozen angle in screenshot poses).
  const beamA = -0.32 + Math.sin(t * 0.35) * 0.1;
  ctx.save();
  ctx.translate(x, 128);
  ctx.rotate(beamA);
  const beam = ctx.createLinearGradient(0, 0, -330, 0);
  beam.addColorStop(0, 'rgba(255,236,170,0.5)');
  beam.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -7); ctx.lineTo(-330, -52); ctx.lineTo(-330, 58); ctx.lineTo(0, 7);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // Striped tower (difference: crimson stripes become teal).
  const stripe = changed('lighthouse') ? '#2e8f83' : '#c8433c';
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 30, 332); ctx.lineTo(x - 20, 150); ctx.lineTo(x + 20, 150); ctx.lineTo(x + 30, 332);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(x - 32, 146, 64, 190);
  ctx.fillStyle = stripe;
  for (const y of [168, 216, 264, 312]) ctx.fillRect(x - 32, y, 64, 26);
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  ctx.fillRect(x + 8, 146, 24, 190);
  ctx.restore();
  ctx.strokeStyle = 'rgba(40,30,40,0.4)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 30, 332); ctx.lineTo(x - 20, 150); ctx.lineTo(x + 20, 150); ctx.lineTo(x + 30, 332);
  ctx.stroke();
  // Little windows up the tower and the door.
  for (const y of [196, 244, 292]) {
    glow(ctx, x, y, 16, 'rgba(255,210,120,0.3)');
    fillRoundRect(ctx, x - 6, y - 9, 12, 18, 6, '#ffd98a');
    ctx.strokeStyle = '#4c3018'; ctx.lineWidth = 1.6;
    ctx.strokeRect(x - 6, y - 9, 12, 18);
  }
  fillRoundRect(ctx, x - 10, 300, 20, 32, 9, '#4c3018');
  // Lamp room, gallery rail and roof.
  ctx.fillStyle = '#3c4a52';
  ctx.fillRect(x - 27, 142, 54, 8);
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(x - 24 + i * 8, 142); ctx.lineTo(x - 24 + i * 8, 130); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x - 27, 130); ctx.lineTo(x + 27, 130); ctx.stroke();
  glow(ctx, x, 116, 56, 'rgba(255,226,150,0.55)');
  fillRoundRect(ctx, x - 15, 100, 30, 32, 3, '#ffe9b0');
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 15, 100, 30, 32);
  ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x, 132); ctx.stroke();
  circle(ctx, x, 116, 7, '#fff6d8');
  ctx.fillStyle = '#a33b4e';
  ctx.beginPath();
  ctx.moveTo(x - 21, 100); ctx.lineTo(x, 74); ctx.lineTo(x + 21, 100);
  ctx.closePath(); ctx.fill();
  circle(ctx, x, 70, 4.5, '#e9b558');
}

function paintSea(ctx, t) {
  gradientRect(ctx, 0, 300, 600, 200, '#274a72', '#16294a');
  // Moon glitter path and wavelets.
  const rand = seededRandom(8301);
  for (let i = 0; i < 90; i++) {
    const y = 308 + rand() * 180;
    const spread = 26 + (y - 300) * 0.55;
    const x = 82 + (rand() - 0.5) * spread * 2;
    ctx.strokeStyle = `rgba(255,232,180,${0.14 + rand() * 0.3})`;
    ctx.lineWidth = 2;
    const w = 8 + rand() * 22;
    ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(160,205,235,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const x = rand() * 600;
    const y = 312 + rand() * 176;
    const w = 14 + rand() * 26;
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  // Foam along the shore.
  ctx.strokeStyle = 'rgba(240,248,252,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 270; x += 18) {
    const y = 322 + Math.sin(x * 0.09 + t * 1.4) * 3;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function paintBigBoat(ctx, changed, t) {
  const bob = Math.sin(t * 1.1) * 2.5;
  ctx.save();
  ctx.translate(168, 330 + bob);
  ctx.rotate(Math.sin(t * 0.9) * 0.012);
  // Mast, rigging and boom.
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -142); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(40,30,30,0.65)';
  ctx.beginPath(); ctx.moveTo(0, -140); ctx.lineTo(-66, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -140); ctx.lineTo(74, -10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(58, -12); ctx.stroke();
  // Main sail with a painted emblem (difference: star becomes moon).
  ctx.beginPath();
  ctx.moveTo(4, -138);
  ctx.quadraticCurveTo(56, -86, 66, -16);
  ctx.lineTo(4, -16);
  ctx.closePath();
  const sailGrad = ctx.createLinearGradient(0, -140, 70, -10);
  sailGrad.addColorStop(0, '#fbf3df');
  sailGrad.addColorStop(1, '#e6d3ae');
  ctx.fillStyle = sailGrad; ctx.fill();
  ctx.strokeStyle = 'rgba(140,110,70,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(170,140,95,0.45)'; ctx.lineWidth = 1.4;
  for (const f of [0.25, 0.5, 0.75]) {
    ctx.beginPath();
    ctx.moveTo(4, -138 + f * 122);
    ctx.quadraticCurveTo(30 + f * 26, -128 + f * 118, 62 - (1 - f) * 4, -16);
    ctx.stroke();
  }
  if (changed('sail')) {
    circle(ctx, 30, -78, 15, '#2e6f8e');
    circle(ctx, 38, -84, 12.5, '#f3e7cb');
  } else {
    ctx.fillStyle = '#c8433c';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 17 : 7.5;
      const px = 30 + Math.cos(a) * r;
      const py = -78 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
  // Jib sail.
  ctx.beginPath();
  ctx.moveTo(-4, -132);
  ctx.quadraticCurveTo(-44, -76, -60, -16);
  ctx.lineTo(-4, -16);
  ctx.closePath();
  ctx.fillStyle = '#f3e2c2'; ctx.fill();
  ctx.strokeStyle = 'rgba(140,110,70,0.6)'; ctx.stroke();
  // Pennant at the masthead.
  ctx.fillStyle = '#e4572e';
  ctx.beginPath();
  ctx.moveTo(0, -142); ctx.lineTo(26, -136 + Math.sin(t * 3) * 2); ctx.lineTo(0, -130);
  ctx.closePath(); ctx.fill();
  // Hull with painted stripe, portholes and name board.
  ctx.beginPath();
  ctx.moveTo(-78, -14); ctx.lineTo(84, -14); ctx.lineTo(64, 24); ctx.lineTo(-52, 24);
  ctx.closePath();
  ctx.fillStyle = '#7c4a21'; ctx.fill();
  ctx.fillStyle = '#a33b4e';
  ctx.fillRect(-78, -14, 162, 9);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(-70, 12, 142, 5);
  for (const px of [-44, -16, 12, 40]) {
    circle(ctx, px, 2, 6, '#ffd98a');
    ring(ctx, px, 2, 6, '#4c3018', 2);
  }
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MORNING STAR', 2, -19);
  // Lantern at the stern and crates on deck.
  paperLantern(ctx, -64, -34, 11, '#f2b33d', '#c07f1d', true);
  fillRoundRect(ctx, 34, -34, 26, 20, 2, '#9c6a38');
  ctx.strokeStyle = '#6e4a2c'; ctx.lineWidth = 2;
  ctx.strokeRect(34, -34, 26, 20);
  ctx.beginPath(); ctx.moveTo(34, -34); ctx.lineTo(60, -14); ctx.moveTo(60, -34); ctx.lineTo(34, -14); ctx.stroke();
  ctx.restore();
  // Reflection shimmer under the hull.
  ctx.strokeStyle = 'rgba(255,220,170,0.3)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    const y = 362 + i * 9;
    const w = 120 - i * 16;
    ctx.beginPath(); ctx.moveTo(168 - w / 2, y); ctx.lineTo(168 + w / 2, y); ctx.stroke();
  }
}

function paintLittleBoat(ctx, changed, t) {
  const bob = Math.sin(t * 1.3 + 2) * 2;
  ctx.save();
  ctx.translate(322, 368 + bob);
  ctx.rotate(Math.sin(t * 1.1 + 1) * 0.02);
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -96); ctx.stroke();
  // Striped sail.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(3, -92);
  ctx.quadraticCurveTo(38, -52, 44, -12);
  ctx.lineTo(3, -12);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#fbf3df'; ctx.fillRect(0, -96, 48, 88);
  ctx.fillStyle = '#57b6c9';
  for (const y of [-84, -58, -32]) ctx.fillRect(0, y, 48, 11);
  ctx.restore();
  ctx.strokeStyle = 'rgba(90,110,130,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(3, -92); ctx.quadraticCurveTo(38, -52, 44, -12); ctx.lineTo(3, -12); ctx.closePath(); ctx.stroke();
  // Flag (difference: crimson becomes gold).
  ctx.fillStyle = changed('flag') ? '#f2b33d' : '#c8433c';
  ctx.beginPath();
  ctx.moveTo(0, -96); ctx.lineTo(-24, -90 + Math.sin(t * 3.4) * 2); ctx.lineTo(0, -84);
  ctx.closePath(); ctx.fill();
  // Hull, fisherman silhouette and fishing rod.
  ctx.beginPath();
  ctx.moveTo(-52, -10); ctx.lineTo(56, -10); ctx.lineTo(40, 16); ctx.lineTo(-36, 16);
  ctx.closePath();
  ctx.fillStyle = '#2e6f8e'; ctx.fill();
  ctx.fillStyle = '#f2b33d'; ctx.fillRect(-52, -10, 108, 6);
  circle(ctx, -24, -34, 9, '#e8b48c');
  ctx.fillStyle = '#d99a2b';
  ctx.beginPath(); ctx.ellipse(-24, -40, 14, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  fillRoundRect(ctx, -33, -26, 18, 20, 5, '#a33b4e');
  ctx.strokeStyle = '#5d3d24'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-16, -20); ctx.quadraticCurveTo(14, -44, 44, -38); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,240,240,0.7)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(44, -38); ctx.lineTo(44, -6); ctx.stroke();
  circle(ctx, 44, -4, 3, '#e4572e');
  ctx.restore();
}

function paintPier(ctx, changed) {
  // Wooden pier across the foreground with posts, lanterns and crates.
  woodPlanks(ctx, 0, 436, 430, 64, '#6e4a2c', '#4c3018', 16, 8401);
  ctx.fillStyle = 'rgba(255,220,170,0.10)';
  ctx.fillRect(0, 436, 430, 5);
  for (const px of [36, 150, 268, 392]) {
    ctx.fillStyle = '#4c3018';
    ctx.fillRect(px, 424, 13, 76);
    ctx.fillStyle = '#5d3d24';
    ctx.fillRect(px - 2, 420, 17, 8);
    ctx.strokeStyle = 'rgba(220,190,140,0.8)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px - 1, 448); ctx.lineTo(px + 14, 448); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px - 1, 456); ctx.lineTo(px + 14, 456); ctx.stroke();
  }
  // Lantern posts (difference: the left lantern turns teal).
  const lanternPost = (x, body, rib) => {
    ctx.strokeStyle = '#3c2c1c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, 438); ctx.lineTo(x, 348); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 352); ctx.quadraticCurveTo(x + 20, 344, x + 26, 356); ctx.stroke();
    paperLantern(ctx, x + 26, 330, 17, body, rib, true);
  };
  if (changed('lantern')) lanternPost(70, '#3fae9d', '#22756a');
  else lanternPost(70, '#e4572e', '#a83a1d');
  lanternPost(300, '#f2b33d', '#c07f1d');
  // Bunting between the posts.
  buntingString(ctx, 96, 352, 326, 352, 30, ['#e4572e', '#f2b33d', '#3f9d8f', '#e88ca0', '#57b6c9'], 9);
  // Fish crate (difference: one fish missing).
  fillRoundRect(ctx, 176, 408, 76, 34, 3, '#9c6a38');
  ctx.strokeStyle = '#6e4a2c'; ctx.lineWidth = 2.4;
  ctx.strokeRect(176, 408, 76, 34);
  ctx.beginPath(); ctx.moveTo(176, 425); ctx.lineTo(252, 425); ctx.stroke();
  const fish = (x, y, flip) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
    ctx.beginPath(); ctx.ellipse(0, 0, 15, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#9fc6d8'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-22, -7); ctx.lineTo(-22, 7); ctx.closePath();
    ctx.fillStyle = '#6fa3ba'; ctx.fill();
    circle(ctx, 9, -1.5, 2, '#17303e');
    ctx.strokeStyle = 'rgba(70,110,135,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(2, 0, 6, -1.1, 1.1); ctx.stroke();
    ctx.restore();
  };
  fish(202, 404, 1);
  fish(230, 400, -1);
  if (!changed('fish')) fish(216, 392, 1);
  // Barrels, rope coil, anchor and a perched gull.
  const barrel = (x) => {
    ctx.beginPath(); ctx.ellipse(x, 424, 17, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#8a5f36'; ctx.fill();
    ctx.strokeStyle = '#4c3018'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x, 412, 16.4, 5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, 436, 16.4, 5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(76,48,24,0.6)'; ctx.lineWidth = 1.6;
    for (const dx of [-9, 0, 9]) {
      ctx.beginPath(); ctx.moveTo(x + dx, 404); ctx.quadraticCurveTo(x + dx * 1.25, 424, x + dx, 444); ctx.stroke();
    }
  };
  barrel(128);
  barrel(162);
  ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 4;
  for (const r of [16, 11, 6]) {
    ctx.beginPath(); ctx.ellipse(352, 452, r, r * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(404, 396); ctx.lineTo(404, 446); ctx.stroke();
  ring(ctx, 404, 390, 7, '#3c4a52', 4);
  ctx.beginPath(); ctx.moveTo(388, 408); ctx.lineTo(420, 408); ctx.stroke();
  ctx.beginPath(); ctx.arc(404, 428, 20, 0.25, Math.PI - 0.25); ctx.stroke();
  // Gull standing on the right post.
  ctx.beginPath(); ctx.ellipse(398, 408, 15, 9, -0.15, 0, Math.PI * 2);
  ctx.fillStyle = '#f2f2f5'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(394, 406, 10, 5.5, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = '#c8d2dc'; ctx.fill();
  circle(ctx, 412, 400, 6.5, '#f2f2f5');
  ctx.fillStyle = '#f2b33d';
  ctx.beginPath(); ctx.moveTo(418, 399); ctx.lineTo(428, 402); ctx.lineTo(418, 404); ctx.closePath(); ctx.fill();
  circle(ctx, 414, 398, 1.8, '#17303e');
  ctx.strokeStyle = '#e4572e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(396, 416); ctx.lineTo(396, 424); ctx.moveTo(404, 416); ctx.lineTo(404, 424); ctx.stroke();
  paintBuoy(ctx, changed);
}

function paintBuoy(ctx, changed) {
  // Striped buoy bobbing right of the pier (difference: a stripe missing).
  const x = 452;
  const y = 408;
  ctx.strokeStyle = 'rgba(240,248,252,0.5)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.ellipse(x, y + 26, 34, 8, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 30, 48, 10, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 24); ctx.lineTo(x - 13, y - 22); ctx.lineTo(x + 13, y - 22); ctx.lineTo(x + 20, y + 24);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#f2ead8'; ctx.fillRect(x - 22, y - 24, 44, 50);
  ctx.fillStyle = '#c8433c';
  ctx.fillRect(x - 22, y - 22, 44, 13);
  if (!changed('buoy')) ctx.fillRect(x - 22, y + 2, 44, 13);
  ctx.fillStyle = 'rgba(0,0,0,0.13)'; ctx.fillRect(x + 6, y - 24, 16, 50);
  ctx.restore();
  ctx.strokeStyle = '#8a2f2a'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 24); ctx.lineTo(x - 13, y - 22); ctx.lineTo(x + 13, y - 22); ctx.lineTo(x + 20, y + 24);
  ctx.stroke();
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x, y - 38); ctx.stroke();
  glow(ctx, x, y - 44, 26, 'rgba(255,120,100,0.45)');
  circle(ctx, x, y - 44, 6, '#ff6b5e');
  circle(ctx, x - 2, y - 46, 2, '#ffd9d4');
}
