// export_ae.mjs: turns the PayWella NIGHT film (first four shots, 0-11.15 s) into an editable After Effects build.
// It opens the film in headless Chromium, reads every element's real layout (so nothing is retyped by hand), samples every
// animated value on every frame, and fits each curve with a few bezier keyframes (AE speed + influence) that stay within a
// tight tolerance of the film. Output: renders/ae-kit/ with build_paywella_part1.jsx, footage/, fonts/ and README.txt.
// Run: node videos/paywella-motion/ae/export_ae.mjs
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs';
import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');

const FILM = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(FILM, 'renders', 'ae-kit');
const FPS = 30, W = 1920, H = 1080;
// shots of the NIGHT cut (global seconds): the same SEGS as film.js
const SHOTS = [['S1', 0, 2.2], ['S2', 2.2, 3.4], ['S3', 3.4, 9.55], ['S4', 9.55, 11.15]];
const frames = ([, a, b]) => { const f = []; for (let i = Math.ceil(a*FPS - 1e-6); i/FPS < b - 1e-9; i++) f.push(i); return f; };

fs.rmSync(OUT, { recursive: true, force: true });
for (const d of ['footage', 'fonts']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: W, height: H } });
page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 2; });
const open = async () => {
  await page.addInitScript(() => { window.NIGHT_ON = true; });
  await page.goto(pathToFileURL(path.join(FILM, 'index.html')).href + `?w=${W}&h=${H}`);
  await page.waitForFunction('window.__ready === true', null, { timeout: 60000 });
  await page.evaluate(HELPERS);
};

// ---------------------------------------------------------------- page-side helpers
const HELPERS = () => {
  const st = document.getElementById('stage'), $ = id => document.getElementById(id);
  // local -> parent matrix of one HTML element (layout offset, then its own transform about its transform-origin)
  const own = e => { const cs = getComputedStyle(e), p = e.parentElement; let dx, dy;
    if (e.offsetParent === p) { const ab = cs.position === 'absolute' && cs.left !== 'auto' && cs.top !== 'auto';   // exact fractional offsets (offsetLeft rounds to whole px)
      dx = (ab ? parseFloat(cs.left) + parseFloat(cs.marginLeft) : e.offsetLeft) + p.clientLeft; dy = (ab ? parseFloat(cs.top) + parseFloat(cs.marginTop) : e.offsetTop) + p.clientTop; } else { dx = e.offsetLeft - p.offsetLeft; dy = e.offsetTop - p.offsetTop; }
    let M = new DOMMatrix().translate(dx, dy);
    if (cs.transform && cs.transform !== 'none') { const o = cs.transformOrigin.split(' ').map(parseFloat); M = M.translate(o[0], o[1]).multiply(new DOMMatrix(cs.transform)).translate(-o[0], -o[1]); }
    return M; };
  const chain = (e, stop) => { let M = new DOMMatrix(); while (e && e !== stop) { M = own(e).multiply(M); e = e.parentElement; } return M; };
  const vis = (e, stop) => { let o = 1; while (e && e !== stop) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; e = e.parentElement; } return o; };
  const dec = (M, ax, ay) => { const p = M.transformPoint(new DOMPoint(ax, ay)), sx = Math.hypot(M.a, M.b); return { x: p.x, y: p.y, s: sx, r: Math.atan2(M.b, M.a)*180/Math.PI }; };
  const num = (str, fn) => { const m = new RegExp(fn + '\\(([-0-9.e]+)').exec(str || ''); return m ? +m[1] : 0; };
  const rgba = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [v[0]/255, v[1]/255, v[2]/255, v.length > 3 ? v[3] : 1]; };
  const font = cs => { const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), w = +cs.fontWeight;
    // the film loads Inter-0 (Medium) for light weights, Inter-1 (Bold) for 550/600-749 and Inter-2 (ExtraBold) above: match it exactly
    const ps = fam === 'GSF' ? (w < 550 ? 'Inter-Medium' : w < 750 ? 'Inter-Bold' : 'Inter-ExtraBold') : (w <= 500 ? 'Inter-Medium' : 'Inter-Bold');
    return { font: ps, size: parseFloat(cs.fontSize), color: rgba(cs.color), track: (parseFloat(cs.letterSpacing) || 0)/parseFloat(cs.fontSize)*1000, lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize)*1.2 }; };
  // text lines of one text node, in coordinates relative to the box 'ref' (no transforms between them at this moment)
  const textLines = (node, ref) => { const R = ref.getBoundingClientRect(), txt = node.textContent, rg = document.createRange(), chars = [];
    for (let i = 0; i < txt.length; i++) { rg.setStart(node, i); rg.setEnd(node, i + 1); const r = rg.getClientRects()[0]; if (r) chars.push([i, r]); }
    const lines = []; chars.forEach(([i, r]) => { let L = lines.find(l => Math.abs(l.top - r.top) < 2); if (!L) lines.push(L = { top: r.top, s: i, e: i, x0: r.left, x1: r.right }); L.e = i; L.x0 = Math.min(L.x0, r.left); L.x1 = Math.max(L.x1, r.right); });
    // first baseline: a zero-size inline-block marker sits on the baseline
    const mk = document.createElement('span'); mk.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; node.parentNode.insertBefore(mk, node);
    const base = mk.getBoundingClientRect().bottom; mk.remove(); node.parentNode.normalize && 0;
    return lines.map((l, k) => ({ text: txt.slice(l.s, l.e + 1).replace(/\s+$/, '').replace(/^\s+/, ''), x0: l.x0 - R.left, x1: l.x1 - R.left, top: l.top - R.top, base: base - R.top + (l.top - lines[0].top) })); };
  const cmpList = () => { const c = document.querySelector('#phPT .cmp'); return [c, ...c.querySelectorAll('*')].filter(e => (!e.closest('#ptc') || e.id === 'ptc') && (!e.closest('svg') || e.closest('svg') === e)); };
  window.__A = { st, $, own, chain, vis, dec, num, rgba, font, textLines, cmpList };
};

