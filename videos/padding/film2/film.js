// Padding · "11:48 pm" · 4:5 · built from storyboard/marklo (approved). window.seek(t) paints frame t; no state between frames.
// Grammar: rune-labs (M) editorial develop: paper (the answer) and Padding's ink room (the problem); everything arrives
// pastel and develops; mosaic in, white tiles out; ghost cards; logo backspace; one gradient object (the booking button).
(() => {
const W = 1080, H = 1350, cv = document.getElementById('c'); cv.width = W; cv.height = H; let g = cv.getContext('2d');
const { spring, mulberry32 } = Motion; const DUR = 37.5;
const PAPER = '#f6f2ef', ROOM = '#3e3129', INK = '#2b2724', CREAM = '#ede6d6', GREY = '#7b808a';
const LAV = '#b9c4f0', SKY = '#bfd9f2', MINT = '#cfe8d6', BUTTER = '#f2e6a8', PINK = '#f2c6de', HAND = '#d68fb4', GHOST = '#8f98c2', ROSE = '#e7aecb';   // measured: warm ink, chocolate room, slate-lavender ghosts, pink hand
const BLUE_A = '#2f5fd0', BLUE_B = '#8fbaf6';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, u) => a + (b - a) * u;
// Soft-start springs: the closed-form spring averaged over a short window, so motion eases in instead of kicking off
// at full acceleration (the reference's moves build up and settle; a raw spring from rest starts with a jolt).
const WIN = { snappy: .12, default: .2, heavy: .26 };
const sp = (t, t0, p = 'default') => { const w = WIN[p] || .2, d = t - t0; if (d <= 0) return 0; if (d > w + 2) return spring(d, p); let a = 0; for (let i = 0; i < 9; i++) a += spring(d - w * i / 8, p); return a / 9; };
const dev = (t, t0) => sp(t, t0, 'heavy');                            // colour develop, ~0.45 s
const cm = (t, tc, tau) => t < tc ? .5 * Math.exp((t - tc) / tau) : 1 - .5 * Math.exp(-(t - tc) / tau);  // camera-style camMove
const hex = h0 => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map(c => c + c).join('') : h0; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mixc = (a, b, k) => { const A = hex(a), B = hex(b); k = cl(k); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const IMG = {};

// ---------------- photos: pastel duotone that develops into natural colour (cached duotone, drawn per frame) ----------------
const TINTS = [['#6a78c8', '#eef0fb'], ['#c0789f', '#fbeef5'], ['#6f9f86', '#eef8f1'], ['#b39a3e', '#fbf6e2'], ['#5f8fbf', '#edf5fc']];
const DUO = new Map();
function duo(name, ti) { const key = name + ti; if (DUO.has(key)) return DUO.get(key); const img = IMG[name], s = Math.min(1, 1100 / img.width);
  const c = new OffscreenCanvas(Math.round(img.width * s), Math.round(img.height * s)), o = c.getContext('2d'); o.drawImage(img, 0, 0, c.width, c.height);
  const d = o.getImageData(0, 0, c.width, c.height), p = d.data, D = hex(TINTS[ti][0]), L = hex(TINTS[ti][1]);
  for (let i = 0; i < p.length; i += 4) { const l = (.3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2]) / 255; for (let k = 0; k < 3; k++) p[i + k] = D[k] + (L[k] - D[k]) * l; }
  o.putImageData(d, 0, 0); const r = { c, s }; DUO.set(key, r); return r; }
// draw source rect (in image px) of photo `name` into x,y,w,h; k = develop 0 (duotone) .. 1 (natural)
function photoSrc(name, sx, sy, sw, sh, x, y, w, h, k, ti = 0, r = 0, alpha = 1) {
  const img = IMG[name]; g.save(); g.globalAlpha = alpha; if (r) { rr(x, y, w, h, r); g.clip(); }
  if (k < 1) { const D = duo(name, ti); g.drawImage(D.c, sx * D.s, sy * D.s, sw * D.s, sh * D.s, x, y, w, h); }
  if (k > 0) { g.globalAlpha = alpha * k; g.drawImage(img, sx, sy, sw, sh, x, y, w, h); }
  g.restore(); }
function cover(name, w, h, fx = .5, fy = .5) { const img = IMG[name], s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s; return [(img.width - sw) * fx, (img.height - sh) * fy, sw, sh]; }
function photo(name, x, y, w, h, k = 1, r = 14, fx = .5, fy = .5, ti = 0, alpha = 1) { const [a, b, c, d] = cover(name, w, h, fx, fy); photoSrc(name, a, b, c, d, x, y, w, h, k, ti, r, alpha); }
// one cell (x,y,w,h) of a photo spread over the block bx,by,bw,bh
function cell(name, bx, by, bw, bh, x, y, w, h, k, ti, fx = .5, fy = .5) { const [a, b, c, d] = cover(name, bw, bh, fx, fy), s = c / bw;
  photoSrc(name, a + (x - bx) * s, b + (y - by) * s, w * s, h * s, x, y, w, h, k, ti); }

// ---------------- grounds: paper with drifting pastel blobs; the ink room with hairline guides; floods between ----------------
function paper(t, bloom) { g.fillStyle = PAPER; g.fillRect(0, 0, W, H); if (bloom <= 0) return;
  const R = mulberry32(3), C = [SKY, BUTTER, PINK, MINT, LAV, '#c9d6d6'];
  for (let i = 0; i < 7; i++) { const bx = R() * W, by = R() < .5 ? H * (.75 + R() * .35) : H * (-.08 + R() * .3), rad = 260 + R() * 260, ph = R() * 6.28;
    const x = bx + 120 * Math.sin(t * .31 + ph) + 18 * t, y = by + 80 * Math.cos(t * .27 + ph * 1.3);
    const p = g.createRadialGradient(x, y, 0, x, y, rad), c = C[i % C.length]; p.addColorStop(0, c + 'cc'); p.addColorStop(.55, c + '55'); p.addColorStop(1, c + '00');
    g.globalAlpha = bloom; g.fillStyle = p; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); } g.globalAlpha = 1;
  // soft, defocused pastel photo patches drift across the paper (never sharp, never framed)
  const Q = mulberry32(17), pics = ['team', 'standing', 'two', 'market', 'cardphone'];
  g.save(); g.filter = 'blur(20px)';
  for (let i = 0; i < 6; i++) { const w = 90 + Q() * 120, h = w * (.6 + Q() * .5), sx = Q() * W, sy = Q() < .5 ? 90 + Q() * 260 : H - 380 + Q() * 260, v = 45 + Q() * 50, ph = Q() * 6;
    const x = ((sx + v * t) % (W + 300)) - 150, y = sy + 26 * Math.sin(t * .4 + ph); g.globalAlpha = .32 * bloom;
    if (IMG[pics[i % 5]]) photo(pics[i % 5], x, y, w, h, 0, 0, .5, .5, i % 5); }
  g.restore(); }
