// Padding · "Add padding": the crammed grid, the phone, and the padding that opens it into three rows.
// Pure function of t: window.seek(t) paints frame t. Springs from motion.js; camera moves on camMove.
(() => {
const MODE = window.MODE || 'test';                 // 'poster' (static beat 4) or 'test' (the 4 s signature)
const q = new URLSearchParams(location.search);
const W = +(q.get('w') || 1080), H = +(q.get('h') || 1350);
const { spring, swapAlpha, clamp, lerp } = Object.assign({ clamp: (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp: (a, b, u) => a + (b - a) * u }, Motion);
const camMove = (t, tc, tau) => t < tc ? 0.5 * Math.exp((t - tc) / tau) : 1 - 0.5 * Math.exp(-(t - tc) / tau);
const camInv = (u, tc, tau) => u <= 0 ? -9 : u >= 1 ? 99 : (u < .5 ? tc + tau * Math.log(2 * u) : tc - tau * Math.log(2 * (1 - u)));
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const INK = '#0b0c0e', PAPER = '#ffffff', LINE = '#d9dce1', GRAPHITE = '#2a2d33', STEEL = '#6a707b', GREEN = '#1e7b4f', MIST = '#f1f2f4';
const AMBER = [242, 176, 92];                       // their caution #9a5b00 pushed to a warm glow: strain
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');

// ---------- the nine cards the mess becomes (three rows: Orders · Stock · Money) ----------
const CARDS = [
  { row: 0, title: 'Bayo Stores', sub: '20 cartons', pill: 'Delivered', ini: 'BS' },
  { row: 0, title: 'Kemi Foods', sub: '12 bags', pill: 'Paid', ini: 'KF' },
  { row: 0, title: 'Tola Mart', sub: '8 cartons', pill: 'Today', ini: 'TM' },
  { row: 1, title: 'Indomie', sub: '40 cartons', img: 'cartons' },
  { row: 1, title: 'Rice', sub: '12 bags', img: 'sacks' },
  { row: 1, title: 'Palm oil', sub: '25 litres', img: 'jugs' },
  { row: 2, title: 'Today', sub: '₦240,500' },
  { row: 2, title: 'Kemi Foods', sub: '₦85,000 paid' },
  { row: 2, title: 'This month', sub: '₦4.2m', tick: true },
];
const ROWS = ['Orders', 'Stock', 'Money'];
const CW = 290, CH = 168, GAP = 22, LABH = 58, RGAP = 46;
const gridW = 3 * CW + 2 * GAP, gridH = 3 * (LABH + CH) + 2 * RGAP;
const gx0 = (W - gridW) / 2, gy0 = (H - gridH) / 2 - 24;
CARDS.forEach((c, i) => { const col = i % 3; c.x = gx0 + col * (CW + GAP); c.y = gy0 + c.row * (LABH + CH + RGAP) + LABH; c.w = CW; c.h = CH; });

// ---------- the crammed grid: everything packed edge to edge, no gaps ----------
const CHATS = [['20 cartons pls', 0], ['did you see my transfer?', 7], ['same as last week', 1], ['send 12 bags today', 1], ['pls confirm my order', 2],
  ['how far with delivery?', 0], ['I sent 85k', 7], ['rice don finish?', 4], ['abeg reply', 2], ['8 cartons for Tola', 2], ['when is restock?', 3], ['balance?', 6]];
const NOTES = [['Bayo – 20 ctn', 0], ['Indomie 40 ctn', 3], ['Rice 12 bags', 4], ['Kemi paid 85k?', 7], ['oil 25L', 5], ['Tola 8 ctn', 2], ['owe 310k', 8], ['restock Fri', 3]];
const SHEET = [['₦85,000', 7], ['#REF!', 8], ['20', 0], ['₦240,500', 6], ['40', 3], ['₦3.6m', 8], ['12', 4], ['₦4.2m', 8], ['25', 5], ['=SUM(?)', 6]];
const PHOTOS = [['market', 2], ['trader', 1], ['cartons', 3], ['pallets', 0], ['sacks', 4], ['jugs', 5]];
const R = mulberry32(48);
const cells = [];
{
  let y = -70, n = 0;
  while (y < H + 70) {
    const rh = [104, 126, 150][Math.floor(R() * 3)];
    let x = -80 - R() * 60;
    while (x < W + 80) {
      const rw = 150 + Math.floor(R() * 190);
      const k = n++, r = R();
      let c;
      if (r < .34) { const d = CHATS[k % CHATS.length]; c = { kind: 'chat', text: d[0], card: d[1] }; }
      else if (r < .55) { const d = NOTES[k % NOTES.length]; c = { kind: 'note', text: d[0], card: d[1] }; }
      else if (r < .80) { const d = SHEET[k % SHEET.length]; c = { kind: 'sheet', text: d[0], card: d[1] }; }
      else { const d = PHOTOS[k % PHOTOS.length]; c = { kind: 'photo', img: d[0], card: d[1] }; }
      Object.assign(c, { x: x - 3, y: y - 3, w: rw + 6, h: rh + 6, rot: (R() - .5) * 0.05, seed: R() });
      cells.push(c); x += rw;
    }
    y += rh;
  }
}
const PH = { x: W / 2 - 160, y: 700 - 330, w: 320, h: 660 };   // the phone, the only light in the room
const PHC = { x: PH.x + PH.w / 2, y: PH.y + PH.h / 2 };

// ---------- images: real colour (day) and amber duotone (night: strain) ----------
const IMG = {}, DUO = {};
const SRC = { market: 'market', trader: 'trader', cartons: 'cartons', pallets: 'pallets', sacks: 'sacks', jugs: 'jugs' };
function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; }); }
function duotone(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d');
  g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) { const l = (0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]) / 255, e = Math.pow(l, 1.15);
    p[i] = 14 + e * (AMBER[0] - 14); p[i + 1] = 12 + e * (AMBER[1] - 12); p[i + 2] = 10 + e * (AMBER[2] - 10) * .9; }
  g.putImageData(d, 0, 0); return c;
}
function cover(g, img, x, y, w, h, fx = .5, fy = .5) {
  const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s;
  g.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h);
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); };
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

