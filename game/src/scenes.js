// Harbour Lights: the three hand-drawn scenes. Every scene is drawn twice —
// once as the original (variant 'A', left panel) and once as the changed one
// (variant 'B', right panel) — and every difference is a small conditional
// inside the draw, so the two pictures are genuinely near-identical. All art is
// original canvas vector drawing: no images, no copied characters, no fonts
// beyond the system font. Panel-local coordinates run 0..600 by 0..480.
//
// DIFFS[level] lists the seven differences of each level: the centre (in
// panel-local coordinates), the hit radius, and the short name the game speaks
// aloud when the player finds it.

export const DIFFS = [
  [
    { x: 90, y: 70, r: 26, name: 'the sun lost three rays' },
    { x: 520, y: 120, r: 22, name: 'the lighthouse flag turned blue' },
    { x: 430, y: 300, r: 24, name: 'the lighthouse window went dark' },
    { x: 150, y: 380, r: 26, name: 'the cat lowered its tail' },
    { x: 300, y: 430, r: 20, name: 'the buoy lost its white stripe' },
    { x: 210, y: 180, r: 22, name: 'a gull flew away' },
    { x: 540, y: 420, r: 24, name: 'the number 7 vanished from the crate' },
  ],
  [
    { x: 120, y: 90, r: 22, name: 'a paper lantern went missing' },
    { x: 480, y: 200, r: 24, name: 'the bathhouse sign went blank' },
    { x: 300, y: 400, r: 26, name: 'the snowman lost its carrot nose' },
    { x: 90, y: 330, r: 20, name: 'an orange rolled off the stall' },
    { x: 540, y: 90, r: 22, name: 'the chimney smoke thinned out' },
    { x: 210, y: 250, r: 20, name: 'the bicycle lost its basket' },
    { x: 430, y: 330, r: 24, name: 'the cat slipped out of the window' },
  ],
  [
    { x: 90, y: 80, r: 20, name: 'the moon lost a crater' },
    { x: 300, y: 380, r: 18, name: 'a koi swam away' },
    { x: 520, y: 240, r: 20, name: 'the stone lantern went out' },
    { x: 180, y: 300, r: 18, name: 'a firefly blinked out' },
    { x: 430, y: 140, r: 18, name: 'the little bird flew off the pine' },
    { x: 250, y: 440, r: 20, name: 'a stepping stone sank away' },
    { x: 560, y: 420, r: 18, name: 'the frog hopped off its stone' },
  ],
];