// ---------------------------------------------------------------- 1. static layout, read from the real DOM
await open();
const STATIC = await page.evaluate(() => { try {
  const { st, $, chain, vis, num, rgba, font, textLines, cmpList } = window.__A, CX = 960, CY = 540;
  const out = {};
  // --- S1 "Mummy,"
  seek(1.5); { const t1 = $('t1'), cam = t1.parentElement, R = cam.getBoundingClientRect(); const s = $('s1'); s.style.transform = 'none'; cam.style.transform = 'none';
    const L = textLines(t1.querySelector('span').firstChild, cam)[0]; out.t1 = { ...font(getComputedStyle(t1)), text: 'Mummy,', x: L.x0, y: L.base, color: rgba(getComputedStyle(t1).color) }; }
  // --- S2 globe: nothing static beyond the photo
  // --- S4 card (the last frame of its segment shows everything)
  seek(11.1); { const s4 = $('s4'), cam = s4.querySelector('.cam'); s4.style.transform = 'none'; cam.style.transform = 'none'; const R = cam.getBoundingClientRect();
    const box = e => { const r = e.getBoundingClientRect(); return { x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height }; };
    const t4 = $('t4'), cs = getComputedStyle(t4), L = textLines(t4.firstChild, cam)[0];
    out.s4 = { o4: box($('o4')), g4: box($('g4')), card: box($('card4')), t4: { ...font(cs), x: L.x0, y: L.base, text: "We'll see." } }; }
  // --- S3 phone screen: every element of her chat screen, in screen coordinates, with the motion neutralised
  seek(9.0); { const sh = $('sPT'), cam = $('camPT'), ph = $('phPT'), scr = ph.querySelector('.scr');
    [sh, cam, ph].forEach(e => e.style.transform = 'none');
    ['pt1', 'pt2', 'pt3'].forEach(id => { $(id).style.transform = 'none'; $(id).style.opacity = 1; });
    $('ptw').style.clipPath = 'none'; $('ptd').style.opacity = 1; [...$('ptd').children].forEach(d => d.style.transform = 'none');
    $('ptc').innerHTML = '<span style="color:#9aa39c">Message</span>';
    const R = scr.getBoundingClientRect(), ox = R.left + scr.clientLeft, oy = R.top + scr.clientTop;
    const GROUPS = ['pt1', 'pt2', 'pt3', 'ptd', 'pts'], SKIP = e => (e.closest('#ptc') && e.id !== 'ptc') || e.classList.contains('nsw') || e.id === 'ptsw' || e.id === 'ptk' || ['pt4', 'pt5'].includes(e.id);
    const grpOf = e => { const d = [...document.querySelectorAll('#ptd > i')].indexOf(e); if (d >= 0) return 'dot' + d; let p = e; while (p && p !== scr) { if (p.parentElement && p.parentElement.id === 'ptd' && p.tagName === 'I') return 'dot' + [...p.parentElement.children].indexOf(p); if (GROUPS.includes(p.id)) return p.id; p = p.parentElement; } return null; };
    const zOf = e => { let z = 0, p = e; while (p && p !== scr) { const zi = getComputedStyle(p).zIndex; if (zi !== 'auto' && getComputedStyle(p).position !== 'static') z = +zi; p = p.parentElement; } return z; };
    const layers = []; let order = 0;
    const walk = e => {
      if (SKIP(e) || vis(e, scr) === 0) return; const cs = getComputedStyle(e), r = e.getBoundingClientRect(), b = { x: r.left - ox, y: r.top - oy, w: r.width, h: r.height };
      const base = { group: grpOf(e), z: zOf(e), order: order++, id: e.id || '', cmp: cmpList().indexOf(e) };
      if (e.tagName === 'IMG') { layers.push({ ...base, kind: 'img', src: e.getAttribute('src').split('/').pop(), ...b, fit: cs.objectFit, pos: cs.objectPosition, nw: e.naturalWidth, nh: e.naturalHeight, round: parseFloat(getComputedStyle(e.parentElement).borderTopLeftRadius) >= e.parentElement.offsetWidth/2 - 1 }); return; }
      if (e.tagName.toLowerCase() === 'svg') { const c = e.cloneNode(true); c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.removeAttribute('style'); c.setAttribute('width', b.w); c.setAttribute('height', b.h);
        layers.push({ ...base, kind: 'svg', svg: c.outerHTML, ...b }); return; }
      if (e !== scr) { const bg = rgba(cs.backgroundColor), bw = ['Top', 'Right', 'Bottom', 'Left'].map(s => parseFloat(cs['border' + s + 'Width']) || 0), sh = cs.boxShadow;
        const rad = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(s => Math.min(parseFloat(cs['border' + s + 'Radius']) || 0, b.w/2, b.h/2));
        if ((bg && bg[3] > 0) || bw.some(x => x) || (sh && sh !== 'none')) layers.push({ ...base, kind: 'rect', ...b, rad, fill: bg && bg[3] > 0 ? bg : null, bw, bc: rgba(cs.borderTopColor) || rgba(cs.borderBottomColor), bcB: rgba(cs.borderBottomColor), shadow: sh === 'none' ? '' : sh }); }
      for (const n of e.childNodes) {
        if (n.nodeType === 3 && n.textContent.trim()) { const pcs = getComputedStyle(e), f = font(pcs), L = textLines(n, scr);
          let ae = e; while (getComputedStyle(ae).display.startsWith('inline') && ae.parentElement) ae = ae.parentElement;   // alignment comes from the block
          layers.push({ ...base, order: order++, kind: 'text', ...f, align: getComputedStyle(ae).textAlign, lines: L.map(l => ({ text: l.text, x0: l.x0 - (ox - R.left), x1: l.x1 - (ox - R.left), base: l.base - (oy - R.top) })) }); }
        else if (n.nodeType === 1) walk(n); }
    };
    walk(scr);
    const B = id => { const r = $(id).getBoundingClientRect(); return { x: r.left - ox, y: r.top - oy, w: r.width, h: r.height, o: getComputedStyle($(id)).transformOrigin.split(' ').map(parseFloat) }; };
    const boxes = {}; ['pt1', 'pt2', 'pt3', 'ptd', 'pts', 'ptw', 'ptsw', 'ptk', 'ptc'].forEach(id => boxes[id] = B(id)); [...$('ptd').children].forEach((d, i) => boxes['dot' + i] = B(d.id = 'dotX' + i));
    const k = $('ptk'), kf = font(getComputedStyle(k)), kr = textLines(k.firstChild.firstChild, scr)[0];
    const cf = font(getComputedStyle($('ptc'))), cL = textLines($('ptc').firstChild.firstChild, scr)[0];
    out.s3 = { scrW: scr.clientWidth, scrH: scr.clientHeight, pad: 16, phW: ph.offsetWidth, phH: ph.offsetHeight, px: ph.offsetLeft, py: ph.offsetTop, layers, boxes,
      tick: { ...kf, x: kr.x0 - (ox - R.left), y: kr.base - (oy - R.top) }, comp: { ...cf, x: cL.x0 - (ox - R.left), y: cL.base - (oy - R.top) },
      wall: getComputedStyle(scr).backgroundImage, wallColor: rgba(getComputedStyle(scr).backgroundColor) }; }
  return out; } catch (err) { return { err: err.stack }; }
});
if (STATIC.err) { console.error(STATIC.err); process.exit(2); }

