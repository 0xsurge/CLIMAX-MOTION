// Padding v2 · clean: one phone on a light ground, captions that tell the story, the mess that fills the room,
// and Padding giving it room again. Pure function of t: window.seek(t) paints frame t.
(() => {
const MODE = window.MODE || 'film';                 // 'poster' (static) or 'film'
const q = new URLSearchParams(location.search);
const W = +(q.get('w') || 1080), H = +(q.get('h') || 1350);
const { spring, swapAlpha, clamp, lerp } = Object.assign({ clamp: (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp: (a, b, u) => a + (b - a) * u }, Motion);
const cm = (t, tc, tau) => t < tc ? 0.5 * Math.exp((t - tc) / tau) : 1 - 0.5 * Math.exp(-(t - tc) / tau);
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');

const INK = '#0b0c0e', PAPER = '#ffffff', LINE = '#d9dce1', GRAPHITE = '#2a2d33', STEEL = '#6a707b', GREEN = '#1e7b4f', MIST = '#f1f2f4';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgbm = (a, b, u, al = 1) => { const A = hex(a), B = hex(b); return `rgba(${lerp(A[0], B[0], u) | 0},${lerp(A[1], B[1], u) | 0},${lerp(A[2], B[2], u) | 0},${al})`; };
const IMG = {};
function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; }); }
function cover(g, img, x, y, w, h, fx = .5, fy = .5) { const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s; g.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h); }

// ---------- the phone ----------
const POSTER = MODE === 'poster';
const PH = POSTER ? { x: 540 - 230, y: 372, w: 460, h: 940 } : { x: 540 - 200, y: 380, w: 400, h: 820 };
const ARR = [0, 1, 2, 3, 4, 5, 6, 7].map(i => 0.35 + i * 0.24);            // a new message every quarter second
const MSG = [['Uche & Sons', 'when is restock?'], ['Ada Provisions', 'price for 10 bags?'], ['Tola Mart', 'abeg reply'], ['Kemi Foods', 'did you see my transfer?'],
  ['Bayo Stores', '20 cartons pls'], ['Kemi Foods', 'hello??'], ['Tola Mart', 'I need 8 cartons today'], ['Bayo Stores', 'how far with delivery?']];
