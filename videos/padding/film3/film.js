// Padding · "11:48 pm" · 16:9 · built from storyboard/marklo (approved). window.seek(t) paints frame t; no state between frames.
// Grammar: rune-labs (M) editorial develop: paper (the answer) and Padding's ink room (the problem); everything arrives
// pastel and develops; mosaic in, white tiles out; ghost cards; logo backspace; one gradient object (the booking button).
(() => {
const W = 1920, H = 1080, cv = document.getElementById('c'); cv.width = W; cv.height = H; let g = cv.getContext('2d');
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
const TINTS = [['#6a78c8', '#eef0fb'], ['#c0789f', '#fbeef5'], ['#6f9f86', '#eef8f1'], ['#b39a3e', '#fbf6e2'], ['#5f8fbf', '#edf5fc'], ['#a9c3cb', '#ecccea', '#b0c8f0']];   // 5: the Marklo mosaic tritone (sampled)
const DUO = new Map();
function duo(name, ti) { const key = name + ti; if (DUO.has(key)) return DUO.get(key); const img = IMG[name], s = Math.min(1, 1100 / img.width);
  const c = new OffscreenCanvas(Math.round(img.width * s), Math.round(img.height * s)), o = c.getContext('2d'); if (ti === 5) o.filter = 'blur(2.5px)'; o.drawImage(img, 0, 0, c.width, c.height);
  const d = o.getImageData(0, 0, c.width, c.height), p = d.data, D = hex(TINTS[ti][0]), L = hex(TINTS[ti][1]), M = TINTS[ti][2] && hex(TINTS[ti][2]);
  for (let i = 0; i < p.length; i += 4) { const l = (.3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2]) / 255;
    if (M) { const u = l < .5 ? l * 2 : (l - .5) * 2, A = l < .5 ? D : M, B = l < .5 ? M : L; for (let k = 0; k < 3; k++) p[i + k] = A[k] + (B[k] - A[k]) * u; }
    else for (let k = 0; k < 3; k++) p[i + k] = D[k] + (L[k] - D[k]) * l; }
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

const SER = 'KAL, NR';   // Marklo's serif is Kalice Regular (paid, Margot Lévêque); a licensed file at assets/fonts/Kalice-Regular.otf is used automatically, Newsreader otherwise
// ---------------- grounds (measured from the reference): blob paper, white grid room, chocolate room; all with hairline guides ----------------
function paper(t, bloom) { g.fillStyle = PAPER; g.fillRect(0, 0, W, H); if (bloom <= 0) return;
  const R = mulberry32(3), C = [SKY, BUTTER, PINK, MINT, LAV, '#c9d6d6'];
  for (let i = 0; i < 8; i++) { const bx = R() * W, by = R() < .55 ? H * (.8 + R() * .3) : H * (-.1 + R() * .28), rad = 300 + R() * 300, ph = R() * 6.28;
    const x = bx + 110 * Math.sin(t * .31 + ph) + 14 * t, y = by + 60 * Math.cos(t * .27 + ph * 1.3);
    const p = g.createRadialGradient(x, y, 0, x, y, rad), c = C[i % C.length]; p.addColorStop(0, c + 'cc'); p.addColorStop(.55, c + '55'); p.addColorStop(1, c + '00');
    g.globalAlpha = bloom; g.fillStyle = p; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); } g.globalAlpha = 1; }
// hairline guides near the frame edges (the reference's crop guides) and dotted speckle patches in the corners
function guides(col) { g.strokeStyle = col; g.lineWidth = 1.2; g.beginPath();
  [W * .035, W * .965].forEach(x => { g.moveTo(x, 0); g.lineTo(x, H); }); [H * .055, H * .945].forEach(y => { g.moveTo(0, y); g.lineTo(W, y); }); g.stroke(); }
function speckle(x, y, w, h, t, seed, col) { const st = Math.floor(t * 7.5), R = mulberry32(seed * 101 + st); g.fillStyle = col;
  for (let i = 0; i < w * h / 90; i++) { const px = x + R() * w, py = y + R() * h; if (R() < .55) g.fillRect(Math.round(px / 3) * 3, Math.round(py / 3) * 3, 2, 2); } }
function gridRoom(t, cam) { g.fillStyle = '#f5f4f2'; g.fillRect(0, 0, W, H); g.strokeStyle = '#e3e1dc'; g.lineWidth = 1.4; g.beginPath();
  const X = x => W / 2 + (x - W / 2 - cam.x) * cam.z, Y = y => H / 2 + (y - H / 2 - cam.y) * cam.z;   // the grid lives in the world: the push-in widens it
  [W * .12, W * .88].forEach(x => { g.moveTo(X(x), 0); g.lineTo(X(x), H); }); [H * .2, H * .8].forEach(y => { g.moveTo(0, Y(y)); g.lineTo(W, Y(y)); }); g.stroke(); }
function whiteRoom(t) { g.fillStyle = '#f5f4f2'; g.fillRect(0, 0, W, H); guides('rgba(0,0,0,.045)'); speckle(W * .06, H * .7, 150, 70, t, 3, 'rgba(60,60,60,.22)'); speckle(W * .85, H * .12, 150, 90, t, 4, 'rgba(60,60,60,.16)'); }
function inkRoom(t) { g.fillStyle = ROOM; g.fillRect(0, 0, W, H); guides('rgba(237,230,214,.1)');
  speckle(W * .03, H * .78, 140, 80, t, 5, 'rgba(237,230,214,.18)'); speckle(W * .88, H * .07, 120, 70, t, 6, 'rgba(237,230,214,.14)');
  const CF = [CREAM, ROSE, '#c7c9ec', BUTTER, '#f4d9e6'];   // pastel confetti flecks at the edges: each holds, then jumps on a step
  for (let i = 0; i < 14; i++) { const Rq = mulberry32(900 + i), per = .22 + Rq() * .3, ph = Rq() * per, st = Math.floor((t + ph) / per), Rs = mulberry32(i * 977 + st * 13);
    const w = 14 + Rs() * 26, h = w * (.35 + Rs() * .45), side = Rs() < .5, x = side ? (Rs() < .5 ? Rs() * W * .08 : W * (.92 + Rs() * .08)) : Rs() * W, y = side ? Rs() * H : (Rs() < .5 ? Rs() * H * .08 : H * (.92 + Rs() * .08));
    g.globalAlpha = .55 + Rs() * .4; g.fillStyle = CF[i % 5]; g.fillRect(x, y, w, h); } g.globalAlpha = 1; }
// rooms by time; transitions: hard cuts, or crisp square tiles that flip to the next room (and reveal its scenes)
const ROOMS = [[0, 'paper'], [2.95, 'ink'], [5.05, 'grid'], [12.0, 'ink'], [14.5, 'white'], [17.95, 'photo'], [21.15, 'white'], [25.9, 'ink'], [28.9, 'white'], [31.9, 'paper'], [35.45, 'white']];
const TILES = [{ t: 14.5, dur: .5, n: 25, col: null }, { t: 21.15, dur: .4, n: 12, col: [LAV, PINK, SKY] }, { t: 30.45, dur: .4, n: 12, col: [LAV, PINK, SKY] }];
const roomAt = t => { let r = ROOMS[0][1]; for (const [a, n] of ROOMS) if (t >= a) r = n; return r; };
function bloomAt(t) { return t < 3 ? .9 * cl(t / .4) : t < 33 ? .9 : .9 * (1 - cl((t - 33) / .6)); }
function ground(t, cam, room) { g.setTransform(1, 0, 0, 1, 0, 0);
  if (room === 'paper') { paper(t, bloomAt(t)); guides('rgba(0,0,0,.035)'); } else if (room === 'ink') inkRoom(t); else if (room === 'grid') gridRoom(t, cam); else if (room === 'photo') { g.fillStyle = '#3a3330'; g.fillRect(0, 0, W, H); } else whiteRoom(t); }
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
  const font = o => `${o && o.it ? 'italic ' : ''}340 ${size}px ${SER}`;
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
      if (fl) { let lx = x + dx; [...w].forEach((ch, j) => { g.font = `${fi.includes(j) !== !!it ? 'italic ' : ''}340 ${size}px ${SER}`; g.fillText(ch, lx, L.y + dy); lx += g.measureText(ch).width; }); }  // one or two letters italic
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
function ui(t, x, y, size, col = INK, wt = 500, align = 'left') { g.font = `${wt} ${size}px GE`; g.fillStyle = col; g.textAlign = align; g.fillText(t, x, y); g.textAlign = 'left'; return g.measureText(t).width; }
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
// ---------------- the camera: locked while type builds; short bursts (camMove) between beats; slow push in the grid room ----------------
const CZ = [[0, 1], [7.3, 1.1, 1.6], [9.6, 1.0, .01], [23.25, .82, .3], [25.9, 1.0, .01], [29.0, 1.12, .12], [29.75, 1.0, .01], [30.6, 1.06, .25], [31.9, 1.0, .01]];
const CX = [[0, 0], [22.55, 1500, .14], [22.9, 0, .01]];
const CY = [[0, 0]];
const camTrack = (t, K) => K.slice(1).reduce((v, k, i) => v + (k[1] - K[i][1]) * cm(t, k[0], k[2]), K[0][1]);
function camAt(t) { return { z: camTrack(t, CZ), x: camTrack(t, CX), y: camTrack(t, CY) }; }

// ---------------- small helpers ----------------
const devS = (t, t0) => stepTo(qt(t), t0, [.12, .3, .5, .7, .86]);                 // colour develops in one-frame steps
const flyK = (t, t0) => stepTo(qt(t), t0, [.3, .62, .86, .97]);                      // a white rectangle flies in from the edge in 4 frames
function dots(t, cx, cy, rx, ry, n, seed, a) { const R = mulberry32(seed); g.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const an = R() * 6.283 + t * .05, k = .8 + R() * .4; g.globalAlpha = a * (.5 + R() * .5); g.beginPath(); g.arc(cx + Math.cos(an) * rx * k, cy + Math.sin(an) * ry * k, 2 + R() * 2, 0, 7); g.fill(); } g.globalAlpha = 1; }
function msgCard(t, x, y, w, t0, from, name, msg, time) {     // white rectangle flies in, then fills with the message (pink tint → white)
  const k = flyK(t, t0); if (t < t0) return; const [fx, fy] = from, d = devS(t, t0 + .2), fill = t >= t0 + .14;
  const X = x + fx * 1100 * (1 - k), Y = y + fy * 700 * (1 - k), fl = 3 * Math.sin((t - t0) * 1.4 + x * .01);
  card(X, Y + fl, w, 104, fill ? mixc(PINK, '#ffffff', d) : '#ffffff', 14, .2); if (!fill) return;
  g.fillStyle = mixc(LAV, '#d8dde6', d); g.beginPath(); g.arc(X + 40, Y + fl + 38, 18, 0, 7); g.fill();
  ui(name, X + 70, Y + fl + 44, 19, mixc(LAV, INK, d), 700); ui(time, X + w - 70, Y + fl + 44, 16, GREY, 500); ui(msg, X + 70, Y + fl + 80, 22, mixc(LAV, '#30333b', d), 500); }