// ---------------------------------------------------------------- 2. every animated value on every frame
await open();
const SAMPLE = await page.evaluate(({ SHOTS, FPS }) => {
  const { st, $, chain, vis, dec, num, rgba, cmpList } = window.__A, CX = 960, CY = 540;
  const res = {};
  const push = (sid, k, v) => { (res[sid][k] = res[sid][k] || []).push(v); };
  seek(5); seek(3.35);   // creates the lazily made layers (light pool, flood, sweep)
  const SH = { s1: 'S1', s3: 'S2', sPT: 'S3', s4: 'S4' }; SHOTS.forEach(([sid]) => res[sid] = { f: [] });
  const last = SHOTS[SHOTS.length - 1][2];
  { for (let i = 0; i/FPS < last - 1e-9; i++) { const T = i/FPS; seek(T);
      const shown = [...st.querySelectorAll('.sh')].find(e => e.style.display === 'block'), sid = SH[shown && shown.id]; if (!sid) continue;
      res[sid].f.push(i); const P = (k, v) => push(sid, k, v);
      if (sid === 'S1') { const cam = $('s1').firstChild, c = dec(chain(cam, st), CX, CY); P('cam.x', c.x); P('cam.y', c.y); P('cam.s', c.s*100);
        const sp = $('t1').querySelector('span'); P('t1.o', 100*(sp ? +sp.style.opacity : 0)*vis($('t1'), st)); const ts = sp ? getComputedStyle(sp).textShadow : ''; const m = /rgba\([^)]*?([0-9.]+)\)\s*0px\s*0px\s*([0-9.]+)px/.exec(ts) || /0px 0px ([0-9.]+)px rgba\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\)/.exec(ts);
        // text-shadow of the developing word: "rgba(65, 174, 91, A) 0px 0px Bpx"
        const mm = /rgba\(65, 174, 91, ([0-9.]+)\) 0px 0px ([0-9.]+)px/.exec(ts); P('t1.ga', mm ? +mm[1]*100 : 0); P('t1.gb', mm ? +mm[2] : 0);
        const d = $('d1'), dd = dec(chain(d, cam), 60, 60); P('arw.x', dd.x); P('arw.y', dd.y); P('arw.s', dd.s*100);
        const tr = d.firstChild.style.transform; P('arw.rz', num(tr, 'rotateZ')); P('arw.rx', num(tr, 'rotateX'));
        const fl = d.style.filter; P('arw.br', num(fl, 'brightness') || 1); const lit = /rgba\(111, 236, 158, ([0-9.]+)\)/.exec(fl); P('arw.lit', lit ? +lit[1] : 0);
        for (let k = 0; k < 4; k++) { const x = $('x' + k), q = dec(chain(x, cam), 9.5, 9.5); P(`dot${k}.x`, q.x); P(`dot${k}.y`, q.y); P(`dot${k}.s`, q.s*100); }
      }
      if (sid === 'S2') { const cam = $('s3').firstChild, c = dec(chain(cam, st), CX, CY); P('cam.x', c.x); P('cam.y', c.y); P('cam.s', c.s*100);
        const o = $('orb'), q = dec(chain(o, cam), 0, 0), d = o.offsetWidth; P('orb.x', q.x + d/2); P('orb.y', q.y + d/2); P('orb.d', d);
        const f = o.querySelector('[data-face]'), fm = dec(chain(f, o), d/2, d/2); P('face.x', (fm.x - d/2)/d); P('face.y', (fm.y - d/2)/d); P('face.s', fm.s*100); P('face.r', fm.r);
        P('face.blur', num(f.style.filter, 'blur')/d); P('face.sat', num(f.style.filter, 'saturate'));
        const g = $('g3'), gq = dec(chain(g, cam), 0, 0); P('glow.x', gq.x + g.offsetWidth/2); P('glow.y', gq.y + g.offsetHeight/2); P('glow.d', g.offsetWidth);
        const fl = $('flood3'); P('flood.e', fl && fl.style.display !== 'none' ? +fl.dataset.e : 0);
      }
      if (sid === 'S3') { const cam = $('camPT'), c = dec(chain(cam, st), CX, CY); P('cam.x', c.x); P('cam.y', c.y); P('cam.s', c.s*100);
        const np = $('sPT').querySelector('.npool'), nq = dec(chain(np, st), np.offsetWidth/2, np.offsetHeight/2); P('pool.x', nq.x); P('pool.y', nq.y); P('pool.s', nq.s*100);
        const tr = $('phPT').style.transform; P('ph.ry', num(tr, 'rotateY')); P('ph.rx', num(tr, 'rotateX')); P('ph.rz', num(tr, 'rotateZ'));
        const scr = $('phPT').querySelector('.scr');
        for (const id of ['pt1', 'pt2', 'pt3']) { const e = $(id), o = getComputedStyle(e).transformOrigin.split(' ').map(parseFloat), q = dec(chain(e, scr), o[0], o[1]); P(id + '.x', q.x); P(id + '.y', q.y); P(id + '.s', q.s*100); P(id + '.o', 100*vis(e, scr)); }
        const pd = $('ptd'); P('ptd.o', 100*vis(pd, scr)); [...pd.children].forEach((d, k) => P(`dot${k}.dy`, new DOMMatrix(getComputedStyle(d).transform === 'none' ? '' : getComputedStyle(d).transform).f));
        const cp = $('ptw').style.clipPath; P('ptw.r', cp ? +(/inset\(0px ([0-9.]+)%/.exec(cp) || [0, 0])[1] : 0);
        const sw = $('ptsw'); P('ptsw.x', sw.offsetLeft); P('ptsw.o', 100*(+sw.style.opacity || 0));
        P('pts.s', 100*(new DOMMatrix(getComputedStyle($('pts')).transform === 'none' ? '' : getComputedStyle($('pts')).transform).a));
        const kc = $('ptk').firstChild ? getComputedStyle($('ptk').firstChild).color : 'rgb(0,0,0)'; P('ptk.c', kc);
        const nsw = scr.querySelector('.nsw'); P('nsw.x', nsw ? num(nsw.style.transform, 'translateX')/100*nsw.offsetWidth : 0); P('nsw.o', nsw ? 100*(+nsw.style.opacity || 0) : 0);
        // the composer, measured flat (3D tilt and camera off for this read): the draft wraps onto two lines while she types,
        // so keep the film's exact line breaks, the caret, and every composer element's top and height
        [$('sPT'), $('camPT'), $('phPT')].forEach(e => e.style.transform = 'none');
        const R = scr.getBoundingClientRect(), rel = e => { const r = e.getBoundingClientRect(); return { x: r.left - R.left, y: r.top - R.top, h: r.height }; };
        const cm = $('ptc'), ph = cm.querySelector('span'), caret = cm.querySelector('i'), tn = [...cm.childNodes].find(n => n.nodeType === 3);
        let str = '\u0001Message';
        if (!(ph && ph.textContent === 'Message' && !caret)) { const lines = []; let top = null, cur = ''; const t = tn ? tn.textContent : '', rg = document.createRange();
          for (let q = 0; q < t.length; q++) { rg.setStart(tn, q); rg.setEnd(tn, q + 1); const r = rg.getClientRects()[0]; if (top !== null && r && Math.abs(r.top - top) > 8) { lines.push(cur); cur = ''; } if (r) top = r.top; cur += t[q]; }
          lines.push(cur); str = lines.map(l => l.replace(/\s+$/, '')).join('\r'); }
        P('ptc.t', str);
        if (caret) { const q = rel(caret); P('caret.x', +q.x.toFixed(2)); P('caret.y', +q.y.toFixed(2)); P('caret.o', 100); } else { const L = k => res[sid][k] ? res[sid][k].at(-1) : 0; P('caret.x', L('caret.x')); P('caret.y', L('caret.y')); P('caret.o', 0); }
        cmpList().forEach((e, q) => { const d = rel(e); P(`cmp${q}.y`, +d.y.toFixed(2)); P(`cmp${q}.h`, +d.h.toFixed(2)); });
      }
      if (sid === 'S4') { const cam = $('s4').querySelector('.cam'), c = dec(chain(cam, st), CX, CY); P('cam.x', c.x); P('cam.y', c.y); P('cam.s', c.s*100);
        P('t4.t', $('t4').textContent); const d = $('d4'), dd = dec(chain(d, cam), 60, 60); P('arw.x', dd.x); P('arw.y', dd.y); P('arw.s', dd.s*100);
      }
    } }
  return res;
}, { SHOTS, FPS });