function inkRoom(t, cx, cy) { g.fillStyle = ROOM; g.fillRect(0, 0, W, H);
  const p = g.createRadialGradient(W * .5, H * .42, 0, W * .5, H * .42, W * .9); p.addColorStop(0, 'rgba(255,255,255,.07)'); p.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = p; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(237,230,214,.09)'; g.lineWidth = 1.5; const ox = -cx * .25, oy = -cy * .25;
  [132, 540, 948].forEach(x => { g.beginPath(); g.moveTo(x + ox, -20); g.lineTo(x + ox, H + 20); g.stroke(); });
  [210, 1140].forEach(y => { g.beginPath(); g.moveTo(-20, y + oy); g.lineTo(W + 20, y + oy); g.stroke(); });
  // pastel confetti flecks (measured: 10-25 px at 640 high, cream/pink/lavender, each holds then jumps to a new spot on a step)
  const CF = [CREAM, ROSE, '#c7c9ec', BUTTER, '#f4d9e6'];
  for (let i = 0; i < 16; i++) { const Rq = mulberry32(900 + i), per = .22 + Rq() * .3, ph = Rq() * per, st = Math.floor((t + ph) / per), Rs = mulberry32(i * 977 + st * 13);
    const w = 18 + Rs() * 34, h = w * (.35 + Rs() * .45), side = Rs() < .5, x = side ? (Rs() < .5 ? Rs() * W * .1 : W * (.9 + Rs() * .1)) : Rs() * W, y = side ? Rs() * H : (Rs() < .6 ? Rs() * H * .14 : H * (.93 + Rs() * .07));   // edges only: never over the words
    g.globalAlpha = .55 + Rs() * .4; g.fillStyle = CF[i % 5]; g.fillRect(x + ox * .5, y + oy * .5, w, h); } g.globalAlpha = 1; }
// room events: hard cuts and floods (a soft disc of the new room growing from a point; edge blended over ~360 px)
const ROOMS = [{ t: 0, r: 'paper' }, { t: 2.95, r: 'ink', cut: 1 }, { t: 5.05, r: 'paper', x: 820, y: 700 }, { t: 11.45, r: 'ink', x: 330, y: 560 },
  { t: 17.95, r: 'paper', cut: 1 }, { t: 25.6, r: 'ink', cut: 1 }, { t: 30.1, r: 'paper', x: 540, y: 820 }];
function bloomAt(t) { return t < 18 ? .85 * cl(t / 2.6) : t < 29.5 ? .35 : .35 + .6 * sp(t, 30.1, 'heavy'); }
function ground(t, cam) {
  let i = 0; while (i + 1 < ROOMS.length && ROOMS[i + 1].t <= t) i++;
  const cur = ROOMS[i], prev = ROOMS[Math.max(0, i - 1)];
  const paint = r => r === 'paper' ? paper(t, bloomAt(t)) : inkRoom(t, cam.x, cam.y);
  const u = cur.cut || i === 0 ? 1 : sp(t, cur.t, 'heavy');
  if (u >= .999) { paint(cur.r); return; }
  // the reference's room change: a crisp pixel-tile dissolve (RL60). Square tiles flip to the new room in a quick
  // staggered sweep out from where the carrier is (about 0.4 s), each tile growing from its own centre. No soft edge, no glow.
  paint(prev.r); const n = 9, cs = W / n, rows = Math.ceil(H / cs), Rr = mulberry32(Math.round(cur.t * 100)), md = Math.hypot(W, H) * .75;
  g.save(); g.beginPath(); let any = false;
  for (let r = 0; r < rows; r++) for (let c = 0; c < n; c++) { const cx = c * cs + cs / 2, cy = r * cs + cs / 2, t0 = cur.t + Math.hypot(cx - cur.x, cy - cur.y) / md * .38 + Rr() * .07;
    const k = sp(t, t0, 'snappy'); if (k <= 0) continue; const q = cs * Math.min(1, k) / 2 + .6; g.rect(cx - q, cy - q, q * 2, q * 2); any = true; }
  if (any) { g.clip(); paint(cur.r); } g.restore(); }

// ---------------- type: the serif voice, measured frame by frame from the Marklo film (marklo-ref/STUDY.md §type) ----------------
// Mode A (paper, offset-snap-ink): a word APPEARS whole, no fade, raised like a superscript or dropped like a subscript
// by ~.6-.75 em (no sideways offset), in the room's pale tint. The line jumps to its new centre on that same frame
// (a 1-frame snap, never a glide). The word HOLDS off the line ~4 frames, LANDS in 2 frames, then INKS in 3-4 frames.
// Mode B (ghost lines, used over photos): the coming words wait pale in their exact slots; each one inks in place, in
// order, as the voice reaches it. Patch carriers: a key word rides in on a blurred two-pastel patch that slides in from
// the frame edge; the word shows white inside it; the patch is gone in 2 frames and the word is left pale, a touch
// soft, then inks. Italic flicker: one or two letters turn italic ~0.2 s after landing, for ~0.7 s.
// Exit (~0.33 s, then the hard cut): gaps open, about half the words turn pale and leave straight up or down, speeding
// up; the rest stay in their row; soft pastel slivers open in the gaps. No word ever covers another; nothing fades.
const fast = (t, t0, m = 3, p = 'snappy') => t <= t0 ? 0 : spring((t - t0) * m, p);
// JUMP CUTS (user rule, measured): type never glides. Its clock runs in whole 30 fps frames, and every change is a cut
// from one held state to the next: appear (offset), hold, one half-way frame, on the line; pale, mid, ink.
const FR = 1 / 30, qt = t => Math.floor(t * 30 + 1e-4) / 30;
const stepTo = (t, t0, steps) => { const f = Math.floor((t - t0) / FR + 1e-4); return f < 0 ? 0 : f >= steps.length ? 1 : steps[f]; };
function wordAt(t, ti, R, size, hold, still) { const up = R() < .5 ? -1 : 1, oy = still ? 0 : up * size * (.6 + R() * .15), h = still ? 0 : hold != null ? hold : 4 * FR;
  return { dx: 0, dy: oy * (1 - stepTo(t, ti + h, [.55])), land: ti + h + (still ? 0 : FR) }; }