// Small drawing helpers shared by the scenes.
function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function poly(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function text(ctx, str, x, y, size, color, align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// Seeded speckles: the same seed gives the same flakes / fireflies every run.
function speckles(seed, count, w, h) {
  let a = seed | 0;
  const out = [];
  for (let i = 0; i < count; i += 1) {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const x = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    a = (a + 0x6d2b79f5) | 0;
    t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const y = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    out.push([x * w, y * h]);
  }
  return out;
}

// ---- Level 1 — Dawn Harbour -------------------------------------------------
// Pale dawn sky, a low sun, three clouds, a sea band, a red-banded lighthouse,
// two boats, a pier with a cat on a crate, five buoys and a little hut.
function drawHarbour(ctx, variant) {
  const b = variant === 'B';
  // Sky and sun.
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#fbe3b0');
  sky.addColorStop(0.55, '#f7c98d');
  sky.addColorStop(1, '#e8a56b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 600, 300);
  // Sun with rays: A has 8 rays, B has 5.
  ctx.fillStyle = '#fff3c4';
  circle(ctx, 90, 70, 34);
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const rays = b ? 5 : 8;
  for (let i = 0; i < rays; i += 1) {
    const a = (i / rays) * Math.PI * 2 + 0.3;
    line(ctx, 90 + Math.cos(a) * 44, 70 + Math.sin(a) * 44, 90 + Math.cos(a) * 62, 70 + Math.sin(a) * 62);
  }
  // Clouds.
  ctx.fillStyle = '#fff8ec';
  ellipse(ctx, 300, 80, 64, 20); ellipse(ctx, 330, 70, 44, 18); ellipse(ctx, 270, 72, 40, 16);
  ellipse(ctx, 470, 60, 52, 16); ellipse(ctx, 500, 52, 34, 14);
  ellipse(ctx, 160, 140, 46, 14); ellipse(ctx, 185, 132, 30, 12);
  // Gulls: A has 3, B has 2 (the middle one is gone).
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 3;
  const gulls = b ? [[170, 180], [250, 165]] : [[170, 180], [210, 172], [250, 165]];
  for (const [gx, gy] of gulls) {
    ctx.beginPath();
    ctx.moveTo(gx - 12, gy);
    ctx.quadraticCurveTo(gx - 5, gy - 9, gx, gy);
    ctx.quadraticCurveTo(gx + 5, gy - 9, gx + 12, gy);
    ctx.stroke();
  }
  // Sea.
  const sea = ctx.createLinearGradient(0, 300, 0, 480);
  sea.addColorStop(0, '#7fb3c8');
  sea.addColorStop(1, '#4a7d99');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 300, 600, 180);
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2;
  for (const wy of [330, 360, 395, 430, 460]) {
    ctx.beginPath();
    for (let x = 0; x <= 600; x += 30) {
      const y = wy + Math.sin(x / 55 + wy) * 3;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Lighthouse, centre-right, with red bands.
  ctx.fillStyle = '#f4ede0';
  ctx.fillRect(400, 130, 60, 190);
  ctx.fillStyle = '#c94f43';
  ctx.fillRect(400, 165, 60, 26);
  ctx.fillRect(400, 225, 60, 26);
  ctx.fillStyle = '#33404f';
  ctx.fillRect(392, 108, 76, 24);
  poly(ctx, [[392, 108], [468, 108], [430, 84]]);
  // Flag on the lighthouse: A red, B blue.
  ctx.strokeStyle = '#33404f';
  ctx.lineWidth = 3;
  line(ctx, 430, 84, 430, 52);
  ctx.fillStyle = b ? '#3f6fb5' : '#c94f43';
  poly(ctx, [[430, 52], [468, 60], [430, 70]]);
  // Lighthouse window: A lit yellow, B dark.
  ctx.fillStyle = b ? '#2c3540' : '#ffd76a';
  ctx.fillRect(420, 285, 20, 24);
  ctx.strokeStyle = '#33404f';
  ctx.lineWidth = 2;
  ctx.strokeRect(420, 285, 20, 24);
  // Boats.
  drawBoat(ctx, 120, 340, '#8a5a3b');
  drawBoat(ctx, 300, 360, '#5b7a4a');
  // Buoys: five, the middle one striped in A and plain in B.
  const buoyX = [60, 180, 300, 420, 540];
  for (let i = 0; i < buoyX.length; i += 1) {
    ctx.fillStyle = '#e8722a';
    circle(ctx, buoyX[i], 430, 12);
    ctx.fillStyle = '#e8722a';
    ctx.fillRect(buoyX[i] - 4, 412, 8, 8);
    if (i === 2 && !b) {
      ctx.fillStyle = '#fff8ec';
      ctx.fillRect(buoyX[i] - 12, 426, 24, 7);
    }
  }
  // Pier and hut.
  ctx.fillStyle = '#7a5a3a';
  ctx.fillRect(0, 452, 600, 28);
  ctx.fillStyle = '#8a6a45';
  for (let x = 10; x < 600; x += 46) ctx.fillRect(x, 452, 30, 28);
  ctx.fillStyle = '#a9805a';
  ctx.fillRect(500, 400, 100, 52);
  poly(ctx, [[492, 400], [608, 400], [550, 372]]);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(516, 418, 18, 18);
  ctx.fillStyle = '#2c3540';
  ctx.fillRect(560, 418, 18, 18);
  // Crate on the pier: A is painted with a "7", B is blank.
  ctx.fillStyle = '#b98a4e';
  ctx.fillRect(516, 408, 48, 44);
  ctx.strokeStyle = '#7a5a3a';
  ctx.lineWidth = 3;
  ctx.strokeRect(516, 408, 48, 44);
  if (!b) text(ctx, '7', 540, 431, 30, '#5a3a1e');
  // Orange cat on the crate: tail up in A, tail down in B; collar dot only in A.
  drawCat(ctx, 150, 380, b);
  // Rope coils by the hut.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(470, 462, 14, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(470, 462, 8, 0, Math.PI * 2); ctx.stroke();
}

function drawBoat(ctx, x, y, color) {
  ctx.fillStyle = color;
  poly(ctx, [[x - 34, y], [x + 34, y], [x + 22, y + 16], [x - 22, y + 16]]);
  ctx.strokeStyle = '#33404f';
  ctx.lineWidth = 3;
  line(ctx, x, y, x, y - 34);
  ctx.fillStyle = '#f4ede0';
  poly(ctx, [[x + 2, y - 32], [x + 2, y - 4], [x + 26, y - 4]]);
}

function drawCat(ctx, x, y, tailDown) {
  // Sitting orange cat, drawn from simple shapes.
  ctx.fillStyle = '#e8963c';
  ellipse(ctx, x, y + 8, 20, 16); // body
  circle(ctx, x - 4, y - 12, 13); // head
  poly(ctx, [[x - 14, y - 20], [x - 10, y - 32], [x - 4, y - 21]]); // left ear
  poly(ctx, [[x + 2, y - 21], [x + 8, y - 32], [x + 12, y - 20]]); // right ear
  // Tail: up in A, drooping in B.
  ctx.strokeStyle = '#e8963c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailDown) {
    ctx.moveTo(x + 18, y + 12);
    ctx.quadraticCurveTo(x + 34, y + 16, x + 30, y + 30);
  } else {
    ctx.moveTo(x + 18, y + 12);
    ctx.quadraticCurveTo(x + 34, y + 2, x + 30, y - 16);
  }
  ctx.stroke();
  // Eyes and collar dot (A only).
  ctx.fillStyle = '#2c2c2c';
  circle(ctx, x - 9, y - 13, 2);
  circle(ctx, x + 1, y - 13, 2);
  if (!tailDown) {
    ctx.fillStyle = '#c94f43';
    circle(ctx, x - 4, y + 2, 3);
  }
}

// ---- Level 2 — Snow Market Street -------------------------------------------
// A snowy street: three shop fronts, paper lanterns strung across, a snowman, a
// fruit stall, a bicycle, a cat in a window, chimney smoke and falling snow.
function drawMarket(ctx, variant) {
  const b = variant === 'B';
  // Sky and rooftops.
  ctx.fillStyle = '#dfe9f2';
  ctx.fillRect(0, 0, 600, 480);
  ctx.fillStyle = '#c8d6e2';
  poly(ctx, [[0, 0], [600, 0], [600, 70], [0, 110]]);
  // Chimney with smoke: A has 3 puffs, B has 2.
  ctx.fillStyle = '#8a6a5a';
  ctx.fillRect(528, 30, 26, 60);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  const puffs = b ? [[540, 12, 12], [552, -2, 9]] : [[534, 14, 12], [546, 0, 10], [560, -12, 8]];
  for (const [px, py, pr] of puffs) circle(ctx, px, Math.max(py, 2), pr);
  // Paper lanterns strung across: A has 5, B has 4 (second from the left gone).
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.quadraticCurveTo(300, 130, 600, 60);
  ctx.stroke();
  const lanternX = [60, 120, 240, 360, 480];
  for (let i = 0; i < lanternX.length; i += 1) {
    if (b && i === 1) continue;
    const lx = lanternX[i];
    const ly = 60 + Math.sin((lx / 600) * Math.PI) * 52;
    ctx.strokeStyle = '#5a4632';
    line(ctx, lx, ly - 14, lx, ly - 4);
    ctx.fillStyle = '#e5534b';
    ellipse(ctx, lx, ly + 8, 13, 16);
    ctx.fillStyle = '#ffd76a';
    ctx.fillRect(lx - 2, ly - 10, 4, 4);
    ctx.fillRect(lx - 2, ly + 22, 4, 4);
  }
  // Shop fronts.
  drawShop(ctx, 20, 180, 170, 200, '#b5533c', '米', b);
  drawShop(ctx, 215, 180, 170, 200, '#3c6e8f', '湯', b, true);
  drawShop(ctx, 410, 180, 170, 200, '#5b7a4a', '茶', b);
  // Snowman: carrot nose in A, none in B.
  ctx.fillStyle = '#ffffff';
  circle(ctx, 300, 440, 34);
  circle(ctx, 300, 396, 26);
  circle(ctx, 300, 362, 20);
  ctx.fillStyle = '#2c2c2c';
  circle(ctx, 292, 356, 3); circle(ctx, 308, 356, 3);
  circle(ctx, 300, 392, 3); circle(ctx, 300, 404, 3); circle(ctx, 300, 436, 3);
  if (!b) {
    ctx.fillStyle = '#e8722a';
    poly(ctx, [[318, 362], [344, 366], [318, 370]]);
  }
  ctx.fillStyle = '#3c6e8f';
  ctx.fillRect(282, 338, 36, 8);
  ctx.fillRect(288, 322, 24, 18);
  // Fruit stall with oranges: A has 6, B has 5.
  ctx.fillStyle = '#7a5a3a';
  ctx.fillRect(40, 330, 110, 12);
  ctx.fillRect(48, 342, 10, 40);
  ctx.fillRect(132, 342, 10, 40);
  const orangeX = b ? [58, 78, 98, 118, 138] : [54, 74, 94, 114, 134, 144];
  ctx.fillStyle = '#f08c1e';
  for (const ox of orangeX) circle(ctx, ox, 318, 10);
  ctx.fillStyle = '#3f7a3a';
  for (const ox of orangeX) ellipse(ctx, ox + 3, 306, 4, 2);
  // Bicycle: basket in A, none in B.
  drawBicycle(ctx, 210, 250, b);
  // Window cat: in the window in A, an empty curtained window in B.
  ctx.fillStyle = '#f4ede0';
  ctx.fillRect(408, 300, 64, 60);
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 3;
  ctx.strokeRect(408, 300, 64, 60);
  line(ctx, 440, 300, 440, 360);
  if (!b) {
    drawCatSmall(ctx, 440, 336);
  } else {
    ctx.fillStyle = '#c98a7a';
    ctx.fillRect(412, 304, 12, 52);
    ctx.fillRect(456, 304, 12, 52);
  }
  // Falling snow, seeded so both panels match.
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [sx, sy] of speckles(20261215, 90, 600, 480)) circle(ctx, sx, sy, 2.4);
  // Snow ground.
  ctx.fillStyle = '#f4f8fb';
  ctx.fillRect(0, 448, 600, 32);
  ctx.fillStyle = '#e2edf4';
  ellipse(ctx, 120, 452, 90, 8); ellipse(ctx, 420, 456, 110, 9);
}

function drawShop(ctx, x, y, w, h, color, signChar, b, isBathhouse) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#f4ede0';
  ctx.fillRect(x, y, w, 26);
  ctx.fillStyle = '#2c2c2c';
  ctx.fillRect(x + 16, y + 60, 52, 90);
  ctx.fillRect(x + w - 68, y + 60, 52, 90);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(x + 16, y + 60, 52, 40);
  ctx.fillRect(x + w - 68, y + 60, 52, 40);
  // Hanging sign: the bathhouse sign reads "湯" in A and is blank in B.
  ctx.fillStyle = '#f4ede0';
  ctx.fillRect(x + w / 2 - 24, y + 110, 48, 48);
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + w / 2 - 24, y + 110, 48, 48);
  if (!(isBathhouse && b)) text(ctx, signChar, x + w / 2, y + 136, 30, '#2c2c2c');
  // Awning.
  ctx.fillStyle = '#e8e0d0';
  ctx.fillRect(x - 6, y + 26, w + 12, 18);
  ctx.fillStyle = color;
  for (let ax = x - 6; ax < x + w + 6; ax += 24) ctx.fillRect(ax, y + 26, 12, 18);
}