// the caret rectangle and the composer's placeholder colour for the composer text
const NSW = await page.evaluate(() => { seek(5); const n = document.querySelector('#phPT .nsw'); return n ? { w: n.offsetWidth, h: n.offsetHeight, top: n.offsetTop } : null; });

// ---------------------------------------------------------------- 3. rasters that are light, not layout (exact look)
const shotEl = async (html, w, h, file, scale = 2) => {
  const p2 = await browser.newPage({ viewport: { width: Math.ceil(w), height: Math.ceil(h) }, deviceScaleFactor: scale });
  await p2.setContent(`<html><body style="margin:0;background:transparent">${html}</body></html>`);
  await p2.screenshot({ path: path.join(OUT, 'footage', file), omitBackground: true, clip: { x: 0, y: 0, width: Math.ceil(w), height: Math.ceil(h) } }); await p2.close(); };
const s3 = STATIC.s3;
// icons (original strokes drawn for the film), 4x for crisp zooms
let iconN = 0; for (const L of s3.layers.filter(l => l.kind === 'svg' && l.w > 0 && l.h > 0)) { L.file = `icon_${++iconN}.png`; await shotEl(L.svg.replace(/width="[^"]*"/, `width="${L.w}"`).replace(/height="[^"]*"/, `height="${L.h}"`), L.w, L.h, L.file, 8); delete L.svg; }
// chat wallpaper (original doodle tile on the screen colour)
if (s3.wall && s3.wall !== 'none') await shotEl(`<div style="width:${s3.scrW}px;height:${s3.scrH}px;background:${s3.wall} 0 0/180px 180px, rgb(${s3.wallColor.slice(0, 3).map(v => Math.round(v*255))})"></div>`, s3.scrW, s3.scrH, 'wallpaper.png', 4);
// the light sweep across the screen and the gradient line across the new bubble
await shotEl(`<div style="width:${NSW.w}px;height:${NSW.h}px;background:linear-gradient(105deg,rgba(255,255,255,0) 0%,rgba(190,245,205,.16) 32%,rgba(255,255,255,.55) 50%,rgba(190,245,205,.16) 68%,rgba(255,255,255,0) 100%)"></div>`, NSW.w, NSW.h, 'screen_sweep.png', 2);
const swb = s3.boxes.ptsw; await shotEl(`<div style="width:${swb.w}px;height:${swb.h}px;background:linear-gradient(90deg,rgba(65,174,91,0),rgba(65,174,91,.55) 55%,rgba(249,252,173,.95) 80%,rgba(249,252,173,0))"></div>`, swb.w, swb.h, 'bubble_line.png', 4);
await shotEl(`<div style="position:absolute;left:180px;top:180px;width:1500px;height:1500px;border-radius:50%;filter:blur(60px);background:radial-gradient(closest-side,rgba(31,201,8,1) 0%,rgba(31,201,8,.96) 22%,rgba(30,187,8,.82) 34%,rgba(25,150,9,.58) 46%,rgba(19,109,11,.34) 58%,rgba(12,70,8,.16) 70%,rgba(8,40,7,.06) 82%,rgba(4,21,5,0) 100%)"></div>`, 1860, 1860, 'light_pool.png', 0.5);
await shotEl(`<div style="width:512px;height:512px;border-radius:50%;background:radial-gradient(closest-side,rgba(40,60,45,.10),rgba(40,60,45,.035) 60%,rgba(40,60,45,0))"></div>`, 512, 512, 'soft_glow.png', 1);
// photos and fonts (client photos and OFL fonts: kit only, never committed)
for (const f of ['girl.jpg', 'mum.jpg']) fs.copyFileSync(path.join(FILM, '..', 'paywella-storyboard', 'v3', 'photos', f), path.join(OUT, 'footage', f));
for (const [src, dst] of [['Inter-0.ttf', 'Inter-Medium.ttf'], ['Inter-1.ttf', 'Inter-Bold.ttf'], ['Inter-2.ttf', 'Inter-ExtraBold.ttf']]) fs.copyFileSync(path.join(FILM, '..', 'paywella-film', 'assets', src), path.join(OUT, 'fonts', dst));
await browser.close();
{ const { execFileSync } = await import('child_process'); const pv = path.join(FILM, 'renders', 'paywella_night_preview_1080.mp4');
  if (fs.existsSync(pv)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', pv, '-t', '11.2', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-an', path.join(OUT, 'footage', 'guide_film.mp4')]); }