const PATCH = { r: [1, 0], l: [-1, 0], b: [0, 1], t: [0, -1] }, PCOL = [['#f3c9b4', '#eec3dc'], ['#ece3a6', '#efc6de'], ['#c9d6f2', '#f0cde0'], ['#cfe8d6', '#ece3a6']];
function sline(t0, L) {
  const t = qt(t0);
  const size = L.size, dark = L.dark || INK, pale = L.pale || (L.dark === CREAM ? ROSE : GHOST), gap = size * .25; g.textBaseline = 'alphabetic';
  const font = o => `${o && o.it ? 'italic ' : ''}300 ${size}px NR`;
  const ms = L.words.map(([w, , o]) => { g.font = font(o); return g.measureText(w).width; });
  const ghostOn = L.ghost != null && t >= L.ghost, inPlace = L.ghost != null && !L.offset;
  const step = L.words.map(([w, ti]) => L.fixed || ghostOn || t >= ti - 1e-4 ? 1 : 0);   // the line re-centres on the frame a word appears
  const tot = ms.reduce((a, m, i) => a + m * step[i], 0) + gap * L.words.reduce((a, w, i) => a + (i && !(w[2] && w[2].join) ? step[i] : 0), 0);
  let x = L.align === 'left' ? L.x : L.x - tot / 2; const pos = [], R = mulberry32(L.seed || 7), RX = mulberry32((L.seed || 7) * 31 + 5);
  const n = L.words.length, ex = L.exit; let gidx = 0, prevEx = null; const ng = L.words.filter(w => !(w[2] && w[2].join)).length;
  if (ex != null && t >= ex) return L.words.map(() => [0, 0]);   // user rule: the old text is CUT the instant it leaves (no fade, no scatter, never under the next text)
  L.words.forEach(([w, ti, o], i) => {
    const wd = ms[i], nextJoin = L.words[i + 1] && L.words[i + 1][2] && L.words[i + 1][2].join, pt = o && o.patch;
    const wa = wordAt(t, ti, R, size, o && o.hold, inPlace || pt || (o && o.still));
    let kind = RX(), dir = RX() < .5 ? -1 : 1, mag = .7 + RX() * .6, sl = (RX() < .5 ? -1 : 1) * (.3 + RX() * .3), gi = gidx;
    if (o && o.join && prevEx) ({ kind, dir, mag, sl } = prevEx); else gidx++; gi = gidx - 1; prevEx = { kind, dir, mag, sl };
    const on = t >= ti - 1e-4, ghost = ghostOn && !on, land = pt ? ti + 3 * FR : wa.land;
    // patch carrier: jumps in from the edge on twos (3 held positions), sits on the slot, then is cut away in one frame
    if (pt && t >= ti - 8 * FR && t < land && !(ex != null && t > ex)) { const [vx, vy] = PATCH[pt], k = stepTo(t, ti - 8 * FR, [0, 0, .45, .45, .8, .8, .95, .95]), pw = wd + size * .9, ph = size * 1.3;
      const cx = x + wd / 2 + vx * 820 * (1 - k), cy = L.y - size * .32 + vy * 700 * (1 - k), [c1, c2] = PCOL[(L.seed + i) % 4];
      g.save(); g.filter = `blur(${size * .16}px)`; const gr = g.createLinearGradient(cx - pw / 2, 0, cx + pw / 2, 0); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.fillRect(cx - pw / 2, cy - ph / 2, pw, ph); g.restore(); }
    if (on || ghost) {
      let dx = 0, dy = on ? wa.dy : 0, ink = on ? stepTo(t, land, [0, .5]) : 0, it = o && o.it, soft = 0, white = 0;
      if (pt && on) { white = t < land ? 1 : 0; soft = stepTo(t, land, [1, .5]) < 1 ? 1 - stepTo(t, land, [1, .5]) : 0; soft = t >= land && t < land + 2 * FR ? 1 : 0; }
      if (ex != null && t > ex) {                                       // the exit, in jumps: gaps open, leavers cut up/down in steps
        const f = Math.floor((t - ex) / FR + 1e-4), ctr = (ng - 1) / 2, open = f >= 1 ? 1 : .5;
        const acc = [0, 0, .06, .16, .32, .55, .85, 1.25, 1.8, 2.5][Math.min(9, f)];
        dx += (gi - ctr) * size * (.3 * open + .55 * acc); const vd = L.exitDir || dir;
        if (kind < .5) { dy += vd * size * 1.9 * mag * acc; ink = f >= 2 ? 0 : ink * .5; }
        else { dy += sl * size * .06 * Math.min(1, acc); ink = f >= 5 ? ink * .4 : ink; }
        if (f >= 3 && i < n - 1 && !nextJoin && kind > .3 && f < 11) { const sx = x + wd + gap * .5 + (gi - ctr + .5) * size * (.3 + .55 * acc), sw = size * .16;   // a pastel sliver in the gap
          g.save(); g.filter = `blur(${size * .07}px)`; g.fillStyle = [PINK, BUTTER, SKY, MINT][i % 4]; g.globalAlpha = .8;
          g.fillRect(sx - sw / 2, L.y - size * .62, sw, size * .7); g.restore(); } }
      let col = mixc(pale, dark, ink); if (white > 0) col = '#ffffff';
      const fi = o && o.flick ? (Array.isArray(o.flick) ? o.flick : [Math.floor(w.length * .45), Math.floor(w.length * .45) + 1]) : null;
      const fl = fi && on && t >= land + 6 * FR && t < land + 27 * FR;
      g.save(); if (soft) g.filter = `blur(${size * .03}px)`; g.fillStyle = col;
      if (fl) { let lx = x + dx; [...w].forEach((ch, j) => { g.font = `${fi.includes(j) !== !!it ? 'italic ' : ''}300 ${size}px NR`; g.fillText(ch, lx, L.y + dy); lx += g.measureText(ch).width; }); }  // one or two letters italic
      else { g.font = font({ it }); g.fillText(w, x + dx, L.y + dy); } g.restore(); }
    pos.push([x, wd]); x += wd * step[i] + (i < n - 1 && !nextJoin ? gap * step[i + 1] : 0); });
  return pos;
}
// The hand-drawn dash under a key word: a cursive loop-run (prolate trochoid, like a quick "ℓℓℓℓ"), slanted up to the right,
// with a lead-in and a long flat tail; drawn left to right in ~0.33 s, ~0.06 em thick, the room's hand colour. It stays through the exit.
function squiggle(x, y, w, k, col = HAND, lw = 4) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  const N = 160, loops = 5.2, h = Math.min(14, w * .028), r = Math.min(16, w * .03); let m = Math.round(N * cl(k));
  for (let i = 0; i <= m; i++) { const u = i / N; let px, py;
    if (u < .12) { const v = u / .12; px = x + v * w * .1; py = y + h * 1.3 - v * h * 1.9; }                       // lead-in, rising
    else if (u < .78) { const v = (u - .12) / .66, ph = v * loops * 6.283; px = x + w * .1 + v * w * .62 - r * Math.sin(ph); py = y - h * .6 - h * Math.cos(ph) - v * h * .8; }
    else { const v = (u - .78) / .22; px = x + w * .72 + v * w * .28; py = y - h * 2.4 + v * h * .35 + Math.sin(v * 3.14) * h * .3; }  // flat tail
    i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }
function lasso(cx, cy, rx, ry, k, col = CREAM, seed = 1) { if (k <= 0) return; const R = mulberry32(seed), j = .06 + R() * .04; g.save(); g.strokeStyle = col; g.lineWidth = 3.2; g.lineCap = 'round'; g.beginPath();
  const n = Math.round(90 * cl(k)); for (let i = 0; i <= n; i++) { const a = -2.6 + i / 90 * 7.0, wob = 1 + j * Math.sin(a * 3 + R()), px = cx + Math.cos(a) * rx * wob, py = cy + Math.sin(a) * ry * wob + i * .12; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }

// ---------------- UI pieces ----------------
function card(x, y, w, h, fill = '#fff', r = 16, sh = .18) { g.save(); g.shadowColor = `rgba(10,12,18,${sh})`; g.shadowBlur = 34; g.shadowOffsetY = 14; g.fillStyle = fill; rr(x, y, w, h, r); g.fill(); g.restore(); }
function ui(t, x, y, size, col = INK, wt = 500, align = 'left') { g.font = `${wt} ${size}px HG`; g.fillStyle = col; g.textAlign = align; g.fillText(t, x, y); g.textAlign = 'left'; return g.measureText(t).width; }
const MARK = ['M3 3H17V17H7V14H14V6H3Z', 'M3 7H6V17H3Z', 'M7 7H13V10H10V13H7Z', 'M11 11H13V13H11Z'].map(d => new Path2D(d));
function mark(x, y, s, d, bars) {            // Padding's real mark: pastel bars arrive one by one (bars 0..4), then ink (d 0..1)
  g.save(); g.translate(x, y); g.scale(s / 20, s / 20); const P = ['#8e9fe6', '#86b6e6', '#e59cc3', '#e6cf6a'];
  g.fillStyle = mixc('#e8ebf5', INK, d); g.globalAlpha = .35 + .65 * Math.max(d, cl(bars / 4)); g.fillRect(0, 0, 20, 20); g.globalAlpha = 1;
  MARK.forEach((p, i) => { const b = cl(bars - i); if (b <= 0) return; g.save(); g.globalAlpha = b; g.fillStyle = mixc(P[i], '#ffffff', d); g.fill(p); g.restore(); }); g.restore(); }
function logoAt(x, y, h, frac = 1, d = 1, bars = 4) { const s = h / 20.1642, mw = 20 * s, wmW = (91.7403 - 20) * s;
  if (frac > 0 && IMG.logo) { g.save(); g.beginPath(); g.rect(x + mw, y - 20, wmW * frac + 2, h + 40); g.clip(); g.drawImage(IMG.logo, x, y, 91.7403 * s, h); g.restore(); }
  mark(x, y, mw, d, bars); return { w: 91.7403 * s, end: x + mw + wmW * frac }; }
function cursor(x, y, s = 1, press = 0, a = 1) { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s * (1 - .12 * press), s * (1 - .12 * press)); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  g.fillStyle = '#141826'; g.beginPath(); g.moveTo(0, 0); g.lineTo(58, 22); g.lineTo(30, 30); g.lineTo(22, 58); g.closePath(); g.fill(); g.restore(); }
function chatCard(t, x, y, w, t0, name, msg, time) {   // rectangle snaps in (RL54), then fills; content develops pink → white
  const s = sp(t, t0, 'default'); if (s <= 0) return; const fill = sp(t, t0 + .25, 'default'), d = dev(t, t0 + .25);
  const fl = 5 * Math.sin((t - t0) * 1.6 + x * .01);
  g.save(); g.translate(x + w / 2, y + 64 + 70 * (1 - s) + fl); g.scale(.9 + .1 * s, .9 + .1 * s); g.translate(-(x + w / 2), -(y + 64)); g.globalAlpha = cl(s * 1.6);
  card(x, y, w, 128, mixc(PINK, '#ffffff', d));
  if (fill > .02) { g.globalAlpha = cl(fill * 1.4); g.fillStyle = mixc(LAV, '#d8dde6', d); g.beginPath(); g.arc(x + 46, y + 46, 22, 0, 7); g.fill();
    ui(name, x + 82, y + 44 + 6 * (1 - fill), 24, mixc(LAV, INK, d), 700); ui(time, x + w - 86, y + 44, 20, GREY, 500); ui(msg, x + 82, y + 86 + 6 * (1 - fill), 28, mixc(LAV, '#30333b', d), 500); }
  g.restore(); }
function disc(name, col, x, y, r, s) { if (s <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = PAPER; g.lineWidth = 5; g.stroke();
  if (name === 'notebook') { g.fillStyle = '#fff'; rr(-r * .38, -r * .5, r * .76, r, 4); g.fill(); g.strokeStyle = '#9b8a69'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-r * .26, -r * .26 + i * r * .2); g.lineTo(r * .28, -r * .26 + i * r * .2); g.stroke(); } }
  else if (IMG[name]) { const q = r * 1.05; g.drawImage(IMG[name], -q / 2, -q / 2, q, q); } g.restore(); }
function button(cx, cy, w, h, grad, label, a = 1) { g.save(); g.globalAlpha = a; g.shadowColor = `rgba(47,95,208,${.28 * grad})`; g.shadowBlur = 30; g.shadowOffsetY = 12;
  const gr = g.createLinearGradient(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2); gr.addColorStop(0, mixc(INK, BLUE_A, grad)); gr.addColorStop(1, mixc(INK, BLUE_B, grad));
  g.fillStyle = gr; rr(cx - w / 2, cy - h / 2, w, h, h / 2); g.fill(); g.restore(); if (label) { g.save(); g.globalAlpha = a; ui(label, cx, cy + h * .12, h * .34, '#fff', 600, 'center'); g.restore(); } }

// ---------------- the camera: one flat camera for the whole film (camMove keys + a sway that returns to centre) ----------------
const CZ = [[0, 1], [6.9, 1.08, .25], [9.9, .86, .25], [12.8, 1.0, .25], [13.9, 1.06, .25], [16.0, 1.1, .25], [17.35, 1.42, .16], [18.2, 1.0, .01], [21.6, 1.06, .25], [22.9, .9, .25], [24.6, 1.12, .3], [25.6, 1.0, .01], [31.0, 1.1, .25], [34.2, 1.0, .25], [36.0, 1.035, .25]];
const CX = [[0, 0], [4.85, -60, .2], [7.0, -15, .25], [9.3, 0, .3], [11.9, 40, .3], [14.2, 0, .25], [27.85, 540, .25], [29.4, 0, .25]];
const CY = [[0, 0], [6.6, 34, .25], [9.4, 30, .3], [10.6, 0, .25], [23.8, 50, .3], [25.4, 0, .2], [29.4, -20, .3], [30.4, 0, .25]];
const camTrack = (t, K) => K.slice(1).reduce((v, k, i) => v + (k[1] - K[i][1]) * cm(t, k[0], k[2]), K[0][1]);
function camAt(t) { // the reference camera is LOCKED while type builds (words jump-cut, never float); it moves only in short bursts (keys above)
  const z = camTrack(t, CZ), x = camTrack(t, CX), y = camTrack(t, CY);
  return { z, x, y }; }

// ---------------- scenes (world = screen layout; the camera transforms it) ----------------
const S = [];
// 0 · It's 11:48 pm. (paper, blobs bloom)
S.push(t => { if (t > 2.95) return; dots(t, W / 2, 650, 330, 120, 18, 4, cl(t / 1.5));
  const p = sline(t, { words: [["It's", .03, { hold: .2 }], ['11:48', .34, { flick: [3] }], ['pm.', .95, { patch: 'r' }]], x: W / 2, y: 690, size: 104, exit: 2.93, seed: 3 });
  squiggle(p[1][0] + 40, 752, p[2][0] + p[2][1] - p[1][0] + 10, cl((qt(t) - 1.5) / (10 * FR)), HAND); });
function dots(t, cx, cy, rx, ry, n, seed, a) { const R = mulberry32(seed); g.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const an = R() * 6.283 + t * .05, k = .8 + R() * .4; g.globalAlpha = a * (.5 + R() * .5); g.beginPath(); g.arc(cx + Math.cos(an) * rx * k, cy + Math.sin(an) * ry * k, 2 + R() * 2.5, 0, 7); g.fill(); } g.globalAlpha = 1; }
// 1 · You're still taking orders on WhatsApp, (ink room: rectangles → order cards; the owner develops)
S.push(t => { if (t < 2.95 || t > 5.9) return; const out = t > 4.95 ? sp(t, 4.95, 'default') : 0;   // cards shrink toward the caret as paper floods in
  g.save(); if (out) { g.translate(820, 700); g.scale(1 - out, 1 - out); g.translate(-820, -700); }
  const ps = sp(t, 3.0, 'default'); if (ps > 0) { const y = 250 + 40 * (1 - ps); photo('cardphone', 560, y, 420, 470, dev(t, 3.45), 14, .3, .4, 0, cl(ps * 1.5)); }
  chatCard(t, 96, 330, 420, 3.05, 'Bayo Stores', '20 cartons pls', '11:41');
  chatCard(t, 150, 492, 400, 3.3, 'Mama Tola', 'did you see my transfer?', '11:44');
  chatCard(t, 120, 654, 380, 3.62, 'Kemi Foods', 'abeg confirm my order', '11:46');
  chatCard(t, 612, 760, 330, 3.9, 'Ade & Sons', 'how far with delivery?', '11:47');
  const blip = (x, y, w, h, t0) => { const s = sp(t, t0, 'snappy'); if (s > 0) { g.fillStyle = '#fff'; g.globalAlpha = cl(s); rr(x, y, w * s, h, 3); g.fill(); g.globalAlpha = 1; } };
  // (no stray blips: every shape on screen is a real object)
  g.restore();
  sline(t, { words: [["You're", 3.0], ['still', 3.1], ['taking', 3.3], ['orders', 3.68], ['on', 4.0], ['WhatsApp,', 4.28, { patch: 'r' }]], x: W / 2, y: 1010, size: 54, dark: CREAM, pale: ROSE, ghost: 3.0, exit: 5.05, seed: 5 }); });