function uiCard(x, y, w, h, tint, d, r = 20) { card(x, y, w, h, mixc(tint, '#ffffff', d), r, .16); }
function chip(x, y, label, ok) { g.fillStyle = ok ? '#e3f1e8' : '#fbefd9'; rr(x, y - 22, 78, 32, 16); g.fill(); ui(label, x + 39, y, 17, ok ? '#1e7b4f' : '#9a5b00', 700, 'center'); }
function arrowGlyph(x, y, s, col) { g.strokeStyle = col; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - s, y); g.lineTo(x + s, y); g.moveTo(x + s * .45, y - s * .5); g.lineTo(x + s, y); g.lineTo(x + s * .45, y + s * .5); g.stroke(); }
function logoTyped(cx, cy, h, t0, t) {      // the lockup builds like the reference: mark first, then the name in letter steps (2 frames each)
  if (t < t0) return; const s = h / 20.1642, lw = 91.7403 * s, lx = cx - lw / 2, ly = cy - h / 2, tq = qt(t);
  const bars = Math.min(4, Math.floor((tq - t0) / (2 * FR)) + 1), letters = Math.max(0, Math.min(7, Math.floor((tq - t0 - 6 * FR) / (2 * FR)) + 1));
  mark(lx, ly, 20 * s, devS(t, t0 + 10 * FR), bars);
  if (letters > 0 && IMG.logo) { const frac = letters / 7; g.save(); g.beginPath(); g.rect(lx + 22 * s, ly - 10, (lw - 22 * s) * frac + 1, h + 20); g.clip(); g.drawImage(IMG.logo, lx, ly, lw, h); g.restore(); } }