// light from the phone: the crammed mess is only seen where the phone lights it
const lightAt = (x, y, glow) => { const dx = (x - PHC.x) / 520, dy = (y - PHC.y) / 600; return 0.16 + glow * 0.95 * Math.exp(-(dx * dx + dy * dy) * 1.4); };

// ---------- the light line that opens the padding ----------
const LT = { tc: 1.25, tau: 0.2 };
const lineX = t => -160 + (W + 320) * camMove(t, LT.tc, LT.tau);
const passT = x => camInv((x + 160) / (W + 320), LT.tc, LT.tau);

function drawNightCell(g, c, L, k) {
  const a = 1 - k;                                   // night look drains as padding opens
  if (c.kind === 'photo') {
    cover(g, DUO[c.img], c.x, c.y, c.w, c.h, .3 + c.seed * .4, .5);
  } else {
    const base = c.kind === 'chat' ? [34, 32, 30] : c.kind === 'note' ? [58, 48, 32] : [24, 25, 28];
    g.fillStyle = rgb(base); g.fillRect(c.x, c.y, c.w, c.h);
    if (c.kind === 'sheet') { g.strokeStyle = 'rgba(120,110,95,.35)'; g.lineWidth = 2;
      for (let xx = c.x + 70; xx < c.x + c.w; xx += 70) { g.beginPath(); g.moveTo(xx, c.y); g.lineTo(xx, c.y + c.h); g.stroke(); }
      g.beginPath(); g.moveTo(c.x, c.y + c.h / 2); g.lineTo(c.x + c.w, c.y + c.h / 2); g.stroke(); }
    if (c.kind === 'note') { g.strokeStyle = 'rgba(150,120,80,.4)'; g.lineWidth = 2;
      for (let yy = c.y + 34; yy < c.y + c.h; yy += 34) { g.beginPath(); g.moveTo(c.x, yy); g.lineTo(c.x + c.w, yy); g.stroke(); } }
    g.save(); g.beginPath(); g.rect(c.x, c.y, c.w, c.h); g.clip();
    if (c.kind === 'chat') {
      g.font = '500 26px HG'; const tw = g.measureText(c.text).width;
      const bw = tw + 34, bx = c.x + (c.seed > .5 ? 14 : c.w - bw - 14);
      g.fillStyle = 'rgba(70,64,56,1)'; rr(g, bx, c.y + c.h / 2 - 32, bw, 64, 22); g.fill();
      g.fillStyle = rgb(mix([255, 236, 205], AMBER, .25)); g.textBaseline = 'middle';
      g.fillText(c.text, bx + 17, c.y + c.h / 2);
    } else if (c.kind === 'note') {
      g.fillStyle = 'rgba(255,232,190,1)'; g.font = '600 40px Caveat'; g.textBaseline = 'middle';
      g.fillText(c.text, c.x + 16, c.y + c.h / 2 + 2, c.w - 26);
    } else {
      g.fillStyle = c.text.startsWith('#') || c.text.startsWith('=') ? 'rgba(255,170,140,1)' : 'rgba(240,222,190,1)';
      g.font = '600 28px HG'; g.textBaseline = 'middle'; g.textAlign = 'right';
      g.fillText(c.text, c.x + c.w - 16, c.y + c.h / 4 + 2); g.textAlign = 'left';
    }
    g.restore();
  }
  g.fillStyle = `rgba(6,6,7,${(1 - L) * a})`; g.fillRect(c.x, c.y, c.w, c.h);   // the dark where the phone's light doesn't reach
  g.strokeStyle = `rgba(0,0,0,${.55 * a})`; g.lineWidth = 3; g.strokeRect(c.x, c.y, c.w, c.h);  // crammed seams
}