function drawPhone(g, t, P, contentA) {
  const s = P.w / 400;
  g.save(); g.shadowColor = 'rgba(20,24,32,.22)'; g.shadowBlur = 70 * s; g.shadowOffsetY = 34 * s;
  g.fillStyle = '#0d0e10'; rr(g, P.x, P.y, P.w, P.h, 58 * s); g.fill(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 2; rr(g, P.x + 2, P.y + 2, P.w - 4, P.h - 4, 56 * s); g.stroke();
  const S = { x: P.x + 13 * s, y: P.y + 13 * s, w: P.w - 26 * s, h: P.h - 26 * s };
  g.save(); rr(g, S.x, S.y, S.w, S.h, 46 * s); g.clip();
  const sc = g.createLinearGradient(0, S.y, 0, S.y + S.h); sc.addColorStop(0, '#24262c'); sc.addColorStop(1, '#101115'); g.fillStyle = sc; g.fillRect(S.x, S.y, S.w, S.h);
  g.fillStyle = '#000'; rr(g, S.x + S.w / 2 - 58 * s, S.y + 14 * s, 116 * s, 34 * s, 17 * s); g.fill();
  g.globalAlpha = contentA;
  const cx = S.x + S.w / 2; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#f4f5f7';
  g.font = `500 ${22 * s}px HG`; g.fillText('Friday 11 December', cx, S.y + 104 * s);
  g.font = `300 ${118 * s}px HG`; g.fillText('11:48', cx, S.y + 224 * s);
  // the summary card: the count climbs as each message lands
  const n = ARR.filter(a => t >= a).length, count = 29 + n;
  const N = { x: S.x + 16 * s, y: S.y + 262 * s, w: S.w - 32 * s, h: 96 * s };
  g.fillStyle = 'rgba(255,255,255,.13)'; rr(g, N.x, N.y, N.w, N.h, 24 * s); g.fill();
  g.fillStyle = '#f4f5f7'; rr(g, N.x + 16 * s, N.y + 22 * s, 52 * s, 52 * s, 13 * s); g.fill();   // a plain chat glyph (no app logo)
  g.fillStyle = INK; rr(g, N.x + 28 * s, N.y + 34 * s, 28 * s, 20 * s, 7 * s); g.fill();
  g.beginPath(); g.moveTo(N.x + 33 * s, N.y + 52 * s); g.lineTo(N.x + 31 * s, N.y + 61 * s); g.lineTo(N.x + 41 * s, N.y + 53 * s); g.fill();
  g.textAlign = 'left'; g.fillStyle = '#f4f5f7'; g.font = `700 ${22 * s}px HG`; g.fillText('WhatsApp', N.x + 84 * s, N.y + 42 * s);
  g.fillStyle = 'rgba(244,245,247,.62)'; g.font = `500 ${19 * s}px HG`; g.textAlign = 'right'; g.fillText('now', N.x + N.w - 18 * s, N.y + 42 * s);
  g.textAlign = 'left'; g.fillStyle = '#f4f5f7'; g.font = `600 ${22 * s}px HG`; g.fillText(`${count} new messages`, N.x + 84 * s, N.y + 72 * s);
  // the messages: each new one drops in on top and pushes the rest down
  const rowH = 84 * s, base = N.y + N.h + 14 * s;
  for (let j = 0; j < MSG.length; j++) {
    const aj = ARR[j]; if (t < aj) continue;
    let k = 0; for (let i = j + 1; i < ARR.length; i++) k += spring(t - ARR[i], 'default');
    const e = spring(t - aj, 'snappy'), y = base + k * rowH - 26 * s * (1 - e);
    if (y > S.y + S.h) continue;
    const al = e * clamp(1 - (k - 3.2) / 1.5);
    g.globalAlpha = contentA * al;
    g.fillStyle = 'rgba(255,255,255,.09)'; rr(g, N.x, y, N.w, rowH - 10 * s, 20 * s); g.fill();
    g.fillStyle = '#f4f5f7'; g.font = `700 ${20 * s}px HG`; g.fillText(MSG[j][0], N.x + 20 * s, y + 31 * s);
    g.fillStyle = 'rgba(244,245,247,.7)'; g.font = `500 ${20 * s}px HG`; g.fillText(MSG[j][1], N.x + 20 * s, y + 58 * s, N.w - 40 * s);
  }
  g.globalAlpha = 1; g.restore();
}

// ---------- the nine cards the mess becomes ----------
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
const CW = 296, CH = 164, GAP = 26, LABH = 56, RGAP = 40;
const gridW = 3 * CW + 2 * GAP, gridH = 3 * (LABH + CH) + 2 * RGAP;
const gx0 = (W - gridW) / 2, gy0 = 380 + (H - 380 - 60 - gridH) / 2;
CARDS.forEach((c, i) => { c.x = gx0 + (i % 3) * (CW + GAP); c.y = gy0 + c.row * (LABH + CH + RGAP) + LABH; c.w = CW; c.h = CH; });
function drawCardFace(g, cd, a) {
  if (a <= 0) return; const { x, y, w, h } = cd;
  g.save(); g.globalAlpha = a; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  let tx = x + 26;
  if (cd.img) { const s = h - 44; g.save(); rr(g, x + 22, y + 22, s, s, 14); g.clip(); cover(g, IMG[cd.img], x + 22, y + 22, s, s, cd.img === 'sacks' ? .38 : .5, .5); g.restore(); tx = x + 22 + s + 20; }
  if (cd.ini) { const s = 72; g.fillStyle = MIST; rr(g, x + 22, y + 26, s, s, 14); g.fill(); g.fillStyle = INK; g.font = '700 28px HG'; g.textAlign = 'center'; g.fillText(cd.ini, x + 22 + s / 2, y + 26 + s / 2 + 10); g.textAlign = 'left'; tx = x + 22 + s + 18; }
  g.fillStyle = INK; g.font = '700 31px HG'; g.fillText(cd.title, tx, y + 64, x + w - tx - 16);
  g.fillStyle = GRAPHITE; g.font = `500 ${cd.row === 2 ? 34 : 27}px HG`; g.fillText(cd.sub, tx, y + (cd.row === 2 ? 112 : 104), x + w - tx - 16);
  if (cd.pill) { g.font = '600 22px HG'; const pw = g.measureText(cd.pill).width + 28; g.strokeStyle = LINE; g.lineWidth = 2; rr(g, tx, y + 122, pw, 34, 17); g.stroke(); g.fillStyle = GRAPHITE; g.fillText(cd.pill, tx + 14, y + 146); }
  g.restore();
}

// ---------- the mess: chats, notebook scraps and spreadsheet cells that fill the room ----------
const CHATS = [['20 cartons pls', 0], ['did you see my transfer?', 7], ['abeg reply', 2], ['when is restock?', 3], ['price for 10 bags?', 4], ['same as last week', 1],
  ['I sent 85k', 7], ['pls confirm my order', 2], ['how far with delivery?', 0], ['balance?', 6], ['send 12 bags today', 1], ['rice don finish?', 4], ['8 cartons for Tola', 2], ['hello??', 8]];
const NOTES = [['Bayo – 20 ctn', 0], ['Indomie 40 ctn', 3], ['Rice 12 bags', 4], ['Kemi paid 85k?', 7], ['oil 25L', 5], ['Tola 8 ctn', 2], ['owe 310k', 8], ['restock Fri', 3]];
const SHEET = [['₦85,000', 7], ['#REF!', 8], ['₦240,500', 6], ['=SUM(?)', 6], ['40', 3], ['₦3.6m', 8], ['12', 4], ['₦4.2m', 8], ['25', 5], ['#VALUE!', 6]];
const ITEMS = [];
function layoutMess() {
  const R = mulberry32(1148), placed = [];
  const free = (b, pad) => placed.every(p => b.x + b.w + pad < p.x || p.x + p.w + pad < b.x || b.y + b.h + pad < p.y || p.y + p.h + pad < b.y);
  const avoidPhone = b => b.x + b.w < PH.x + 40 || b.x > PH.x + PH.w - 40 || b.y + b.h < PH.y || b.y > PH.y + PH.h;
  const place = (w, h, phoneOK, pad) => { for (let n = 0; n < 900; n++) {
      const b = { x: 34 + R() * (W - 68 - w), y: 350 + R() * (H - 60 - 350 - h), w, h };
      if ((phoneOK || avoidPhone(b)) && free(b, n < 500 ? pad : -40)) { placed.push(b); return b; } }
    const b = { x: 34 + R() * (W - 68 - w), y: 350 + R() * (H - 60 - 350 - h), w, h }; placed.push(b); return b; };
  ctx.font = '500 26px HG';
  CHATS.forEach(([s, c], i) => { const w = ctx.measureText(s).width + 48; ITEMS.push({ kind: 'chat', text: s, card: c, t0: 2.45 + i * 0.12, ...place(w, 66, false, 6) }); });
  const rest = []; NOTES.forEach(([s, c]) => rest.push(['note', s, c])); SHEET.forEach(([s, c]) => rest.push(['sheet', s, c]));
  rest.sort(() => R() - .5);
  rest.forEach(([k, s, c], i) => { ctx.font = k === 'note' ? '600 38px Caveat' : '500 28px HG'; const w = Math.max(k === 'note' ? 230 : 150, ctx.measureText(s).width + 56), h = k === 'note' ? 96 : 74;
    ITEMS.push({ kind: k, text: s, card: c, t0: 4.45 + i * 0.1, ...place(w, h, true, -6) }); });
  ITEMS.forEach(it => { it.rot = (R() - .5) * (it.kind === 'chat' ? 0.05 : 0.12); it.ph = R() * 6.28;
    const cd = CARDS[it.card]; it.tm = 8.8 + 0.42 * Math.hypot(it.x + it.w / 2 - 540, it.y + it.h / 2 - 790) / 760; });
  const lead = {}; ITEMS.forEach(it => { if (!lead[it.card] || it.kind === 'chat') lead[it.card] = lead[it.card] || it; }); ITEMS.forEach(it => it.lead = lead[it.card] === it);
}
function drawItemFace(g, it, x, y, w, h, a) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.textBaseline = 'middle'; g.textAlign = 'left';
  if (it.kind === 'chat') { g.fillStyle = GRAPHITE; g.font = '500 26px HG'; g.fillText(it.text, x + 24, y + h / 2 + 1, w - 40); }
  else if (it.kind === 'note') { g.strokeStyle = 'rgba(47,95,208,.16)'; g.lineWidth = 2; for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(x + 14, y + k * h / 3 + 8); g.lineTo(x + w - 14, y + k * h / 3 + 8); g.stroke(); }
    g.fillStyle = '#1d2330'; g.font = '600 38px Caveat'; g.fillText(it.text, x + 24, y + h / 2 + 2, w - 40); }
  else { g.fillStyle = it.text[0] === '#' || it.text[0] === '=' ? '#b3261e' : GRAPHITE; g.font = '500 28px HG'; g.fillText(it.text, x + 22, y + h / 2 + 1, w - 40); }
  g.restore();
}
const ITEM_BG = { chat: '#ffffff', note: '#fbf8ef', sheet: '#ffffff' };