// ---------------------------------------------------------------- 4. curves -> a few editable bezier keyframes
// AE bezier between two keys: P0=(t0,y0) P1=(t0+i0*D, y0+v0*i0*D) P2=(t1-i1*D, y1-v1*i1*D) P3=(t1,y1); speed v, influence i.
const bez = (t0, y0, v0, i0, t1, y1, v1, i1, t) => { const D = t1 - t0, x1 = t0 + i0*D, x2 = t1 - i1*D, Y1 = y0 + v0*i0*D, Y2 = y1 - v1*i1*D;
  let lo = 0, hi = 1, s = (t - t0)/D; for (let k = 0; k < 40; k++) { const x = (1-s)**3*t0 + 3*(1-s)**2*s*x1 + 3*(1-s)*s*s*x2 + s**3*t1; if (Math.abs(x - t) < 1e-7) break; if (x < t) lo = s; else hi = s; s = (lo + hi)/2; }
  return (1-s)**3*y0 + 3*(1-s)**2*s*Y1 + 3*(1-s)*s*s*Y2 + s**3*y1; };
function fit(ys, tol, dt = 1/FPS) {
  const n = ys.length, mn = Math.min(...ys), mx = Math.max(...ys);
  if (mx - mn <= tol*0.5) return { value: ys[0] };
  const eps = tol*0.02, keys = new Set([0, n - 1]);
  for (let i = 1; i < n - 1; i++) { const d1 = ys[i] - ys[i-1], d2 = ys[i+1] - ys[i];
    if ((Math.abs(d1) <= eps) !== (Math.abs(d2) <= eps)) keys.add(i);
    if (Math.abs(d1) > eps && Math.abs(d2) > eps && d1*d2 < 0) keys.add(i); }
  // a jump bigger than the motion can explain is a cut inside the track: keep both sides as keys
  let idx = [...keys].sort((a, b) => a - b);
  const kind = i => { if (i === 0 || i === n - 1) return 'end'; const d1 = ys[i] - ys[i-1], d2 = ys[i+1] - ys[i]; if (Math.abs(d1) <= eps || Math.abs(d2) <= eps) return 'edge'; if (d1*d2 < 0) return 'ext'; return 'mid'; };
  const spd = (i, side) => { // side -1: incoming, +1: outgoing
    const k = kind(i);
    if (k === 'ext') return 0;
    if (k === 'edge') { const still = side < 0 ? Math.abs(ys[i] - ys[i-1]) <= eps : Math.abs(ys[i+1] - ys[i]) <= eps; if (still) return 0; }
    if (k === 'mid') return (ys[i+1] - ys[i-1])/(2*dt);
    if (side > 0) return i + 2 < n ? (-3*ys[i] + 4*ys[i+1] - ys[i+2])/(2*dt) : (ys[i+1] - ys[i])/dt;
    return i - 2 >= 0 ? (3*ys[i] - 4*ys[i-1] + ys[i-2])/(2*dt) : (ys[i] - ys[i-1])/dt; };
  const segFit = (a, b, vo, vi) => { let best = null; const t0 = a*dt, t1 = b*dt;
    const err = (i0, i1) => { let e = 0; for (let j = a + 1; j < b; j++) e = Math.max(e, Math.abs(bez(t0, ys[a], vo, i0, t1, ys[b], vi, i1, j*dt) - ys[j])); return e; };
    for (let i0 = 0.05; i0 <= 1.0001; i0 += 0.05) for (let i1 = 0.05; i1 <= 1.0001; i1 += 0.05) { const e = err(i0, i1); if (!best || e < best.e) best = { e, i0, i1 }; }
    for (const st of [0.02, 0.01, 0.005]) { let imp = true; while (imp) { imp = false; for (const [d0, d1] of [[st,0],[-st,0],[0,st],[0,-st]]) { const i0 = Math.min(1, Math.max(0.01, best.i0 + d0)), i1 = Math.min(1, Math.max(0.01, best.i1 + d1)), e = err(i0, i1); if (e < best.e - 1e-9) { best = { e, i0, i1 }; imp = true; } } } }
    return best; };
  const out = [];
  const solve = (a, b) => { const vo = spd(a, 1), vi = spd(b, -1);
    if (b - a <= 1) return [{ a, b, vo, vi, i0: 0.3333, i1: 0.3333 }];
    const f = segFit(a, b, vo, vi); if (f.e <= tol) return [{ a, b, vo, vi, i0: f.i0, i1: f.i1 }];
    // split at the worst sample
    let w = a + 1, we = -1; const t0 = a*dt, t1 = b*dt; for (let j = a + 1; j < b; j++) { const e = Math.abs(bez(t0, ys[a], vo, f.i0, t1, ys[b], vi, f.i1, j*dt) - ys[j]); if (e > we) { we = e; w = j; } }
    midKeys.add(w); return [...solve(a, w), ...solve(w, b)]; };
  const midKeys = new Set();
  for (let k = 0; k + 1 < idx.length; k++) out.push(...solve(idx[k], idx[k + 1]));
  // keys: [time, value, inSpeed, inInfluence%, outSpeed, outInfluence%]
  const K = new Map();
  for (const s of out) { const A = K.get(s.a) || [s.a*dt, ys[s.a], 0, 33.33, 0, 33.33], B = K.get(s.b) || [s.b*dt, ys[s.b], 0, 33.33, 0, 33.33];
    A[4] = s.vo; A[5] = Math.max(0.1, s.i0*100); B[2] = s.vi; B[3] = Math.max(0.1, s.i1*100); K.set(s.a, A); K.set(s.b, B); }
  return { keys: [...K.entries()].sort((a, b) => a[0] - b[0]).map(([, v]) => v.map(x => +x.toFixed(5))) };
}
// steps (text, colours, hold positions): one hold key per change
const holds = ys => { const k = []; ys.forEach((v, i) => { if (i === 0 || JSON.stringify(v) !== JSON.stringify(ys[i - 1])) k.push([+(i/FPS).toFixed(5), v]); }); return k; };
const TOL = { x: 0.35, y: 0.35, s: 0.12, r: 0.1, o: 0.4, d: 0.35 };
const tolOf = k => { const p = k.split('.').pop(); if (k.startsWith('face.') && (p === 'x' || p === 'y')) return 0.0005; if (k.startsWith('pool.')) return 2.5; if (['x', 'y', 'dy', 'd', 'gb'].includes(p)) return 0.35; if (p === 's') return 0.12; if (['r', 'rz', 'rx', 'ry'].includes(p)) return 0.1; if (['o', 'ga'].includes(p)) return 0.4;
  if (p === 'blur') return 0.0004; if (p === 'sat') return 0.004; if (p === 'lit' || p === 'br') return 0.004; return 0.01; };