function drawCardFace(g, cd, x, y, w, h, a) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  let tx = x + 26;
  if (cd.img) { const s = h - 44; g.save(); rr(g, x + 22, y + 22, s, s, 14); g.clip(); cover(g, IMG[SRC[cd.img]], x + 22, y + 22, s, s, cd.img === 'sacks' ? .38 : .5, .5); g.restore(); tx = x + 22 + s + 20; }
  if (cd.ini) { const s = 72; g.fillStyle = MIST; rr(g, x + 22, y + 26, s, s, 14); g.fill(); g.fillStyle = INK; g.font = '700 28px HG'; g.textAlign = 'center'; g.fillText(cd.ini, x + 22 + s / 2, y + 26 + s / 2 + 10); g.textAlign = 'left'; tx = x + 22 + s + 18; }
  g.fillStyle = INK; g.textBaseline = 'alphabetic';
  g.font = '700 31px HG'; g.fillText(cd.title, tx, y + 64, x + w - tx - 16);
  g.fillStyle = GRAPHITE; g.font = `500 ${cd.row === 2 ? 34 : 27}px HG`; g.fillText(cd.sub, tx, y + (cd.row === 2 ? 112 : 104), x + w - tx - 16);
  if (cd.pill) { g.font = '600 22px HG'; const pw = g.measureText(cd.pill).width + 28; g.strokeStyle = LINE; g.lineWidth = 2; rr(g, tx, y + 122, pw, 34, 17); g.stroke(); g.fillStyle = GRAPHITE; g.fillText(cd.pill, tx + 14, y + 146); }
  g.restore();
}