// ---------------- scenes: { a, b, f } drawn while a <= t < b (world = 1920×1080 layout; the camera transforms it) ----------------
const S = [];
// 0 · It's 11:48 PM. — blob paper; the sentence builds by jump cuts; "pm." rides in on a patch; the pink hand dash; ring of white dots
S.push({ a: 0, b: 2.95, f: t => { dots(t, W / 2, 500, 430, 120, 22, 4, cl(t / .5));
  const p = sline(t, { words: [["It's", .03, { hold: .2 }], ['11:48', .34, { flick: [3] }], ['pm.', .95, { patch: 'r' }]], x: W / 2, y: 520, size: 64, exit: 2.93, seed: 3 });
  squiggle(p[1][0] + 30, 556, p[2][0] + p[2][1] - p[1][0] + 10, cl((qt(t) - 1.5) / (10 * FR)), HAND, 3); } });
// 1 · You're still taking orders on WhatsApp, — chocolate room; white rectangles fly in from the edges and fill with real messages; the photo arrives duotone and develops
S.push({ a: 2.95, b: 5.05, f: t => {
  const pk = flyK(t, 2.98); if (t >= 2.98) { const X = 1400 + 900 * (1 - pk); if (t < 3.12) card(X, 80, 360, 440, '#fff', 12, .2); else photo('cardphone', X, 80, 360, 440, devS(t, 3.5), 12, .3, .4, 0); }
  msgCard(t, 250, 110, 470, 3.02, [-1, 0], 'Bayo Stores', '20 cartons pls', '11:41');
  msgCard(t, 120, 330, 440, 3.3, [-1, 0], 'Mama Tola', 'did you see my transfer?', '11:44');
  msgCard(t, 640, 800, 500, 3.62, [0, 1], 'Kemi Foods', 'abeg confirm my order', '11:46');
  msgCard(t, 1260, 700, 450, 3.9, [1, 0], 'Ade & Sons', 'how far with delivery?', '11:47');
  const p = sline(t, { words: [["You're", 3.0], ['still', 3.1], ['taking', 3.3], ['orders', 3.68], ['on', 4.0], ['WhatsApp,', 4.28, { patch: 'r' }]], x: W / 2, y: 620, size: 50, dark: CREAM, pale: ROSE, exit: 5.05, seed: 5 });
  if (t > 4.5) squiggle(p[5][0] + 10, 650, p[5][1] + 20, cl((qt(t) - 4.55) / (10 * FR)), CREAM, 3); } });
// 2 · checking stock in a notebook, and copying it all into [apps] a spreadsheet. — white grid room, sans voice, slow push-in; apps pop in overlapping; backspace word by word
const SANS = (s, w = 500) => `${w} ${s}px GE`;
S.push({ a: 5.05, b: 9.75, f: t => { const tq = qt(t), size = 50;
  const word = (w, x, y, ti) => { const k = stepTo(tq, ti + 2 * FR, [0, .5]); g.font = SANS(size); g.fillStyle = mixc(GHOST, INK, k); g.fillText(w, x, y); return g.measureText(w).width; };
  if (t < 6.5) { const A = [['checking', 5.38], ['stock', 5.62], ['in', 5.94], ['a', 6.14], ['notebook,', 6.22]]; g.font = SANS(size); const sp_ = size * .28;
    const vis = A.filter(([, ti]) => tq >= ti); const tw = vis.reduce((s, [w]) => s + g.measureText(w).width, 0) + sp_ * (vis.length - 1); let x = W / 2 - tw / 2;
    vis.forEach(([w, ti]) => { x += word(w, x, 558, ti) + sp_; }); return; }
  // line 2: words, the app pile, "a spreadsheet." — then backspace (word by word from the right, then the apps one by one)
  const A = [['and', 6.5], ['copying', 7.1], ['it', 7.46], ['all', 7.62], ['into', 7.8]], L = [['notebook', '#e9dcc0', 7.95], ['whatsapp', '#25D366', 8.1], ['excel', '#217346', 8.25], ['sheets', '#34A853', 8.4]], T = [['a', 8.5], ['spreadsheet.', 8.62]];
  const items = [...A.map(([w, ti]) => ({ k: 'w', w, ti })), ...L.map(([n, c, ti]) => ({ k: 'l', n, c, ti })), ...T.map(([w, ti]) => ({ k: 'w', w, ti }))];
  const gone = t > 8.95 ? Math.floor((t - 8.95) / .1) + 1 : 0, keep = items.length - gone; g.font = SANS(size); const sp_ = size * .28, R = 34, LW = 52;
  const vis = items.filter((it, i) => tq >= it.ti && i < keep); if (!vis.length) return;
  const wOf = it => it.k === 'w' ? g.measureText(it.w).width : LW; const tw = vis.reduce((s, it, i) => s + wOf(it) + (i ? (it.k === 'l' && vis[i - 1].k === 'l' ? 0 : sp_) : 0), 0) + R * .4;
  let x = W / 2 - tw / 2;
  vis.forEach((it, i) => { if (i) x += it.k === 'l' && vis[i - 1].k === 'l' ? 0 : sp_;
    if (it.k === 'w') x += word(it.w, x, 558, it.ti); else { disc(it.n, it.c, x + R, 540, R, 1); x += LW; if (i + 1 < vis.length && vis[i + 1].k !== 'l') x += R * .4; } }); } });