// 2 · checking stock in a notebook, and copying it all into [logo pile] a spreadsheet. → backspace (RL56)
S.push(t => { if (t < 5.2 || t > 9.75) return;
  sline(t, { words: [['checking', 5.38], ['stock', 5.62], ['in', 5.94], ['a', 6.14], ['notebook,', 6.22]], x: W / 2, y: 560, size: 52, ghost: 5.25, exit: 9.0, seed: 8 });
  // the second line types, then the logo pile and "a spreadsheet." on a third line; then everything backspaces from the right
  g.font = '300 52px NR'; const a = 'and copying it all into', wa = g.measureText(a).width, tail = 'a spreadsheet.', wt = g.measureText(tail).width;
  const pile = 3 * 66 + 88, x0 = W / 2 - wa / 2, y = 640, y3 = 750, x = W / 2 - (pile + 26 + wt) / 2 - 30;
  const A = [['and', 6.5], ['copying', 7.1], ['it', 7.46], ['all', 7.62], ['into', 7.8]];
  const bs = t > 8.95 ? Math.floor((t - 8.95) / .018) : 0;          // backspace: one character per ~1 frame from the right
  const full = a.length + 1 + 4 + 1 + tail.length, keep = full - bs;
  let xx = x0; let ci = 0;
  A.forEach(([w, ti]) => { g.font = '300 52px NR'; const wd = g.measureText(w).width; const vis = Math.min(w.length, keep - ci);
    if (t >= ti && vis > 0) { const tq = qt(t), k = stepTo(tq, ti + 5 * FR, [0, .5]), dy = (ci % 2 ? 1 : -1) * 34 * (1 - stepTo(tq, ti + 4 * FR, [.55])); g.fillStyle = mixc(GHOST, INK, k); g.fillText(w.slice(0, vis), xx, y + dy); }
    ci += w.length + 1; xx += wd + 52 * .26; });
  const L = [['whatsapp', '#25D366', 7.95], ['excel', '#217346', 8.1], ['notebook', '#e9dcc0', 8.25], ['sheets', '#34A853', 8.4]];
  L.forEach(([n, c, ti], i) => { const gone = keep <= a.length + 1 + i; disc(n, c, x + 44 + i * 66, y3 - 16, 44, gone ? 0 : sp(t, ti, 'snappy')); });
  const tx = x + pile + 26; const tv = Math.min(tail.length, keep - (a.length + 6));
  if (t >= 8.5 && tv > 0) { g.font = '300 52px NR'; const tq = qt(t), k = stepTo(tq, 8.5 + 5 * FR, [0, .5]); g.fillStyle = mixc(GHOST, INK, k); g.fillText(tail.slice(0, tv), tx, y3 - 34 * (1 - stepTo(tq, 8.5 + 4 * FR, [.55]))); }
  // the caret rides the end of whatever is still on the line; it blinks until the backspace starts
  if (t > 8.55 && keep > 0) { let cx; g.font = '300 52px NR';
    let cy = y3; if (keep > a.length + 6) cx = tx + g.measureText(tail.slice(0, tv)).width + 6;
    else if (keep > a.length + 1) cx = x + 44 + (keep - a.length - 2) * 66 + 50;
    else { cx = x0 + g.measureText(a.slice(0, keep)).width + 6; cy = y; }
    if (bs > 0 || Math.floor(t * 2.5) % 2 === 0) { g.fillStyle = HAND; g.fillRect(cx, cy - 44, 3, 58); } } });
// 3 · Your business grew. — mosaic in (RL57): pastel tiles merge into one owner, who develops
const MOS = { x0: 120, y0: 200, cw: 140, ch: 140, cols: 6, rows: 5 };
S.push(t => { if (t < 9.55 || t > 12.35) return; const { x0, y0, cw, ch, cols, rows } = MOS, R = mulberry32(5), pics = ['team', 'standing', 'two', 'cafe', 'market'];
  const shrink = t > 11.3 ? sp(t, 11.3, 'heavy') : 0;            // RL59: the photo springs down into a card and slides aside
  const merge = sp(t, 10.35, 'default'), dvp = dev(t, 10.75);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const centre = c >= 1 && c <= 4 && r >= 1 && r <= 3, v = R(), pi = Math.floor(R() * pics.length), ti = Math.floor(R() * 5), t0 = 9.6 + R() * .7;
    const x = x0 + c * cw, y = y0 + r * ch; const s = sp(t, t0, 'snappy'); if (s <= 0) continue;
    if (!centre) { if (v < .3) continue; const gone = merge > 0 ? sp(t, 10.35 + R() * .3, 'snappy') : 0; const sc = s * (1 - gone); if (sc <= .01) continue;
      g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(sc, sc); g.translate(-(x + cw / 2), -(y + ch / 2)); cell(pics[pi], x0, y0, cw * cols, ch * rows, x, y, cw, ch, 0, ti); g.restore(); continue; }
    if (merge < .02) { g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(s, s); g.translate(-(x + cw / 2), -(y + ch / 2)); cell(pics[pi], x0, y0, cw * cols, ch * rows, x, y, cw, ch, 0, ti); g.restore(); } }
  if (merge > .02) { // the merged photo (4×3 cells), later a card sliding left (into scene 4's position)
    const bx = lerp(x0 + cw, 96, shrink), by = lerp(y0 + ch, 250, shrink), bw = lerp(cw * 4, 470, shrink), bh = lerp(ch * 3, 560, shrink);
    photo('team', bx, by, bw, bh, dvp, 14 * shrink, .5, .5, 0, cl(merge * 1.3)); }
  if (t < 11.6) sline(t, { words: [['Your', 10.6], ['business', 10.75], ['grew.', 11.04, { flick: [2] }]], x: W / 2, y: 1110, size: 60, ghost: 10.0, exit: 11.45, seed: 9 }); });
// 4 · The way you run it didn't. (ink floods in behind the card)
S.push(t => { if (t < 12.3 || t > 15.4) return; const grow = t > 14.5 ? sp(t, 14.5, 'heavy') : 0;
  const bx = lerp(96, 110, grow), by = lerp(250, 230, grow), bw = lerp(470, 860, grow), bh = lerp(560, 640, grow);
  photo('team', bx, by, bw, bh, 1, 14 + 2 * grow, .5, .5); tileSwap(t, 'stressed', 12.75, bx, by, bw, bh, .08, .35, 31, 1); if (grow > .01) S5photo(t, bx, by, bw, bh);
  const lab = sp(t, 12.7); g.save(); g.globalAlpha = cl(lab) * (1 - grow); g.fillStyle = CREAM; g.font = '300 26px NR'; g.fillText('11:48 pm', 600, 290 - 6 * (1 - lab)); g.restore();
  sline(t, { words: [['The', 12.4], ['way', 12.44], ['you', 12.62]], x: 600, y: 930, size: 62, dark: CREAM, pale: ROSE, align: 'left', exitDir: -1, exit: 14.7, seed: 11 });
  const q = sline(t, { words: [['run', 12.82], ['it', 13.0], ["didn't.", 13.16]], x: 600, y: 1010, size: 62, dark: CREAM, pale: ROSE, align: 'left', exitDir: 1, exit: 14.7, seed: 12 });
  if (t < 14.7) squiggle(q[2][0] + 6, 1052, q[2][1] * 1.15, cl((qt(t) - 13.45) / (10 * FR)), ROSE, 4); });