const HOLD = new Set(['ptc.t', 'ptk.c', 't4.t', 'pts.s', 'caret.x', 'caret.y', 'caret.o']);
const TRACKS = {}; let nKeys = 0, nFrames = 0;
for (const [sid] of SHOTS) { const S = SAMPLE[sid]; TRACKS[sid] = { start: S.f[0]/FPS, frames: S.f.length };
  for (const [k, ys] of Object.entries(S)) { if (k === 'f') continue; nFrames += ys.length;
    const tr = HOLD.has(k) || /^cmp\d+\./.test(k) || typeof ys[0] === 'string' ? { hold: holds(ys) } : fit(ys, tolOf(k));
    if (sid === 'S4' && k.startsWith('arw.')) { TRACKS[sid][k] = { hold: holds(ys.map(v => +v.toFixed(3))) }; continue; }   // the card's arrow steps with each letter (no easing in the film)
    TRACKS[sid][k] = tr; nKeys += tr.keys ? tr.keys.length : tr.hold ? tr.hold.length : 1; } }
console.log(`sampled ${nFrames} values; ${nKeys} keyframes after fitting`);

// ---------------------------------------------------------------- 5. the AE build script
const DATA = { W, H, FPS, shots: SHOTS.map(([id]) => ({ id, start: TRACKS[id].start, frames: TRACKS[id].frames })), tracks: TRACKS, stat: STATIC, nsw: NSW };
const tpl = fs.readFileSync(path.join(FILM, 'ae', 'build_template.jsx'), 'utf8');
fs.writeFileSync(path.join(OUT, 'build_paywella_part1.jsx'), tpl.replace('/*__DATA__*/null', JSON.stringify(DATA)));
fs.copyFileSync(path.join(FILM, 'ae', 'README.txt'), path.join(OUT, 'README.txt'));
fs.writeFileSync(path.join(OUT, 'data.json'), JSON.stringify(DATA, null, 1)); fs.writeFileSync(path.join(FILM, 'renders', 'ae_samples.json'), JSON.stringify(SAMPLE));
console.log('wrote', OUT);