// 3 · Your business grew. — mosaic: grid cells flip to pastel duotone tiles of Lagos photos, merge into one full-bleed photo that develops; ghost line inks in place
const PICS = ['team', 'standing', 'two', 'cafe', 'market', 'desk', 'cartons'];
S.push({ a: 9.55, b: 12.0, f: t => { const tq = qt(t), cs = 219, cols = 9, rows = 5, x0 = (W - cols * cs) / 2, y0 = (H - rows * cs) / 2, R = mulberry32(5);
  // measured (Marklo 9.4-10.2 s): ONE photo, cut into big grid tiles, each in a pale soft tritone (sage / blue / pink) so neighbours share values and
  // no square edge reads; tiles land in random order over ~0.5 s (some show a flat pastel block for a frame first); thin light hairlines between
  // tiles; once full, the whole photo holds in the tritone, then develops to true colour in one-frame steps
  if (tq >= 10.1) photo('team', 0, 0, W, H, devS(t, 10.35), 0, .5, .45, 5);
  else { const FL = ['#b0c8f0', '#ecccea', '#a9c3cb', '#d9cdf0'];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const t1 = 9.55 + R() * .5, fl = R(), x = x0 + c * cs, y = y0 + r * cs; if (tq < t1) continue;
      if (fl < .25 && tq < t1 + 2 * FR) { g.fillStyle = FL[Math.floor(fl * 16) % 4]; g.fillRect(x, y, cs, cs); }
      else cell('team', 0, 0, W, H, x, y, cs, cs, 0, 5, .5, .45); }
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.2; g.beginPath();
    for (let c = 0; c <= cols; c++) { g.moveTo(x0 + c * cs, 0); g.lineTo(x0 + c * cs, H); } for (let r = 0; r <= rows; r++) { g.moveTo(0, y0 + r * cs); g.lineTo(W, y0 + r * cs); } g.stroke(); }
  if (t >= 10.3) { const q = sline(t, { words: [['Your', 10.6], ['business', 10.75], ['grew.', 11.04, { flick: [2] }]], x: 1500, y: 300, size: 44, ghost: 10.3, pale: '#a9b8ad', exit: 12.0, seed: 9 });
    if (t > 11.3) squiggle(q[2][0], 326, q[2][1] * 1.1, cl((qt(t) - 11.3) / (10 * FR)), '#ffffff', 2.5); } } });
// 4 · The way you run it didn't. — hard cut to the chocolate room; the frustrated owner's photo springs down from full frame to the left; mixed-size line right
S.push({ a: 12.0, b: 15.0, f: t => { const k = sp(t, 12.0, 'default'), x = lerp(0, 100, k), y = lerp(0, 60, k), w = lerp(W, 1000, k), h = lerp(H, 960, k);
  photo('stressed', x, y, w, h, 1, 0, .5, .35, 4);
  sline(t, { words: [['The', 12.4], ['way', 12.44], ['you', 12.62]], x: 1240, y: 430, size: 30, dark: CREAM, align: 'left', exit: 14.9, seed: 11 });
  const q = sline(t, { words: [['run', 12.82], ['it', 13.0], ["didn't.", 13.16, { flick: [3] }]], x: 1268, y: 520, size: 72, dark: CREAM, align: 'left', exit: 14.9, seed: 12 });
  if (t >= 12.82 && t < 14.9) { g.fillStyle = ROSE; g.beginPath(); g.arc(1248, 500, 5, 0, 7); g.fill(); }
  if (t > 13.4 && t < 14.9) squiggle(q[2][0] + 6, 560, q[2][1] * 1.1, cl((qt(t) - 13.45) / (10 * FR)), ROSE, 3); } });