// the S4 card becomes the S5 photo panel: the new photo replaces the old in tiles (mosaic swap)
function tileSwap(t, name, tA, bx, by, bw, bh, fx, fy, seed, ti) { if (t < tA) return; const cols = 6, rows = 5, cw = bw / cols, ch = bh / rows, R = mulberry32(seed);
  g.save(); rr(bx, by, bw, bh, 16); g.clip();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const t0 = tA + (c + r) * .035 + R() * .08, s = sp(t, t0, 'snappy'); if (s <= 0) continue;
    const x = bx + c * cw, y = by + r * ch; g.save(); g.beginPath(); g.rect(x + cw / 2 * (1 - s), y + ch / 2 * (1 - s), cw * s + 1, ch * s + 1); g.clip(); cell(name, bx, by, bw, bh, x, y, cw + 1, ch + 1, dev(t, t0 + .15), ti, fx, fy); g.restore(); }
  g.restore(); }
function S5photo(t, bx, by, bw, bh) { tileSwap(t, 'late', 14.7, bx, by, bw, bh, .5, .5, 21, 4); }
// 5 · Every new customer means another late night. — counters on twos (RL71); push-in to the counter
S.push(t => { if (t < 15.35 || t > 18.2) return;
  const tw = Math.floor(t * 30) / 30;   // on twos at 60 fps
  photo('late', 110, 230, 860, 640, 1, 16, .5, .5);
  const c1 = sp(t, 15.3, 'default'); if (c1 > 0) { g.save(); g.globalAlpha = cl(c1 * 1.4); g.translate(0, 20 * (1 - c1)); card(150, 640, 330, 190, '#fff');
    ui('Unread orders', 178, 690, 24, GREY); const n = Math.round(37 + 15 * cl((tw - 15.4) / 2.0)); ui(String(n), 178, 790, 84, INK, 600); ui('↑ ' + (n - 37), 330, 790, 28, '#c0392b', 600); g.restore(); }
  const c2 = sp(t, 15.55, 'default'); if (c2 > 0) { g.save(); g.globalAlpha = cl(c2 * 1.4); g.translate(0, 20 * (1 - c2)); card(620, 300, 300, 150, '#fff'); ui('Time', 648, 348, 24, GREY);
    const m = Math.round(48 + 43 * cl((tw - 15.6) / 2.0)), hh = m >= 60 ? 12 : 11, mm = m % 60, ap = m >= 60 ? 'am' : 'pm'; ui(`${hh}:${String(mm).padStart(2, '0')} ${ap}`, 648, 420, 54, INK, 600); g.restore(); }
  sline(t, { words: [['Every', 15.0], ['new', 15.2], ['customer', 15.36], ['means', 15.82]], x: W / 2, y: 990, size: 50, dark: CREAM, ghost: 14.9, exitDir: -1, exit: 17.2, seed: 13 });
  sline(t, { words: [['another', 16.3], ['late', 16.66], ['night.', 16.9]], x: W / 2, y: 1062, size: 50, dark: CREAM, ghost: 14.9, exitDir: 1, exit: 17.2, seed: 14 }); });
// 6 · We've seen it in businesses all over Lagos. — the photo becomes a mosaic of Lagos businesses; tiles flip to white (RL60)
S.push(t => { if (t < 17.3 || t > 21.2) return; const cols = 9, rows = 11, cw = W / cols, ch = H / rows, pics = ['team', 'standing', 'two', 'cardphone', 'desk', 'market', 'cafe'], R = mulberry32(9);
  // world rect that the camera at z=1.42 fills: draw the tiles in screen space (this scene owns the frame)
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const cover0 = sp(t, 17.45, 'snappy');
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = c * cw, y = r * ch, sweep = (c / cols) * .55 + (r / rows) * .45 + R() * .12, tIn = 17.5 + R() * .5, tSwap = 18.3 + (c + r) * .04 + R() * .2, zd = Math.hypot((c - 4) / 4.6, (r - 3.4) / 1.75), zone = zd < .8 || zd + R() * .6 < 1.15, tOut = zone ? 18.0 + c * .03 + R() * .08 : 20.35 + sweep * .7;
    const bc = Math.floor(c / 3), br = Math.floor(r / 4), name = pics[(bc + br * 3) % pics.length], ti = (bc + br) % 5;
    const o = sp(t, tOut, 'snappy'); if (o >= .999) continue; const gi = sp(t, 17.4 + Math.hypot(c - 4, r - 5) * .045, 'snappy'); const s = gi * (1 - o); if (s <= .005) continue;
    g.save(); g.beginPath(); g.rect(x + cw / 2 * (1 - s), y + ch / 2 * (1 - s), cw * s + 1, ch * s + 1); g.clip();
    if (t < tSwap) { cell('late', 0, 0, W, H, x, y, cw + 1, ch + 1, 1, 0, .5, .5); }
    else cell(name, bc * 3 * cw, br * 4 * ch, 3 * cw, 4 * ch, x, y, cw + 1, ch + 1, dev(t, tSwap + .5), ti);
    g.restore(); }
  // the words sit on a white clearing the tiles make top-left (tiles there leave first)
  g.restore(); });
S.push(t => { if (t < 17.9 || t > 21.4) return; const clear = sp(t, 17.95, 'default');
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  sline(t, { words: [["We've", 18.06], ['seen', 18.38], ['it', 18.58], ['in', 18.72], ['businesses', 18.82]], x: 490, y: 430, size: 52, ghost: 18.0, exitDir: -1, exit: 20.7, seed: 15 });
  sline(t, { words: [['all', 19.22], ['over', 19.7], ['Lagos.', 19.94, { patch: 'b' }]], x: 490, y: 500, size: 52, ghost: 18.0, exitDir: 1, exit: 20.7, seed: 16 }); g.restore(); });
// 7 · Introducing → the mark backspaces it (RL61) → the name types → the mark develops; then the line (scene 8)
const LOGO = { h: 96 };
S.push(t => { if (t < 20.85 || t > 25.6) return;
  const word = 'Introducing', typed = Math.min(word.length, Math.floor((t - 20.9) / .04)), bs = t > 21.5 ? Math.floor((t - 21.5) / .03) : 0, n = Math.max(0, typed - bs);
  const s = LOGO.h / 20.1642, lw = 91.7403 * s, lx = (W - lw) / 2, ly = 675 - LOGO.h / 2;
  // after the name lands, the lockup rises to the top of the board (scene 8)
  const up = t > 22.75 ? sp(t, 22.75, 'default') : 0; const sc = 1 - .45 * up;
  g.save(); g.translate(W / 2, lerp(675, 175, up)); g.scale(sc, sc); g.translate(-W / 2, -675);
  if (t < 21.95) { g.font = '300 52px NR'; const shown = word.slice(0, n), w = g.measureText(shown).width, fw = g.measureText(word).width, x0 = W / 2 - (fw + 80) / 2;
    g.fillStyle = INK; g.fillText(shown, x0, 700); const ma = sp(t, 21.42, 'snappy'); if (ma > 0) { const mx = lerp(x0 + fw + 18, x0 + w + 18, 1); mark(mx, 650 + 20 * (1 - ma), 64, .15, cl((t - 21.42) / .25) * 4); }
    if (n > 0 && t < 21.5) { g.fillStyle = HAND; g.fillRect(x0 + w + 4, 660, 3, 52); } }
  else { const mv = sp(t, 21.95, 'default'); g.font = '300 52px NR'; const fw = g.measureText(word).width, x0 = W / 2 - (fw + 80) / 2;
    const mx = lerp(x0 + 18, lx, mv), my = lerp(656, ly, mv), ms = lerp(58, 20 * s, mv);
    const frac = sp(t, 22.0, 'heavy'), d = dev(t, 22.3);
    if (frac > 0 && IMG.logo) { g.save(); g.beginPath(); g.rect(lx + 20 * s, ly - 20, (lw - 20 * s) * frac + 2, LOGO.h + 40); g.clip(); g.drawImage(IMG.logo, lx, ly, lw, LOGO.h); g.restore();
      if (frac < 1) { g.fillStyle = INK; g.fillRect(lx + 20 * s + (lw - 20 * s) * frac + 6, ly + 8, 4, LOGO.h - 16); } }
    mark(mx, my, ms, d, 4); }
  g.restore(); });