// ---------- captions: the story, readable with the sound off ----------
const CAPS = [
  { a: 0.25, b: 2.2, lines: [["It's 11:48 pm.", 0]] },
  { a: 2.4, b: 4.25, lines: [['Still taking orders', 0], ['on WhatsApp.', 0]] },
  { a: 4.45, b: 6.35, lines: [['Still copying it all', 0], ['into a spreadsheet.', 0]] },
  { a: 6.6, b: 8.5, lines: [['Your business grew.', 0], ["The way you run it didn't.", 1]] },
  { a: 8.85, b: 99, lines: [['Padding builds', 0], ['the system that fixes it.', 0]] },
];
function drawCaption(g, cap, t) {
  if (t < cap.a - 0.01 || t > cap.b + 0.6) return;
  const size = 66, lh = 74; let wi = 0;
  const y0 = 150 - (cap.lines.length - 1) * lh / 2 + 22;
  cap.lines.forEach(([text, it], li) => {
    g.font = `${it ? 'italic ' : ''}400 ${size}px NR`; const words = text.split(' ');
    const sp = g.measureText(' ').width, ws = words.map(w => g.measureText(w).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
    let x = (W - tw) / 2;
    words.forEach((w, k) => {
      const ti = cap.a + 0.06 * wi, to = cap.b - 0.04 * (cap.lines.flat().length) + 0.035 * wi; wi++;
      const e = spring(t - ti, 'heavy'), o = spring(t - to, 'snappy');
      const al = clamp(e * 1.25) * (1 - clamp(o * 1.1)); if (al <= 0.003) { x += ws[k] + sp; return; }
      g.save(); g.globalAlpha = al; const bl = 10 * (1 - e) + 10 * o; if (bl > 0.3) g.filter = `blur(${bl.toFixed(1)}px)`;
      g.fillStyle = it ? GRAPHITE : INK; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
      g.fillText(w, x, y0 + li * lh + 30 * (1 - e) - 22 * o); g.restore();
      x += ws[k] + sp;
    });
  });
}

// ---------- the frame ----------
function ground(g) {
  g.fillStyle = MIST; g.fillRect(0, 0, W, H);
  const pool = g.createRadialGradient(W / 2, H * .56, 40, W / 2, H * .56, W * .78); pool.addColorStop(0, '#ffffff'); pool.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = pool; g.fillRect(0, 0, W, H);
}
function seek(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  ground(ctx);
  if (POSTER) { posterFrame(); return; }
  // camera: starts close on the lock screen, pulls out as the room fills, settles on true centre over the cards
  const z = 1.6 - 0.6 * cm(t, 2.75, 0.42) - 0.06 * cm(t, 6.3, 0.5) + 0.06 * cm(t, 9.15, 0.45) + 0.015 * cm(t, 10.9, 0.7);
  const fy = 600 + (H / 2 - 600) * cm(t, 2.75, 0.42);
  const dx = 10 * Math.sin(t * 0.75) * (1 - cm(t, 9.4, 0.45)), dy = 6 * Math.sin(t * 0.55 + 1) * (1 - cm(t, 9.4, 0.45));
  ctx.setTransform(z, 0, 0, z, W / 2 - z * W / 2 + dx, H / 2 - z * fy + dy);
  // the phone: buried by the mess, then it becomes the first order card
  const pm = spring(t - 8.75, 'default'), cd0 = CARDS[0];
  const P = { x: lerp(PH.x, cd0.x, pm), y: lerp(PH.y, cd0.y, pm), w: lerp(PH.w, cd0.w, pm), h: lerp(PH.h, cd0.h, pm) };
  if (pm < 0.02) drawPhone(ctx, t, P, 1);
  else { ctx.save(); ctx.shadowColor = 'rgba(20,24,32,.12)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = rgbm('#0d0e10', '#ffffff', ss(pm * 1.3)); rr(ctx, P.x, P.y, P.w, P.h, lerp(58, 22, pm)); ctx.fill(); ctx.restore();
    ctx.strokeStyle = rgbm('#2a2c31', '#d9dce1', ss(pm * 1.3)); ctx.lineWidth = 2; rr(ctx, P.x, P.y, P.w, P.h, lerp(58, 22, pm)); ctx.stroke(); }
  // the mess
  for (const it of ITEMS) {
    if (t < it.t0) continue;
    const e = spring(t - it.t0, 'default'), m = spring(t - it.tm, 'default'), cd = CARDS[it.card];
    const fl = (1 - m) * 3 * Math.sin(t * 1.3 + it.ph);
    const sx = PHC().x - it.w * .2, sy = PH.y + 330;                        // they come out of the phone's screen
    let x = lerp(sx, it.x, e), y = lerp(sy, it.y, e) + fl, w = it.w * lerp(.4, 1, e), h = it.h * lerp(.4, 1, e);
    x = lerp(x, cd.x, m); y = lerp(y, cd.y, m); w = lerp(w, cd.w, m); h = lerp(h, cd.h, m);
    const rot = it.rot * e * (1 - m), al = clamp(e * 3) * (it.lead ? 1 : 1 - ss((m - 0.3) / 0.4));
    if (al <= 0) continue;
    ctx.save(); ctx.globalAlpha = al; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.shadowColor = 'rgba(20,24,32,.12)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
    ctx.fillStyle = rgbm(ITEM_BG[it.kind], '#ffffff', m); rr(ctx, x, y, w, h, it.kind === 'chat' ? lerp(33, 22, m) : lerp(8, 22, m)); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.stroke();
    drawItemFace(ctx, it, x, y, w, h, 1 - ss(m / 0.45));
    ctx.restore();
  }
  // the room opens: row labels and card faces land
  ROWS.forEach((r, i) => { const t0 = 9.15 + i * 0.12, u = spring(t - t0, 'default'); if (u <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(u * 1.4); ctx.fillStyle = INK; ctx.font = '700 34px HG'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(r, gx0 + 2, gy0 + i * (LABH + CH + RGAP) + 38 + 14 * (1 - u)); ctx.restore(); });
  CARDS.forEach((cd, i) => { drawCardFace(ctx, cd, swapAlpha(t, 9.22 + 0.04 * i, 99, 0.2));
    if (cd.tick) { const u = ss((t - 10.45) / 0.4); if (u > 0) { ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      const ox = cd.x + cd.w - 66, oy = cd.y + 96, p1 = [ox + 14, oy + 14], p2 = [ox + 42, oy - 20]; ctx.moveTo(ox, oy);
      if (u < .4) ctx.lineTo(lerp(ox, p1[0], u / .4), lerp(oy, p1[1], u / .4)); else { ctx.lineTo(p1[0], p1[1]); ctx.lineTo(lerp(p1[0], p2[0], (u - .4) / .6), lerp(p1[1], p2[1], (u - .4) / .6)); } ctx.stroke(); } } });
  // captions sit in screen space, above the room
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const veil = ctx.createLinearGradient(0, 0, 0, 330); veil.addColorStop(0, 'rgba(244,245,247,.94)'); veil.addColorStop(.75, 'rgba(244,245,247,.7)'); veil.addColorStop(1, 'rgba(244,245,247,0)');
  ctx.fillStyle = veil; ctx.fillRect(0, 0, W, 330);
  CAPS.forEach(c => drawCaption(ctx, c, t));
}
const PHC = () => ({ x: PH.x + PH.w / 2, y: PH.y + PH.h / 2 });

function posterFrame() {
  drawPhone(ctx, 3, PH, 1);
  // three messages that won't stay on the screen
  const B = [['abeg reply', 66, 640, -.035], ['did you see my transfer?', 650, 770, .03], ['20 cartons pls', 92, 860, .02]];
  B.forEach(([s, x, y, r]) => { ctx.font = '500 27px HG'; const w = ctx.measureText(s).width + 50, h = 68;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(r); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.shadowColor = 'rgba(20,24,32,.16)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.fillStyle = '#fff'; rr(ctx, x, y, w, h, 34); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = GRAPHITE; ctx.textBaseline = 'middle'; ctx.fillText(s, x + 25, y + h / 2 + 1); ctx.restore(); });
  // the phone sinks into the ground so the type below has a calm field
  const f = ctx.createLinearGradient(0, 880, 0, 1015); f.addColorStop(0, 'rgba(244,245,247,0)'); f.addColorStop(1, 'rgba(244,245,247,1)');
  ctx.fillStyle = f; ctx.fillRect(0, 880, W, 135); ctx.fillStyle = '#f4f5f7'; ctx.fillRect(0, 1015, W, H - 1015);
}

(async () => {
  await Promise.all(['300 30px HG', '500 30px HG', '600 30px HG', '700 30px HG', '600 40px Caveat', '400 30px NR', 'italic 400 30px NR'].map(f => document.fonts.load(f)));
  for (const k of ['cartons', 'sacks', 'jugs']) IMG[k] = await loadImg(`../../assets/photos/${k}.jpg`);
  layoutMess();
  window.seek = t => { seek(t); };
  seek(0); window.__ready = true;
})();
})();