// 5 · Every new customer means another late night. — tiles flip to white; the late-night photo on the left with live counters; the line right, flanked by pastel dots
S.push({ a: 14.5, b: 17.95, f: t => { const tw = qt(t);
  photo('late', 0, 0, 880, H, 1, 0, .5, .5, 4);
  card(80, 640, 340, 190, '#fff', 16, .22); ui('Unread orders', 108, 690, 20, GREY); const n = Math.round(37 + 15 * cl((tw - 15.4) / 2.0)); ui(String(n), 108, 780, 72, INK, 600); ui('↑ ' + (n - 37), 250, 780, 24, '#c0392b', 600);
  card(520, 120, 300, 140, '#fff', 16, .22); ui('Time', 548, 166, 20, GREY); const m = Math.round(48 + 43 * cl((tw - 15.6) / 2.0)), hh = m >= 60 ? 12 : 11, mm = m % 60; ui(`${hh}:${String(mm).padStart(2, '0')} ${m >= 60 ? 'am' : 'pm'}`, 548, 232, 46, INK, 600);
  speckle(1500, 70, 160, 80, t, 9, 'rgba(60,60,60,.2)');
  const p1 = sline(t, { words: [['Every', 15.0], ['new', 15.2], ['customer', 15.36], ['means', 15.82]], x: 1400, y: 510, size: 50, exitDir: -1, exit: 17.95, seed: 13 });
  sline(t, { words: [['another', 16.3], ['late', 16.66], ['night.', 16.9, { patch: 'r' }]], x: 1400, y: 580, size: 50, exitDir: 1, exit: 17.95, seed: 14 });
  if (t >= 15.0) { const l = p1[0][0], r = p1[3][0] + p1[3][1], C = [BUTTER, SKY, '#fff', PINK]; [-120, -80, r - l + 60, r - l + 100].forEach((dx, i) => { if (Math.floor(t * 4 + i) % 5) { g.fillStyle = C[i]; g.beginPath(); g.arc(l + dx, 494, 8, 0, 7); g.fill(); } }); } } });
// 6 · We've seen it in businesses all over Lagos. — hard cut to a full-bleed Lagos market; small photo cards of other businesses snap in around; ghost line on the photo
S.push({ a: 17.95, b: 21.55, f: t => {
  // when type speaks the photo recedes (CLAUDE.md hierarchy): it steps darker and softer as the line arrives, one frame per step,
  // and a soft edgeless shade pools behind the words so white type reads on the busy market
  const rk = t < 21.15 ? stepTo(qt(t), 18.0, [.3, .6, .85]) : 0;
  g.save(); if (rk > 0) g.filter = `blur(${(7 * rk).toFixed(1)}px) brightness(${(1 - .32 * rk).toFixed(3)})`; photo('market', -20, -20, W + 40, H + 40, devS(t, 18.05), 0, .5, .5, 3); g.restore();
  if (rk > 0) { g.save(); g.translate(W / 2, 536); g.scale(1, .3); const sh = g.createRadialGradient(0, 0, 0, 0, 0, 760); sh.addColorStop(0, `rgba(22,16,12,${.5 * rk})`); sh.addColorStop(.6, `rgba(22,16,12,${.28 * rk})`); sh.addColorStop(1, 'rgba(22,16,12,0)');
    g.fillStyle = sh; g.fillRect(-760, -760, 1520, 1520); g.restore(); }
  [['cartons', 1340, 110, 300, 210, 18.5], ['desk', 1500, 560, 300, 210, 18.85], ['cafe', 120, 700, 300, 210, 19.2], ['standing', 160, 120, 260, 190, 19.55]].forEach(([n, x, y, w, h, ti], i) => {
    const k = flyK(t, ti); if (t < ti) return; const X = x + (x > W / 2 ? 1 : -1) * 900 * (1 - k); if (t < ti + .12) card(X, y, w, h, '#fff', 12, .25); else { card(X, y, w, h, '#fff', 12, .25); photo(n, X + 8, y + 8, w - 16, h - 16, devS(t, ti + .3), 8, .5, .5, i); } });
  sline(t, { words: [["We've", 18.06], ['seen', 18.38], ['it', 18.58], ['in', 18.72], ['businesses', 18.82]], x: W / 2, y: 500, size: 52, ghost: 18.0, dark: '#ffffff', pale: '#a99ea6', exit: 21.15, seed: 15 });
  sline(t, { words: [['all', 19.22], ['over', 19.7], ['Lagos.', 19.94, { flick: [1] }]], x: W / 2, y: 572, size: 52, ghost: 18.0, dark: '#ffffff', pale: '#a99ea6', exit: 21.15, seed: 16 }); } });
