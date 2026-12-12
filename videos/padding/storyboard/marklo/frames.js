// Padding · "11:48 pm" storyboard in the Marklo grammar (rune-labs §1.26–1.31, §3.8, RL49–RL71, Arc E).
// seek(n) paints still n at 1080×1350 (4:5). Stills only: each is the camera's view at one moment of the beat.
(() => {
const W = 1080, H = 1350, cv = document.getElementById('c'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
// Grounds: paper (the answer) and Padding's ink room (the problem). The ground never glows; colour lives in objects.
const PAPER = '#f4f2ee', ROOM = '#1c1f26', INK = '#15171c', CREAM = '#ede6d6', GREY = '#7b808a';
// Arrival pastels (not yet real) → true colour (real). Cool, because Padding's own accent is blue.
const LAV = '#b9c4f0', SKY = '#bfd9f2', MINT = '#cfe8d6', BUTTER = '#f2e6a8', PINK = '#f2c6de';
const HAND = '#6f93e6';                      // the one hand-drawn colour on paper (squiggles, dashes)
const BLUE_A = '#2f5fd0', BLUE_B = '#8fbaf6'; // the one gradient object: the CTA button
function mul(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hex = h0 => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map(c => c + c).join('') : h0; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mixc = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const IMG = {}; const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });

// ---------- grounds ----------
function paper(seed, amt = 1) {
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
  const R = mul(seed), C = [SKY, BUTTER, PINK, MINT, LAV, '#c9d6d6'];
  g.save(); g.filter = 'blur(70px)';
  for (let i = 0; i < 6; i++) { const x = R() * W, y = R() < .5 ? H * (.72 + R() * .35) : H * (-.05 + R() * .3), r = 220 + R() * 260;
    const p = g.createRadialGradient(x, y, 0, x, y, r); p.addColorStop(0, C[i % C.length]); p.addColorStop(1, C[i % C.length] + '00');
    g.globalAlpha = .75 * amt; g.fillStyle = p; g.fillRect(x - r, y - r, r * 2, r * 2); }
  g.restore();
}
function room(lift = []) {           // the ink room: lit only by what sits in it; hairline guides run past the frame
  g.fillStyle = ROOM; g.fillRect(0, 0, W, H);
  lift.forEach(([x, y, r, a]) => { const p = g.createRadialGradient(x, y, 0, x, y, r); p.addColorStop(0, `rgba(255,255,255,${a})`); p.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = p; g.fillRect(0, 0, W, H); });
  g.strokeStyle = 'rgba(237,230,214,.10)'; g.lineWidth = 1.5;
  [132, 540, 948].forEach(x => { g.beginPath(); g.moveTo(x, -10); g.lineTo(x, H + 10); g.stroke(); });
  [210, 1140].forEach(y => { g.beginPath(); g.moveTo(-10, y); g.lineTo(W + 10, y); g.stroke(); });
}
function dots(cx, cy, rx, ry, n, seed, col = '#fff') { const R = mul(seed); g.fillStyle = col; for (let i = 0; i < n; i++) { const a = R() * 6.283, k = .8 + R() * .4; g.globalAlpha = .5 + R() * .5; g.beginPath(); g.arc(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, 2 + R() * 2.5, 0, 7); g.fill(); } g.globalAlpha = 1; }

// ---------- photos that arrive pastel and develop (RL55) ----------
function photo(img, x, y, w, h, k = 1, r = 14, fx = .5, fy = .5, blur = 0, tint = ['#5c6cc0', '#eef0fb'], src = null) {
  const oc = new OffscreenCanvas(Math.round(w), Math.round(h)), o = oc.getContext('2d');
  if (src) o.drawImage(img, src[0], src[1], src[2], src[3], 0, 0, w, h); else { const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s; o.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, 0, 0, w, h); }
  if (k < 1) { const d = o.getImageData(0, 0, oc.width, oc.height), p = d.data, D = hex(tint[0]), L = hex(tint[1]);
    for (let i = 0; i < p.length; i += 4) { const l = (.3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2]) / 255; for (let c = 0; c < 3; c++) { const duo = D[c] + (L[c] - D[c]) * l; p[i + c] = duo + (p[i + c] - duo) * k; } }
    o.putImageData(d, 0, 0); }
  g.save(); if (blur) g.filter = `blur(${blur}px)`; rr(x, y, w, h, r); g.clip(); g.drawImage(oc, x, y); g.restore();
}