function drawPhone(g, t, glow, k, badge) {
  const P = PH;
  // the phone throws light: a warm pool on everything around it
  const pool = g.createRadialGradient(PHC.x, PHC.y + 40, 40, PHC.x, PHC.y + 40, 620);
  pool.addColorStop(0, rgb(AMBER, .30 * glow * (1 - k))); pool.addColorStop(.5, rgb(AMBER, .10 * glow * (1 - k))); pool.addColorStop(1, rgb(AMBER, 0));
  g.fillStyle = pool; g.fillRect(0, 0, W, H);
  g.save();
  g.shadowColor = rgb(AMBER, .55 * glow); g.shadowBlur = 90;
  g.fillStyle = '#050506'; rr(g, P.x, P.y, P.w, P.h, 52); g.fill();
  g.restore();
  // rim light on the body edge
  const rim = g.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); rim.addColorStop(0, 'rgba(255,230,190,.55)'); rim.addColorStop(.5, 'rgba(255,255,255,.08)'); rim.addColorStop(1, 'rgba(255,210,150,.35)');
  g.strokeStyle = rim; g.lineWidth = 3; rr(g, P.x + 1.5, P.y + 1.5, P.w - 3, P.h - 3, 51); g.stroke();
  // the lit screen
  const S = { x: P.x + 12, y: P.y + 12, w: P.w - 24, h: P.h - 24 };
  const sc = g.createLinearGradient(0, S.y, 0, S.y + S.h); sc.addColorStop(0, '#3a2a18'); sc.addColorStop(.55, '#1c140c'); sc.addColorStop(1, '#0e0b08');
  g.save(); rr(g, S.x, S.y, S.w, S.h, 42); g.clip(); g.fillStyle = sc; g.fillRect(S.x, S.y, S.w, S.h);
  const bloom = g.createRadialGradient(S.x + S.w / 2, S.y + 150, 10, S.x + S.w / 2, S.y + 150, 260); bloom.addColorStop(0, 'rgba(255,210,150,.28)'); bloom.addColorStop(1, 'rgba(255,210,150,0)');
  g.fillStyle = bloom; g.fillRect(S.x, S.y, S.w, S.h);
  g.fillStyle = '#fff4e4'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = '500 22px HG'; g.fillText('Friday 11 December', S.x + S.w / 2, S.y + 88);
  g.font = '300 104px HG'; g.fillText('11:48', S.x + S.w / 2, S.y + 196);
  // the notification
  const N = { x: S.x + 16, y: S.y + 250, w: S.w - 32, h: 104 };
  g.fillStyle = 'rgba(255,240,220,.14)'; rr(g, N.x, N.y, N.w, N.h, 24); g.fill();
  g.fillStyle = rgb(AMBER); rr(g, N.x + 16, N.y + 22, 44, 44, 12); g.fill();
  g.textAlign = 'left'; g.fillStyle = '#fff4e4'; g.font = '700 22px HG'; g.fillText('WhatsApp', N.x + 74, N.y + 42);
  g.font = '500 22px HG'; g.fillStyle = 'rgba(255,240,220,.8)'; g.fillText(`${badge} new messages`, N.x + 74, N.y + 74);
  const MORE = [['Bayo Stores', '20 cartons pls'], ['Kemi Foods', 'did you see my transfer?'], ['Tola Mart', 'abeg reply'], ['Uche & Sons', 'when is restock?']];
  MORE.forEach(([who, msg], i) => { const yy = N.y + N.h + 14 + i * 84, al = 1 - i * .2;
    g.fillStyle = `rgba(255,240,220,${.10 * al})`; rr(g, N.x, yy, N.w, 74, 20); g.fill();
    g.fillStyle = `rgba(255,244,228,${.95 * al})`; g.font = '700 20px HG'; g.fillText(who, N.x + 18, yy + 31);
    g.fillStyle = `rgba(255,240,220,${.72 * al})`; g.font = '500 20px HG'; g.fillText(msg, N.x + 18, yy + 58, N.w - 36); });
  g.restore();
  // the badge
  g.save(); g.shadowColor = rgb(AMBER, .9); g.shadowBlur = 30; g.fillStyle = rgb(AMBER); g.beginPath(); g.arc(P.x + P.w - 18, P.y + 18, 36, 0, Math.PI * 2); g.fill(); g.restore();
  g.fillStyle = INK; g.font = '800 32px HG'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(badge), P.x + P.w - 18, P.y + 20);
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
}