// 8 · …finds what's slowing you down, and builds the system to fix it. — ghost cards sharpen into the orders board (RL62); click
S.push(t => { if (t < 22.5 || t > 25.62) return;
  sline(t, { words: [['finds', 22.6], ["what's", 22.6], ['slowing', 22.6], ['you', 22.8], ['down,', 23.0]], x: W / 2, y: 330, size: 46, ghost: 22.55, seed: 17 });
  sline(t, { words: [['and', 23.24], ['builds', 23.8], ['the', 24.06], ['system', 24.24], ['to', 24.54], ['fix', 24.74], ['it.', 25.0]], x: W / 2, y: 392, size: 46, ghost: 22.55, seed: 18 });
  const B = sp(t, 23.0, 'default'), bl = 14 * (1 - sp(t, 23.15, 'heavy'));
  g.save(); g.filter = bl > .3 ? `blur(${bl.toFixed(1)}px)` : 'none'; g.globalAlpha = cl(B * 1.3);
  const sharp = dev(t, 23.2); card(110, 470 + 30 * (1 - B), 860, 560, mixc(PINK, '#ffffff', sharp), 20, .14);
  const by = 470 + 30 * (1 - B);
  if (sharp > .1) { g.globalAlpha = cl(sharp); ui('Orders', 150, by + 60, 30, INK, 700); ui('Today', 290, by + 60, 26, GREY);
    const rows = [['Bayo Stores', '20 cartons', '₦240,000', 'Paid'], ['Mama Tola', '12 bags rice', '₦318,000', 'Paid'], ['Kemi Foods', '8 cartons', '₦96,000', 'Due'], ['Ade & Sons', '30 jerrycans', '₦405,000', 'Paid']];
    rows.forEach((r, i) => { const rs = sp(t, 23.35 + i * .12, 'snappy'); if (rs <= 0) return; const y = by + 130 + i * 96; g.save(); g.globalAlpha = cl(rs) * cl(sharp); g.translate(0, 14 * (1 - rs));
      const hit = i === 2 && t > 24.75; if (hit) { g.fillStyle = mixc('#ffffff', '#eef3fd', sp(t, 24.75, 'snappy')); g.fillRect(130, y - 46, 820, 76); }
      g.fillStyle = '#eceef2'; g.fillRect(150, y + 30, 780, 2); ui(r[0], 150, y, 28, INK, 600); ui(r[1], 420, y, 26, '#4a4f59'); ui(r[2], 620, y, 26, INK, 600);
      const paid = r[3] === 'Paid' || (i === 2 && t > 24.9); g.fillStyle = paid ? '#e3f1e8' : '#fbefd9'; rr(820, y - 30, 104, 42, 21); g.fill(); ui(paid ? 'Paid' : 'Due', 846, y - 1, 22, paid ? '#1e7b4f' : '#9a5b00', 700); g.restore(); }); }
  g.restore();
  const gs = sp(t, 23.05, 'default'), gb = 12 * (1 - .6 * sp(t, 23.6, 'heavy'));   // companion ghost slabs, still soft
  g.save(); g.filter = `blur(${gb.toFixed(1)}px)`; g.globalAlpha = cl(gs); card(590, 1080 + 40 * (1 - gs), 380, 160, mixc(PINK, '#fff', .3), 18, .1); card(110, 1100 + 40 * (1 - gs), 420, 160, mixc(SKY, '#fff', .55), 18, .1); g.restore();
  // the cursor: curved entry, click on Kemi Foods' row at 24.75 (on "fix")
  const ce = sp(t, 23.9, 'default'); if (ce > 0) { const cx = lerp(1150, 560, ce) + 60 * Math.sin(ce * 3.1), cy = lerp(1300, 470 + 130 + 2 * 96 - 10, ce); const pr = t > 24.7 && t < 24.9 ? 1 : 0; cursor(cx, cy, 1.05, pr * spring(.08, 'snappy')); } });
// 9 · Orders in one place. Stock that counts itself. Numbers that agree. — tinted slabs become cards (RL66); counters
S.push(t => { if (t < 25.6 || t > 30.9) return; const lift = t > 29.35 ? sp(t, 29.35, 'default') : 0;
  g.save(); if (lift) { g.translate(W / 2, 560); g.scale(1 - .35 * lift, 1 - .35 * lift); g.translate(-W / 2, -560); g.globalAlpha = 1 - cl(lift * 2.2); }
  const C = [ // x, y, w, h, tin, slab colour, label, big, small, photo
    [50, 360, 460, 640, 25.7, BUTTER, 'Orders', '52', 'in one place', 'cardphone'],
    [590, 360, 460, 640, 27.25, MINT, 'Stock', '1,240', 'cartons · counts itself', 'cartons'],
    [1130, 360, 460, 640, 28.05, SKY, 'Money', '₦4.2m', 'numbers that agree', null]];
  const A0 = 1 - cl(lift * 2.2); if (A0 > 0) C.forEach(([x, y, w, h, ti, col, lab, big, small, pic], i) => { const s = sp(t, ti, 'default'); if (s <= 0) return; const d = dev(t, ti + .25);
    const fl = 6 * Math.sin((t - ti) * 1.3 + i * 2);
    g.save(); g.globalAlpha = cl(s * 2.2) * A0; g.translate(x + w / 2, y + h / 2 + 110 * (1 - s) + fl); g.scale(.72 + .28 * s, .72 + .28 * s); g.translate(-(x + w / 2), -(y + h / 2));
    card(x, y, w, h, mixc(col, '#ffffff', d), 20);
    if (d > .05) { g.globalAlpha = cl(d * 1.3) * A0;
      if (pic) photo(pic, x + 26, y + 26, w - 52, 300, dev(t, ti + .35), 12, .5, .55, 1 + i % 3, A0);
      else { // money: two numbers that agree (the sales sheet and the bank), and the tick
        ui('Sales', x + 40, y + 90, 26, GREY); ui('₦4,200,000', x + 40, y + 150, 44, INK, 600); ui('Bank', x + 40, y + 230, 26, GREY); ui('₦4,200,000', x + 40, y + 290, 44, INK, 600);
        const tk = sp(t, ti + .7, 'snappy'); if (tk > 0) { g.fillStyle = '#e3f1e8'; rr(x + w - 150, y + 200, 110 * tk, 50, 25); g.fill(); ui('agree', x + w - 128, y + 234, 24, '#1e7b4f', 700); } }
      const tw = Math.floor(t * 30) / 30, u = cl((tw - ti - .3) / 1.0);
      const val = lab === 'Orders' ? String(Math.round(52 * u)) : lab === 'Stock' ? Math.round(1240 * u).toLocaleString('en-US') : '₦' + (4.2 * u).toFixed(1) + 'm';
      ui(lab, x + 40, y + 400, 28, GREY); ui(val, x + 40, y + 500, 84, INK, 600); ui(small, x + 40, y + 560, 26, '#4a4f59'); }
    g.restore(); });
  g.restore();
  // the three lines lift out of the cards and are lassoed (RL68)
  const L = [['Orders in one place.', 26.0, 29.5], ['Stock that counts itself.', 27.38, 29.68], ['Numbers that agree.', 29.06, 29.86]];
  if (lift > 0) L.forEach(([s, , tl], i) => { const y = 520 + i * 150, a = sp(t, 29.4 + i * .06, "default");
    const p = sline(t, { words: [[s, 29.4 + i * .06]], x: W / 2, y: y + 30 * (1 - a), size: 54, dark: CREAM, exit: 30.2, seed: 30 + i });
    lasso(p[0][0] + p[0][1] / 2, y - 18, p[0][1] / 2 + 46, 58, cl((t - tl) / .4) * (1 - sp(t, 30.15, 'snappy')), CREAM, i + 3); });
  else sline(t, { words: [['Orders', 26.0], ['in', 26.28], ['one', 26.46], ['place.', 26.64]], x: W / 2, y: 1130, size: 50, dark: CREAM, exit: 27.2, seed: 19 }); });
