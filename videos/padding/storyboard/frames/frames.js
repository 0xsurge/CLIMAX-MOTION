// Storyboard key frames for the beats not yet in the film. seek(n) paints frame n (static stills, 1080×1350).
(() => {
const W = 1080, H = 1350, cv = document.getElementById('c'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
const INK = '#0b0c0e', GRAPHITE = '#2a2d33', STEEL = '#6a707b', LINE = '#d9dce1', BLUE = '#2f5fd0', GREEN = '#1e7b4f', AMBER = '#9a5b00';
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function mul(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const IMG = {}; const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s; });
function cover(img, x, y, w, h, fx = .5, fy = .5) { const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s; g.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h); }
function ground(c1, c2) { g.fillStyle = c1; g.fillRect(0, 0, W, H); const p = g.createRadialGradient(W / 2, H * .55, 40, W / 2, H * .55, W * .8); p.addColorStop(0, c2); p.addColorStop(1, c2 + '00'); g.fillStyle = p; g.fillRect(0, 0, W, H); }
function serif(lines, y, size, opts = {}) {   // centred serif lines; second line indented right (the Fin grammar)
  g.textBaseline = 'alphabetic'; lines.forEach((l, i) => { g.font = `${l.it ? 'italic ' : ''}400 ${size}px NR`; g.fillStyle = l.c || INK;
    const w = g.measureText(l.t).width, x = (W - w) / 2 + (opts.indent && i ? opts.indent : 0) - (opts.indent && !i ? opts.indent / 2 : 0); g.fillText(l.t, x, y + i * size * 1.12); }); }
function shadowCard(x, y, w, h, r = 22, fill = '#fff') { g.save(); g.shadowColor = 'rgba(20,24,32,.12)'; g.shadowBlur = 30; g.shadowOffsetY = 12; g.fillStyle = fill; rr(x, y, w, h, r); g.fill(); g.restore(); g.strokeStyle = LINE; g.lineWidth = 2; rr(x, y, w, h, r); g.stroke(); }
function chip(text, x, y, size, kind) { g.font = kind === 'note' ? `600 ${size + 6}px Caveat` : `500 ${size}px HG`; const w = g.measureText(text).width + 52, h = size * 2.2;
  g.save(); shadowCard(x, y, w, h, kind === 'chat' ? h / 2 : 10, kind === 'note' ? '#fbf8ef' : '#fff'); g.fillStyle = text[0] === '#' ? '#b3261e' : GRAPHITE; g.textBaseline = 'middle'; g.fillText(text, x + 26, y + h / 2 + 1); g.restore(); return w; }
// Padding's real mark (from padding-logo.svg, 20×20 units)
const MARK = ['M3 3H17V17H7V14H14V6H3Z', 'M3 7H6V17H3Z', 'M7 7H13V10H10V13H7Z', 'M11 11H13V13H11Z'].map(d => new Path2D(d));
function mark(x, y, s, bg = INK, fg = '#fff') { g.save(); g.translate(x, y); g.scale(s / 20, s / 20); g.fillStyle = bg; g.fillRect(0, 0, 20, 20); g.fillStyle = fg; MARK.forEach(p => g.fill(p)); g.restore(); }
function blurItems(n, seed, clearR, alpha = .9) {  // the mess crammed to every edge, a calm clear centre
  const R = mul(seed), T = ['20 cartons pls', 'abeg reply', 'did you see my transfer?', 'hello??', 'balance?', 'I sent 85k', 'when is restock?', 'pls confirm my order', 'Bayo – 20 ctn', 'owe 310k', '#REF!', '₦3.6m', 'rice don finish?', 'send 12 bags today', 'Kemi paid 85k?', '=SUM(?)', 'how far with delivery?', '8 cartons for Tola'];
  for (let i = 0; i < n; i++) { const x = -60 + R() * (W + 20), y = 300 + R() * (H - 260), d = Math.hypot((x + 120 - W / 2) / 2.2, (y + 30 - 760) / 1.0);
    if (d < clearR) continue; const k = i % 3 ? 'chat' : (i % 2 ? 'note' : 'sheet');
    g.save(); g.globalAlpha = alpha * .8; g.filter = `blur(${(3 + 3 * R()).toFixed(1)}px)`; g.translate(x, y); g.rotate((R() - .5) * .1); chip(T[i % T.length], 0, 0, 30, k); g.restore(); }
}
const F = [
  // 5 · "Every new customer means another late night." — the crowd to the edges, one giant serif time in the clear centre
  () => { ground('#f3e2c6', '#fbf1df'); blurItems(90, 7, 250, .85);
    g.fillStyle = INK; g.font = '300 300px NR'; g.textAlign = 'center'; g.fillText('12:31', W / 2, 860); g.textAlign = 'left';
    g.font = '600 38px HG'; g.fillStyle = AMBER; g.textAlign = 'center'; g.fillText('52 new messages', W / 2, 950); g.textAlign = 'left';
    serif([{ t: 'Every new customer means' }, { t: 'another late night.' }], 160, 64, { indent: 90 }); },
  // 6 · "We've seen it in businesses all over Lagos." — many owners read as one shape inside the sentence
  () => { ground('#efe4d2', '#f8f0e2');
    serif([{ t: "We've seen it in businesses" }], 520, 70);
    // "all over [faces +40] Lagos."  the pill sits inside the line
    g.font = '400 70px NR'; const a = 'all over', b = 'Lagos.', wa = g.measureText(a).width, wb = g.measureText(b).width, pw = 330, gap = 22;
    let x = (W - (wa + pw + wb + gap * 2)) / 2; g.fillStyle = INK; g.fillText(a, x, 620); x += wa + gap;
    shadowCard(x, 560, pw, 84, 42); const C = ['#c9a27a', '#8d6e57', '#b48a6a', '#6f5442', '#a07c5e'], I = ['BS', 'KF', 'TM', 'UA', 'AP'];
    I.forEach((s, i) => { const cx = x + 46 + i * 44; g.fillStyle = C[i]; g.beginPath(); g.arc(cx, 602, 30, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#fff'; g.font = '700 20px HG'; g.textAlign = 'center'; g.fillText(s, cx, 609); g.textAlign = 'left'; });
    g.fillStyle = GRAPHITE; g.font = '600 32px HG'; g.fillText('+40', x + 262, 613);
    x += pw + gap; g.fillStyle = INK; g.font = '400 70px NR'; g.fillText(b, x, 620);
    // small phones below, all at midnight, receding
    for (let i = 0; i < 7; i++) { const s = 1 - Math.abs(i - 3) * .16, w = 120 * s, h = 250 * s, px = W / 2 + (i - 3) * 138 - w / 2, py = 820 + (1 - s) * 120;
      g.save(); g.globalAlpha = .35 + .65 * s; g.filter = `blur(${((1 - s) * 5).toFixed(1)}px)`; g.fillStyle = '#0d0e10'; rr(px, py, w, h, 22 * s); g.fill();
      g.fillStyle = '#f4f5f7'; g.font = `300 ${34 * s}px HG`; g.textAlign = 'center'; g.fillText(i === 3 ? '12:31' : ['11:52', '12:04', '11:58', '', '12:17', '1:02', '12:40'][i], px + w / 2, py + 80 * s); g.textAlign = 'left';
      g.fillStyle = 'rgba(255,255,255,.14)'; rr(px + 12 * s, py + 110 * s, w - 24 * s, 34 * s, 10 * s); g.fill(); g.restore(); } },
  // 7 · signature — Padding's nested squares open; the scraps slide in and become cards; amber drains to paper
  () => { const sp = g.createLinearGradient(0, 0, W, 0); sp.addColorStop(0, '#f3e2c6'); sp.addColorStop(.42, '#f6ead6'); sp.addColorStop(.62, '#ffffff'); sp.addColorStop(1, '#ffffff'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
    const cx = W / 2 + 60, cy = 790, S = [640, 470, 300];
    g.save(); g.shadowColor = 'rgba(47,95,208,.18)'; g.shadowBlur = 50; S.forEach((s, i) => { g.strokeStyle = i ? 'rgba(47,95,208,.55)' : BLUE; g.lineWidth = i ? 4 : 6; g.strokeRect(cx - s / 2, cy - s / 2, s, s); }); g.restore();
    // scraps on the left half sliding in (stepped trail), clean cards landing inside
    const R = mul(3); const T = ['20 cartons pls', 'abeg reply', 'Kemi paid 85k?', '#REF!', 'owe 310k', 'hello??'];
    T.forEach((t, i) => { const y0 = 420 + i * 150, x0 = -40 + R() * 50; g.save(); g.filter = 'blur(2.2px)'; g.globalAlpha = .55; g.translate(x0, y0); g.rotate((R() - .5) * .14); chip(t, 0, 0, 28, i % 2 ? 'chat' : 'note'); g.restore();
      });
    // one scrap mid-flight, already sharpening as it crosses the outer square
    g.save(); g.translate(150, 455); g.rotate(-.03); chip('20 cartons pls', 0, 0, 30, 'chat'); g.restore();
    const L = ['Orders', 'Stock', 'Money']; L.forEach((l, i) => { const y = cy - 150 + i * 110; shadowCard(cx - 150, y, 300, 86, 18); g.fillStyle = INK; g.font = '700 36px HG'; g.fillText(l, cx - 120, y + 56);
      g.fillStyle = BLUE; g.beginPath(); g.arc(cx + 112, y + 43, 9, 0, 7); g.fill(); });
    serif([{ t: 'Padding finds what’s slowing you down,' }, { t: 'and builds the system to fix it.' }], 150, 54, { indent: 80 }); },
  // 8a · "Orders in one place." — three stacked words left, the real card right (MoneyGram / Fin grammar)
  () => { ground('#ffffff', '#ffffff'); g.fillStyle = INK; g.font = '400 132px NR';
    ['Orders.', 'Stock.', 'Money.'].forEach((w, i) => { g.globalAlpha = i ? .22 : 1; g.fillText(w, 80, 520 + i * 150); }); g.globalAlpha = 1;
    const x = 560, y = 360, w = 440, h = 600; shadowCard(x, y, w, h, 30); g.fillStyle = INK; g.font = '700 38px HG'; g.fillText('Orders', x + 36, y + 70); g.fillStyle = STEEL; g.font = '500 30px HG'; g.fillText('Today · 14', x + 36, y + 112);
    [['BS', 'Bayo Stores', '20 cartons', 'Delivered'], ['KF', 'Kemi Foods', '12 bags', 'Paid'], ['TM', 'Tola Mart', '8 cartons', 'Packing'], ['UA', 'Uche & Sons', '15 cartons', 'New']].forEach(([a, b, c, d], i) => { const ry = y + 160 + i * 106;
      g.fillStyle = '#f1f2f4'; rr(x + 32, ry, 70, 70, 14); g.fill(); g.fillStyle = INK; g.font = '700 26px HG'; g.textAlign = 'center'; g.fillText(a, x + 67, ry + 44); g.textAlign = 'left';
      g.font = '700 32px HG'; g.fillText(b, x + 122, ry + 32); g.fillStyle = GRAPHITE; g.font = '500 30px HG'; g.fillText(c, x + 122, ry + 66);
      if (i < 4) { g.strokeStyle = LINE; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 32, ry + 92); g.lineTo(x + w - 32, ry + 92); g.stroke(); }
      g.fillStyle = i === 3 ? BLUE : STEEL; g.font = '600 24px HG'; g.textAlign = 'right'; g.fillText(d, x + w - 34, ry + 46); g.textAlign = 'left'; });
    g.fillStyle = STEEL; g.font = '500 30px HG'; g.fillText('All in one place.', 80, 1000); },
  // 8b · "Numbers that agree." — two totals slide together, one green tick (Fin's passing pill)
  () => { ground('#ffffff', '#ffffff'); serif([{ t: 'Numbers that agree.' }], 330, 86);
    const y = 640; [['Bank', 160], ['Sales', 600]].forEach(([l, x]) => { shadowCard(x, y, 320, 210, 26); g.fillStyle = STEEL; g.font = '600 30px HG'; g.fillText(l, x + 34, y + 60); g.fillStyle = INK; g.font = '700 64px HG'; g.fillText('₦4.2m', x + 34, y + 150); });
    g.fillStyle = INK; g.font = '400 80px NR'; g.textAlign = 'center'; g.fillText('=', W / 2, y + 135);
    g.fillStyle = '#e2efe6'; rr(W / 2 - 150, y + 290, 300, 78, 39); g.fill(); g.strokeStyle = GREEN; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(W / 2 - 108, y + 330); g.lineTo(W / 2 - 92, y + 346); g.lineTo(W / 2 - 66, y + 312); g.stroke();
    g.fillStyle = GREEN; g.font = '700 32px HG'; g.textAlign = 'left'; g.fillText('All matched', W / 2 - 44, y + 341); },
  // 9 · "So you can grow your business. And go home at six." — a real owner, daylight, lots of room
  () => { ground('#f7f1e6', '#fdf9f1'); const x = 160, y = 380, w = 760, h = 620;
    g.save(); g.shadowColor = 'rgba(60,40,10,.22)'; g.shadowBlur = 60; g.shadowOffsetY = 30; rr(x, y, w, h, 34); g.fillStyle = '#ddd'; g.fill(); g.restore();
    g.save(); rr(x, y, w, h, 34); g.clip(); cover(IMG.trader, x, y, w, h, .5, .45); g.restore();
    shadowCard(x + w - 250, y + h - 60, 210, 84, 42); g.fillStyle = INK; g.font = '600 34px HG'; g.fillText('6:02 pm', x + w - 214, y + h - 6);
    serif([{ t: 'So you can grow your business.' }, { t: 'And go home at six.', it: 1, c: GRAPHITE }], 170, 62, { indent: 80 }); },
  // 10a · "Meet [P] Padding" — the mark is a word in the sentence (Seedream grammar), lit by one pass along its bevel
  () => { ground('#ffffff', '#ffffff'); g.font = '400 120px NR'; const a = 'Meet', b = 'Padding', wa = g.measureText(a).width, wb = g.measureText(b).width, s = 150, gap = 36;
    let x = (W - wa - s - wb - gap * 2) / 2; g.fillStyle = INK; g.fillText(a, x, 720); x += wa + gap;
    g.save(); g.shadowColor = 'rgba(20,24,32,.3)'; g.shadowBlur = 50; g.shadowOffsetY = 26; g.fillStyle = INK; rr(x, 590, s, s, 10); g.fill(); g.restore(); mark(x, 590, s);
    const hl = g.createLinearGradient(x, 590, x + s, 590 + s); hl.addColorStop(.35, 'rgba(255,255,255,0)'); hl.addColorStop(.5, 'rgba(255,255,255,.28)'); hl.addColorStop(.65, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(x, 590, s, s);
    x += s + gap; g.fillStyle = INK; g.fillText(b, x, 720);
    g.fillStyle = STEEL; g.font = '500 34px HG'; g.textAlign = 'center'; g.fillText('We fix how growing businesses run.', W / 2, 840); g.textAlign = 'left'; },
  // 10b · the lockup: tiny, centred, huge space (Parsers grammar); the CTA in Padding blue
  () => { ground('#ffffff', '#ffffff'); const s = 76; g.font = '700 64px HG'; const tw = g.measureText('Padding').width, x = (W - s - 22 - tw) / 2;
    mark(x, 560, s); g.fillStyle = INK; g.fillText('Padding', x + s + 22, 620);
    g.font = '600 34px HG'; const c = 'Book a free 30-minute briefing', cw = g.measureText(c).width + 80; g.fillStyle = BLUE; rr((W - cw) / 2, 700, cw, 84, 42); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(c, W / 2, 754);
    g.fillStyle = GRAPHITE; g.font = '500 34px HG'; g.fillText('padding.tech', W / 2, 850); g.fillStyle = STEEL; g.font = 'italic 400 44px NR'; g.fillText('Room to grow.', W / 2, 1180); g.textAlign = 'left'; },
  // 2–3 variant · the word swap inside a fixed sentence (Fin grammar), the swapped word marked in amber
  () => { ground('#e6ecf1', '#f3f6f9'); serif([{ t: 'Still running it on' }], 560, 84);
    g.font = '400 84px NR'; const w = 'a notebook.', ww = g.measureText(w).width; g.fillStyle = INK; g.fillText(w, (W - ww) / 2, 660);
    g.strokeStyle = AMBER; g.lineWidth = 4; const x0 = (W - ww) / 2 - 14, x1 = (W + ww) / 2 + 6; [[x0, 588, 1, 1], [x1, 588, -1, 1], [x0, 690, 1, -1], [x1, 690, -1, -1]].forEach(([x, y, dx, dy]) => { g.beginPath(); g.moveTo(x + dx * 22, y); g.lineTo(x, y); g.lineTo(x, y + dy * 22); g.stroke(); });
    g.fillStyle = 'rgba(42,45,51,.3)'; g.font = '400 52px NR'; g.textAlign = 'center'; ['WhatsApp', 'a spreadsheet', 'your phone'].forEach((t, i) => g.fillText(t, W / 2, [420, 800, 880][i])); g.textAlign = 'left';
    g.save(); g.translate(170, 980); g.rotate(-.05); chip('Bayo – 20 ctn', 0, 0, 32, 'note'); g.restore(); g.save(); g.translate(600, 1060); g.rotate(.04); chip('Rice 12 bags', 0, 0, 32, 'note'); g.restore(); },
];
(async () => {
  await Promise.all(['300 30px HG', '500 30px HG', '600 30px HG', '700 30px HG', '400 30px NR', 'italic 400 30px NR', '300 30px NR', '600 40px Caveat'].map(f => document.fonts.load(f)));
  IMG.trader = await load('../../assets/photos/trader.jpg');
  window.seek = t => { g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none'; g.globalAlpha = 1; F[Math.min(F.length - 1, Math.round(t))](); };
  seek(0); window.__ready = true;
})();
})();