// 7 · Padding finds what's slowing you down, and builds the system to fix it. — the tiny lockup types, holds, slides out left trailing a line;
//     a pink ghost card sharpens into the orders board; the camera pulls out to the whole board; the cursor clicks (no captions: the voice carries it)
S.push({ a: 21.15, b: 25.9, f: t => {
  if (t < 22.9) { logoTyped(W / 2, H / 2, 60, 21.3, t); if (t > 22.5) { g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(W / 2 + 180, H / 2); g.quadraticCurveTo(W / 2 + 500, H / 2 + 30, W / 2 + 900, H / 2 + 10); g.stroke(); } return; }
  const bx = 560, by = 250, sharp = devS(t, 23.05), blur = t < 23.0 ? 16 : stepTo(qt(t), 23.0, [12, 8, 5, 3, 1.5]) < 1 ? 16 * (1 - stepTo(qt(t), 23.0, [.25, .5, .7, .85, .95])) : 0;
  g.save(); if (blur > .5) g.filter = `blur(${blur.toFixed(1)}px)`; uiCard(bx, by, 800, 520, PINK, sharp);
  if (sharp > .2) { ui('Orders', bx + 40, by + 64, 28, INK, 700); ui('Today', bx + 160, by + 64, 22, GREY);
    const rows = [['Bayo Stores', '20 cartons', '₦240,000', 1], ['Mama Tola', '12 bags rice', '₦318,000', 1], ['Kemi Foods', '8 cartons', '₦96,000', 0], ['Ade & Sons', '30 jerrycans', '₦405,000', 1]];
    rows.forEach((r, i) => { const y = by + 150 + i * 92; if (qt(t) < 23.2 + i * 2 * FR) return;
      if (i === 2 && t > 24.75) { g.fillStyle = '#eef3fd'; g.fillRect(bx + 20, y - 46, 760, 76); }
      g.fillStyle = '#eceef2'; g.fillRect(bx + 40, y + 30, 720, 2); ui(r[0], bx + 40, y, 24, INK, 600); ui(r[1], bx + 280, y, 22, '#4a4f59'); ui(r[2], bx + 470, y, 22, INK, 600); chip(bx + 660, y, r[3] || (i === 2 && t > 24.9) ? 'Paid' : 'Due', r[3] || (i === 2 && t > 24.9)); }); }
  g.restore();
  // companions revealed by the pull-out: stock and money cards, arriving soft and pink, then sharpening
  [[1440, 250, 380, 240, SKY, 23.4, 'Stock', '1,240 cartons'], [80, 300, 400, 240, BUTTER, 23.55, 'Money', '₦4.2m this month'], [1440, 560, 380, 220, MINT, 23.7, 'Deliveries', '6 out today']].forEach(([x, y, w, h, c, ti, l, v]) => {
    if (t < ti) return; const d = devS(t, ti + .15), bl = (1 - d) * 10; g.save(); if (bl > .5) g.filter = `blur(${bl.toFixed(1)}px)`; uiCard(x, y, w, h, c, d); if (d > .3) { ui(l, x + 32, y + 56, 22, GREY, 600); ui(v, x + 32, y + 130, 40, INK, 600); } g.restore(); });
  const ce = sp(t, 23.9, 'default'); if (ce > 0) { const cx = lerp(1500, bx + 300, ce) + 50 * Math.sin(ce * 3.1), cy = lerp(1100, by + 150 + 2 * 92 - 10, ce); cursor(cx, cy, 1, t > 24.7 && t < 24.86 ? 1 : 0); } } });
// 8 · Orders in one place. Stock that counts itself. — chocolate room; small serif top-left; cards arrive pink and desaturate to white, bleeding off the frame
S.push({ a: 25.9, b: 28.9, f: t => {
  [[620, 230, 700, 640, LAV, 25.95, 'orders'], [1380, 140, 420, 330, PINK, 26.5, 'stock'], [240, 620, 380, 300, SKY, 27.38, 'photo'], [1420, 560, 380, 380, MINT, 27.7, 'count']].forEach(([x, y, w, h, c, ti, kind]) => {
    if (t < ti) return; const k = flyK(t, ti), Y = y + 700 * (1 - k), d = devS(t, ti + .25); uiCard(x, Y, w, h, c, d, 16); if (t < ti + .14) return;
    if (kind === 'orders') { ui('All orders', x + 36, Y + 58, 24, INK, 700); ui('WhatsApp · Instagram · walk-in', x + 36, Y + 92, 17, GREY);
      ['Bayo Stores', 'Mama Tola', 'Kemi Foods', 'Ade & Sons', 'Ngozi Mart'].forEach((nm, i) => { const ry = Y + 160 + i * 88; g.fillStyle = '#eceef2'; g.fillRect(x + 36, ry + 28, w - 72, 2); ui(nm, x + 36, ry, 21, INK, 600); ui(['WhatsApp', 'Instagram', 'Walk-in', 'WhatsApp', 'Instagram'][i], x + 260, ry, 19, '#4a4f59'); chip(x + w - 120, ry, i === 2 ? 'Due' : 'Paid', i !== 2); }); }
    else if (kind === 'stock') { ui('Stock', x + 32, Y + 56, 20, GREY, 600); const n = Math.round(1180 + 60 * cl((qt(t) - 27.5) / .8)); ui(n.toLocaleString('en-US') + ' cartons', x + 32, Y + 130, 40, INK, 600); ui('counts itself', x + 32, Y + 180, 18, GREY); }
    else if (kind === 'photo') photo('cartons', x + 10, Y + 10, w - 20, h - 20, d, 10, .5, .5, 2);
    else { ui('Low stock', x + 32, Y + 56, 20, GREY, 600); ['Rice 50kg · 4 left', 'Oil 25L · 7 left', 'Sugar · 9 left'].forEach((s, i) => ui(s, x + 32, Y + 120 + i * 60, 20, INK, 500)); } });
  sline(t, { words: [['Orders', 26.0], ['in', 26.28], ['one', 26.46], ['place.', 26.64]], x: 150, y: 170, size: 42, dark: CREAM, align: 'left', exit: 28.9, seed: 19 });
  sline(t, { words: [['Stock', 27.38], ['that', 27.6], ['counts', 27.72], ['itself.', 28.0, { patch: 'b' }]], x: 150, y: 236, size: 42, dark: CREAM, align: 'left', ghost: 27.3, exit: 28.9, seed: 22 }); } });