// 10 · So you can grow your business. And go home at six. — bookend: the opening paper room; 6:02 pm; the button (RL64)
S.push(t => { if (t < 30.0) return; const out = t > 33.85 ? sp(t, 33.85, 'default') : 0;
  if (out < .99) { const ps = sp(t, 30.25, 'default'), bl = 12 * (1 - sp(t, 30.35, 'heavy'));
    g.save(); g.globalAlpha = cl(ps * 1.3) * (1 - out); g.translate(W / 2, 485); g.scale(1 - .3 * out, 1 - .3 * out); g.translate(-W / 2, -485);
    if (bl > .3) g.filter = `blur(${bl.toFixed(1)}px)`; photo('standing', 250, 250 + 30 * (1 - ps), 580, 470, dev(t, 30.6), 16, .5, .35, 3); g.restore();
    const lab = sp(t, 30.8); if (lab > 0) { g.save(); g.globalAlpha = cl(lab) * (1 - out); g.fillStyle = INK; g.font = 'italic 300 34px NR'; g.fillText('6:02 pm', 270, 230 - 6 * (1 - lab)); g.restore(); }
    dots(t, W / 2, 520, 360, 90, 14, 8, cl((t - 30.3) / 1.2) * (1 - out));
    sline(t, { words: [['So', 30.36], ['you', 30.6], ['can', 30.72], ['grow', 30.86], ['your', 31.06], ['business.', 31.2]], x: W / 2, y: 830, size: 52, ghost: 30.3, exit: 31.85, seed: 20 });
    if (t > 31.9) sline(t, { words: [['And', 32.0], ['go', 32.08], ['home', 32.24], ['at', 32.56], ['six.', 32.68, { patch: 'r' }]], x: W / 2, y: 830, size: 60, exit: 33.85, seed: 21 }); }
  // the button: arrives ink at 32.9, the cursor clicks it on "Book" (33.62); it turns into the one gradient and settles under the logo
  const bi = sp(t, 32.95, 'snappy'); if (bi <= 0) return; const click = t > 33.6, grad = click ? sp(t, 33.6, 'heavy') : 0, mv = sp(t, 33.85, 'default');
  const cy = lerp(990, 770, mv), w = lerp(640, 560, mv), h = lerp(100, 92, mv); const press = .06 * (sp(t, 33.55, 'snappy') - sp(t, 33.72, 'default'));
  g.save(); g.translate(W / 2, cy); g.scale((.7 + .3 * bi) * (1 - press), (.7 + .3 * bi) * (1 - press)); g.translate(-W / 2, -cy); button(W / 2, cy, w, h, grad, 'Book a free 30-minute briefing', cl(bi * 1.4)); g.restore();
  const ce = sp(t, 33.0, 'default'); if (ce > 0 && mv < .9) cursor(lerp(1180, W / 2 + 290, ce) + 40 * Math.sin(ce * 3), lerp(1330, 1000, ce), 1, press / .06, 1 - cl(mv * 1.3));
  // the lockup: Padding's logo lands above the button; padding.tech types under it
  const li = sp(t, 34.0, 'heavy'); if (li > 0) { const h2 = 110, s = h2 / 20.1642, lw = 91.7403 * s; g.save(); g.globalAlpha = cl(li * 1.6); logoAt((W - lw) / 2, 575 - h2 / 2 + 40 * (1 - li), h2, sp(t, 34.3, 'heavy'), dev(t, 34.5), cl((t - 34.0) / .32) * 4); g.restore(); }
  const url = 'padding.tech', n = Math.max(0, Math.min(url.length, Math.floor((t - 35.55) / .045))); if (n > 0) { g.font = '500 34px HG'; const fw = g.measureText(url).width; g.fillStyle = INK; g.fillText(url.slice(0, n), W / 2 - fw / 2, 880); } });

// ---------------- frame ----------------
let gMain = g;
window.seek = t => { g = gMain; g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none'; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  const cam = camAt(t); ground(t, cam);
  g.setTransform(1, 0, 0, 1, 0, 0); g.translate(W / 2, H / 2); g.scale(cam.z, cam.z); g.translate(-W / 2 - cam.x, -H / 2 - cam.y);
  for (const s of S) { g.save(); s(t); g.restore(); } };
window.DUR = DUR;
const SRC = { cardphone: '../assets/photos/people/card-phone.jpg', desk: '../assets/photos/people/lagos-desk.jpg', team: '../assets/photos/people/lagos-team.jpg',
  cafe: '../assets/photos/people/laptop-cafe.jpg', stressed: '../assets/photos/people/stressed-owner.jpg', late: '../assets/photos/people/late-night.jpg', standing: '../assets/photos/people/standing-team.jpg', two: '../assets/photos/people/two-laptop.jpg',
  market: '../assets/photos/market.jpg', cartons: '../assets/photos/cartons.jpg', logo: '../assets/padding-logo.svg',
  whatsapp: 'w:../assets/logos/whatsapp.svg', excel: 'w:../assets/logos/microsoftexcel.svg', sheets: 'w:../assets/logos/googlesheets.svg' };
const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });
(async () => { await Promise.all(['300 40px NR', 'italic 300 40px NR', '500 40px HG', '600 40px HG', '700 40px HG'].map(f => document.fonts.load(f)));
  for (const [k, v] of Object.entries(SRC)) { if (v.startsWith('w:')) { const tx = await (await fetch(v.slice(2))).text(); IMG[k] = await load('data:image/svg+xml;utf8,' + encodeURIComponent(tx.replace('<svg ', '<svg fill="#ffffff" '))); } else IMG[k] = await load(v); }
  for (const n of ['cardphone', 'desk', 'stressed', 'late', 'team', 'cafe', 'standing', 'two', 'market', 'cartons']) for (let i = 0; i < 5; i++) duo(n, i);
  window.seek(0); window.__ready = true; })();
})();