function drawBicycle(ctx, x, y, basketMissing) {
  ctx.strokeStyle = '#33404f';
  ctx.lineWidth = 3;
  circle(ctx, x - 26, y + 18, 14);
  circle(ctx, x + 26, y + 18, 14);
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 18); ctx.lineTo(x - 4, y - 8); ctx.lineTo(x + 26, y + 18);
  ctx.moveTo(x - 4, y - 8); ctx.lineTo(x + 10, y - 8); ctx.lineTo(x + 26, y + 18);
  ctx.moveTo(x - 4, y - 8); ctx.lineTo(x - 12, y + 18);
  ctx.stroke();
  ctx.fillStyle = '#33404f';
  ctx.fillRect(x + 6, y - 12, 16, 4);
  if (!basketMissing) {
    ctx.strokeStyle = '#8a6a45';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 22, y - 14, 18, 14);
    ctx.beginPath();
    ctx.moveTo(x + 22, y - 7); ctx.lineTo(x + 40, y - 7);
    ctx.moveTo(x + 28, y - 14); ctx.lineTo(x + 28, y);
    ctx.moveTo(x + 34, y - 14); ctx.lineTo(x + 34, y);
    ctx.stroke();
  }
}

function drawCatSmall(ctx, x, y) {
  ctx.fillStyle = '#3a3a3a';
  ellipse(ctx, x, y + 8, 16, 12);
  circle(ctx, x, y - 8, 10);
  poly(ctx, [[x - 8, y - 14], [x - 6, y - 24], [x - 1, y - 15]]);
  poly(ctx, [[x + 1, y - 15], [x + 6, y - 24], [x + 8, y - 14]]);
  ctx.fillStyle = '#ffd76a';
  circle(ctx, x - 4, y - 9, 1.6);
  circle(ctx, x + 4, y - 9, 1.6);
}