// 9 · Numbers that agree. — hard cut to white; one big card cropped by the frame; the total counts up on twos; it swaps to the reconciled view
S.push({ a: 28.9, b: 30.95, f: t => { const tq = qt(t);
  if (tq < 29.75) { uiCard(240, 140, 1200, 900, '#fff', 1, 40); ui('Money in', 320, 240, 30, INK, 600); ui('This month · all channels', 320, 282, 20, GREY);
    const v = Math.round(1200000 + 3018500 * cl((Math.floor(tq * 15) / 15 - 29.0) / .65)); ui('₦' + v.toLocaleString('en-US'), 320, 420, 96, INK, 600);
    g.strokeStyle = '#2f5fd0'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; if (u > cl((tq - 29.0) / .65)) break; const px = 320 + u * 1000, py = 820 - 260 * u - 40 * Math.sin(u * 9); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
    g.setLineDash([8, 8]); g.strokeStyle = '#c9ccd3'; g.lineWidth = 2; g.beginPath(); g.moveTo(320, 600); g.lineTo(1340, 600); g.stroke(); g.setLineDash([]); ui('Goal', 1290, 590, 18, GREY); }
  else { uiCard(300, 180, 1320, 820, '#fff', 1, 40); ui('Reconciled', 380, 280, 30, INK, 600); ui('Orders, stock and bank agree', 380, 322, 20, GREY);
    [['Orders', '52'], ['Paid', '49'], ['Owed', '3'], ['Bank', '₦4,218,500']].forEach(([l, v], i) => { const x = 380 + i * 300; ui(l, x, 460, 22, GREY, 600); ui(v, x, 540, 54, INK, 600); });
    chip(380, 680, 'Match', true); ui('every naira accounted for', 480, 680, 22, '#1e7b4f', 600); } } });
// 10a · So you can grow your business. — white; the words wait as a pink ghost cloud and snap into the line; an inline glyph of three gradient squares
//       pushes the line apart; the words leave and the glyph splits into squares
S.push({ a: 30.45, b: 31.9, f: t => { const tq = qt(t), size = 60;
  const W8 = [['So', 30.5], ['you', 30.62], ['can', 30.72], ['grow', 30.86], ['your', 31.06], ['business.', 31.2]];
  const glyph = tq >= 31.4, gw = glyph ? 150 : 0; g.font = `340 ${size}px ${SER}`; const sp_ = size * .25, ms = W8.map(([w]) => g.measureText(w).width);
  if (tq < 31.72) { const on = W8.map(([, ti]) => tq >= ti); const tw = ms.reduce((s, m, i) => s + (on[i] ? m + (i ? sp_ : 0) : 0), 0) + gw; let x = W / 2 - tw / 2; const R = mulberry32(44);
    W8.forEach(([w, ti], i) => { const ox = (R() - .3) * 380, oy = (R() - .5) * 220; if (!on[i]) { g.fillStyle = '#efc4dc'; g.fillText(w, W / 2 + ox, 545 + oy); return; }
      if (i === 4 && glyph) x += gw; const k = stepTo(tq, ti + 2 * FR, [0, .5]); g.fillStyle = mixc('#efc4dc', INK, k); g.fillText(w, x, 560); x += ms[i] + sp_; }); }
  if (glyph) { const gx = W / 2 - 20 + (tq >= 31.72 ? 0 : 0), split = tq >= 31.72 ? Math.min(3, Math.floor((tq - 31.72) / (2 * FR)) + 1) : 0;
    const sq = [[-40, -30, 64, [LAV, MINT]], [0, 0, 70, [SKY, PINK]], [30, 34, 56, [PINK, BUTTER]]];
    sq.forEach(([dx, dy, s, [c1, c2]], i) => { const off = split > i ? [[-260, -160], [0, 120], [300, 60]][i] : [0, 0]; const x = W / 2 + 70 + dx + off[0] - (tq < 31.72 ? 0 : 0), y = 520 + dy + off[1];
      const gr = g.createLinearGradient(x - s / 2, y - s / 2, x + s / 2, y + s / 2); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; rr(x - s / 2, y - s / 2, s, s, 10); g.fill(); }); } } });
// 10b · And go home at six. — the opening blob paper returns (bookend); sage words arrive off the line and snap in; arrows run out to the right
S.push({ a: 31.9, b: 33.6, f: t => { const p = sline(t, { words: [['And', 31.98], ['go', 32.08], ['home', 32.24], ['at', 32.56], ['six.', 32.68, { patch: 'r' }]], x: W / 2, y: 540, size: 64, pale: '#a9b0a8', exit: 33.6, seed: 21 });
  if (qt(t) >= 33.15) { const n = Math.min(4, Math.floor((qt(t) - 33.15) / (2 * FR)) + 1), x0 = p[4][0] + p[4][1] + 50; for (let i = 0; i < n; i++) arrowGlyph(x0 + i * 44 + (qt(t) - 33.15) * 300, 524, 10, 'rgba(60,60,70,.45)'); } } });