function seek(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const test = MODE === 'test';
  const lx = test ? lineX(t) : -999;
  const glow = 0.92 + 0.08 * Math.sin(t * 2.1);
  // camera: a slow pull-out as the room opens, plus a gentle drift that returns to centre
  const z = test ? 1.05 - 0.05 * camMove(t, 1.7, 0.45) + 0.012 * camMove(t, 3.3, 0.6) : 1.0;
  const dx = test ? 8 * Math.sin(t * 0.8) * (1 - camMove(t, 2.6, 0.5)) : 0;
  // ground: ink with the phone's pool, then paper flooding in behind the light line
  ctx.fillStyle = INK; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(z, 0, 0, z, W / 2 * (1 - z) + dx, H / 2 * (1 - z));
  const flood = (x) => clamp((lx - x) / 260);       // 0 ahead of the line, 1 behind it
  if (test && lx > -400) {                          // the paper room behind the light line, under everything
    const gr = ctx.createLinearGradient(lx - 260, 0, lx, 0); gr.addColorStop(0, '#f4f3f0'); gr.addColorStop(1, 'rgba(244,243,240,0)');
    ctx.fillStyle = '#f4f3f0'; ctx.fillRect(-400, -400, Math.max(0, lx - 260 + 400), H + 800);
    ctx.fillStyle = gr; ctx.fillRect(lx - 260, -400, 260, H + 800);
    const fin = clamp((lx - (W - 120)) / 240);      // once the line leaves frame, the whole room is paper
    if (fin > 0) { ctx.fillStyle = `rgba(244,243,240,${fin})`; ctx.fillRect(-400, -400, W + 800, H + 800); }
  }
  // night cells
  const tl = t;
  const LEAD = {}; for (const c of cells) if (!LEAD[c.card]) LEAD[c.card] = c;
  for (const c of cells) {
    const tp = test ? passT(Math.min(c.x + c.w / 2, W - 60)) : 99;
    const k = test ? spring(tl - tp, 'snappy') : 0;
    const m = test ? spring(tl - tp - 0.04, 'default') : 0;
    const cd = CARDS[c.card];
    const x = lerp(c.x, cd.x, m), y = lerp(c.y, cd.y, m), w = lerp(c.w, cd.w, m), h = lerp(c.h, cd.h, m), rot = c.rot * (1 - m);
    const L = lightAt(c.x + c.w / 2, c.y + c.h / 2, glow);
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.translate(-(x + w / 2), -(y + h / 2));
    if (k < 1) {
      ctx.save(); ctx.globalAlpha = 1 - ss(k * 1.3);
      ctx.translate(x, y); ctx.scale(w / c.w, h / c.h); ctx.translate(-c.x, -c.y);
      drawNightCell(ctx, c, L, 0); ctx.restore();
    }
    if (k > 0) {                                     // the same cell, now a card with room around it
      ctx.save(); ctx.globalAlpha = ss(k * 1.4) * (LEAD[c.card] === c ? 1 : 1 - ss((m - 0.55) / 0.4));
      ctx.shadowColor = 'rgba(20,24,32,.10)'; ctx.shadowBlur = 30 * m; ctx.shadowOffsetY = 10 * m;
      ctx.fillStyle = PAPER; rr(ctx, x, y, w, h, 6 + 16 * m); ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.strokeStyle = LINE; ctx.lineWidth = 2; rr(ctx, x, y, w, h, 6 + 16 * m); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  // card faces: each lands once all its cells have arrived
  if (test) for (let i = 0; i < CARDS.length; i++) {
    const cd = CARDS[i], tIn = passT(cd.x + cd.w / 2) + 0.42 + (cd.row * 0.05);
    drawCardFace(ctx, cd, cd.x, cd.y, cd.w, cd.h, swapAlpha(t, tIn, 99, 0.22) );
    if (cd.tick) { const u = ss((t - 2.85) / 0.35); if (u > 0) { ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      const ox = cd.x + cd.w - 64, oy = cd.y + 96; ctx.moveTo(ox, oy); const p1 = [ox + 14, oy + 14], p2 = [ox + 40, oy - 18];
      if (u < .4) ctx.lineTo(lerp(ox, p1[0], u / .4), lerp(oy, p1[1], u / .4)); else { ctx.lineTo(p1[0], p1[1]); ctx.lineTo(lerp(p1[0], p2[0], (u - .4) / .6), lerp(p1[1], p2[1], (u - .4) / .6)); } ctx.stroke(); } }
  }
  // row labels: drop and develop (pale to ink)
  if (test) ROWS.forEach((r, i) => { const t0 = 2.05 + i * 0.14, u = spring(t - t0, 'default'); if (t < t0) return;
    const c = mix([200, 196, 188], [11, 12, 14], ss((t - t0) / 0.3));
    ctx.fillStyle = rgb(c, clamp(u * 1.4)); ctx.font = '700 36px HG'; ctx.fillText(r, gx0 + 4, gy0 + i * (LABH + CH + RGAP) + 40 - 10 * (1 - u)); });
  // the phone: the light source; in the test it becomes the first order card
  {
    const tp = test ? passT(PHC.x) : 99, m = test ? spring(t - tp, 'default') : 0;
    if (m < 0.999) {
      const cd = CARDS[0], sx = lerp(1, cd.w / PH.w, m), sy = lerp(1, cd.h / PH.h, m);
      ctx.save();
      const cx = lerp(PHC.x, cd.x + cd.w / 2, m), cy = lerp(PHC.y, cd.y + cd.h / 2, m);
      ctx.translate(cx, cy); ctx.scale(sx, sy); ctx.translate(-PHC.x, -PHC.y);
      ctx.globalAlpha = 1 - ss(m * 1.6);
      const badge = test ? Math.round(37 + 15 * ss((t - 0.1) / 0.8)) : 37;
      drawPhone(ctx, t, glow, m, badge);
      ctx.restore();
    }
  }
  // the light line itself: a soft vertical blade of light, gone once it has crossed
  if (test && lx > -150 && lx < W + 150) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const b = ctx.createLinearGradient(lx - 90, 0, lx + 90, 0);
    b.addColorStop(0, 'rgba(255,236,200,0)'); b.addColorStop(.42, 'rgba(255,236,200,.18)'); b.addColorStop(.5, 'rgba(255,248,235,.95)'); b.addColorStop(.58, 'rgba(255,236,200,.18)'); b.addColorStop(1, 'rgba(255,236,200,0)');
    ctx.fillStyle = b; ctx.fillRect(lx - 90, -200, 180, H + 400); ctx.restore();
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // calm type zones: the dark gathers above and below so the poster's type reads
  if (MODE === 'poster') {
    const top = ctx.createLinearGradient(0, 0, 0, 420); top.addColorStop(0, 'rgba(8,8,9,.96)'); top.addColorStop(.7, 'rgba(8,8,9,.78)'); top.addColorStop(1, 'rgba(8,8,9,0)');
    ctx.fillStyle = top; ctx.fillRect(0, 0, W, 420);
    const bot = ctx.createLinearGradient(0, H - 380, 0, H); bot.addColorStop(0, 'rgba(8,8,9,0)'); bot.addColorStop(.28, 'rgba(8,8,9,.9)'); bot.addColorStop(1, 'rgba(8,8,9,.97)');
    ctx.fillStyle = bot; ctx.fillRect(0, H - 380, W, 380);
  }
}

(async () => {
  await Promise.all(['400 30px HG', '700 30px HG', '300 30px HG', '600 40px Caveat', '400 30px NR', 'italic 400 30px NR'].map(f => document.fonts.load(f)));
  for (const k of ['market', 'trader', 'cartons', 'pallets', 'sacks', 'jugs']) { IMG[k] = await loadImg(`../assets/photos/${k}.jpg`); DUO[k] = duotone(IMG[k]); }
  window.seek = t => { seek(t); };
  seek(0); window.__ready = true;
})();
})();