// ---- Level 3 — Firefly Garden at Night --------------------------------------
// A dark garden: a cratered moon, a pond with koi, a stone lantern, a wooden
// gate, a pine with a little bird, stepping stones, a frog, and fireflies.
function drawGarden(ctx, variant) {
  const b = variant === 'B';
  // Night sky and stars.
  const sky = ctx.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#16213a');
  sky.addColorStop(1, '#2c4a6b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 600, 480);
  ctx.fillStyle = '#fff8d6';
  for (const [sx, sy] of speckles(777, 40, 600, 200)) circle(ctx, sx, sy, 1.6);
  // Moon: A has 2 craters, B has 1.
  ctx.fillStyle = '#f6ead0';
  circle(ctx, 90, 80, 34);
  ctx.fillStyle = '#d9c9a3';
  circle(ctx, 78, 70, 7);
  if (!b) circle(ctx, 102, 92, 5);
  // Pine tree with a little bird on a branch in A, none in B.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(420, 200, 18, 120);
  ctx.fillStyle = '#2e5d33';
  poly(ctx, [[370, 220], [488, 220], [429, 130]]);
  poly(ctx, [[384, 180], [474, 180], [429, 104]]);
  poly(ctx, [[398, 140], [460, 140], [429, 78]]);
  if (!b) {
    ctx.fillStyle = '#e8a13c';
    circle(ctx, 452, 128, 7);
    ellipse(ctx, 452, 134, 5, 4);
    poly(ctx, [[445, 124], [443, 116], [449, 122]]);
    ctx.fillStyle = '#2c2c2c';
    circle(ctx, 454, 126, 1.4);
  }
  // Wooden garden gate.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(40, 150, 14, 130);
  ctx.fillRect(150, 150, 14, 130);
  ctx.fillRect(34, 146, 136, 12);
  ctx.fillRect(34, 196, 136, 10);
  ctx.fillRect(34, 246, 136, 10);
  // Pond with koi: A has 4, B has 3.
  ctx.fillStyle = '#1d4e5e';
  ellipse(ctx, 300, 380, 130, 55);
  ctx.fillStyle = '#2a6b7d';
  ellipse(ctx, 300, 376, 118, 46);
  const koi = b
    ? [[250, 370, '#f2f2f2'], [310, 392, '#e8722a'], [350, 364, '#f2f2f2']]
    : [[250, 370, '#f2f2f2'], [285, 352, '#e8722a'], [310, 392, '#e8722a'], [350, 364, '#f2f2f2']];
  for (const [kx, ky, kc] of koi) drawKoi(ctx, kx, ky, kc);
  // Stepping stones: A has 5, B has 4.
  ctx.fillStyle = '#8a8f96';
  const stones = b ? [[180, 440], [220, 428], [290, 442], [330, 428]] : [[170, 440], [210, 428], [250, 442], [290, 428], [330, 442]];
  for (const [sx, sy] of stones) ellipse(ctx, sx, sy, 22, 9);
  // Stone lantern: flame lit in A, unlit in B.
  drawStoneLantern(ctx, 520, 240, !b);
  // Frog on a stone: present in A, the stone is empty in B.
  ctx.fillStyle = '#7a7f86';
  ellipse(ctx, 560, 424, 24, 10);
  if (!b) drawFrog(ctx, 560, 408);
  // Fireflies: A has 7, B has 6 (the one near the pine is gone).
  const flies = b
    ? [[120, 260], [200, 200], [260, 280], [330, 220], [420, 300], [500, 330]]
    : [[120, 260], [180, 300], [200, 200], [260, 280], [330, 220], [420, 300], [500, 330]];
  for (const [fx, fy] of flies) {
    ctx.fillStyle = '#d8f79a';
    circle(ctx, fx, fy, 3.4);
    ctx.fillStyle = 'rgba(216,247,154,0.25)';
    circle(ctx, fx, fy, 9);
  }
  // Grass at the bottom.
  ctx.fillStyle = '#22452a';
  ctx.fillRect(0, 452, 600, 28);
  ctx.strokeStyle = '#2e5d33';
  ctx.lineWidth = 2;
  for (let gx = 20; gx < 600; gx += 34) {
    ctx.beginPath();
    ctx.moveTo(gx, 452);
    ctx.lineTo(gx + 4, 440);
    ctx.stroke();
  }
}

function drawKoi(ctx, x, y, color) {
  ctx.fillStyle = color;
  ellipse(ctx, x, y, 16, 7);
  poly(ctx, [[x - 14, y], [x - 24, y - 7], [x - 24, y + 7]]);
  ctx.fillStyle = '#2c2c2c';
  circle(ctx, x + 10, y - 2, 1.6);
}

function drawStoneLantern(ctx, x, y, lit) {
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(x - 8, y + 18, 16, 22);
  ctx.fillRect(x - 16, y + 40, 32, 8);
  ctx.fillRect(x - 20, y - 6, 40, 24);
  ctx.fillRect(x - 26, y - 18, 52, 12);
  poly(ctx, [[x - 30, y - 18], [x + 30, y - 18], [x, y - 38]]);
  ctx.fillStyle = lit ? '#ffd76a' : '#3a3f45';
  circle(ctx, x, y + 6, 7);
  if (lit) {
    ctx.fillStyle = 'rgba(255,215,106,0.25)';
    circle(ctx, x, y + 6, 16);
  }
}

function drawFrog(ctx, x, y) {
  ctx.fillStyle = '#5da24a';
  ellipse(ctx, x, y, 14, 10);
  circle(ctx, x - 8, y - 9, 6);
  circle(ctx, x + 8, y - 9, 6);
  ctx.fillStyle = '#2c2c2c';
  circle(ctx, x - 8, y - 10, 2.4);
  circle(ctx, x + 8, y - 10, 2.4);
  ctx.strokeStyle = '#3f7a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 4);
  ctx.quadraticCurveTo(x, y + 8, x + 6, y + 4);
  ctx.stroke();
}

// ---- Entry point ------------------------------------------------------------

/** Draw level `level` (0, 1 or 2), variant 'A' (original) or 'B' (changed). */
export function drawScene(ctx, level, variant) {
  if (level === 0) drawHarbour(ctx, variant);
  else if (level === 1) drawMarket(ctx, variant);
  else drawGarden(ctx, variant);
}