// 11 · Book a free thirty-minute briefing. Padding dot tech. — a line draws to the node (Padding's mark in a soft blue ring); a list wheels past and lands on the booking row;
//      then the tiny lockup types and padding.tech types under it; hold
S.push({ a: 33.6, b: 35.45, f: t => { const tq = qt(t), nx = 560, ny = 540; g.translate(nx, ny); g.scale(1.45, 1.45); g.translate(-nx - 120, -ny);
  const lineK = cl((tq - 33.6) / .25); g.strokeStyle = 'rgba(60,60,70,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(nx - 500, ny); g.lineTo(nx - 500 + (500 - 34) * lineK, ny); g.stroke();
  if (tq >= 33.82) { g.fillStyle = '#dde7fb'; g.beginPath(); g.arc(nx, ny, 34, 0, 7); g.fill(); mark(nx - 14, ny - 14, 28, 1, 4); if (Math.floor(t * 3) % 2) { g.strokeStyle = 'rgba(47,95,208,.18)'; g.lineWidth = 2; g.beginPath(); g.arc(nx, ny, 46, 0, 7); g.stroke(); } }
  if (tq < 33.95) return; g.strokeStyle = 'rgba(60,60,70,.2)'; g.beginPath(); g.moveTo(nx + 34, ny); g.lineTo(nx + 120, ny); g.stroke();
  const rows = [['Orders', 'WhatsApp, Instagram and walk-ins in one list'], ['Stock', 'Counts itself as you sell'], ['Money', 'Numbers that agree with the bank'], ['Deliveries', 'Every rider, every drop'], ['Book a free 30-minute briefing', 'We find what slows you down']];
  const step = Math.min(rows.length - 1, Math.max(0, Math.floor((tq - 33.95) / .22))), rowH = 78, cx = nx + 140;
  rows.forEach(([a, b], i) => { const rel = i - step, y = ny + rel * rowH; if (Math.abs(rel) > 3) return; const focus = rel === 0, al = focus ? 1 : .45 - Math.abs(rel) * .1;
    g.save(); g.globalAlpha = al; if (focus) card(cx - 16, y - 36, 680, 72, '#fff', 14, .12);
    g.fillStyle = '#dfe5f3'; rr(cx, y - 14, 28, 28, 7); g.fill(); ui(a, cx + 44, y - 2, focus ? 22 : 18, INK, 600); ui(b, cx + 44, y + 22, focus ? 16 : 14, GREY, 500);
    if (focus) { const fin = i === rows.length - 1 && tq >= 35.0, gr = g.createLinearGradient(cx + 540, 0, cx + 650, 0); gr.addColorStop(0, fin ? BLUE_A : '#cfdaf6'); gr.addColorStop(1, fin ? BLUE_B : '#dfe7fa'); g.fillStyle = gr; rr(cx + 540, y - 20, 108, 40, 20); g.fill(); ui(i === rows.length - 1 ? 'Book' : 'Open', cx + 594, y + 6, 17, fin ? '#fff' : '#2f5fd0', 700, 'center'); }
    g.restore(); }); } });
S.push({ a: 35.45, b: 99, f: t => { logoTyped(W / 2, H / 2 - 16, 66, 35.5, t); const url = 'padding.tech', n = Math.max(0, Math.min(url.length, Math.floor((qt(t) - 35.9) / (2 * FR)) + 1));
  if (n > 0) { g.font = SANS(36, 500); g.fillStyle = '#5b5f66'; g.textAlign = 'center'; g.fillText(url.slice(0, n), W / 2, H / 2 + 84); g.textAlign = 'left'; } } });

// ---------------- frame: ground → camera → scenes; tile transitions draw the old side, then the new side inside the flipped tiles ----------------
let gMain = g;
function layer(t, cam, side, t0) { const room = side === 'old' ? roomAt(t0 - 1e-3) : side === 'new' ? roomAt(t0) : roomAt(t); ground(t, cam, room);
  g.setTransform(1, 0, 0, 1, 0, 0); g.translate(W / 2, H / 2); g.scale(cam.z, cam.z); g.translate(-W / 2 - cam.x, -H / 2 - cam.y);
  for (const s of S) { if (t < s.a || t >= s.b) continue; if (side === 'old' && s.a >= t0) continue; if (side === 'new' && s.a < t0) continue; g.save(); s.f(t); g.restore(); } }
window.seek = t => { g = gMain; g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none'; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  const cam = camAt(t), tr = TILES.find(o => t >= o.t && t < o.t + o.dur);
  if (!tr) { layer(t, cam, 'all'); return; }
  layer(t, cam, 'old', tr.t); g.setTransform(1, 0, 0, 1, 0, 0);
  const n = tr.n, cs = W / n, rows = Math.ceil(H / cs), R = mulberry32(Math.round(tr.t * 100)), tq = qt(t); const pastel = [];
  g.save(); g.beginPath();
  for (let r = 0; r < rows; r++) for (let c = 0; c < n; c++) { const t1 = tr.t + R() * tr.dur * .8, pc = R(); if (tq < t1) continue;
    if (tr.col && tq < t1 + 3 * FR && pc < .45) pastel.push([c * cs, r * cs, tr.col[Math.floor(pc * 6.6) % 3]]); else g.rect(c * cs, r * cs, cs + .5, cs + .5); }
  g.clip(); layer(t, cam, 'new', tr.t); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  pastel.forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y, cs + .5, cs + .5); }); };
window.DUR = DUR;
const SRC = { cardphone: '../assets/photos/people/card-phone.jpg', desk: '../assets/photos/people/lagos-desk.jpg', team: '../assets/photos/people/lagos-team.jpg',
  cafe: '../assets/photos/people/laptop-cafe.jpg', stressed: '../assets/photos/people/stressed-owner.jpg', late: '../assets/photos/people/late-night.jpg', standing: '../assets/photos/people/standing-team.jpg', two: '../assets/photos/people/two-laptop.jpg',
  market: '../assets/photos/market.jpg', cartons: '../assets/photos/cartons.jpg', logo: '../assets/padding-logo.svg',
  whatsapp: 'w:../assets/logos/whatsapp.svg', excel: 'w:../assets/logos/microsoftexcel.svg', sheets: 'w:../assets/logos/googlesheets.svg' };
const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });
(async () => { await Promise.all([`340 40px ${SER}`, `italic 340 40px ${SER}`, '500 40px GE', '600 40px GE', '700 40px GE', '500 40px HG'].map(f => document.fonts.load(f).catch(() => 0)));
  for (const [k, v] of Object.entries(SRC)) { if (v.startsWith('w:')) { const tx = await (await fetch(v.slice(2))).text(); IMG[k] = await load('data:image/svg+xml;utf8,' + encodeURIComponent(tx.replace('<svg ', '<svg fill="#ffffff" '))); } else IMG[k] = await load(v); }
  for (const n of PICS.concat(['cardphone', 'stressed', 'late'])) for (let i = 0; i < 5; i++) duo(n, i); duo('team', 5);
  window.seek(0); window.__ready = true; })();
})();