// one photo spread over a block of grid cells; draw only cell (c, r) of it (mosaic tiles, RL57 / RL60)
function cellOf(img, bx, by, bw, bh, x, y, w, h, k, tint) { const s = Math.max(bw / img.width, bh / img.height), ox = (img.width - bw / s) / 2, oy = (img.height - bh / s) / 2;
  photo(img, x, y, w, h, k, 0, .5, .5, 0, tint, [ox + (x - bx) / s, oy + (y - by) / s, w / s, h / s]); }
const TINTS = [['#6a78c8', '#eef0fb'], ['#c0789f', '#fbeef5'], ['#6f9f86', '#eef8f1'], ['#b39a3e', '#fbf6e2'], ['#5f8fbf', '#edf5fc']];
// ---------- type: the serif voice (RL49 drop-and-develop, RL58 ghosts, RL50 italic flicker) ----------
// words: [{t, k: 0..1 develop (pastel → ink), drop: px still to fall, ghost, it, sup}] laid out as one centred group
function sline(words, cx, y, size, dark = INK, pale = LAV, align = 'center') {
  g.textBaseline = 'alphabetic'; const sp = size * .26;
  const ms = words.map(w => { g.font = `${w.it ? 'italic ' : ''}300 ${w.sup ? size * .42 : size}px NR`; return g.measureText(w.t).width; });
  const tot = ms.reduce((a, b) => a + b, 0) + sp * words.filter((w, i) => i && !w.join).length; let x = align === 'center' ? cx - tot / 2 : cx; const pos = [];
  words.forEach((w, i) => { g.font = `${w.it ? 'italic ' : ''}300 ${w.sup ? size * .42 : size}px NR`;
    g.fillStyle = w.ghost ? mixc(pale, dark, .08) : mixc(pale, dark, w.k ?? 1); g.globalAlpha = w.ghost ? .55 : 1;
    g.fillText(w.t, x, y - (w.drop || 0) - (w.sup ? size * .5 : 0)); g.globalAlpha = 1; pos.push([x, ms[i]]); x += ms[i] + (words[i + 1]?.join ? 0 : (w.sup ? sp * .4 : sp)); });
  return pos;
}
function squiggle(x, y, w, k = 1, col = HAND, lw = 3.2) {   // RL51: a hand-drawn underline, drawing on left to right
  g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i <= 60 * k; i++) { const u = i / 60, px = x + u * w, py = y + Math.sin(u * 22) * 5 + u * 3; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.stroke(); g.restore();
}
function lasso(cx, cy, rx, ry, k = 1, col = CREAM, seed = 1) {   // RL68: a loose hand loop that overshoots its start
  const R = mul(seed); g.save(); g.strokeStyle = col; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath();
  const n = Math.round(90 * k), j = .06 + R() * .04;
  for (let i = 0; i <= n; i++) { const a = -2.6 + i / 90 * 7.0, wob = 1 + j * Math.sin(a * 3 + R()), px = cx + Math.cos(a) * rx * wob, py = cy + Math.sin(a) * ry * wob + i * .12; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.stroke(); g.restore();
}

// ---------- UI pieces ----------
function card(x, y, w, h, fill = '#fff', r = 16, sh = .18) { g.save(); g.shadowColor = `rgba(10,12,18,${sh})`; g.shadowBlur = 34; g.shadowOffsetY = 14; g.fillStyle = fill; rr(x, y, w, h, r); g.fill(); g.restore(); }
function ui(t, x, y, size, col = INK, wt = 500) { g.font = `${wt} ${size}px HG`; g.fillStyle = col; g.fillText(t, x, y); return g.measureText(t).width; }
function chatCard(x, y, w, name, msg, time, dev = 1) {   // an order message (illustrative chat, not a redrawn app)
  card(x, y, w, 128, mixc(PINK, '#ffffff', dev));
  g.fillStyle = mixc(LAV, '#d8dde6', dev); g.beginPath(); g.arc(x + 46, y + 46, 22, 0, 7); g.fill();
  g.textBaseline = 'alphabetic'; ui(name, x + 82, y + 44, 24, mixc(LAV, INK, dev), 700); ui(time, x + w - 86, y + 44, 20, GREY, 500);
  ui(msg, x + 82, y + 86, 28, mixc(LAV, '#30333b', dev), 500);
}
function logoDisc(name, col, x, y, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = PAPER; g.lineWidth = 5; g.stroke();
  const L = IMG[name]; if (L) { g.save(); const s = r * 1.05; g.drawImage(L, x - s / 2, y - s / 2, s, s); g.restore(); } }
function notebookDisc(x, y, r) { g.fillStyle = '#e9dcc0'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = PAPER; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#fff'; rr(x - r * .38, y - r * .5, r * .76, r, 4); g.fill(); g.strokeStyle = '#9b8a69'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x - r * .26, y - r * .26 + i * r * .2); g.lineTo(x + r * .28, y - r * .26 + i * r * .2); g.stroke(); } }
function cursor(x, y, s = 1, press = 0) {   // the notched dart, light-ground skin (launch-style §3a)
  g.save(); g.translate(x, y); g.scale(s * (1 - .12 * press), s * (1 - .12 * press)); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  g.fillStyle = '#141826'; g.beginPath(); g.moveTo(0, 0); g.lineTo(58, 22); g.lineTo(30, 30); g.lineTo(22, 58); g.closePath(); g.fill(); g.restore(); }
// Padding's real mark (padding-logo.svg, 20 units). dev 0..1: built from pastel bars, ink last (RL61).
const MARK = ['M3 3H17V17H7V14H14V6H3Z', 'M3 7H6V17H3Z', 'M7 7H13V10H10V13H7Z', 'M11 11H13V13H11Z'].map(d => new Path2D(d));
function mark(x, y, s, dev = 1, show = 4) {
  g.save(); g.translate(x, y); g.scale(s / 20, s / 20);
  const P = [LAV, SKY, PINK, BUTTER];
  if (dev >= 1) { g.fillStyle = INK; g.fillRect(0, 0, 20, 20); g.fillStyle = '#fff'; MARK.forEach(p => g.fill(p)); }
  else { g.fillStyle = mixc('#ffffff', INK, dev * .9); g.globalAlpha = .25 + .75 * dev; g.fillRect(0, 0, 20, 20); g.globalAlpha = 1;
    MARK.slice(0, show).forEach((p, i) => { g.fillStyle = mixc(P[i], dev > .5 ? '#ffffff' : P[i], dev); g.fill(p); }); }
  g.restore();
}
function wordmark(x, y, h, frac = 1) {   // the real logotype (padding-logo.svg), optionally typed: clip to frac of the word
  const L = IMG.logo; if (!L) return; const s = h / 20.1642, w = 91.7403 * s, mw = 20 * s, gap = (91.7403 * s - mw) * frac;
  g.save(); rr(x + mw, y - 10, gap + 2, h + 20, 0); g.clip(); g.drawImage(L, x, y, w, h); g.restore(); return { w, mw, end: x + mw + gap };
}

// ---------- the stills ----------
const F = [
  // 0 · 0.0–3.0 · "It's 11:48 pm." — paper, blobs blooming; words drop and develop; the "8" flickers italic; squiggle draws
  () => { paper(3, .8); dots(W / 2, 660, 330, 120, 18, 4);
    const p = sline([{ t: "It's", k: 1 }, { t: '11:4', k: 1 }, { t: '8', k: .7, it: true, drop: 2, join: true }, { t: 'pm.', k: .25, drop: 8 }], W / 2, 690, 76);
    squiggle(p[1][0] - 6, 718, p[3][0] + p[3][1] - p[1][0] + 10, .55); },
  // 1 · 3.0–7.0 · "You're still taking orders on WhatsApp," — cut to the ink room; rectangles snap in and become order cards; the owner develops
  () => { room([[760, 420, 420, .10], [300, 940, 380, .07]]);
    photo(IMG.cardphone, 560, 250, 420, 470, .45, 14, .3, .4);
    chatCard(96, 330, 420, 'Bayo Stores', '20 cartons pls', '11:41', 1);
    chatCard(150, 492, 400, 'Mama Tola', 'did you see my transfer?', '11:44', .55);
    card(120, 654, 380, 128, '#ffffff'); card(612, 760, 300, 110, mixc(PINK, '#fff', .2));
    g.fillStyle = '#fff'; rr(890, 214, 54, 18, 4); g.fill(); rr(70, 870, 30, 12, 3); g.fill();
    sline([{ t: "You're", k: 1 }, { t: 'still', k: 1 }, { t: 'taking', k: .8 }, { t: 'orders', k: .3, drop: 6 }, { t: 'on', ghost: true }, { t: 'WhatsApp,', ghost: true }], W / 2, 1010, 54, CREAM, LAV); },
  // 2 · 7.0–11.0 · "checking stock in a notebook, and copying it all into a spreadsheet." — the logo pile (RL56), then it backspaces
  () => { paper(11, .5);
    sline([{ t: 'checking stock in a notebook,', k: 1 }], W / 2, 560, 52, INK, LAV);
    g.font = '300 52px NR'; const a = 'copying it all into', wa = g.measureText(a).width; const x0 = W / 2 - (wa + 22 + 4 * 74 + 60) / 2;
    g.fillStyle = INK; g.fillText(a, x0, 700); let x = x0 + wa + 70;
    logoDisc('whatsapp', '#25D366', x, 684, 44); logoDisc('excel', '#217346', x + 66, 684, 44); notebookDisc(x + 132, 684, 44); logoDisc('sheets', '#34A853', x + 198, 684, 44);
    g.fillStyle = mixc(LAV, INK, .6); g.globalAlpha = .9; g.fillText('or', x + 258, 700); g.globalAlpha = 1;
    g.fillStyle = HAND; g.fillRect(x + 312, 656, 3, 58); },
  // 3 · 11.0–13.0 · "Your business grew." — mosaic in (RL57): pastel tiles of several photos; the centre has merged into one photo, developing
  () => { paper(21, .35); const R = mul(5), cols = 6, rows = 5, x0 = 120, y0 = 230, cw = 140, ch = 140, pics = ['team', 'standing', 'two', 'cafe', 'market'];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const merged = (c >= 1 && c <= 4 && r >= 1 && r <= 3), v = R(); if (!merged && v < .3) continue;
      const x = x0 + c * cw, y = y0 + r * ch;
      if (merged) cellOf(IMG.desk, x0 + cw, y0 + ch, cw * 4, ch * 3, x, y, cw, ch, .3, TINTS[0]);
      else { const pi = Math.floor(R() * pics.length); cellOf(IMG[pics[pi]], x0, y0, cw * cols, ch * rows, x, y, cw, ch, 0, TINTS[pi % TINTS.length]); } }
    sline([{ t: 'Your', k: 1 }, { t: 'business', k: .6, drop: 3 }, { t: 'grew.', ghost: true }], W / 2, 1110, 60); },
  // 4 · 13.0–15.0 · "The way you run it didn't." — the photo developed, shrinks aside into a card (RL59); the words take the room
  () => { room([[330, 470, 420, .12]]);
    photo(IMG.desk, 96, 250, 470, 560, 1, 14, .62, .4);
    g.save(); g.globalAlpha = .9; g.fillStyle = CREAM; g.font = '300 26px NR'; g.fillText('11:48 pm', 600, 290); g.restore();
    const p = sline([{ t: 'The way you', k: 1 }], 600, 930, 62, CREAM, LAV, 'left');
    const q = sline([{ t: 'run it', k: 1 }, { t: "didn't.", k: .85 }], 600, 1010, 62, CREAM, LAV, 'left');
    squiggle(q[1][0], 1032, q[1][1], 1, PINK, 3); },
  // 5 · 15.0–18.0 · "Every new customer means another late night." — counters on the photo (RL71, on twos)
  () => { room([[540, 560, 520, .10]]);
    photo(IMG.cafe, 110, 230, 860, 640, 1, 16, .45, .4);
    card(150, 640, 330, 190, '#fff'); ui('Unread orders', 178, 690, 24, GREY); ui('52', 178, 790, 84, INK, 600); ui('↑ 15', 330, 790, 28, '#c0392b', 600);
    card(620, 300, 300, 150, '#fff'); ui('Time', 648, 348, 24, GREY); ui('12:31 am', 648, 420, 54, INK, 600);
    sline([{ t: 'Every new customer means', k: 1 }], W / 2, 990, 50, CREAM);
    sline([{ t: 'another', k: 1 }, { t: 'late', k: .6, drop: 4 }, { t: 'night.', ghost: true }], W / 2, 1062, 50, CREAM, LAV); },
  // 6 · 18.0–21.0 · "We've seen it in businesses all over Lagos." — a mosaic of Lagos businesses; tiles flip to white in a sweep (RL60)
  () => { paper(31, 0); const cols = 9, rows = 11, cw = W / cols, ch = H / rows, pics = ['team', 'standing', 'two', 'cardphone', 'desk', 'market', 'cafe'], R = mul(9);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const sweep = (c / cols) * .55 + (r / rows) * .45 + R() * .12; if (sweep < .62) continue;
      const bc = Math.floor(c / 3), br = Math.floor(r / 4), img = IMG[pics[(bc + br * 3) % pics.length]];
      cellOf(img, bc * 3 * cw, br * 4 * ch, 3 * cw, 4 * ch, c * cw, r * ch, cw + 1, ch + 1, Math.min(1, .3 + (sweep - .62) * 2.4), TINTS[(bc + br) % TINTS.length]); }
    sline([{ t: "We've seen it in businesses", k: 1 }], 430, 430, 50); sline([{ t: 'all over', k: 1 }, { t: 'Lagos.', k: .4, drop: 6 }], 430, 500, 50); },
  // 7 · 21.0–21.8 · "Introducing" types; Padding's mark arrives at its end in pastel bars and backspaces it (RL61)
  () => { g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
    g.font = '300 52px NR'; const t = 'Introduc', w = g.measureText(t).width, x = W / 2 - (w + 80) / 2; g.fillStyle = INK; g.fillText(t, x, 700);
    mark(x + w + 18, 656, 58, .3, 3); },
  // 8 · 21.8–23.0 · "Padding" — the name types beside the mark; the mark develops, ink last
  () => { g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
    const h = 96, s = h / 20.1642, w = 91.7403 * s, x = (W - w) / 2, y = 675 - h / 2; mark(x, y, 20 * s, .7, 4); const o = wordmark(x, y, h, .55);
    if (o) { g.fillStyle = INK; g.fillRect(o.end + 6, y + 8, 4, h - 16); } },
  // 9 · 23.0–26.0 · "…finds what's slowing you down, and builds the system to fix it." — ghost cards sharpen into the board (RL62); the cursor clicks
  () => { paper(41, .3);
    card(110, 470, 860, 560, '#fff', 20, .14);
    ui('Orders', 150, 530, 30, INK, 700); ui('Today', 290, 530, 26, GREY);
    const rows = [['Bayo Stores', '20 cartons', '₦240,000', 'Paid'], ['Mama Tola', '12 bags rice', '₦318,000', 'Paid'], ['Kemi Foods', '8 cartons', '₦96,000', 'Due'], ['Ade & Sons', '30 jerrycans', '₦405,000', 'Paid']];
    rows.forEach((r, i) => { const y = 600 + i * 96; g.fillStyle = '#eceef2'; g.fillRect(150, y + 30, 780, 2);
      ui(r[0], 150, y, 28, INK, 600); ui(r[1], 420, y, 26, '#4a4f59'); ui(r[2], 620, y, 26, INK, 600);
      const paid = r[3] === 'Paid'; g.fillStyle = paid ? '#e3f1e8' : '#fbefd9'; rr(820, y - 30, 104, 42, 21); g.fill(); ui(r[3], 846, y - 1, 22, paid ? '#1e7b4f' : '#9a5b00', 700); });
    g.save(); g.filter = 'blur(12px)'; card(590, 1080, 380, 160, mixc(PINK, '#fff', .3), 18, .1); g.filter = 'blur(5px)'; card(110, 1080, 420, 160, mixc(SKY, '#fff', .55), 18, .1); g.restore();
    cursor(560, 760, 1.05, .4);
    sline([{ t: "finds what's slowing you down,", k: 1 }], W / 2, 330, 46); sline([{ t: 'and builds the', k: 1 }, { t: 'system', ghost: true }, { t: 'to fix it.', ghost: true }], W / 2, 392, 46); },
  // 10 · 26.0–28.5 · "Orders in one place. Stock that counts itself. Numbers that agree." — tinted slabs become cards (RL66); counters
  () => { room([[300, 600, 360, .12], [780, 700, 360, .10]]);
    card(96, 300, 420, 520, '#fff'); photo(IMG.cartons, 120, 324, 372, 250, .9, 10, .5, .6); ui('Stock', 128, 630, 26, GREY); ui('1,240', 128, 712, 72, INK, 600); ui('cartons · counts itself', 128, 766, 24, '#4a4f59');
    card(560, 300, 420, 250, mixc(BUTTER, '#fff', .55)); ui('Orders', 592, 362, 26, GREY); ui('52', 592, 450, 72, INK, 600); ui('in one place', 592, 504, 24, '#4a4f59');
    card(560, 590, 420, 230, mixc(MINT, '#fff', .2)); ui('Money', 592, 650, 26, GREY); ui('₦4.2m', 592, 736, 72, INK, 600); ui('= ₦4.2m in the bank', 592, 786, 24, '#1e7b4f', 600);
    sline([{ t: 'Orders in one place.', k: 1 }], W / 2, 1000, 50, CREAM); },
  // 11 · 28.5–30.0 · the lasso list (RL68): each line looped by a cream hand
  () => { room([[540, 640, 520, .06]]);
    const L = ['Orders in one place.', 'Stock that counts itself.', 'Numbers that agree.'];
    L.forEach((t, i) => { const y = 520 + i * 150; const p = sline([{ t, k: 1 }], W / 2, y, 54, CREAM); const x0 = p[0][0], w = p[0][1];
      lasso(x0 + w / 2, y - 18, w / 2 + 46, 58, i < 2 ? 1 : .55, CREAM, i + 3); }); },
  // 12 · 30.0–33.5 · "So you can grow your business. And go home at six." — the opening paper room returns (bookend); 6:02 pm; the CTA button
  () => { paper(3, 1); dots(W / 2, 520, 360, 90, 14, 8);
    photo(IMG.standing, 250, 250, 580, 470, 1, 16, .5, .35);
    g.save(); g.fillStyle = INK; g.font = 'italic 300 34px NR'; g.fillText('6:02 pm', 270, 230); g.restore();
    sline([{ t: 'And', k: 1 }, { t: 'go', k: 1 }, { t: 'home', k: 1 }, { t: 'at', k: .8 }, { t: 'six.', k: .3, drop: 6 }], W / 2, 830, 60);
    const bw = 640, bh = 100, bx = (W - bw) / 2, by = 930; g.save(); g.shadowColor = 'rgba(47,95,208,.28)'; g.shadowBlur = 30; g.shadowOffsetY = 12;
    const gr = g.createLinearGradient(bx, by, bx + bw, by + bh); gr.addColorStop(0, BLUE_A); gr.addColorStop(1, BLUE_B); g.fillStyle = gr; rr(bx, by, bw, bh, 50); g.fill(); g.restore();
    g.textAlign = 'center'; ui('Book a free 30-minute briefing', W / 2, by + 63, 34, '#fff', 600); g.textAlign = 'left';
    cursor(bx + bw - 26, by + 64, 1, .8); },
  // 13 · 33.5–36.0 · the lockup: Padding's real logo, the button settles beneath it, padding.tech
  () => { g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
    const h = 110, s = h / 20.1642, w = 91.7403 * s, x = (W - w) / 2, y = 560; if (IMG.logo) g.drawImage(IMG.logo, x, y, w, h);
    const bw = 560, bh = 92, bx = (W - bw) / 2, by = 760; const gr = g.createLinearGradient(bx, by, bx + bw, by + bh); gr.addColorStop(0, BLUE_A); gr.addColorStop(1, BLUE_B); g.fillStyle = gr; rr(bx, by, bw, bh, 46); g.fill();
    g.textAlign = 'center'; ui('Book a free 30-minute briefing', W / 2, by + 58, 31, '#fff', 600); ui('padding.tech', W / 2, by + 160, 34, INK, 500); g.textAlign = 'left'; },
];
const SRC = { cardphone: '../../assets/photos/people/card-phone.jpg', desk: '../../assets/photos/people/lagos-desk.jpg', team: '../../assets/photos/people/lagos-team.jpg',
  cafe: '../../assets/photos/people/laptop-cafe.jpg', standing: '../../assets/photos/people/standing-team.jpg', two: '../../assets/photos/people/two-laptop.jpg',
  market: '../../assets/photos/market.jpg', cartons: '../../assets/photos/cartons.jpg', logo: '../../assets/padding-logo.svg',
  whatsapp: 'w:../../assets/logos/whatsapp.svg', excel: 'w:../../assets/logos/microsoftexcel.svg', sheets: 'w:../../assets/logos/googlesheets.svg' };
window.ready = (async () => { await document.fonts.load('300 40px NR'); await document.fonts.load('italic 300 40px NR'); await document.fonts.load('500 40px HG'); await document.fonts.load('700 40px HG');
  for (const [k, v] of Object.entries(SRC)) { if (v.startsWith('w:')) { const t = await (await fetch(v.slice(2))).text(); IMG[k] = await load('data:image/svg+xml;utf8,' + encodeURIComponent(t.replace('<svg ', '<svg fill="#ffffff" '))); } else IMG[k] = await load(v); } })();
window.seek = n => { g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none'; g.globalAlpha = 1; F[n](); };
window.count = F.length;
})();
