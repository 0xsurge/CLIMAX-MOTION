// PayWella motion test, shots 1-5 (0-6.2 s). Every curve is fitted to the reference, measured frame by frame
// (18 fps source, 736 px wide; K maps reference px to ours). Display face: Google Sans Flex (OFL), UI face: Inter.
// Pure function of t: springs (Motion) for element pops, measured exponential curves for camera moves.
(() => {
const {spring, track, clamp, lerp} = window.Motion;
const W = FORMAT.w, H = FORMAT.h, CX = W/2, CY = H/2, K = W/736;
const A = '../paywella-film/assets/', P = '../paywella-storyboard/v3/photos/', FD = 'assets/fonts/';
const G = '#41AE5B', DG = '#053B00', BUT = '#F9FCAD';
// NIGHT: the dark-green void look studied from the Monica launch (videos/reference/monica-ref/STUDY.md). Off by default until approved.
const NIGHT = new URLSearchParams(location.search).get('night') === '1' || window.NIGHT_ON === true;
const ex = (t, tc, tau) => t < tc ? 0 : 1 - Math.exp(-(t - tc)/tau);   // ease-out from tc
const ei = (t, tc, tau) => Math.exp(Math.min(0, t - tc)/tau);          // ease-in reaching 1 at tc
const gl = (t, tp, ti, ts, s = 0.3) => { const c = (1 - s)/ti + s/ts, ao = 1/(1 + ti*c), ai = 1 - ao; if (t < tp) return ai*Math.exp((t - tp)/ti);
  const u = t - tp; return ai + ao*((1 - s)*(1 - Math.exp(-u/ti)) + s*(1 - Math.exp(-u/ts))); };   // measured reference move: ease in to the speed peak at tp, then glide out (velocity continuous)
const mv = (t, tp, tau, s = 0.3) => gl(t, tp, tau, Math.max(0.24, tau*3), s);
const eo = (t, tc, tf, ts, s = 0.4) => t < tc ? 0 : (1 - s)*(1 - Math.exp(-(t - tc)/tf)) + s*(1 - Math.exp(-(t - tc)/ts));   // ease-out with the reference's slow tail
const pre = (el, s, tx, ty, ox = W/2, oy = H/2) => { el.style.transform = `translate(${(1 - s)*(W/2 - ox) + tx}px,${(1 - s)*(H/2 - oy) + ty}px) scale(${s}) ` + el.style.transform; };   // measured reference camera layered over a shot
const ARW = NIGHT ? `<svg viewBox="0 0 120 120" style="overflow:visible"><path d="M116 60L4 8L30 60L4 112Z" stroke-width="9" stroke-linejoin="round"/></svg>`   // NIGHT: a broader, fuller arrowhead (the user asked for it fatter)
  : `<svg viewBox="0 0 120 120"><path d="M112 60L10 22L40 60L10 98Z" stroke-width="5" stroke-linejoin="round"/></svg>`;   // bare arrowhead: no shaft, no circle
const DPR = window.devicePixelRatio || 1, PW = Math.round(W*DPR), PH = Math.round(H*DPR);   // ring canvas drawn at device resolution (sharp at --scale=2)
const st = document.getElementById('stage');
st.innerHTML = `<style>
#stage{background:#fff;color:#111}
.sh{position:absolute;inset:0;display:none;background:#fff;overflow:hidden}
.cam{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:${CX}px ${CY}px}
.a{position:absolute}
.dart{position:absolute;left:0;top:0;width:120px;height:120px;transform-origin:50% 50%}.dart svg{position:absolute;inset:0;width:100%;height:100%}
.dot{position:absolute;width:19px;height:19px;border-radius:10px;margin:-9.5px 0 0 -9.5px;box-shadow:0 0 10px rgba(65,174,91,.35)}
.D{font-family:GSF,I;font-optical-sizing:auto}
.orb{border-radius:50%;overflow:hidden;-webkit-mask:radial-gradient(closest-side,#000 90%,transparent 100%)}
</style>
<div class="sh" id="s1"><div class="cam"><div class="a D" id="t1" style="font-size:104px;font-weight:400;letter-spacing:-.02em;white-space:nowrap;line-height:1"></div><div class="dart" id="d1">${ARW}</div>${[0,1,2,3].map(i=>`<i class="dot" id="x${i}"></i>`).join('')}</div></div>
<div class="sh" id="s2"><canvas id="cv" width="${Math.round(W*DPR)}" height="${Math.round(H*DPR)}" class="a" style="left:0;top:0;width:${W}px;height:${H}px"></canvas><div class="a" id="o2" style="inset:0"></div></div>
<div class="sh" id="s3"><div class="cam"><div class="a" id="g3"></div><div class="a orb" id="orb"></div></div></div>
<div class="sh" id="s4"><div class="cam"><div class="a" id="g4"></div><div class="a orb" id="o4"></div><div class="a" id="card4" style="background:#fff;border-radius:22px;box-shadow:0 0 0 1.5px #ececec,0 24px 60px rgba(20,40,25,.07)"><div class="a D" id="t4" style="font-size:308px;font-weight:400;letter-spacing:-.035em;white-space:nowrap;line-height:1"></div></div><div class="dart" id="d4">${ARW}</div></div></div>
<div class="sh" id="s5"><div class="cam"><div class="a" style="width:84px;height:84px;border-radius:50%;overflow:hidden" id="o5"><img src="${P}girl.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 42%"></div><div class="a D" id="b5" style="width:470px;background:#fff;border-radius:12px;box-shadow:0 0 0 1.5px #ececec,0 14px 36px rgba(20,40,25,.06);padding:24px 32px;font-size:44px;line-height:1.12;font-weight:400;letter-spacing:-.01em"></div><div class="a" id="m5" style="width:84px;height:84px;border-radius:50%;overflow:hidden;transform-origin:50% 50%"><img src="${P}mum.jpg" style="width:100%;height:100%;object-fit:cover;object-position:55% 22%"></div><div class="a D" id="r5" style="width:558px;height:146px;box-sizing:border-box;border-radius:12px;background:#E6ECE7;transform-origin:0 0;padding:24px 32px;font-size:44px;line-height:1.12;color:#2a2f2b;letter-spacing:-.01em"></div><div class="dart" id="d5">${ARW}</div></div></div>`;
const $ = id => document.getElementById(id);
// loading-text shimmer, measured on the reference pills: a light band sweeps left to right across the letters, over and over
const shim = (t, t0, speed, cyc, hw, dark, light) => { const c = ((t - t0)*speed % cyc + cyc) % cyc - 30*K;
  return `background:linear-gradient(90deg, ${dark} ${c - hw}px, ${light} ${c}px, ${dark} ${c + hw}px);-webkit-background-clip:text;background-clip:text;color:transparent`; };
// reference spinner: twelve spokes, fading tail, stepping one spoke per tick
const spokes = (t, d, col) => `<svg width="${d}" height="${d}" viewBox="0 0 30 30">${Array.from({length:12}, (_, i) => { const k = (i - Math.floor(t*12) % 12 + 12) % 12;
  return `<line x1="15" y1="3.5" x2="15" y2="9" stroke="${col}" stroke-width="2.6" stroke-linecap="round" opacity="${(0.15 + 0.85*(1 - k/12)).toFixed(2)}" transform="rotate(${i*30} 15 15)"/>`; }).join('')}</svg>`;
const orbHTML = `<div class="a" style="inset:0" data-swirl></div><img data-face src="${P}girl.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%">`;
$('orb').innerHTML = orbHTML; $('o4').innerHTML = orbHTML.replace(`${P}girl.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%`, `${P}mum.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:55% 22%`);
const glow = (el, cx, cy, d) => Object.assign(el.style, {left:cx-d+'px', top:cy-d+'px', width:2*d+'px', height:2*d+'px', borderRadius:'50%', background:'radial-gradient(closest-side,rgba(40,60,45,.10),rgba(40,60,45,.035) 60%,rgba(40,60,45,0))'});
const dart = (el, x, y, w, rot = 0, op = 1, col = G) => { const d = w*0.75; el.style.transform = `translate(${x-60}px,${y-60}px) scale(${d/120})`; el.firstChild.style.transform = `rotate(${rot}deg)`; el.style.opacity = op; const p = el.querySelector('path'); p.style.fill = col; p.style.stroke = col; };
// typing: the newest character shows in the accent until the next one lands; settles 2 frames after the last
const typed = (str, n, tEnd, t) => NIGHT ? devWords(str, Math.floor(n) + Math.max(0, t - tEnd)*25) : typedRaw(str, n, tEnd, t);
const typedRaw = (str, n, tEnd, t) => { n = Math.floor(n); const s = str.slice(0, n); if (!s) return ''; if (n >= str.length && t > tEnd + 0.11) return s; return `${s.slice(0,-1)}<span style="color:${G}">${s.slice(-1)}</span>`; };
const devWords = (str, n) => { let i = 0; return str.split(/(\s+)/).map(w => { const a = i; i += w.length; if (/^\s+$/.test(w)) return w;
  const dim = clamp((n - a + 10)/5, 0, 1), lit = clamp((n - a)/14, 0, 1), k = lit*lit*(3 - 2*lit), o = 0.16*dim + 0.84*k;
  return `<span style="opacity:${o.toFixed(3)};text-shadow:0 0 ${(0.35*k).toFixed(2)}em rgba(65,174,91,${(0.45*k).toFixed(3)})">${w}</span>`; }).join(''); };
const ctyped = (str, n, tEnd, t) => NIGHT && !X.raw ? devWords(str, n + Math.max(0, (t - tEnd))*25) : ctypedRaw(str, n, tEnd, t);
const ctypedRaw = (str, n, tEnd, t) => str.slice(0, Math.floor(n)) + (t < tEnd + 0.3 ? `<i style="display:inline-block;width:0.07em;height:1.05em;margin-left:0.06em;vertical-align:-0.18em;background:${G};border-radius:1px"></i>` : '');
const stepChars = (t, times) => times.filter(x => t >= x).length;  // reference types on twos: characters land on frame steps
const swirl = (el, t) => {
  el.style.background = [[G,0],[BUT,2.1],[DG,4.2],['#9FDCAB',1.1]].map(([c,ph],i)=>{const a=t*2.4+ph, r=24+9*Math.sin(t*1.7+i);
    return `radial-gradient(circle at ${50+r*Math.cos(a)}% ${50+r*Math.sin(a*1.2)}%, ${c} 0%, transparent 58%)`;}).join(',') + ',#CDEBD3'; };

// ---------- shot 2: the stepped well, shaded per pixel with the reference's own rule ----------
// Below every rim edge the colour starts saturated and fades linearly to the ground across the step (ref s 0.83 -> 0.16),
// with a 1-2 px darker lip on the rim. Hue moved to PayWella green.
const cv = $('cv'), cx2 = cv.getContext('2d'), img = cx2.createImageData(PW, PH), px = img.data;
const RAMP = [[255,255,255],[232,246,222],[196,232,170],[150,212,120],[104,190,96]];   // u = 0 .. 1
const ramp = u => { const f = clamp(u,0,1)*4, i = Math.min(3, Math.floor(f)), k = f - i, a = RAMP[i], b = RAMP[i+1]; return [a[0]+(b[0]-a[0])*k, a[1]+(b[1]-a[1])*k, a[2]+(b[2]-a[2])*k]; };
const LUT = Array.from({length:256}, (_, i) => ramp(i/255));
const RAMPD = [[255,255,255],[205,234,211],[132,203,148],[56,160,86],[22,112,52]];
const LUTD = Array.from({length:256}, (_, i) => { const f = i/255*4, j = Math.min(3, Math.floor(f)), k = f - j, a = RAMPD[j], b = RAMPD[j+1]; return [a[0]+(b[0]-a[0])*k, a[1]+(b[1]-a[1])*k, a[2]+(b[2]-a[2])*k]; });
const LIP = [23,115,58];
const RIM = [18,92,46];
const LSTOP = [[236,247,238],[214,238,196],[176,222,128],[132,200,72],[96,176,52]];
const LIME = Array.from({length:256}, (_, i) => { const f = i/255*4, j = Math.min(3, Math.floor(f)), k = f - j, a = LSTOP[j], b = LSTOP[j+1]; return [a[0]+(b[0]-a[0])*k, a[1]+(b[1]-a[1])*k, a[2]+(b[2]-a[2])*k]; });
const WSTOP = [[236,247,238],[196,234,204],[132,212,152],[66,184,104],[34,158,78]];
const WELL = Array.from({length:256}, (_, i) => { const f = i/255*4, j = Math.min(3, Math.floor(f)), k = f - j, a = WSTOP[j], b = WSTOP[j+1]; return [a[0]+(b[0]-a[0])*k, a[1]+(b[1]-a[1])*k, a[2]+(b[2]-a[2])*k]; });
function well(t) {
  const dt = t - 1.50;
  const w = (209 - 75*Math.exp(-dt/0.18)) * K;                                       // inner well width, ref: 144 @1.56, 205 @2.2, 209 @2.73                                  // inner well width: push x2.3
  const ratio = 0.37 + 0.06*ex(t, 1.50, 0.06) + Math.min(0.27*ei(t, 2.83, 0.2), 0.33);  // low angle held, then tilt up
  const r1 = w/2, cyw = CY + 4, R = [9.8, 5.1, 2.7, 1];
  const rip = R.map((m, i) => spring(dt - 0.06 - (3-i)*0.045, 'snappy'));             // our twist: ripple from the arrow, inner first
  const rx = R.map((m, i) => r1*m*(0.93 + 0.07*rip[i]));
  const ss = (e0, e1, v) => { const k = clamp((v - e0)/(e1 - e0), 0, 1); return k*k*(3 - 2*k); };
  for (let y = 0; y < PH; y++) {
    const dy = ((y + 0.5)/DPR - cyw)/ratio;
    for (let x = 0; x < PW; x++) {
      const dx = (x + 0.5)/DPR - CX, q = Math.sqrt(dx*dx + dy*dy) + 1e-6, sn = dy/q, cs = dx/q;
      const sc = Math.sqrt(cs*cs + ratio*ratio*sn*sn);           // x-units -> screen px along the radius
      const o = (y*PW + x)*4;
      // rings sorted inner -> outer
      const r0 = rx[3], r1_ = rx[2], r2 = rx[1], r3 = rx[0];
      const RS = [0, r0, r1_, r2, r3, r3*1.35];
      let k = 0; while (k < 4 && q > RS[k+1]) k++;
      const lo = RS[k], hi = RS[k+1], span = hi - lo;
      // depth, measured on the reference: every step is a raised slab. (1) a front WALL hangs under the near rim, strongest at the
      // rim and fading down over ~12% of the ring's width, ending at left and right in a crisp vertical silhouette;
      // (2) inside each rim the colour hugs the far side and the sides and is gone at the front; deeper on the right
      const lit = clamp(0.72 + 0.3*cs + 0.12*sn + 0.25*Math.max(0, -sn), 0.42, 1);
      const uIn = k < 4 ? clamp(1 - (hi - q)/(span*0.9), 0, 1) : 0;
      let v = Math.pow(uIn, 1.8)*lit*(1 - ss(-0.05, 0.6, sn));   // inside colour only on the far side and sides; pale at the front
      const ysp = (y + 0.5)/DPR, adx = Math.abs(dx);
      let onWall = false;
      for (let i = 1; i <= 4; i++) { const r = RS[i]; if (adx >= r) continue;
        const yb = cyw + Math.sqrt(r*r - adx*adx)*ratio, d = ysp - yb, hw = 0.3*r*(0.55 + ratio);
        if (d > 0 && d < hw) { const lw = clamp(0.72 + 0.32*dx/r, 0.45, 1), wv = Math.pow(1 - d/hw, 1.25)*lw*1.15;
          if (wv > v) v = wv; onWall = true; } }
      const vi = Math.round(clamp(v, 0, 1)*255), hl = clamp(0.5 + 0.55*cs, 0, 1);
      let c = [lerp(LIME[vi][0], WELL[vi][0], hl), lerp(LIME[vi][1], WELL[vi][1], hl), lerp(LIME[vi][2], WELL[vi][2], hl)];
      let dmin = 1e9; for (let i = 1; i <= 4; i++) { const dd = (q - RS[i])*sc; if (Math.abs(dd) < Math.abs(dmin)) dmin = dd; }
      if (Math.abs(dmin) < 1.3) { const f = ss(0.3, 1.3, Math.abs(dmin)); c = [lerp(RIM[0], c[0], f), lerp(RIM[1], c[1], f), lerp(RIM[2], c[2], f)]; }
      else if (dmin < -1.3 && dmin > -3.4 && sn > 0.1) { const f = 0.75*(1 - ss(1.3, 3.4, -dmin)); c = [lerp(c[0], 255, f), lerp(c[1], 255, f), lerp(c[2], 255, f)]; }
      if (NIGHT) { const b = (c[0] + c[1] + c[2])/765, g = Math.pow(1 - b, 0.8); c = [lerp(4, 95, g), lerp(21, 205, g), lerp(5, 115, g)]; }
      px[o] = c[0]; px[o+1] = c[1]; px[o+2] = c[2]; px[o+3] = 255;
    }
  }
  cx2.putImageData(img, 0, 0);
  // text types in the inner well; the arrow is its full stop (no dots: removed at the user's request)
  let h = '';
  const txt = 'Every parent has said it.', n = clamp((t - 1.66)/(2.40 - 1.66)*txt.length, 0, txt.length), fs = r1*0.21;
  h += `<div class="a D" id="t2" style="font-size:${fs}px;font-weight:600;color:${DG};white-space:nowrap;line-height:1;left:0;top:${cyw - fs*0.55}px">${typed(txt, n, 2.40, t)}</div>`;
  $('o2').innerHTML = h + `<div class="dart" id="d2">${ARW}</div>`;
  const t2 = $('t2'); t2.textContent = 'you save.'; const wMax = t2.offsetWidth*1.5; t2.textContent = txt; const fit = Math.min(1, wMax/t2.offsetWidth); t2.style.fontSize = fs*fit + 'px'; const full = t2.offsetWidth; t2.innerHTML = typed(txt, n, 2.40, t);
  const aw = fs*1.25, gx = CX - (full + fs*0.35 + aw)/2; t2.style.left = gx + 'px';
  const tw = n > 0 ? t2.offsetWidth : 0, land = spring(dt, 'snappy');
  dart($('d2'), lerp(CX + 460, gx + tw + fs*0.35 + aw/2, land), lerp(-90, cyw, land), lerp(150, aw/0.75, land), lerp(112, 0, spring(dt - 0.04, 'default')));
}


// ================= shots 6-7 (6.22-10.61), measured from the reference =================
const SQ = [[104, 20, 78, 80, [157, 140, 44]], [609, 34, 53, 52, [233, 188, 153]], [296, 42, 56, 56, [235, 134, 82]], [454, 44, 38, 38, [198, 48, 66]], [509, 98, 49, 49, [229, 111, 58]], [214, 108, 46, 47, [52, 96, 89]], [695, 111, 27, 27, [44, 70, 86]], [52, 112, 36, 38, [206, 62, 82]], [388, 112, 34, 34, [159, 143, 52]], [600, 160, 46, 46, [233, 187, 153]], [143, 186, 47, 48, [182, 54, 58]], [34, 188, 50, 50, [35, 64, 80]], [513, 204, 49, 48, [179, 38, 52]], [632, 248, 36, 36, [236, 161, 83]], [194, 260, 36, 36, [230, 122, 74]], [307, 276, 47, 46, [136, 121, 34]], [54, 288, 48, 50, [203, 125, 51]], [434, 290, 30, 30, [231, 136, 96]], [573, 294, 35, 35, [56, 103, 95]], [695, 295, 41, 55, [53, 101, 94]], [384, 344, 26, 28, [212, 97, 113]], [146, 348, 66, 66, [201, 156, 122]], [478, 362, 48, 47, [156, 139, 41]], [602, 372, 54, 42, [237, 151, 60]], [304, 390, 46, 24, [237, 153, 63]]];   // reference squares at 10.44 s: [x, y, w, h, rgb] in 736-px reference space
const SQIMG = SQ.map((q, i) => (i % 3 === 0 || q[2] > 60) ? ['girl.jpg','fab1.jpg','table.jpg','fab2.jpg','together.jpg','fab3.jpg','phone.jpg','mum.jpg','night.jpg'][i % 9] : null);
const CUR = `<svg viewBox="0 0 24 24" width="44" height="44"><path d="M5 2.5v17.2l4.6-4.4 2.9 6.6 3-1.3-2.9-6.5h6.4z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const HAND = `<svg viewBox="0 0 24 24" width="48" height="48"><path d="M8.6 11V4.8a1.5 1.5 0 0 1 3 0V10m0-1.2V3.6a1.5 1.5 0 0 1 3 0v6m0-4.6a1.5 1.5 0 0 1 3 0v5.4m0-3.6a1.5 1.5 0 0 1 3 0v6.6c0 3.7-2.6 6.8-6.4 6.8h-1.6c-2.2 0-3.6-1-4.9-2.6L4 14.6a1.6 1.6 0 0 1 2.4-2.1l2.2 2.1" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const FAB = ['fab1.jpg','fab2.jpg','fab3.jpg'];
st.insertAdjacentHTML('beforeend', `
<div class="sh" id="s6"><div class="cam">
  <div class="a" id="bar6" style="background:#fff;border-radius:28px;box-shadow:0 0 0 1.5px #ececec,0 18px 44px rgba(20,40,25,.07);overflow:hidden">
    ${FAB.map((f,i)=>`<div class="a" id="sl${i}" style="width:136px;height:112px;border-radius:14px;overflow:hidden;background:#EEF1EE"><img src="${P}${f}" style="width:100%;height:100%;object-fit:cover"><i style="position:absolute;right:8px;top:8px;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(0,0,0,.15)"><svg viewBox="0 0 26 26" style="width:100%;height:100%;display:block"><path d="M9 9l8 8M17 9l-8 8" stroke="#555" stroke-width="2" stroke-linecap="round"/></svg></i></div>`).join('')}
    <div class="a" id="tx6" style="font-family:I;font-size:43px;color:#111;white-space:nowrap;line-height:1"></div>
    <div class="a" id="sb6" style="width:92px;height:92px;border-radius:50%;background:${G}"><div class="dart" id="d6" style="left:-14px;top:-14px">${ARW}</div></div>
  </div>
  <div class="a" id="drag6">${FAB.map((f,i)=>`<div class="a" style="left:${i*26}px;top:${i*30}px;width:150px;height:112px;border-radius:12px;overflow:hidden;box-shadow:0 10px 24px rgba(0,0,0,.18)"><img src="${P}${f}" style="width:100%;height:100%;object-fit:cover"></div>`).join('')}<div class="a" style="left:150px;top:118px">${HAND}</div></div>
  <div class="a" id="cur6">${CUR}</div>
</div></div>
<div class="sh" id="s7"><div class="cam" id="cam7">
  <svg class="a" id="ln7" width="${W}" height="${H}" style="left:0;top:0"></svg>
  ${SQ.map((q,i)=>`<div class="a sq7" id="q${i}" style="border-radius:6px;overflow:hidden">${SQIMG[i] ? `<img src="${P}${SQIMG[i]}" style="position:absolute;inset:-20%;width:140%;height:140%;object-fit:cover;filter:blur(${5*K}px) saturate(1.2)">` : ''}<div class="a gr7" style="inset:0"></div>${!SQIMG[i] && i%2 === 0 ? `<svg viewBox="0 0 24 24" style="position:absolute;left:31%;top:31%;width:38%;height:38%"><path d="M4 5h16v10H9l-5 4z" fill="rgba(255,255,255,.85)"/></svg>` : ''}</div>`).join('')}
  <div class="a" id="pill7" style="background:#fff;border-radius:16px;box-shadow:0 0 0 1.5px #ececec,0 12px 30px rgba(20,40,25,.08);font-family:I;font-size:57px;color:#111;white-space:nowrap;display:flex;align-items:center;gap:18px;padding:0 34px"></div>
  ${[0,1,2].map(i=>`<div class="a" id="fq${i}" style="border-radius:16px;filter:blur(18px)"></div>`).join('')}
</div></div>`);
// green palette for the field, by the reference square's lightness: deep, brand, light, pale, butter
const PAL = ['#0B4D1F','#1F7A3A',G,'#7CCB8E','#BFE6C7',BUT];
// each square: a green gradient whose light sweeps across it (a colour swipe), washed over a blurred photo where it has one
const sqGrad = (q, i, t) => { const a = sqCol(q), k = PAL.indexOf(a), b = PAL[(k + 2) % PAL.length], c = PAL[Math.max(0, k - 1)];
  const ang = 120 + (i*47 % 90), sw = ((t - 9.1)*0.55 + i*0.13) % 1.6 - 0.3, img = !!SQIMG[i];
  return { bg: `linear-gradient(${ang}deg, ${c} ${(sw - 0.6)*100}%, ${a} ${(sw - 0.1)*100}%, ${b} ${(sw + 0.4)*100}%, ${a} ${(sw + 0.9)*100}%)`, op: img ? 0.62 : 1 }; };
const sqCol = q => { const [r,g,b] = q[4], L = (r*0.3 + g*0.59 + b*0.11)/255; return L < 0.35 ? PAL[0] : L < 0.5 ? PAL[1] : L < 0.6 ? PAL[2] : L < 0.7 ? PAL[3] : (r > 220 && g > 180 ? PAL[5] : PAL[4]); };
const rnd = window.Motion.mulberry32(7), SQT = SQ.map(() => 9.11 + rnd()*0.1);
// each square links to its nearest neighbour (the reference draws thin grey links)
const LINKS = SQ.map((a, i) => { let best = -1, bd = 1e9; SQ.forEach((b, j) => { if (j === i) return; const d = Math.hypot(a[0]-b[0], a[1]-b[1]); if (d < bd) { bd = d; best = j; } }); return [i, best]; }).filter(([i, j]) => i < j || LINKS0(i, j));
function LINKS0() { return true; }
const LSCHED = (() => { const r = window.Motion.mulberry32(21), pool = LINKS.slice(); for (let k = pool.length - 1; k > 0; k--) { const m = Math.floor(r()*(k + 1)); [pool[k], pool[m]] = [pool[m], pool[k]]; }
  return [...Array(20)].map((_, k) => [...pool[k % pool.length], 9.3 + k*0.068]); })();   // ~5 links alive at a time, new pairs every 0.07 s
function shot6(t) {
  $('s6').style.display = 'block';
  // bar: 443 x 62 ref, centred; rises 241 -> 196 (tau 0.25); grows up to hold the images at 7.56; leaves upward into the cut
  const top0 = 196 + 45*Math.exp(-(t - 6.222)/0.25), bot = top0 + 62 - 4*ex(t, 7.0, 0.3), exit = -14*ei(t, 9.09, 0.08) - 2*ex(t, 8.8, 0.2);
  const grow = spring(t - 7.53, 'snappy'), topR = bot - 62 - 72*grow;
  const bw = 443*K, bx = CX - bw/2, by = (topR + exit)*K, bh = (bot - topR)*K;
  Object.assign($('bar6').style, {left:bx+'px', top:by+'px', width:bw+'px', height:bh+'px'});
  // text types on the reference's rate, 6.28 -> 7.10 (our line is shorter)
  const msg = 'Yes ma, your order will reach you today.', n = clamp((t - 6.28)/(7.10 - 6.28)*msg.length, 0, msg.length);
  const tx = $('tx6'); tx.innerHTML = ctypedRaw(msg, n, 7.10, t); Object.assign(tx.style, {left:'46px', top:(bh - 62*K/2 - 22)+'px'});
  const sb = $('sb6'); Object.assign(sb.style, {left:(bw - 92 - 36)+'px', top:(bh - 62*K/2 - 46)+'px'});
  // press at 8.56: the button flips colour on alternate frames to 8.83, and the arrowhead fires out to the customer
  const fl = t >= 8.58 && t < 8.86 ? Math.floor((t - 8.58)/0.056) % 2 : 0;
  sb.style.background = fl ? DG : G; sb.style.transform = `scale(${1 - 0.08*(t >= 8.56 && t < 8.66 ? 1 : 0)})`;
  const fire = Math.max(0, t - 8.62), d6 = $('d6');
  d6.style.transform = `translate(${fire*fire*5200}px,${-fire*fire*900}px) scale(${0.5*(1 + fire*2)})`; d6.style.opacity = 1; const p6 = d6.querySelector('path'); p6.style.fill = '#fff'; p6.style.stroke = '#fff';
  // slots: grey placeholders at 7.61, photos land 7.89 / 7.95 / 8.0
  FAB.forEach((f, i) => { const sl = $('sl'+i), on = spring(t - (7.6 + i*0.03), 'snappy'), ph = spring(t - (7.87 + i*0.06), 'snappy');
    Object.assign(sl.style, {left:(46 + i*(136 + 12))+'px', top:'26px', transform:`scale(${on})`}); sl.firstChild.style.opacity = ph; sl.firstChild.style.transform = `scale(${1.2 - 0.2*ph})`; });
  // the hand drags the three photos in from the top left (7.11 -> 7.50), then drops them (7.56)
  const dr = $('drag6'), dg = spring(t - 7.08, 'default'), drop = spring(t - 7.55, 'snappy');
  const dx0 = lerp(-260, 93*K - 30, dg), dy0 = lerp(-300, 117*K - 160, dg);
  Object.assign(dr.style, {left:lerp(dx0, bx + 46, drop)+'px', top:lerp(dy0, by + 26, drop)+'px', transform:`scale(${1 - 0.2*drop})`, transformOrigin:'0 0', opacity: t > 7.08 && t < 7.64 ? 1 : 0});
  // pointer: appears 8.17 mid-bar, travels to send by 8.50, presses at 8.56
  const cu = $('cur6'), mv = spring(t - 8.15, 'default');
  Object.assign(cu.style, {left:lerp(bx + 420, bx + bw - 92, mv)+'px', top:lerp(by + bh - 70, by + bh - 62*K/2 - 6, mv)+'px', opacity: t > 8.15 ? 1 : 0, transform:`scale(${t >= 8.56 && t < 8.66 ? 0.88 : 1})`});
}
function shot7(t) {
  $('s7').style.display = 'block';
  const z = 1 + 0.035*ex(t, 9.11, 1.2), dxc = -14*ex(t, 9.2, 1.0);
  $('cam7').style.transform = `translate(${dxc}px,0) scale(${z})`; pre($('cam7'), 1, 0, (20*(1 - ex(t, 9.11, 0.08)) + 10*(1 - ex(t, 9.11, 0.25)))*K);
  SQ.forEach((q, i) => { const e = $('q'+i), s = spring(t - SQT[i], 'snappy');
    Object.assign(e.style, {left:q[0]*K+'px', top:q[1]*K+'px', width:q[2]*K+'px', height:q[3]*K+'px', transform:`scale(${s})`});
    const gd = sqGrad(q, i, t), gl = e.querySelector('.gr7'); gl.style.background = gd.bg; gl.style.opacity = gd.op; });
  // links draw 9.56 -> 10.0
  let L = '';
  LSCHED.forEach(([i, j, ts]) => { const a = SQ[i], b = SQ[j], p = spring(t - ts, 'snappy'), q = spring(t - ts - 0.5, 'snappy'); if (t < ts || q > 0.995) return;
    const x1 = (a[0]+a[2]/2)*K, y1 = (a[1]+a[3]/2)*K, x2 = (b[0]+b[2]/2)*K, y2 = (b[1]+b[3]/2)*K;
    L += `<line x1="${lerp(x1,x2,q)}" y1="${lerp(y1,y2,q)}" x2="${lerp(x1,x2,p)}" y2="${lerp(y1,y2,p)}" stroke="#9AA39C" stroke-width="2.4"/>`; });
  $('ln7').innerHTML = L;
  // the composer collapses into the pill, which types "Answering" (9.22 -> 9.44)
  const pw = 400, ph = 124, pl = $('pill7'), ps = spring(t - 9.11, 'snappy'), word = 'Every evening', nn = clamp((t - 9.2)/(9.55 - 9.2)*word.length, 0, word.length);
  const spin = spokes(t, 34, '#9a9a9a'), sh = shim(t, 9.26, 215*K, 168*K, 45*K, '#1c1c1c', '#c4c4c4');
  pl.innerHTML = spin + `<span>${word}</span>`; pl.style.width = 'auto'; const pwf = pl.offsetWidth; pl.innerHTML = spin + `<span style="${sh}">${word.slice(0, Math.floor(nn))}</span>`;
  Object.assign(pl.style, {left:CX - lerp(1156, pwf, ps)/2 + 'px', top:CY - ph/2 + 'px', width:lerp(1156, pwf, ps)+'px', height:lerp(162, ph, ps)+'px', padding:'0 34px', boxSizing:'border-box'});
  // big blurred foreground squares sweep past (9.2 -> 9.65)
  [[ -0.1, 0.18, 300, `linear-gradient(135deg, ${BUT}, ${G})`, 1], [0.82, 0.8, 360, `linear-gradient(135deg, ${G}, #0B4D1F)`, -1], [0.3, -0.2, 240, `linear-gradient(135deg, #7CCB8E, #1F7A3A)`, 1]].forEach(([fx, fy, sz, c, dir], i) => {
    const e = $('fq'+i), p = clamp((t - 9.18 - i*0.04)/0.5, 0, 1);
    Object.assign(e.style, {left:(fx*W + dir*p*420)+'px', top:(fy*H + p*260)+'px', width:sz+'px', height:sz+'px', background:c, opacity:(p > 0 && p < 1 ? Math.sin(p*Math.PI) : 0)*0.9}); });
}

// ================= shots 8-10 (10.61-15.94), measured from the reference =================
const HERQ = 15;   // the square that is her chat (ref [307,276,47,46], left of centre, low)
// where the evening's money goes: everyone's request gets answered and paid; Tolu's row stays empty
const ROWS = [['Transport', PAL[2], ['Please','Bus fare','Sent ✓','Thanks']], ['Aunty Ngozi', PAL[3], ['Help me','Small','Sent ✓','God bless']],
              ['Collector', BUT, ['Friday','I will bring it','Next week','Sorry']], ['Tolu', '#F2B33D', null]];
st.insertAdjacentHTML('beforeend', `
<div class="sh" id="s8" style="background:#0A2414"><div class="cam" id="cam8">
  ${SQ.map((q,i)=>`<div class="a" id="e${i}" style="border-radius:6px;overflow:hidden">${i===HERQ?`<img src="${P}girl.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 42%">`:''}</div>`).join('')}
</div></div>
<div class="sh" id="s9"><div class="cam" id="cam9">
  <div class="a" id="ph9" style="overflow:hidden;border-radius:4px"><img src="${P}night.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 30%"></div>
  <div class="a" id="pn9" style="background:#0B2616;border-radius:4px;overflow:hidden;transform-origin:0 50%"><div class="a" style="left:0;top:0;right:0;height:${58*K}px;background:#143A22"></div>
    <div class="a" style="left:0;top:0;right:0;height:${54*K}px;background:#123522"></div>
    <div class="a" id="nb9" style="display:none;inset:0;z-index:3;background:#FBF7EC repeating-linear-gradient(180deg,transparent 0,transparent ${33*K - 1.5}px,#D8E3EC ${33*K - 1.5}px,#D8E3EC ${33*K}px);background-position:0 ${43*K}px">
      <div class="a" style="left:${46*K}px;top:0;bottom:0;width:${1.4*K}px;background:#E8B4AE"></div>
      <div class="a" id="nh9" style="left:${58*K}px;top:${12*K}px;font-family:CV;font-size:${27*K}px;color:#1d2a44;white-space:nowrap;line-height:1"></div>
      ${[0,1,2,3,4,5].map(i => `<div class="a" id="nd${i}" style="left:${12*K}px;top:${(58 + i*33)*K}px;font-family:CV;font-size:${17*K}px;color:#4b5670;white-space:nowrap;line-height:1"></div>
        <div class="a" id="na${i}" style="left:${58*K}px;top:${(55 + i*33)*K}px;font-family:CV;font-size:${22*K}px;color:#1d2a44;white-space:nowrap;line-height:1"></div>
        <div class="a" id="ns${i}" style="left:${54*K}px;top:${(67 + i*33)*K}px;width:${64*K}px;height:${2.2*K}px;background:#1d2a44;transform-origin:0 50%;border-radius:2px"></div>
        <div class="a" id="nr${i}" style="left:${132*K}px;top:${(55 + i*33)*K}px;font-family:CV;font-size:${21*K}px;color:#9a3b2f;white-space:nowrap;line-height:1"></div>`).join('')}
      <div class="a" id="nt9" style="left:${58*K}px;top:${(55 + 6*33 + 6)*K}px;font-family:CV;font-size:${25*K}px;color:#1d2a44;white-space:nowrap;line-height:1"></div>
    </div>
    <div class="a" id="hd9" style="left:${30*K}px;top:${13*K}px;font-family:GSF;font-weight:400;font-size:${34*K}px;color:#fff;white-space:nowrap;line-height:1.1"></div>
    ${ROWS.map((r,i)=>`<div class="a" id="ri${i}" style="left:${30*K}px;top:${(80+i*52)*K}px;width:${22*K}px;height:${22*K}px;border-radius:${4*K}px;background:${r[1]}"></div>
      <div class="a" id="rl${i}" style="left:${62*K}px;top:${(75+i*52)*K}px;font-family:I;font-size:${13*K}px;color:#fff;white-space:nowrap"></div>
      ${[0,1,2,3].map(j=>`<div class="a" id="rp${i}_${j}" style="left:${(62+j*64)*K}px;top:${(96+i*52)*K}px;width:${56*K}px;height:${12*K}px;border-radius:${6*K}px;font-family:I;font-size:${6.2*K}px;line-height:${12*K}px;text-align:center;white-space:nowrap;color:#fff"></div>`).join('')}`).join('')}
  </div>
  <div class="a" id="nbk9" style="left:0;top:0;width:0;height:0"></div>
  <div class="a" id="bt9" style="border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center"><div class="dart" id="d9" style="position:relative">${ARW}</div></div>
</div></div>
<div class="sh" id="s10"><div class="cam" id="cam10">
  <div class="a" id="bar10" style="background:#fff;border-radius:20px;box-shadow:0 0 0 1.5px #e9ece9,0 14px 36px rgba(20,40,25,.07)">
    <div class="a" style="left:${13*K}px;top:50%;margin-top:-16px;font-family:I;font-size:34px;color:#9aa39c;line-height:32px">+</div>
    <div class="a" id="tx10" style="left:${30*K}px;top:50%;margin-top:-17px;font-family:I;font-size:44px;color:#111;white-space:nowrap;line-height:34px"></div>
    <svg class="a" viewBox="0 0 24 24" style="right:${50*K}px;top:50%;margin-top:-15px;width:30px;height:30px"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="#9aa39c" stroke-width="1.8"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="#9aa39c" stroke-width="1.8" stroke-linecap="round"/></svg>
    <div class="a" id="sb10" style="right:${10*K}px;top:50%;width:${26*K}px;height:${26*K}px;margin-top:${-13*K}px;border-radius:${7*K}px;background:${DG};display:flex;align-items:center;justify-content:center"><div class="dart" id="d10" style="position:relative">${ARW}</div></div>
  </div>
  <div class="a" id="ch10" style="display:flex;gap:${8*K}px;font-family:I;font-size:${7.2*K}px;color:#8a938c;white-space:nowrap">${['My balance','This month','My savings goal'].map(c=>`<span style="padding:${3*K}px ${7*K}px;border-radius:${8*K}px;background:#F1F4F1">${c}</span>`).join('')}</div>
  <div class="a" id="cur10">${CUR}</div>
</div></div>`);
function shot8(t) {
  // hard flip to the dark ground: every chat drains to a dim green; hers stays lit and grows (her photo inside)
  $('s8').style.display = 'block';
  const z = 1 + 0.05*ex(t, 10.61, 0.9);
  $('cam8').style.transform = `scale(${(1 + 0.15*ex(t, 10.64, 0.3))/1.15})`;
  SQ.forEach((q, i) => { const e = $('e'+i), her = i === HERQ, g = her ? spring(t - 10.68, 'default') : 0, sz = (her ? 1 + 4.2*g : 1);
    const cx = lerp((q[0] + q[2]/2)*K, CX, g), cy = lerp((q[1] + q[3]/2)*K, CY, g), w = q[2]*K*sz, h = q[3]*K*sz, dim = clamp((t - 10.61)/0.12, 0, 1);
    Object.assign(e.style, {left:cx - w/2 + 'px', top:cy - h/2 + 'px', width:w+'px', height:h+'px', background: her ? '#F2B33D' : lerp(0,1,dim) > 0.5 ? '#2A4D35' : sqCol(q),
      opacity: her ? 1 : 1 - 0.25*dim, borderRadius: (her ? 6 + 18*g : 6)+'px', boxShadow: her ? `0 0 0 ${8*g}px #F2B33D, 0 30px 60px rgba(0,0,0,.35)` : 'none', zIndex: her ? 2 : 1}); if (!her) e.innerHTML = i%2 ? '' : `<svg viewBox="0 0 24 24" style="width:38%;height:38%;margin:31%"><path d="M4 5h16v10H9l-5 4z" fill="rgba(255,255,255,.35)"/></svg>`; });
}
function shot9(t) {
  $('s9').style.display = 'block';
  const dt = t - 11.5;
  // camera: slow creep; push-in 12.2 (tau .15); rise and drift right 13.0 -> 13.7; dive to the button 13.9
  const cr = ex(t, 11.5, 0.6), push = gl(t, 12.31, 0.06, 0.2, 0.5), rise = gl(t, 12.85, 0.1, 0.3, 0.4), dive = gl(t, 13.67, 0.12, 0.3, 0.4);
  const z = 1 + 0.05*cr + 0.22*push + 0.2*rise + 0.15*dive;
  const tx = (-10*cr - 212*push - 114*rise - 51*dive)*K, ty = (-4*cr - 55*push - 42*rise - 140*dive)*K;
  $('cam9').style.transform = `translate(${tx}px,${ty}px) scale(${z})`; $('cam9').style.transformOrigin = '0 0';
  $('ph9').style.filter = `blur(${10*rise}px)`;
  Object.assign($('ph9').style, {left:49*K+'px', top:48*K+'px', width:310*K+'px', height:322*K+'px'});
  $('ph9').firstChild.style.transform = `scale(${1.08 - 0.06*ex(t, 11.5, 2)})`;
  const tilt = mv(t, 12.31, 0.08) - 0.6*mv(t, 13.67, 0.2);
  Object.assign($('pn9').style, {left:370*K+'px', top:46*K+'px', width:330*K+'px', height:330*K+'px', transform:`skewY(${-6*tilt}deg) scaleX(${1 - 0.08*tilt})`});
  const hd = 'Chats', nh = clamp((t - 11.52)/(12.2 - 11.52)*hd.length, 0, hd.length);
  $('hd9').innerHTML = typed(hd, Math.max(1, nh), 12.2, t);
  ROWS.forEach((r, i) => {
    const ti = 11.56 + i*0.1, on = spring(t - ti, 'snappy');
    $('ri'+i).style.transform = `scale(${on})`;
    const lab = r[0], nl = clamp((t - (12.0 + i*0.35))/0.3*lab.length, 0, lab.length); $('rl'+i).innerHTML = lab.slice(0, Math.floor(nl));
    [0,1,2,3].forEach(j => { const p = $(`rp${i}_${j}`), pt = 11.62 + i*0.1 + j*0.05, ps = spring(t - pt, 'snappy');
      if (r[2]) { const fill = t > 12.4 + i*0.35 + j*0.06; Object.assign(p.style, {background: fill ? r[1] : 'transparent', boxShadow:`inset 0 0 0 ${1.2*K}px ${r[1]}`, color: i < 2 ? '#0B2616' : '#3a3200', transform:`scale(${ps})`}); p.innerHTML = fill ? r[2][j] : ''; }
      else Object.assign(p.style, {background:'transparent', boxShadow:`inset 0 0 0 ${1.2*K}px rgba(242,179,61,.55)`, transform:`scale(${ps})`}); });
  });
  // her row stays empty; the white key pops on it (13.94), turns PayWella green, the arrowhead turns from up to right (14.06 -> 14.28)
  const bp = spring(t - 13.92, 'snappy'), col = spring(t - 14.02, 'snappy'), sz = lerp(50, 38, spring(t - 14.2, 'default'))*K*bp;
  const bx = (370 + 102)*K, by = (46 + 96 + 3*52 + 6)*K;
  const bt = $('bt9'); Object.assign(bt.style, {left:bx - sz/2 + 'px', top:by - sz/2 + 'px', width:sz+'px', height:sz+'px', borderRadius:sz*0.26+'px', background: G, opacity: t >= 13.92 ? 1 : 0});
  const d9 = $('d9'), rot = -90 + 45*spring(t - 14.12, 'snappy') + 45*spring(t - 14.22, 'snappy');
  d9.style.transform = `scale(${sz/120*0.55})`; d9.firstChild.style.transform = `rotate(${rot}deg)`; d9.style.opacity = t >= 13.92 ? 1 : 0;
  const pth = d9.querySelector('path'); pth.style.fill = '#fff'; pth.style.stroke = '#fff';
  bt9.style.opacity = 0;
  // her notebook: a line written per evening; then, one by one, the money goes (struck through, the reason written beside it)
  const NB = [['Mon', null], ['Tue', 'transport'], ['Wed', null], ['Thu', 'Aunty Ngozi'], ['Fri', 'collector: "Friday"'], ['Sat', 'light bill']];
  const hq = "Tolu's school fees"; $('nh9').textContent = hq.slice(0, Math.floor(clamp((t - 11.52)/0.5*hq.length, 0, hq.length)));
  let k = 0;
  NB.forEach(([d, why], i) => { const tw = 11.7 + i*0.12, a = '₦1,000';
    $('nd'+i).textContent = t > tw ? d : ''; $('na'+i).textContent = a.slice(0, Math.floor(clamp((t - tw)/0.12*a.length, 0, a.length)));
    if (why) { const ts = 12.35 + k*0.3; k++; const p = clamp((t - ts)/0.1, 0, 1);
      $('ns'+i).style.transform = `scaleX(${p})`; $('ns'+i).style.opacity = p > 0 ? 1 : 0;
      $('nr'+i).textContent = why.slice(0, Math.floor(clamp((t - ts - 0.08)/0.22*why.length, 0, why.length))); }
    else { $('ns'+i).style.opacity = 0; $('nr'+i).textContent = ''; } });
  const tq = 'Total: ?'; $('nt9').textContent = tq.slice(0, Math.floor(clamp((t - 13.6)/0.25*tq.length, 0, tq.length)));
}
$('cam10').insertAdjacentHTML('beforeend', `<div class="a" id="ans10" style="inset:0;display:none">
  <div class="a" id="sq10" style="background:#DDF3E2;border-radius:24px 24px 6px 24px;padding:18px 28px;font-family:I;font-size:40px;color:#0d2a17;white-space:nowrap;transform-origin:100% 100%">${'PayWella, how much have I saved?'}</div>
  <div class="a" id="rr10" style="display:flex;align-items:center;gap:18px;transform-origin:0 50%">
    <div style="width:64px;height:64px;border-radius:50%;background:${G};display:flex;align-items:center;justify-content:center;flex:none"><div class="dart" style="position:relative;transform:scale(.36)">${ARW.replace('<path', '<path fill="#fff" stroke="#fff"')}</div></div>
    <div style="background:#fff;border-radius:24px 24px 24px 6px;box-shadow:0 0 0 1.5px #e6eae6,0 12px 30px rgba(20,40,25,.07);padding:18px 28px;font-family:I;font-size:40px;color:#111;white-space:nowrap" id="rt10"></div></div>
</div>`);
// PayWella's answer to her question (inserted after the send): her line becomes a sent bubble, PayWella replies
const X = {}, ANS = 2.4, ANSQ = 'PayWella, how much have I saved?', ANSR = "You've saved every evening this month. Tap to see it all.";
function answer10(u) {
  const a = $('ans10'); a.style.display = u >= 0 ? 'block' : 'none'; if (u < 0) return;
  const bw = 441*K, bx = CX - bw/2, by = 206*K - 51*K/2;
  // sent bubble: lifts out of the composer to the right, settles above it
  const up = gl(u, 0.12, 0.06, 0.3, 0.4), sq = $('sq10');
  Object.assign(sq.style, {right:(W - bx - bw) + 'px', top:lerp(by, by - 118*K, up) + 'px', transform:`scale(${lerp(0.94, 1, up)})`, opacity: clamp(u/0.05, 0, 1)});
  // reply: pops from its avatar on the left, then types
  const rp = spring(u - 0.42, 'default'), rr = $('rr10'), n = clamp((u - 0.55)/0.75*ANSR.length, 0, ANSR.length);
  Object.assign(rr.style, {left:bx + 'px', top:(by - 60*K) + 'px', transform:`scale(${rp})`});
  $('rt10').innerHTML = ctypedRaw(ANSR, Math.max(1, n), 1.3, u);
}
st.insertAdjacentHTML('beforeend', `<div class="sh" id="s9b"><div class="cam" id="cam9b"><div class="dart" id="d9b">${ARW}</div>
  <div class="a D" id="n9b" style="font-size:170px;font-weight:600;color:${DG};letter-spacing:-.035em;white-space:nowrap;line-height:1"></div>
  <div class="a" id="l9b" style="font-family:I;font-size:56px;color:#3a403b;white-space:nowrap;line-height:1"></div></div></div>`);
function shotPW(u) {
  $('s9b').style.display = 'block';
  const nm = 'PayWella', ln = 'Your savings, inside WhatsApp.', n9 = $('n9b'), l9 = $('l9b');
  n9.textContent = nm; const nw = n9.offsetWidth; l9.textContent = ln; const lw = l9.offsetWidth;
  const nn = stepChars(u, [...nm].map((_, k) => 0.18 + k*0.055)), nl = clamp((u - 0.75)/0.7*ln.length, 0, ln.length);
  n9.innerHTML = typed(nm, nn, 0.18 + 7*0.055, u) || ''; l9.innerHTML = nl > 0 ? ctyped(ln, nl, 1.45, u) : '';
  const mw = 150, gap = 40, gx = CX - (mw + gap + nw)/2, y1 = CY - 70, land = spring(u, 'snappy');
  dart($('d9b'), lerp(CX + 700, gx + mw/2, land), lerp(-120, y1 + 4, land), lerp(190, mw, land), lerp(112, 0, spring(u - 0.04, 'default')));
  Object.assign(n9.style, {left:gx + mw + gap + 'px', top:y1 - 85 + 'px'}); Object.assign(l9.style, {left:CX - lw/2 + 'px', top:CY + 70 + 'px'});
  $('cam9b').style.transform = ''; pre($('cam9b'), 1 + 0.045*eo(u, 0, 0.35, 1.6, 0.6), -14*K*eo(u, 0, 0.4, 1.6, 0.5), -6*K*eo(u, 0.2, 0.4, 1.6, 0.5));
}
function shot10(t, ansU = -1) {
  $('s10').style.display = 'block';
  // bar 441 x 51 ref, centred at y 206; slides right 14.5 -> 15.0 (tau .12) then holds; rises 15.72 -> 15.94 (ease-in)
  const sx = (-22 + 22*eo(t, 14.5, 0.1, 0.35, 0.45) + 1.5*ex(t, 14.8, 0.6))*K, sy = (-36*ei(t, 15.94, 0.07))*K;
  $('cam10').style.transform = `translate(${sx}px,${sy}px) scale(${1 + 0.015*ex(t, 14.5, 1.2)})`;
  const bw = 441*K, bh = 51*K, bx = CX - bw/2, by = 206*K - bh/2;
  Object.assign($('bar10').style, {left:bx+'px', top:by+'px', width:bw+'px', height:bh+'px'});
  Object.assign($('ch10').style, {left:bx + 14*K + 'px', top:by + bh + 9*K + 'px'});
  const q = 'PayWella, how much have I saved?', n = clamp((t - 14.53)/(15.3 - 14.53)*q.length, 0, q.length);
  $('tx10').innerHTML = ansU >= 0 ? '' : ctypedRaw(q, n, 15.3, t); answer10(ansU);
  if (ansU >= 0) pre($('cam10'), 1 + 0.03*eo(ansU, 0, 0.3, 1.2, 0.5), 0, 40*K*eo(ansU, 0.1, 0.15, 0.6, 0.4));
  // pointer from the lower right (15.06) to send (15.39); press 15.5; send flips green on alternate frames to 15.83
  const mv = spring(t - 15.0, 'default'), sbx = bx + bw - 10*K - 13*K, sby = by + bh/2;
  Object.assign($('cur10').style, {left:lerp(W*0.92, sbx - 4, mv)+'px', top:lerp(H*0.72, sby + 4, mv)+'px', opacity: t > 15.0 && (ansU < 0 || ansU < 0.3) ? 1 : 0, transform:`scale(${t >= 15.5 && t < 15.6 ? 0.88 : 1})`});
  const fl = ansU < 0 && t >= 15.5 && t < 15.86 ? 1 - Math.floor((t - 15.5)/0.11) % 2 : 0;
  $('sb10').style.background = fl ? G : DG; $('sb10').style.transform = `scale(${t >= 15.5 && t < 15.6 ? 0.9 : 1})`;
  const d = $('d10'); d.style.transform = `scale(${26*K/120*0.6})`; d.firstChild.style.transform = 'rotate(-90deg)';
  const p = d.querySelector('path'); p.style.fill = '#fff'; p.style.stroke = '#fff';
}

// ================= shots 11-15 (15.94-24.0), measured from the reference =================
const GLY = ['M7 3h10v18l-2.5-1.6L12 21l-2.5-1.6L7 21zM9.5 8h5M9.5 12h5', 'M4 9h13l-3-3M20 15H7l3 3', 'M4 9h16l-2 11H6zM8 9l4-5 4 5', 'M5 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2', 'M12 4a8 8 0 1 0 .01 0zM12 8a4 4 0 1 0 .01 0z', 'M4 7h15v12H4zM4 7l2-3h11M15 13h2', 'M9 10a3 3 0 1 0 .01 0M16 11a2.4 2.4 0 1 0 .01 0M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5M14 15.4c.6-.3 1.3-.4 2-.4 2.2 0 3.8 1.4 4.4 4', 'M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z'];
const ICN = [['Receipt', G], ['Transfer', '#1F7A3A'], ['Market', BUT], ['School', '#7CCB8E'], ['Savings', DG], ['Wallet', '#E9EEEA'], ['Family', G], ['Goal', '#0B4D1F']];
const icon = (i, sz) => { const [lab, c] = ICN[i], dark = c === BUT || c === '#E9EEEA' || c === '#7CCB8E'; return `<div style="width:${sz}px;height:${sz}px;border-radius:${sz*0.24}px;background:${c};display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:58%;height:58%"><path d="${GLY[i]}" fill="none" stroke="${dark ? DG : '#fff'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`; };
const LOG = ['fab1.jpg','girl.jpg','fab2.jpg','table.jpg','fab3.jpg','together.jpg','phone.jpg','fab1.jpg','fab2.jpg','girl.jpg','table.jpg','fab3.jpg','together.jpg','fab1.jpg','phone.jpg','fab2.jpg','girl.jpg','table.jpg','fab3.jpg','fab1.jpg','together.jpg','fab2.jpg'];
const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONO = `'DejaVu Sans Mono',ui-monospace,monospace`;
const DOTC = [BUT, G, '#1F7A3A', BUT, '#0B4D1F', '#7CCB8E', G];
st.insertAdjacentHTML('beforeend', `
<div class="sh" id="s11"><div class="cam" id="cam11">
  <div class="a" id="pg11" style="background:#fff;border-radius:${8*K}px;box-shadow:0 0 0 1.5px #ececec,0 30px 80px rgba(20,40,25,.08);overflow:hidden">
    <div class="a" style="left:${16*K}px;top:${10*K}px;font-family:GSF;font-weight:600;font-size:${11*K}px;color:#111">PayWella</div>
    <div class="a" style="right:${16*K}px;top:${13*K}px;font-family:I;font-size:${5.5*K}px;color:#555;display:flex;gap:${12*K}px"><span>Savings</span><span>History</span><span>Help</span></div>
    <div class="a" id="bk11" style="background:${G};overflow:hidden"><div class="dart" id="d11">${ARW}</div><div class="a" id="tx11" style="left:${9*K}px;bottom:${8*K}px;font-family:GSF;font-weight:600;font-size:${28*K}px;line-height:.95;color:#fff;letter-spacing:-.02em"></div></div>
    <div class="a" id="hr11" style="overflow:hidden"><img src="${P}together.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"></div>
    ${['girl.jpg','table.jpg','fab2.jpg','phone.jpg'].map((f,i)=>`<div class="a" id="gr11_${i}" style="overflow:hidden"><img src="${P}${f}" style="width:100%;height:100%;object-fit:cover;object-position:50% 35%"></div>`).join('')}
  </div>
  ${ICN.map((c,i)=>`<div class="a" id="ic11_${i}" style="text-align:center">${icon(i, 39*K)}<div style="font-family:I;font-size:${5*K}px;color:#444;margin-top:${4*K}px">${c[0]}</div></div>`).join('')}
</div></div>
<div class="sh" id="s12"><div class="a" id="wash12" style="right:0;top:0;width:${W*0.72}px;height:${H}px;z-index:5;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.96) 25%,#fff)"></div>
  <div class="a D" id="cap12" style="right:${44*K}px;top:${(207 - 16)*K}px;z-index:6;font-size:${30*K}px;font-weight:600;color:#111;letter-spacing:-.03em;white-space:nowrap;line-height:1"></div><div class="cam" id="cam12">
  ${LOG.map((f,i)=>`<div class="a" id="lg${i}" style="left:0;top:0;width:${W}px;height:${49*K}px">
    <div class="a ch" style="left:${312*K}px;top:${7*K}px;padding:${5*K}px ${7*K}px;border-radius:${3*K}px;background:#EEF2EF;font-family:I;font-size:${11*K}px;color:#333;white-space:nowrap">Daily save · ${DAYS[i % 6]}</div>
    <div class="a" style="left:${(598 + (i*37 % 50))*K}px;top:${-2*K}px;width:${46*K}px;height:${34*K}px;overflow:hidden"><img src="${P}${f}" style="width:100%;height:100%;object-fit:cover"></div></div>`).join('')}
  ${[...Array(11)].map((_, k) => `<div class="a" id="ls${k}" style="left:0;top:${(207 + (k - 5)*49 - 16 + 10)*K}px;font-family:${MONO};font-size:${22*K}px;line-height:1;white-space:nowrap"><span style="position:absolute;left:${141*K}px">₦</span><span style="position:absolute;left:${185*K}px">${k <= 5 ? 'Saving' : 'Saved'}</span></div>`).join('')}
</div></div>
<div class="sh" id="s13"><div class="cam" id="cam13">
  ${DOTC.map((c,r)=>[...Array(13)].map((_,j)=>`<i class="a dt13" id="dt${r}_${j}" style="width:${52*K}px;height:${52*K}px;border-radius:50%;background:${c}"></i>`).join('')).join('')}
  <div class="a" id="pl13" style="background:#fff;border-radius:${14*K}px;box-shadow:0 12px 40px rgba(20,40,25,.12);display:flex;align-items:center;justify-content:center;gap:${10*K}px;font-family:I;font-size:${23.5*K}px;color:#111;white-space:nowrap;padding:0 ${22*K}px"></div>
</div></div>
<div class="sh" id="s14" style="background:#111"><div class="cam" id="cam14">
  <div class="a" style="inset:0;overflow:hidden"><img id="im14" src="${P}school.jpg" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 32%;filter:brightness(.85)"></div>
  <div class="a" id="sk14" style="border-radius:999px;filter:blur(${10*K}px)"></div>
  <div class="a" id="tx14" style="font-family:GSF;font-weight:500;font-size:${26.5*K}px;color:#fff;white-space:nowrap;letter-spacing:-.01em"></div>
</div></div>
<div class="sh" id="s15"><div class="a D" id="cap15" style="left:0;top:${78*K}px;z-index:6;font-size:${30*K}px;font-weight:600;color:#111;letter-spacing:-.03em;white-space:nowrap;line-height:1"></div><div class="cam" id="cam15">
  <div class="a" id="gl15" style="border-radius:${24*K}px;filter:blur(${16*K}px)"></div>
  <div class="a" id="bar15" style="background:#fff;border-radius:${10*K}px;box-shadow:0 0 0 1.5px #e9ece9,0 14px 36px rgba(20,40,25,.07)">
    <div class="a" style="left:${13*K}px;top:50%;margin-top:${-8*K}px;font-family:I;font-size:${13*K}px;color:#9aa39c;line-height:${16*K}px">+</div>
    <div class="a" id="tx15" style="left:${30*K}px;top:50%;margin-top:${-8*K}px;font-family:I;font-size:${15*K}px;color:#111;white-space:nowrap;line-height:${16*K}px"></div>
    <svg class="a" viewBox="0 0 24 24" style="right:${50*K}px;top:50%;margin-top:${-6*K}px;width:${12*K}px;height:${12*K}px"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="#9aa39c" stroke-width="1.8"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="#9aa39c" stroke-width="1.8" stroke-linecap="round"/></svg>
    <div class="a" id="sb15" style="right:${10*K}px;top:50%;width:${30*K}px;height:${30*K}px;margin-top:${-15*K}px;border-radius:${7*K}px;background:${DG};display:flex;align-items:center;justify-content:center"><div class="dart" id="d15" style="position:relative">${ARW}</div></div>
  </div>
  <div class="a" id="pin15" style="display:flex;align-items:center;gap:${6*K}px;font-family:I;font-size:${8.5*K}px;color:#2d3a31;white-space:nowrap"></div>
</div></div>`);
function shot11(t) {
  $('s11').style.display = 'block';
  $('cam11').style.transform = `translate(${-6*ex(t,15.94,1.2)*K}px,${-4*ex(t,16.9,1)*K}px) scale(${1 + 0.02*ex(t,15.94,1.5) + 0.03*ex(t,16.9,0.9)})`; pre($('cam11'), 1, 0, 17*K*ei(t, 17.89, 0.2));
  // icons pop in a row (16.0 -> 16.4, centre out), spread to 76-px pitch; at 16.83 the page grows behind and they drop into its foot
  const pg = spring(t - 16.68, 'default'), sett = spring(t - 16.73, 'default');
  ICN.forEach((c, i) => { const e = $('ic11_'+i), d = Math.abs(i - 3.5), on = spring(t - (16.0 + d*0.06), 'snappy'), spread = ex(t, 16.1, 0.12);
    const x0 = CX + (i - 3.5)*lerp(45, 76, spread)*K, y0 = 188*K, x1 = (165 + i*57)*K, y1 = 340*K, sc = lerp(1, 28/39, sett);
    Object.assign(e.style, {left:lerp(x0 - 19.5*K, x1 - 14*K, sett)+'px', top:lerp(y0, y1, sett)+'px', width:39*K+'px', transform:`scale(${on*sc})`, transformOrigin:'0 0', zIndex:3}); });
  const L = lerp(101, 138, pg), R = lerp(634, 597, pg), T = lerp(4, 45, pg), B = lerp(413, 397, pg);
  Object.assign($('pg11').style, {left:L*K+'px', top:T*K+'px', width:(R-L)*K+'px', height:(B-T)*K+'px', opacity: t >= 16.68 ? 1 : 0});
  // the green block pops in the middle (16.92) and flies to its corner; hero and grid land 17.0 -> 17.2; "School fees" types 17.14 -> 17.5
  const bp = spring(t - 16.84, 'snappy'), bf = spring(t - 17.0, 'default'), ox = 138, oy = 45;
  const bx = lerp(256, 153, bf) - ox, by = lerp(200, 76, bf) - oy, bw = lerp(112, 103, bf), bh = lerp(108, 138, bf);
  Object.assign($('bk11').style, {left:bx*K+'px', top:by*K+'px', width:bw*K+'px', height:bh*K+'px', transform:`scale(${bp})`, borderRadius:lerp(4, 0, bf)*K+'px'});
  const tx = 'School fees', n = clamp((t - 17.14)/(17.5 - 17.14)*tx.length, 0, tx.length), s0 = tx.slice(0, Math.floor(n));
  $('tx11').innerHTML = s0.replace(' ', '<br>');
  dart($('d11'), 22*K, 20*K, 30*K, 0, spring(t - 17.24, 'snappy') > 0.05 ? 1 : 0, '#fff'); $('d11').style.transform += ` scale(${spring(t - 17.24, 'snappy')})`;
  const hs = spring(t - 16.84, 'snappy');
  Object.assign($('hr11').style, {left:(262-ox)*K+'px', top:(76-oy)*K+'px', width:325*K+'px', height:138*K+'px', transform:`scale(${hs})`, transformOrigin:'0 50%'});
  [0,1,2,3].forEach(i => { const g = spring(t - (16.86 + i*0.03), 'snappy');
    Object.assign($('gr11_'+i).style, {left:(153 + i*109.5 - ox)*K+'px', top:(220-oy)*K+'px', width:104*K+'px', height:102*K+'px', transform:`scale(${g})`}); });
}
function shot12(t) {
  $('s12').style.display = 'block';
  $('cam12').style.transform = `translate(0,${-7*K*(1 - eo(t, 17.89, 0.06, 0.25))}px)`;
  // the log scrolls up a row every 0.14 s; the row at the centre line is bold "Saving", above it "Saving" grey, below "Saved"
  const sc = [18.31,18.59,18.81,18.92,19.03,19.09,19.14,19.2,19.25,19.36,19.47,19.53].reduce((a, ts) => a + ex(t, ts, 0.018), 0);
  LOG.forEach((f, i) => { const e = $('lg'+i), y = 207 + (i - 16 + sc)*49, d = Math.abs(y - 207)/49, ch = e.querySelector('.ch');
    e.style.top = (y - 16)*K + 'px'; Object.assign(ch.style, {background: d < 0.5 ? '#E6EBE7' : 'transparent', color: d < 0.5 ? '#222' : '#b3b9b5'}); });
  const cq = 'Every naira, written down.', ws = spring(t - 18.0, 'default');
  $('wash12').style.transform = `translate(${(1 - ws)*W*0.35}px,0)`;
  $('cap12').innerHTML = ctyped(cq, clamp((t - 18.1)/0.6*cq.length, 0, cq.length), 18.7, t);
  $('cap12').style.transform = `translate(${-6*K*eo(t, 18.1, 0.3, 1.2, 0.5)}px,0)`;
  [...Array(11)].forEach((_, k) => { const e = $('ls'+k), c = k === 5; e.style.color = c ? (NIGHT ? '#EAF6EC' : '#111') : (NIGHT ? '#4d6654' : '#a9b0ab'); e.style.fontWeight = c ? 700 : 400; e.firstChild.style.color = c ? (NIGHT ? G : DG) : (NIGHT ? '#4d6654' : '#a9b0ab'); });
}
function shot13(t) {
  $('s13').style.display = 'block';
  $('cam13').style.transform = `scale(${1 + 0.04*ex(t,19.61,1.2)})`;
  // rows of days slide in from alternate sides (19.64 -> 20.4), each dot landing on its own spring
  DOTC.forEach((c, r) => { for (let j = 0; j < 13; j++) { const e = $(`dt${r}_${j}`), dir = r % 2 ? 1 : -1, ord = dir < 0 ? j : 12 - j;
    const tt = 19.64 + [0.12, 0.0, 0.3, 0.06, 0.2, 0.36, 0.26][r] + ord*0.025, s = spring(t - tt, 'snappy');
    const x = (32 + j*61)*K, y = (22 + r*65)*K; Object.assign(e.style, {left:x - 26*K + dir*(1 - s)*14*K + 'px', top:y - 26*K + 'px', transform:`scale(${0.55 + 0.45*s})`, opacity:clamp(s*1.4, 0, 1)}); } });
  const pl = $('pl13'), ps = spring(t - 19.66, 'snappy'), w = 'Counting your days', n = clamp((t - 19.7)/0.3*w.length, 0, w.length);
  pl.innerHTML = `${spokes(t, 16*K, '#9a9a9a')}<span style="${shim(t, 19.85, 240*K, 190*K, 40*K, '#555', '#b0b0b0')}">${w.slice(0, Math.floor(n))}</span>`;
  const cur13 = pl.innerHTML; pl.innerHTML = cur13.replace(/<span[^>]*>.*<\/span>/, `<span>${w}</span>`); pl.style.width = 'auto'; pl.style.left = '0px'; const pw13 = pl.offsetWidth; pl.innerHTML = cur13;
  Object.assign(pl.style, {left:CX - pw13/2 + 'px', top:(213 - 30)*K + 'px', width:pw13+'px', height:60*K+'px', boxSizing:'border-box', transform:`scale(${ps})`, zIndex:3});
}
function shot14(t) {
  $('s14').style.display = 'block';
  $('cam14').style.transform = `translate(${(-9*(1 - ex(t, 20.89, 0.6)) + 5*ei(t, 22.17, 0.1))*K}px,${-13*K*(1 - ex(t, 20.89, 0.3))}px)`;
  $('im14').style.transform = `scale(${1.06 + 0.04*ex(t,20.86,1.4)}) translate(${-8*ex(t,20.86,1.4)}px,0)`;
  // a soft butter-green streak sweeps in from the left (20.9 -> 21.2) and leaves the words behind it
  const tx = 'And on fees day…', e0 = $('tx14'); e0.textContent = tx; const tw0 = e0.offsetWidth, sw = eo(t, 20.9, 0.12, 0.3, 0.3), x = lerp(-300*K, CX + tw0/2 + 90*K, sw);
  Object.assign($('sk14').style, {left:x - 160*K + 'px', top:(181 - 16)*K + 'px', width:200*K + 'px', height:32*K + 'px',
    background:`linear-gradient(90deg, rgba(249,252,173,0), rgba(249,252,173,.85) 60%, rgba(65,174,91,.9))`, opacity: 1 - ex(t, 21.15, 0.15)});
  const e = $('tx14'); e.textContent = tx; const tw = e.offsetWidth;
  const rev = clamp((x - 20*K - (CX - tw/2))/tw, 0, 1);
  Object.assign(e.style, {left:CX - tw/2 + 'px', top:(181 - 15)*K + 'px', clipPath:`inset(0 ${(1 - rev)*100}% 0 0)`, textShadow:'0 2px 24px rgba(0,0,0,.35)'});
}
function shot15(t) {
  $('s15').style.display = 'block';
  // bar 448 x 55 ref at y 206; at 23.11 an axial cut in x1.8 about the send key; creeps right after
  const cut = t >= 23.11, z = cut ? 1.8 : 1, ox = cut ? 0.5*W - (CX + 224*K - 25*K)*1.8 : 0, oy = cut ? 0.53*H - 206*K*1.8 : 0;
  $('cam15').style.transform = `translate(${ox}px,${oy}px) scale(${z})`; $('cam15').style.transformOrigin = '0 0';
  if (!cut) pre($('cam15'), 1 + 0.022*ei(t, 23.11, 0.07), (-16*(1 - eo(t, 22.17, 0.12, 0.45)) - 8*ei(t, 23.11, 0.07))*K, 0, 0, 0);
  else pre($('cam15'), (1 + 0.085*eo(t, 23.11, 0.08, 0.3))/1.085, 35*K*(1 - eo(t, 23.11, 0.08, 0.3)), -27*K*ei(t, 24.06, 0.12), 0, 0);
  const bw = 448*K, bh = 55*K, bx = CX - bw/2, by = 206*K - bh/2;
  Object.assign($('bar15').style, {left:bx+'px', top:by+'px', width:bw+'px', height:bh+'px'});
  const gl = 1 - ex(t, 22.2, 0.18);
  Object.assign($('gl15').style, {left:bx + bw*0.55 + 'px', top:by - 6*K + 'px', width:bw*0.5 + 'px', height:bh + 12*K + 'px', background:`linear-gradient(90deg, rgba(249,252,173,0), ${BUT}, ${G})`, opacity:gl});
  const q = "Save ₦1,000 for Tolu's school fees.", n = clamp((t - 22.2)/(23.4 - 22.2)*q.length, 0, q.length);
  $('tx15').innerHTML = ctypedRaw(q, n, 23.4, t);
  const fl = t >= 23.61 && t < 23.9 ? 1 - Math.floor((t - 23.61)/0.11) % 2 : 0;
  $('sb15').style.background = fl ? G : DG; $('sb15').style.transform = `scale(${t >= 23.61 && t < 23.7 ? 0.9 : 1})`;
  const d = $('d15'); d.style.transform = `scale(${30*K/120*0.6})`; d.firstChild.style.transform = 'rotate(-90deg)';
  const p = d.querySelector('path'); p.style.fill = '#fff'; p.style.stroke = '#fff';
  // she approves with her PIN: four dots fill under the bar (23.66 -> 23.9)
  const pn = $('pin15'); pn.innerHTML = t < 23.63 ? `<span>Suggestions</span><span style="color:#b9c0bb">›</span><span>My balance</span><span>This month</span>` :
    `<span>Approve with your PIN</span>` + [0,1,2,3].map(i => `<i style="display:inline-block;width:${7*K}px;height:${7*K}px;border-radius:50%;box-shadow:inset 0 0 0 ${1.2*K}px ${G};background:${t > 23.68 + i*0.06 ? G : 'transparent'}"></i>`).join('');
  Object.assign(pn.style, {left:bx + 14*K + 'px', top:by + bh + 8*K + 'px'});
  const h = X.h15, cq = 'Nothing moves without your PIN.', c15 = $('cap15');
  c15.textContent = cq; const cw = c15.offsetWidth; c15.innerHTML = h >= 0 ? ctyped(cq, clamp((h - 0.1)/0.6*cq.length, 0, cq.length), 0.7, h) : '';
  c15.style.left = CX - cw/2 + 'px';
  if (h >= 0) $('cam15').style.transform += ` translate(0,${18*K*eo(h, 0, 0.3, 1, 0.5)}px)`;
}

// ================= shots 16-20 (24.06-31.83), measured from the reference =================
// the real lockup (mark + wordmark), loaded at runtime as a mask; viewBox 1090 x 443, mark 0-420, word 454-1082 x 110-255
const LK = A + 'lockup.svg';
const lockPart = (id, col) => `<div class="a" id="${id}" style="background:${col};-webkit-mask:url(${LK}) 0 0/100% 100% no-repeat;mask:url(${LK}) 0 0/100% 100% no-repeat"></div>`;
const RING = [['chat','Price?'], ['img','fab1.jpg'], ['rcpt','Saved today'], ['img','girl.jpg'], ['chat','Yes ma'], ['img','table.jpg'], ['rcpt','School fees'], ['img','fab3.jpg'], ['chat','How much have I saved?'], ['img','together.jpg']];
const ROLL = ['Maybe', 'Next month', "We'll see.", 'Later', 'Little by little', "We'll see.", 'Maybe', 'Next month', "We'll see.", 'Later', "We'll see.", 'Look.'];
st.insertAdjacentHTML('beforeend', `
<img src="${LK}" style="display:none">
<div class="sh" id="s16"><div class="cam" id="cam16">
  <div class="a" id="lk16" style="overflow:hidden">${lockPart('lm16', G)}${lockPart('lw16', DG)}${lockPart('lsw16', 'transparent')}</div>
  <div class="dart" id="d16">${ARW}</div><div class="a" id="dh16" style="background:#fff;-webkit-mask:url(${A}dart.svg) 0 0/100% 100% no-repeat;mask:url(${A}dart.svg) 0 0/100% 100% no-repeat"></div><div class="a" id="df16" style="background:${G};-webkit-mask:url(${A}dart.svg) 0 0/100% 100% no-repeat;mask:url(${A}dart.svg) 0 0/100% 100% no-repeat;transform-origin:100% 50%"></div>
</div></div>
<div class="sh" id="s17"><div class="cam" id="cam17">
  ${RING.map((r,i)=>`<div class="a" id="rg${i}" style="width:${130*K}px;height:${100*K}px;border-radius:${6*K}px;overflow:hidden;background:#0B2616;box-shadow:0 18px 40px rgba(10,30,18,.25)">${
    r[0]==='img' ? `<img src="${P}${r[1]}" style="width:100%;height:100%;object-fit:cover">` :
    r[0]==='chat' ? `<div style="position:absolute;left:${10*K}px;top:${14*K}px;padding:${5*K}px ${8*K}px;border-radius:${8*K}px;background:#DCF8C6;font-family:I;font-size:${8*K}px;color:#111;white-space:nowrap">${r[1]}</div><div style="position:absolute;left:${10*K}px;top:${44*K}px;width:${60*K}px;height:${10*K}px;border-radius:${5*K}px;background:#1E3A28"></div><div style="position:absolute;left:${10*K}px;top:${60*K}px;width:${84*K}px;height:${10*K}px;border-radius:${5*K}px;background:#1E3A28"></div>` :
    `<div style="position:absolute;left:${10*K}px;top:${12*K}px;width:${22*K}px;height:${22*K}px;border-radius:${5*K}px;background:${G}"></div><div style="position:absolute;left:${10*K}px;top:${44*K}px;font-family:I;font-size:${9*K}px;color:#fff">${r[1]}</div><div style="position:absolute;left:${10*K}px;top:${64*K}px;font-family:I;font-size:${7*K}px;color:${BUT}">✓✓ Recorded</div>`}</div>`).join('')}
  <div class="a" id="tx17" style="font-family:GSF;font-weight:500;font-size:${27*K}px;color:#111;white-space:nowrap;letter-spacing:-.01em;z-index:5"></div>
</div></div>
<div class="sh" id="s18" style="background:#F1F6F1"><div class="cam" id="cam18">
  ${ROLL.map((w,i)=>`<div class="a rl18" id="rw${i}" style="left:0;width:${W}px;text-align:center;font-family:GSF;font-weight:500;font-size:${52*K}px;line-height:1;white-space:nowrap">${w}</div>`).join('')}
  ${[0,1,2,3].map(i=>`<i class="a" id="rd${i}" style="width:${6.5*K}px;height:${6.5*K}px;margin:${-3.25*K}px 0 0 ${-3.25*K}px;border-radius:50%;background:${G}"></i>`).join('')}
</div></div>
<div class="sh" id="s19" style="background:#F1F6F1"><div class="cam" id="cam19">
  <div class="a" id="ph19a" style="border-radius:${10*K}px;overflow:hidden;box-shadow:0 24px 60px rgba(10,30,18,.18)"><img src="${A}chat_ui.png" style="width:100%;height:100%;object-fit:cover;object-position:50% 0">
    <div class="a" style="left:${134/921*100}%;top:${1034/1985*100}%;width:${92/921*100}%;height:${92/1985*100}%;background:#fff;border-radius:18%;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:60%;height:60%"><path d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" fill="none" stroke="${G}" stroke-width="1.8" stroke-linecap="round"/></svg></div>
    <div class="a" style="left:${236/921*100}%;top:${1082/1985*100}%;width:${430/921*100}%;height:${38/1985*100}%;background:#41AE5B;font-family:I;color:#fff;white-space:nowrap;display:flex;align-items:center" id="bk19">Bank transfer</div></div>
  <div class="a" id="ph19b" style="border-radius:${10*K}px;overflow:hidden;background:#000;box-shadow:0 24px 60px rgba(10,30,18,.18)"><img src="${A}x_1_10005.png" style="width:100%;height:100%;object-fit:cover"></div>
  <div class="a" id="tl19" style="font-family:GSF;font-weight:600;font-size:${27*K}px;color:#111;white-space:nowrap"></div>
  <div class="a" id="tr19" style="font-family:GSF;font-weight:600;font-size:${27*K}px;color:#111;white-space:nowrap"></div>
  ${[0,1,2,3].map(i=>`<i class="a" id="cd${i}" style="width:${6.5*K}px;height:${6.5*K}px;margin:${-3.25*K}px 0 0 ${-3.25*K}px;border-radius:50%;background:${G}"></i>`).join('')}
</div></div>
<div class="sh" id="s20" style="background:#222"><div class="cam" id="cam20">
  <div class="a" style="inset:0;overflow:hidden"><img id="im20" src="${P}table.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 55%;filter:brightness(.92)"></div>
  <div class="a" id="nt20" style="background:${BUT};box-shadow:0 10px 26px rgba(0,0,0,.28);transform-origin:0 50%">
    <div class="a" id="tb20" style="left:${12*K}px;top:${58*K}px;font-family:CV;font-size:${17*K}px;color:#1F4A12;white-space:nowrap;line-height:1"></div>
    <div class="a" id="tx20" style="left:${10*K}px;top:${27*K}px;transform:translateY(-52%);font-family:CV;font-size:${34*K}px;color:#1F4A12;white-space:nowrap;line-height:1"></div></div>
</div></div>`);
function shot16(t) {
  $('s16').style.display = 'block';
  // the lockup: 520 px wide; mark wipes up at centre (24.06 -> 24.4); the arrowhead flies into its notch;
  // the lockup slides left as the wordmark types on (24.6 -> 24.94, letter by letter), centred by 25.0
  const lw = 650, lh = lw*443/1090, sl = gl(t, 24.58, 0.06, 0.25, 0.5), mw = lw*420/1090;
  const x0 = CX - mw/2, x1 = CX - lw/2, lx = lerp(x0, x1, sl), ly = CY - lh/2;
  const wipe = ex(t, 24.06, 0.1);
  const lettersR = [538, 626, 710, 852, 934, 964, 996, 1090];   // right edge of each letter of the wordmark (measured)
  const nL = clamp(Math.floor((t - 24.61)/0.042) + 1, 0, 8), wr = nL ? lettersR[nL - 1] : 420;
  Object.assign($('lk16').style, {left:lx+'px', top:ly+'px', width:lw+'px', height:lh+'px', clipPath:`inset(${(1 - wipe)*100}% ${(1 - wr/1090)*100}% 0 0)`});
  Object.assign($('lm16').style, {left:0, top:0, width:lw+'px', height:lh+'px', clipPath:`inset(0 ${(1 - 425/1090)*100}% 0 0)`});
  Object.assign($('lw16').style, {left:0, top:0, width:lw+'px', height:lh+'px', clipPath:`inset(0 0 ${(1 - 262/443)*100}% ${430/1090*100}%)`});
  // the carrier arrives from the left and its tip lands in the mark's notch (350, 175 of the lockup), then sinks into it
  // the carrier is the logo's own dart (the real asset, not a redrawn arrow): it flies in from the left and lands exactly
  // in its place in the mark; until it lands, the mark's dart is masked out by a white copy, so there is only ever one
  const k = lw/1090, dx = lx, dy = ly + 141*k, dw = 250*k, dh = 67*k, nx = lx + 250*k, ny = ly + 174.5*k;
  const ar = Math.min(1, spring(t - 24.0, 'default')), landed = t > 24.5;   // no overshoot past its slot
  Object.assign($('dh16').style, {left:dx - 3 + 'px', top:dy - 3 + 'px', width:dw + 6 + 'px', height:dh + 6 + 'px', opacity: landed ? 0 : 1});   // a hair larger: no antialiased ghost edge
  Object.assign($('df16').style, {left:dx + 'px', top:dy + 'px', width:dw + 'px', height:dh + 'px', opacity: landed ? 0 : 1,
    transform:`translate(${(1 - ar)*-(lx + 600)}px,${(1 - ar)*60}px) rotate(${(1 - ar)*-8}deg)`});
  $('d16').style.opacity = 0;
  // axial jump cut: first we are close on the notch as the arrow slots into the mark (a slow push, x2.4 -> x2.6);
  // hard cut at 24.45 to the wide lockup, which settles from x1.04 with the reference glide while the name types on
  const c16 = $('cam16'); c16.style.transformOrigin = '0 0';
  if (t < 24.55) { const z = 2.4 + 0.2*eo(t, 24.03, 0.2, 0.6, 0.5); c16.style.transform = `translate(${CX - nx*z}px,${CY - ny*z}px) scale(${z})`; }
  else { const z = 1 + 0.04*(1 - eo(t, 24.55, 0.1, 0.5, 0.45)); c16.style.transform = `translate(${CX - CX*z}px,${CY - CY*z}px) scale(${z})`; }
}
function shot17(t) {
  $('s17').style.display = 'block';
  $('cam17').style.transform = `scale(${1 + 0.05*ex(t,26.11,1.2)})`;
  // the ring: ten cards on an ellipse (300 x 170 ref) turning 70 deg; nearer cards larger and in front
  const turn = (0.35 + 1.25*ex(t, 26.11, 0.45) + 0.05*(t - 26.11))*Math.PI/2.2;
  RING.forEach((r, i) => { const e = $('rg'+i), a = i/RING.length*Math.PI*2 + turn, z = Math.sin(a), on = spring(t - (26.13 + (i % 5)*0.03), 'snappy');
    const x = CX + Math.cos(a)*300*K, y = CY + z*150*K - 10*K, sc = (0.78 + 0.28*(z + 1)/2)*on;
    Object.assign(e.style, {left:x - 65*K + 'px', top:y - 50*K + 'px', transform:`scale(${sc}) skewY(${-Math.cos(a)*6}deg)`, zIndex: Math.round(10 + z*5)}); });
  const q = 'Your money, in your words.', n = clamp((t - 26.17)/(27.2 - 26.17)*q.length, 0, q.length);
  const e = $('tx17'); e.innerHTML = typed(q, n, 27.2, t); e.style.left = CX - e.offsetWidth/2 + 'px'; e.style.top = CY - 17*K + 'px';
}
function shot18(t) {
  $('s18').style.display = 'block';
  $('cam18').style.transform = `scale(${1 + 0.03*ex(t,27.44,1)})`;
  // the roll decelerates (one word per 0.11 s, landing at 27.94) on "Your own words"
  const pos = [[27.53,1],[27.58,2],[27.64,2],[27.69,1],[27.75,2],[27.86,2],[27.97,1]].reduce((a, [ts, k]) => a + k*ex(t, ts, 0.018), 0), rh = 57*K;
  ROLL.forEach((w, i) => { const e = $('rw'+i), d = i - pos, y = CY - d*rh - rh/2, f = Math.abs(d);
    Object.assign(e.style, {top:y+'px', color: f < 0.5 ? (NIGHT ? '#EAF6EC' : DG) : (NIGHT ? '#2f4a36' : '#b8c4bb'), fontWeight: f < 0.5 ? 600 : 500, opacity: f > 6 ? 0 : 1}); });
  const hw = $('rw' + (ROLL.length - 1)).firstChild ? 0 : 0, mw = (() => { const e = $('rw' + (ROLL.length - 1)); e.style.width = 'auto'; const w = e.offsetWidth; e.style.width = W + 'px'; return w; })();
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sy], i) => { const s = spring(t - (27.7 + i*0.04), 'snappy');
    Object.assign($('rd'+i).style, {left:CX + sx*(mw/2 + 10*K) + 'px', top:CY + sy*36*K + 'px', transform:`scale(${s})`}); });
}
function shot19(t) {
  $('s19').style.display = 'block';
  $('cam19').style.transform = `translate(0,${-38*K*ei(t, 29.67, 0.1)}px) scale(${1 + 0.025*ex(t, 29.03, 0.06)})`;
  // one phone at centre (28.39); corner dots; "Say hi" types left (28.7); the second screen slides in beside it (28.94); "on WhatsApp" types right
  const pw = 132*K, ph = 285*K, sp = gl(t, 28.855, 0.04, 0.12, 0.2), gap = 6*K;
  const tl0 = $('tl19'), tr0 = $('tr19'); tl0.textContent = 'Say hi'; tr0.textContent = 'on WhatsApp'; const gsh = (tl0.offsetWidth - tr0.offsetWidth)/2*sp;
  $('cam19').style.left = gsh + 'px';
  const ax = lerp(CX - pw/2, CX + gap/2, sp), bx = lerp(CX - pw/2, CX - pw - gap/2, sp);
  Object.assign($('ph19a').style, {left:ax+'px', top:CY - ph/2 + 'px', width:pw+'px', height:ph+'px', zIndex:2});
  $('bk19').style.fontSize = ph*0.0156 + 'px'; $('bk19').style.paddingLeft = '0.9%';   // matches the 31 px line under the name, aligned to it
  Object.assign($('ph19b').style, {left:bx+'px', top:CY - ph/2 + 'px', width:pw+'px', height:ph+'px', zIndex:1});
  const L = 'Say hi', R = 'on WhatsApp', nl = clamp((t - 28.7)/0.25*L.length, 0, L.length), nr = clamp((t - 28.98)/0.45*R.length, 0, R.length);
  const tl = $('tl19'), tr = $('tr19'); tl.innerHTML = typed(L, nl, 28.95, t); tr.innerHTML = typed(R, nr, 29.43, t);
  const lft = Math.min(ax, bx), right = Math.max(ax, bx) + pw;
  tl.style.left = lft - 26*K - tl.offsetWidth + 'px'; tl.style.top = CY - 16*K + 'px'; tr.style.left = right + 26*K + 'px'; tr.style.top = CY - 16*K + 'px';
  const l = lft - 14*K, r = right + 14*K, tp = CY - ph/2 - 14*K, bt = CY + ph/2 + 14*K;
  [[l,tp],[r,tp],[l,bt],[r,bt]].forEach(([x, y], i) => Object.assign($('cd'+i).style, {left:x+'px', top:y+'px', transform:`scale(${spring(t - (28.42 + i*0.03), 'snappy')})`}));
}
function shot20(t) {
  $('s20').style.display = 'block';
  // sticky note on the market-table photo; the address types 29.72 -> 30.94; axial cut in x1.47 at 30.83 about the note
  const cut = t >= 30.83, z = cut ? 1.47 : 1, nx = 241*K, ny = 211*K, nw = 256*K, nh = 84*K;
  const fx = nx + 20*K, fy = ny + 27*K, cr = ex(t, cut ? 30.83 : 29.67, 1.2);
  $('cam20').style.transformOrigin = `${fx}px ${fy}px`;
  $('cam20').style.transform = `translate(${cut ? 181*K - nx : 0}px,${cut ? 230*K - fy : 0}px) scale(${z})`;
  pre($('cam20'), cut ? (1 + 0.038*ex(t, 30.83, 0.15))/1.038 : 1 + 0.02*ei(t, 30.83, 0.12), 0, cut ? 0 : 44*K*(1 - ex(t, 29.67, 0.33)), fx, fy);
  $('im20').style.transform = `scale(${1.04 - 0.02*ex(t, 29.67, 2)})`;
  const ns = spring(t - 29.7, 'snappy');
  Object.assign($('nt20').style, {left:nx+'px', top:ny+'px', width:nw+'px', height:nh+'px', transform:`rotate(-2deg) scaleX(${ns})`});
  const q = '★ paywella.app', n = clamp((t - 29.72)/(30.94 - 29.72)*q.length, 1, q.length);
  $('tx20').textContent = q.slice(0, Math.floor(n));
  const qb = 'Say hi on WhatsApp.'; $('tb20').textContent = qb.slice(0, Math.floor(clamp((t - 30.3)/0.9*qb.length, 0, qb.length)));
}

$('s5').firstChild.insertAdjacentHTML('beforeend', `<div class="a D" id="b5b" style="width:470px;background:#fff;border-radius:12px;box-shadow:0 0 0 1.5px #ececec,0 14px 36px rgba(20,40,25,.06);padding:24px 32px;font-size:44px;line-height:1.12;letter-spacing:-.01em;transform-origin:0 0"></div>
  <div class="a" id="sn5" style="font-family:I;font-size:26px;color:#53A7D8;white-space:nowrap"></div>
  <div class="a D" id="hr5" style="background:#fff;border-radius:12px;box-shadow:0 0 0 1.5px #ececec,0 14px 36px rgba(20,40,25,.06);padding:24px 32px;font-size:44px;line-height:1.12;white-space:nowrap;transform-origin:0 0;display:flex;align-items:center;gap:18px"><svg viewBox="0 0 24 24" style="width:44px;height:44px"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 4.3 2.5h2c.7-1.2 2.1-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="${G}"/></svg><span>Thank you Mummy</span></div>`);
st.insertAdjacentHTML('beforeend', `<div class="a D" id="capG" style="left:0;top:0;z-index:60;font-size:${30*K}px;font-weight:600;color:#111;letter-spacing:-.03em;white-space:nowrap;line-height:1"></div>`);
// caption overlay: one line, centred, typed (the step names and "Next term…")
function cap(txt, u, y, col = '#111', size = 30, xc = CX) { const c = $('capG'); c.style.fontSize = size*K + 'px'; c.style.color = col; c.textContent = txt; const w = c.offsetWidth;
  c.innerHTML = ctyped(txt, clamp(u/0.5*txt.length, 0, txt.length), 0.5, u); c.style.left = xc - w/2 + 'px'; c.style.top = y + 'px'; }
// the thread. ask: her two questions, Mummy types for a long time, then "We'll see."; her ticks turn blue; no reply comes.
// win: next term the same question; Mummy sends the record; Tolu answers with a heart.
function shot5n(u, mode) {
  const s5 = $('s5'); s5.style.display = 'block'; const cam = s5.firstChild, L = CX - 430, R = CX + 430, win = mode === 'win';
  const b = $('b5'), bb = $('b5b'), r = $('r5'), m = $('m5'), o = $('o5'), sn = $('sn5'), hr = $('hr5');
  const q1 = 'Mummy, how much have we saved?', q2 = 'Will it cover my school fees?';
  const n1 = win ? clamp((u - 0.5)/0.7*q1.length, 0, q1.length) : clamp(7 + u/0.7*(q1.length - 7), 7, q1.length);
  b.innerHTML = typedRaw(q1, n1, win ? 1.2 : 0.7, u);
  const y1 = CY - 150; Object.assign(b.style, {left:L + 'px', top:y1 + 'px', opacity: win && u < 0.5 ? 0 : 1});
  Object.assign(o.style, {left:L - 106 + 'px', top:y1 + 12 + 'px', opacity: win && u < 0.5 ? 0 : 1});
  const hb = b.offsetHeight + 28;
  // second bubble (ask) / record card (win)
  const t2 = win ? 1.6 : 1.0, s2 = spring(u - t2, 'snappy');
  bb.style.display = win ? 'none' : 'block'; hr.style.display = win ? 'flex' : 'none';
  if (!win) { bb.innerHTML = u > t2 ? ctypedRaw(q2, clamp((u - t2 - 0.05)/0.7*q2.length, 1, q2.length), t2 + 0.75, u) : '';
    Object.assign(bb.style, {left:L + 'px', top:y1 + hb + 'px', transform:`scale(${0.92 + 0.08*s2})`, opacity: u >= t2 ? 1 : 0}); }
  const yR = win ? y1 + hb : y1 + hb + bb.offsetHeight + 28, tR = win ? 1.6 : 1.9, sR = spring(u - tR, 'snappy');
  r.style.width = 'auto'; r.style.height = 'auto';
  if (win) { r.style.background = '#E4F4E8'; r.innerHTML = `<div style="font-weight:600;color:${DG}">Tolu's school fees</div><div style="font-family:I;font-size:32px;color:#3c5a44;margin-top:10px">Saved every evening ✓</div><div style="display:flex;gap:10px;margin-top:16px">${[...Array(10)].map(() => `<i style="width:26px;height:26px;border-radius:50%;background:${G}"></i>`).join('')}</div>`; }
  else { r.style.background = '#E6ECE7';
    r.innerHTML = u < 3.1 ? [0,1,2].map(i => `<i style="display:inline-block;width:16px;height:16px;margin:12px 6px 12px 0;border-radius:50%;background:#8d988f;opacity:${0.35 + 0.65*Math.max(0, Math.sin(u*9 - i*0.9))}"></i>`).join('')
      : ctypedRaw("We'll see.", clamp((u - 3.1)/0.35*10, 1, 10), 3.45, u); }
  const rw = r.offsetWidth, rh = r.offsetHeight;
  Object.assign(r.style, {left:R - 110 - rw + 'px', top:yR + 'px', transformOrigin:'100% 0', transform:`scale(${0.92 + 0.08*sR})`, opacity: u >= tR ? 1 : 0});
  Object.assign(m.style, {left:R - 84 + 'px', top:yR + rh - 84 + 'px', transform:`scale(${sR})`});
  sn.textContent = !win && u > 3.8 ? '✓✓ Seen' : ''; Object.assign(sn.style, {left:R - 110 - sn.offsetWidth + 'px', top:yR + rh + 12 + 'px'});
  // win: her heart
  const tH = 2.7, sH = spring(u - tH, 'snappy');
  if (win) Object.assign(hr.style, {left:L + 'px', top:yR + rh + 28 + 'px', transform:`scale(${0.92 + 0.08*sH})`, opacity: u >= tH ? 1 : 0});
  // camera: the thread scrolls up as each message lands (reference glide), then a slow push in
  // the conversation is kept centred: it starts on the first bubble and glides up as each message lands (reference glide)
  const g1 = gl(u, win ? 1.65 : 1.05, 0.06, 0.3, 0.45), g2 = gl(u, win ? 2.75 : 1.95, 0.06, 0.3, 0.45);
  const sy = win ? 126 + 60 - 90*g1 - 86*g2 : 126 - 55*g1 - 85*g2;
  const z = 1.35*(1 + 0.05*eo(u, win ? 2.8 : 3.1, 0.4, 1.5, 0.6));
  cam.style.transform = ''; pre(cam, z, -8*K*eo(u, 0, 0.5, 2, 0.5), sy*1.35, CX, CY);
  // the arrow comes to Mummy's typing, hovers, and falls when "We'll see." is seen
  const ar = spring(u - 2.0, 'default'), fall = Math.max(0, u - 3.9), ax = R - 110 - rw - lerp(260, 90, ar) - fall*80, ay = yR + rh/2 + 1400*fall*fall;
  dart($('d5'), ax, ay, 80, 180 - 75*spring(u - 3.9, 'default'), !win && u >= 2.0 ? 1 : 0);
}
// a statement in white space: top line (display) and bottom line (support); the arrow lands beside the top line when dartOn
function shotST(u, nm, ln, dartOn, fsz = 170, col = DG) {
  $('s9b').style.display = 'block'; if ($('endL')) $('endL').style.display = 'none';
  const n9 = $('n9b'), l9 = $('l9b'); n9.style.fontSize = fsz + 'px'; n9.style.color = col;
  n9.textContent = nm; const nw = n9.offsetWidth; l9.textContent = ln; const lw = l9.offsetWidth;
  const nn = stepChars(u, [...nm].map((_, k) => 0.18 + k*Math.min(0.055, 0.7/nm.length))), t1 = 0.18 + 0.7 + 0.1, nl = clamp((u - t1)/0.7*ln.length, 0, ln.length);
  n9.innerHTML = typed(nm, nn, t1, u) || ''; l9.innerHTML = nl > 0 ? ctyped(ln, nl, t1 + 0.7, u) : '';
  const mw = dartOn ? 150 : 0, gap = dartOn ? 40 : 0, gx = CX - (mw + gap + nw)/2, y1 = CY - 70, land = spring(u, 'snappy');
  dart($('d9b'), lerp(CX + 700, gx + mw/2, land), lerp(-120, y1 + 4, land), lerp(190, mw, land), lerp(112, 0, spring(u - 0.04, 'default')), dartOn ? 1 : 0);
  Object.assign(n9.style, {left:gx + mw + gap + 'px', top:y1 - fsz/2 + 'px'}); Object.assign(l9.style, {left:CX - lw/2 + 'px', top:CY + 70 + 'px'});
  $('cam9b').style.transform = ''; pre($('cam9b'), 1 + 0.045*eo(u, 0, 0.35, 1.6, 0.6), -14*K*eo(u, 0, 0.4, 1.6, 0.5), -6*K*eo(u, 0.2, 0.4, 1.6, 0.5));
}
function seek(t, ansU = -1) {
  st.querySelectorAll('.sh').forEach(e => e.style.display = 'none');
  if (X.pw >= 0 && X.pw < 2.2) { shotPW(X.pw); return; }
  if (t < 1.47) {
    // ---- shot 1: mark alone at centre; dots pop right (0.17), left+top (0.28), bottom (0.39); text types on twos
    // 0.11-0.56 while the group re-centres in steps; hold; from 1.0 s an accelerating zoom to x1.2 into the cut.
    $('s1').style.display = 'block';
    // NIGHT: as the arrow starts its flip the whole frame eases into a slow zoom that keeps accelerating (exponential ease-in)
    // into the cut, so it flows straight into the globe growing with Tolu's face in the next shot
    const r1 = X.r1 ?? t*1.2, pz = clamp((r1 - 0.95)/1.25, 0, 1), nz = NIGHT ? 0.2*(Math.exp(3.2*pz) - 1)/(Math.exp(3.2) - 1) : 0;
    const zoom = 1 + 0.03*ex(t, 0.45, 0.9) + nz + 0.196*ei(t, 1.444, 0.13);   // ref keeps spreading slowly through the hold
    $('s1').firstChild.style.transform = `translate(${-30*ex(t, 0.5, 0.7)}px,${-8*ex(t, 0.5, 0.7)}px) scale(${zoom})`;
    const txt = 'Mummy,', times = [...txt].map((_, k) => 0.111 + k*0.05), n = stepChars(t, times);
    const el = $('t1'); el.innerHTML = typed(txt, n, times[times.length - 1], t) || '';
    const tw = (n || NIGHT) ? el.offsetWidth : 0, mw = 150, gap = (n || NIGHT) ? 34 : 0;
    const gx = CX - (mw + gap + tw)/2 + ((n || NIGHT) ? 0 : 18);                 // recentres as each character lands (no easing: steps, like the ref)
    dart($('d1'), gx + mw/2, CY + 4, mw, 0);
    if (NIGHT) coinArrow($('d1'), X.r1 ?? t*1.2);
    el.style.left = gx + mw + gap + 'px'; el.style.top = CY - 52 + "px";
    const dots = [[0,-1,0.278],[1,0,0.167],[0,1,0.389],[-1,0,0.278]];
    dots.forEach(([a,b,t0],i)=>{ const d=$('x'+i), s=spring(t - t0, 'snappy'); d.style.left=CX+a*420+'px'; d.style.top=CY+b*160+'px'; d.style.transform=`scale(${s})`; d.style.background='radial-gradient(circle at 40% 35%,#fffbe6,#ecd47a 75%)'; d.style.boxShadow='0 2px 6px rgba(60,50,10,.18)'; });
  } else if (t < 2.81) { $('s2').style.display = 'block'; well(t);
  } else if (t < 3.70) {
    // ---- shot 3: orb grows d = 71 + 120(1 - e^-(t-2.833)/0.25) ref px; swirl, then Tolu develops inside
    $('s3').style.display = 'block'; const dt = t - 2.833;
    const d = (75 + 125*ex(t, 2.833, 0.2))*K, o = $('orb'), cx = CX - 4*K*Math.sin(dt*2), cy = CY + 2;
    Object.assign(o.style, {left:cx-d/2+'px', top:cy-d/2+'px', width:d+'px', height:d+'px'}); glow($('g3'), cx, cy, d);
    o.querySelector('[data-swirl]').style.display = 'none';
    // ref: a heavily blurred photo whose colours drift like liquid; ours then focuses into her smile
    const f = o.querySelector('[data-face]'), dev = spring(dt - 0.3, 'heavy');
    f.style.opacity = 1; f.style.filter = `blur(${(1 - dev)*d*0.045}px) saturate(${1.4 - 0.4*dev})`;
    f.style.transform = `translate(${(1 - dev)*d*0.12*Math.sin(t*3.1)}px,${(1 - dev)*d*0.1*Math.cos(t*2.3)}px) scale(${2.4 - 1.4*dev}) rotate(${(1 - dev)*70*Math.sin(t*1.6)}deg)`;
  } else if (t < 4.31) {
    // ---- shot 4: lands x1.2 zoomed, settles in 0.15 s; drifts left 13 ref px (decelerating); "Mummy," types huge
    $('s4').style.display = 'block';
    const z = 1 + 0.2*Math.exp(-(t - 3.722)/0.05), drift = -13*K*ex(t, 3.80, 0.16);
    $('s4').firstChild.style.transform = `translate(${drift}px,0) scale(${z})`;
    const txt = "We'll see.", times = [...txt].map((_, k) => 3.80 + k*0.045), n = stepChars(t, times), t4 = $('t4');
    t4.style.fontSize = '250px'; t4.innerHTML = txt; const full = t4.offsetWidth; t4.innerHTML = txt.slice(0, n);
    const cw = 130 + full + 150, od = 183, gap = 55, total = od + gap + cw, x0 = CX - total/2;
    const o = $('o4'); Object.assign(o.style, {left:x0+'px', top:CY-od/2+'px', width:od+'px', height:od+'px'}); glow($('g4'), x0+od/2, CY, od*0.9);
    swirl(o.querySelector('[data-swirl]'), t);
    const c = $('card4'); Object.assign(c.style, {left:x0+od+gap+'px', top:CY-225+'px', width:cw+'px', height:450+'px'});
    Object.assign(t4.style, {left:'130px', top:'72px'});
    const tw = n ? t4.offsetWidth : 0; dart($('d4'), x0 + od + gap + 130 + tw + 70, CY + 30, 120, 0);
  } else if (t < 6.20) {
    // ---- shot 5: axial jump cut out; question keeps typing (to 5.0); thread scrolls up 61 ref px as the reply lands
    // (5.03, tau 0.12); creeps up; then accelerates up out of shot (ease-in to 6.22). Reply stays empty (our twist).
    $('s5').style.display = 'block';
    const sx = 7*K*ex(t, 4.33, 0.12) + 6*K*ex(t, 4.45, 0.8), sy = -6*K*ex(t, 4.4, 0.7) - 61*K*ex(t, 5.03, 0.12) - 11*K*ex(t, 5.6, 0.5) - 60*K*ei(t, 6.22, 0.06);
    $('s5').firstChild.style.transform = `translate(${sx}px,${sy}px)`;
    const q = 'Mummy, how much have we saved?', n = Math.max(7, clamp(7 + (t - 4.36)/(5.0 - 4.36)*(q.length - 7), 0, q.length));
    const b = $('b5'), bx = 184*K, by = 186*K - 55; b.innerHTML = typedRaw(q, n, 5.0, t);
    Object.assign(b.style, {left:bx+'px', top:by+'px'});
    Object.assign($('o5').style, {left:bx-106+'px', top:by+12+'px'});
    const h5 = X.h5, r = $('r5'), rs = spring(t - 5.111, 'snappy'), rq = 'Ehn… let me check my notebook.';
    // her reply: three typing dots (pulse by time), then the line types while the beat holds
    if (h5 < 0.45) r.innerHTML = [0,1,2].map(i => `<i style="display:inline-block;width:16px;height:16px;margin:40px 6px 0 0;border-radius:50%;background:#8d988f;opacity:${0.35 + 0.65*Math.max(0, Math.sin((t + Math.max(h5, 0))*9 - i*0.9))}"></i>`).join('');
    else r.innerHTML = ctypedRaw(rq, clamp((h5 - 0.45)/0.6*rq.length, 1, rq.length), 1.05, h5);
    $('s5').firstChild.style.transform += ` translate(${-4*K*eo(Math.max(h5, 0), 0, 0.3, 1, 0.5)}px,${-10*K*eo(Math.max(h5, 0), 0, 0.3, 1, 0.5)}px)`; Object.assign(r.style, {left:bx+148*K+'px', top:by+72*K+40+'px', transform:`scale(${0.92+0.08*rs})`, opacity: t >= 5.111 ? 1 : 0});
    const ms = spring(t - 5.16, 'snappy'); Object.assign($('m5').style, {left:bx+148*K+558+22+'px', top:by+72*K+40+28+'px', transform:`scale(${ms})`});
    // the arrow comes to the empty reply, hovers, then droops and falls (falls down while the thread leaves up)
    const arrive = spring(t - 5.2, 'default'), fall = Math.max(0, t - 5.7);
    const ax = bx + 148*K + 558 + lerp(270, 180, arrive) - fall*80, ay = by + 72*K + 40 + 70 - sy*0 + 1400*fall*fall;
    const rot = 180 - 75*spring(t - 5.7, 'default');
    dart($('d5'), ax, ay - sy + sy, 80, rot, t >= 5.2 ? 1 : 0);
  } else if (t < 9.11) shot6(t);
  else if (t < 10.64) shot7(t);
  else if (t < 11.5) shot8(t);
  else if (t < 14.47) shot9(t);
  else if (t < 15.94) shot10(t, ansU);
  else if (t < 17.89) shot11(t);
  else if (t < 19.58) shot12(t);
  else if (t < 20.86) shot13(t);
  else if (t < 22.14) shot14(t);
  else if (t < 24.03) shot15(t);
  else if (t < 26.09) shot16(t);
  else if (t < 27.41) shot17(t);
  else if (t < 28.36) shot18(t);
  else if (t < 29.64) shot19(t);
  else shot20(t);
}
// ---------- her phone: the story told in real chat UI (PayWella's own chat design) ----------
const PHN = {w:620, h:1300};
// HIG = true: the phone UI follows Apple's Human Interface Guidelines (type scale, contrast, 44 pt targets, spacing
// on the 4/8 pt scale, motion that eases out without overshoot). false = the approved v6 look.
const HIG = new URLSearchParams(location.search).get('hig') === '1' || window.HIG_ON === true;
const phoneCSS = `<style>
.phn{position:absolute;width:${PHN.w}px;height:${PHN.h}px;border-radius:92px;background:#111;padding:16px;box-sizing:border-box;box-shadow:0 60px 120px rgba(40,35,20,.2),0 10px 30px rgba(40,35,20,.12)}
.scr{width:100%;height:100%;border-radius:78px;overflow:hidden;background:#EFEBE1;position:relative;font-family:I}
.phd{position:absolute;left:0;right:0;top:0;height:190px;background:#F8F6F0;display:flex;align-items:flex-end;padding:0 34px 26px;box-sizing:border-box;gap:20px;z-index:3}
.pav{width:76px;height:76px;border-radius:50%;overflow:hidden;flex:none;background:${G};display:flex;align-items:center;justify-content:center}.pav img{width:100%;height:100%;object-fit:cover}
.pnm{font-weight:600;font-size:34px;color:#111}.pst{font-size:22px;color:#6c7a70;margin-top:4px}
.bb{position:absolute;max-width:440px;padding:22px 26px 14px;border-radius:26px;font-size:31px;line-height:1.25;color:#111;box-sizing:border-box}
.bin{background:#FAF7F0;left:30px;border-top-left-radius:8px;transform-origin:0 100%}.bout{background:#FFFFFF;right:30px;border-top-right-radius:8px;transform-origin:100% 100%}
.btm{display:block;text-align:right;font-size:18px;color:#6e766f;margin-top:6px}
.cmp{position:absolute;left:0;right:0;bottom:0;min-height:150px;padding-top:30px !important;background:#F8F6F0;z-index:3;display:flex;align-items:flex-end;gap:18px;padding:0 30px 30px;box-sizing:border-box}
.cmf{flex:1;min-height:70px;border-radius:36px;border:2px solid #222;padding:14px 26px;box-sizing:border-box;font-size:30px;line-height:1.3;color:#111;white-space:normal;overflow-wrap:anywhere}
.snd{width:70px;height:70px;border-radius:50%;background:${G};flex:none;display:flex;align-items:center;justify-content:center}
.row{position:absolute;left:0;right:0;height:120px;display:flex;align-items:center;gap:22px;padding:0 30px;border-bottom:1px solid #E4E0D6;background:#F8F6F0;box-sizing:border-box}
.row .pav{width:84px;height:84px}.rl1{display:flex;justify-content:space-between;font-size:30px;font-weight:600;color:#111}.rl1 span{font-weight:400;font-size:21px;color:#7c857e}
.rl2{display:flex;justify-content:space-between;align-items:center;font-size:25px;color:#6b746d;margin-top:8px;white-space:nowrap}
.bdg{background:${G};color:#fff;font-weight:700;font-size:20px;border-radius:20px;min-width:38px;height:38px;display:flex;align-items:center;justify-content:center}
.card{position:absolute;left:30px;right:60px;background:${G};border-radius:26px;padding:28px 30px;color:#fff;box-sizing:border-box;transform-origin:0 0}
.cl{height:1px;background:rgba(255,255,255,.35);margin:22px -30px}
.apv{height:84px;border-radius:44px;background:${DG};border:2px solid #F6F8AC;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:34px}
.pcap{position:absolute;font-family:GSF;font-weight:600;letter-spacing:-.03em;color:#111;white-space:nowrap;line-height:1;z-index:5}
${HIG ? `
.pnm{font-size:28px;font-weight:600}.pst{font-size:21px;color:#5a5f66}
.bb{font-size:28px;line-height:36px;padding:20px 26px 13px;border-radius:26px}
.btm{font-size:18px;line-height:21px;color:#5a5f66;margin-top:4px}
.cmp{gap:20px;padding:0 26px 26px;padding-top:26px !important}
.cmf{min-height:72px;font-size:28px;line-height:36px;padding:16px 26px}
.snd{width:72px;height:72px}
.rl1{font-size:28px}.rl1 span{font-size:21px;color:#5a5f66}.rl2{font-size:24px;color:#5a5f66}
.bdg{color:${DG};font-size:20px;min-width:39px;height:39px;border-radius:20px}
.card{padding:26px;color:${DG}}.card .cl{background:rgba(5,59,0,.22);margin:20px -26px}
.apv{height:84px;font-size:28px;font-weight:600}
` : ''}</style>`;
const TK = c => `<span style="color:${c}">✓✓</span>`;
const SEND = `<svg viewBox="0 0 24 24" style="width:34px;height:34px"><path d="M4 12l16-8-6 16-2.5-6.5z" fill="#fff"/></svg>`;
const HEART = `<svg viewBox="0 0 24 24" style="width:40px;height:40px;vertical-align:-8px;margin-right:12px"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 4.3 2.5h2c.7-1.2 2.1-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="${G}"/></svg>`;
const NAMEHEAD = (img, nm, sub, pos = '50% 42%') => `<div class="phd"><div class="pav">${img ? `<img src="${P}${img}" style="object-position:${pos}">` : `<img src="${A}mark.svg" style="width:62%;height:62%;object-fit:contain">`}</div><div><div class="pnm">${nm}</div><div class="pst">${sub}</div></div></div>`;
const RECORD = `<div class="card" style="position:relative;left:0;right:0;width:440px"><div style="font-weight:${HIG ? 600 : 700};font-size:28px">Tolu's school fees</div><div style="font-size:24px;opacity:.9;margin-top:6px">Saved every evening ✓</div><div style="display:flex;gap:9px;margin-top:18px">${[...Array(10)].map(() => '<i style="width:24px;height:24px;border-radius:50%;background:#F6F8AC"></i>').join('')}</div></div>`;
const LROWS = [['collector.jpg', 'Collector', '8:30 PM', 'I will bring it next week'], ['her.jpg', 'Aunty Ngozi', '8:12 PM', 'I have sent it. God bless'],
  ['fab2.jpg', 'Bus driver', '7:55 PM', 'Transport paid'], ['table.jpg', 'Light bill', '7:40 PM', 'Paid'], ['girl.jpg', 'Tolu', '8:41 PM', 'Will it cover my school fees?']];
st.insertAdjacentHTML('beforeend', phoneCSS + `
<div class="sh" id="sPT"><div class="cam" id="camPT"><div class="phn" id="phPT"><div class="scr">
  ${NAMEHEAD('girl.jpg', 'Tolu', 'online')}
  <div class="bb bin" id="pt1">Mummy, how much have we saved?<span class="btm">8:41 PM</span></div>
  <div class="bb bin" id="pt2">Will it cover my school fees?<span class="btm">8:41 PM</span></div>
  <div class="bb bout" id="pt3" style="overflow:hidden"><span id="ptw" style="display:inline-block">We'll see.</span><span id="ptd" style="position:absolute;left:26px;top:22px;display:flex;gap:8px">${[0,1,2].map(()=>'<i style="width:12px;height:12px;border-radius:50%;background:#9aa39c;display:block"></i>').join('')}</span><span class="btm">8:52 PM <span id="ptk"></span></span><i id="ptsw" style="position:absolute;top:0;bottom:0;width:55%;left:0;pointer-events:none;background:linear-gradient(90deg,rgba(65,174,91,0),rgba(65,174,91,.55) 55%,rgba(249,252,173,.95) 80%,rgba(249,252,173,0))"></i></div>
  <div class="bb bout" id="pt4" style="background:transparent;padding:0">${RECORD}</div>
  <div class="bb bin" id="pt5">${HEART}Thank you Mummy<span class="btm">9:02 PM</span></div>
  <div class="cmp"><div style="font-size:44px;color:#333">+</div><div class="cmf" id="ptc"></div><div class="snd" id="pts">${SEND}</div></div>
</div></div></div><div class="pcap" id="ptcap"></div></div>
<div class="sh" id="sPL"><div class="cam" id="camPL"><div class="phn" id="phPL"><div class="scr" style="background:#F8F6F0">
  <div class="phd" style="height:170px"><div class="pnm" style="font-size:${HIG ? 46 : 44}px;font-weight:${HIG ? 700 : 600}">Chats</div></div>
  ${LROWS.map((r, i) => `<div class="row" id="pl${i}" style="top:${170 + i*120}px;${r[1] === 'Tolu' ? 'background:#fff' : ''}"><div class="pav"><img src="${P}${r[0]}"></div><div style="flex:1;min-width:0">
    <div class="rl1">${r[1]}<span ${r[1] === 'Tolu' ? `style="color:${HIG ? '#1E7B3A' : G};font-weight:600"` : ''}>${r[2]}</span></div>
    <div class="rl2"><span ${r[1] === 'Tolu' ? 'style="color:#111;font-weight:600"' : ''}>${r[1] === 'Tolu' ? '' : TK(G) + ' '}${r[3]}</span>${r[1] === 'Tolu' ? '<span class="bdg" id="plb">2</span>' : ''}</div></div></div>`).join('')}
</div></div></div><div class="pcap" id="plcap"></div></div>
<div class="sh" id="sPW"><div class="cam" id="camPW"><div class="phn" id="phPW"><div class="scr">
  ${NAMEHEAD(null, 'PayWella', 'Your money, in your world')}
  <div class="bb bout" id="pw1">Save ₦1,000 for Tolu's school fees<span class="btm">8:58 PM ${TK(G)}</span></div>
  <div class="bb bin" id="pw2"></div>
  <div class="card" id="pw3" style="top:600px"><div style="font-weight:${HIG ? 600 : 700};font-size:28px" id="pw3h">↗ Review saving</div><div class="cl"></div>
    <div style="font-weight:${HIG ? 600 : 700};font-size:${HIG ? 28 : 30}px">Tolu's school fees</div><div style="font-size:24px;opacity:.9;margin-top:4px">Every evening</div>
    <div style="display:flex;justify-content:space-between;font-size:26px;margin-top:26px"><span>Amount</span><b>₦1,000.00</b></div><div class="cl"></div>
    <div class="apv" id="pwa">Approve privately</div></div>
  <div class="a" id="pwr" style="left:0;right:0;top:0;bottom:0;z-index:4"></div>
  <div class="a" id="pwp" style="left:0;right:0;height:520px;bottom:0;z-index:6;background:#F8F6F0;border-radius:44px 44px 0 0;box-shadow:0 -20px 50px rgba(0,0,0,.12);display:flex;flex-direction:column;align-items:center;padding-top:60px;box-sizing:border-box">
    <div style="width:${HIG ? 59 : 80}px;height:8px;border-radius:4px;background:#d5d1c6;margin-bottom:40px"></div>
    <div style="font-size:${HIG ? 33 : 34}px;font-weight:600;color:#111">Enter your PIN</div><div style="font-size:24px;color:${HIG ? '#5a5f66' : '#6c7a70'};margin-top:10px">Only you can approve this</div>
    <div style="display:flex;gap:34px;margin-top:56px">${[0,1,2,3].map(i => `<i id="pwd${i}" style="width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 3px ${G}"></i>`).join('')}</div></div>
  <div class="cmp"><div style="font-size:44px;color:#333">+</div><div class="cmf" id="pwc"></div><div class="snd" id="pws">${SEND}</div></div>
</div></div></div><div class="pcap" id="pwcap"></div><div class="pcap" id="pwcap2" style="font-weight:500;color:#5d665f"></div></div>`);
// NIGHT: the phones get the chrome that makes them read as a real phone (status bar, header buttons, wallpaper, date chip,
// a WhatsApp-style composer, the chat list's search, filters and tab bar, the home indicator). Icons are simple original strokes.
if (NIGHT) {
  const ic = (d, w = 34, sw = 2.2, c = '#1b1f1c', fill = 'none') => `<svg viewBox="0 0 24 24" style="width:${w}px;height:${w}px;flex:none;display:block" fill="${fill}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const SIG = `<svg viewBox="0 0 20 12" style="width:34px;height:20px"><rect x="0" y="8" width="3.4" height="4" rx="1" fill="#111"/><rect x="5.3" y="5.5" width="3.4" height="6.5" rx="1" fill="#111"/><rect x="10.6" y="3" width="3.4" height="9" rx="1" fill="#111"/><rect x="15.9" y="0" width="3.4" height="12" rx="1" fill="#111"/></svg>`;
  const WIFI = `<svg viewBox="0 0 16 12" style="width:30px;height:22px"><path d="M8 11.5l2.2-2.6a3.2 3.2 0 0 0-4.4 0z" fill="#111"/><path d="M3.6 6.9a6.4 6.4 0 0 1 8.8 0l-1.3 1.5a4.4 4.4 0 0 0-6.2 0z" fill="#111"/><path d="M1.2 4.2a9.9 9.9 0 0 1 13.6 0l-1.3 1.5a7.9 7.9 0 0 0-11 0z" fill="#111"/></svg>`;
  const BAT = `<svg viewBox="0 0 27 13" style="width:50px;height:24px"><rect x=".6" y=".6" width="22.8" height="11.8" rx="3.6" fill="none" stroke="#111" stroke-opacity=".4" stroke-width="1.2"/><rect x="2.4" y="2.4" width="15.5" height="8.2" rx="2" fill="#111"/><path d="M25 4.5v4a2.2 2.2 0 0 0 0-4z" fill="#111" fill-opacity=".45"/></svg>`;
  const status = tm => `<div class="nsb" style="position:absolute;left:0;right:0;top:0;height:100px;z-index:32;display:flex;align-items:center;justify-content:space-between;padding:0 44px 0 64px;box-sizing:border-box;font-family:I;font-weight:600;font-size:31px;color:#111;pointer-events:none"><span>${tm}</span><span style="display:flex;gap:7px;align-items:center">${SIG}${WIFI}${BAT}</span></div>`;
  const HOME = `<div style="position:absolute;left:50%;bottom:14px;width:210px;height:9px;margin-left:-105px;border-radius:5px;background:#111;z-index:40"></div>`;
  // an original, faint doodle wallpaper (coins, leaves, stars, hearts) in the chat background
  const tile = `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' fill='none' stroke='#000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' opacity='.055'><circle cx='30' cy='32' r='11'/><path d='M26 32h8M30 27v10'/><path d='M120 24c10 0 18 8 18 18-10 0-18-8-18-18z'/><path d='M84 96l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z'/><path d='M150 128c-4-5-12-2-10 4 1 4 10 10 10 10s9-6 10-10c2-6-6-9-10-4z'/><path d='M22 140c8-6 18-6 26 0'/><circle cx='60' cy='78' r='3'/><circle cx='160' cy='70' r='4'/><path d='M100 160h20M110 150v20'/></svg>`;
  const WALL = `url("data:image/svg+xml,${encodeURIComponent(tile)}")`;
  document.head.insertAdjacentHTML('beforeend', `<style>
    #phPT .scr,#phPW .scr,#phPL .scr{background:#FFFFFF !important}
    .phd,.cmp,.row{background:#FFFFFF !important}
    .bin{background:#F0F2F1 !important}.bout{background:#FFFFFF !important;box-shadow:0 0 0 1.5px #E6E9E7,0 2px 6px rgba(0,0,0,.06)}
    #phPT .phd,#phPW .phd{height:196px;border-bottom:1px solid #ECEEED;padding:0 26px 22px 18px;gap:14px}
    #phPT .bb,#phPW .bb,#phPW .card{margin-top:52px}
    .cmp{padding:22px 26px 58px 26px !important;min-height:160px;align-items:center;gap:16px;border-top:1px solid #ECEEED}
    .cmf{border:none !important;background:#F0F2F1;box-shadow:none;padding-right:64px !important}
    #phPL .phd{height:372px !important;align-items:flex-start;padding:0}
    #phPL .phd .pnm{position:absolute;left:34px;top:164px;font-size:48px !important;font-weight:700 !important}
    #phPL .row{margin-top:204px}
  </style>`);
  [['phPT', '8:52'], ['phPW', '8:58'], ['phPL', '8:43']].forEach(([id, tm]) => { const sc = $(id).querySelector('.scr'); sc.insertAdjacentHTML('beforeend', status(tm) + HOME); });
  // chat header: back chevron with the unread count, then avatar and name, then video and call buttons
  ['phPT', 'phPW'].forEach(id => { const h = $(id).querySelector('.phd');
    h.insertAdjacentHTML('afterbegin', `<div style="display:flex;align-items:center;gap:2px;margin-bottom:18px">${ic('<path d="M15 5l-7 7 7 7"/>', 40, 2.6)}<span style="font-size:27px;color:#1b1f1c;font-weight:500">12</span></div>`);
    h.insertAdjacentHTML('beforeend', `<div style="margin-left:auto;display:flex;gap:34px;margin-bottom:20px">${ic('<rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.5v10l-6-3.5"/>', 38)}${ic('<path d="M5 3.5h3.5l1.6 4.4-2.3 1.5a11 11 0 0 0 6.8 6.8l1.5-2.3 4.4 1.6V19a1.6 1.6 0 0 1-1.7 1.6C10.2 20.1 3.9 13.8 3.4 5.2A1.6 1.6 0 0 1 5 3.5z"/>', 34)}</div>`);
    // date chip under the header
    $(id).querySelector('.scr').insertAdjacentHTML('beforeend', `<div style="position:absolute;top:212px;left:50%;transform:translate(-50%,0);background:#F0F2F1;border-radius:14px;padding:6px 18px;font-size:20px;font-weight:500;color:#5b625d;z-index:2;box-shadow:0 1px 1px rgba(0,0,0,.06)">Today</div>`);
    // composer: sticker inside the field, camera and the send button beside it
    const c = $(id).querySelector('.cmp'); c.firstElementChild.outerHTML = ic('<path d="M12 5v14M5 12h14"/>', 40, 2.4);
    c.insertAdjacentHTML('beforeend', `<div style="position:absolute;right:${26 + 70 + 16 + 38 + 16 + 14}px;top:${22 + 17}px">${ic('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="10" r=".6" fill="#6b726d"/><circle cx="15" cy="10" r=".6" fill="#6b726d"/>', 36, 1.9, '#6b726d')}</div>`);
    c.querySelector('.snd').insertAdjacentHTML('beforebegin', ic('<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h2l1.6-2h5.8l1.6 2h2A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/><circle cx="12" cy="12.5" r="3.6"/>', 38, 2.1)); });
  // chat list: menu and new-chat buttons, search, filter chips, tab bar
  { const h = $('phPL').querySelector('.phd'), chip = (t, on) => `<span style="padding:9px 20px;border-radius:22px;font-size:22px;font-weight:${on ? 600 : 500};background:${on ? '#D6F0DB' : '#ECE8DF'};color:${on ? '#17622E' : '#4f5651'}">${t}</span>`;
    h.insertAdjacentHTML('beforeend', `
      <div style="position:absolute;left:30px;top:100px;width:54px;height:54px;border-radius:50%;background:#ECE8DF;display:flex;align-items:center;justify-content:center">${ic('<circle cx="6" cy="12" r="1" fill="#1b1f1c"/><circle cx="12" cy="12" r="1" fill="#1b1f1c"/><circle cx="18" cy="12" r="1" fill="#1b1f1c"/>', 30, 1.6)}</div>
      <div style="position:absolute;right:30px;top:100px;display:flex;gap:24px;align-items:center">${ic('<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h2l1.6-2h5.8l1.6 2h2A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/><circle cx="12" cy="12.5" r="3.6"/>', 38, 2.1)}<div style="width:54px;height:54px;border-radius:50%;background:${G};display:flex;align-items:center;justify-content:center">${ic('<path d="M12 6v12M6 12h12"/>', 30, 2.8, '#fff')}</div></div>
      <div style="position:absolute;left:30px;right:30px;top:234px;height:60px;border-radius:30px;background:#ECE8DF;display:flex;align-items:center;gap:12px;padding:0 20px;box-sizing:border-box;font-size:26px;color:#8a908b">${ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>', 30, 2.2, '#8a908b')}Search</div>
      <div style="position:absolute;left:30px;top:312px;display:flex;gap:12px">${chip('All', 1)}${chip('Unread')}${chip('Favourites')}${chip('Groups')}</div>`);
    const tab = (d, t, on) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:18px;font-weight:${on ? 600 : 500};color:${on ? '#111' : '#5d645f'}">${ic(d, 38, 2.1, on ? '#111' : '#5d645f', 'none')}${t}</div>`;
    $('phPL').querySelector('.scr').insertAdjacentHTML('beforeend', `<div style="position:absolute;left:0;right:0;bottom:0;height:160px;background:#F8F6F0;border-top:1px solid #E2DDD2;display:flex;justify-content:space-around;padding:18px 10px 0;box-sizing:border-box;z-index:5">
      ${tab('<circle cx="12" cy="12" r="8.5" stroke-dasharray="3 2.2"/><circle cx="12" cy="12" r="4.5"/>', 'Updates')}${tab('<path d="M5 3.5h3.5l1.6 4.4-2.3 1.5a11 11 0 0 0 6.8 6.8l1.5-2.3 4.4 1.6V19a1.6 1.6 0 0 1-1.7 1.6C10.2 20.1 3.9 13.8 3.4 5.2A1.6 1.6 0 0 1 5 3.5z"/>', 'Calls')}${tab('<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M15.5 14.2A4.6 4.6 0 0 1 21 18.6"/>', 'Communities')}${tab('<path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5z"/>', 'Chats', 1)}${tab('<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>', 'Settings')}</div>`); }
}

// camera for a phone scene: keys [time, focusX, focusY (screen px inside the phone), zoom, targetX, targetY (frame px)];
// each move uses the reference glide (quick ease in, long slow tail); the phone sits at (px, py)
function phoneCam(cam, u, px, py, keys) {
  let [, fx, fy, z, tx, ty] = keys[0];
  for (let i = 1; i < keys.length; i++) { const [tk, kx, ky, kz, ktx, kty, kd] = keys[i], g = kd ? (q => q <= 0 ? 0 : q >= 1 ? 1 : q < 0.5 ? 0.5*Math.pow(2, 20*q - 10) : 1 - 0.5*Math.pow(2, -20*q + 10))((u - tk)/kd) : gl(u, tk, 0.32, 0.9, 0.45);
    fx += (kx - fx)*g; fy += (ky - fy)*g; z *= Math.pow(kz/z, g); tx += (ktx - tx)*g; ty += (kty - ty)*g; }
  z *= 1 + 0.012*u; tx += 14*Math.sin(u*0.55); ty += 8*Math.sin(u*0.4 + 1);   // slow push + sway that returns to centre
  const sx = px + 16 + fx, sy = py + 16 + fy;
  cam.style.transformOrigin = '0 0'; cam.style.transform = `translate(${tx - sx*z}px,${ty - sy*z}px) scale(${z})`;
}
const easeOutCrit = x => x <= 0 ? 0 : 1 - (1 + 22*x)*Math.exp(-22*x);   // critically damped: settles in ~0.3 s, never overshoots
const pop = (el, u, t0, show = true, dy = 40) => { if (HIG) { const s = easeOutCrit(u - t0); Object.assign(el.style, {opacity: show && u >= t0 ? 1 : 0, transform:`translate(0,${(1 - s)*24}px) scale(${0.92 + 0.08*s})`}); return; } const s = spring(u - t0, {k:320, c:23}); Object.assign(el.style, {opacity: show && u >= t0 ? 1 : 0, transform:`translate(0,${(1 - s)*dy}px) scale(${0.6 + 0.4*s})`}); };   // a subtle bounce: ~7% overshoot, settles in ~0.45 s
const typeIn = (el, str, u, t0, t1) => { el.innerHTML = u < t0 ? '' : ctyped(str, clamp((u - t0)/(t1 - t0)*str.length, 0, str.length), t1, u); };
function pcap(el, txt, u, t0, x, y, size, col) { el.style.fontSize = size + 'px'; if (col) el.style.color = col; el.style.left = x + 'px'; el.style.top = y + 'px'; typeIn(el, txt, u, t0, t0 + Math.min(0.6, txt.length*0.035)); }
// the thread on Mummy's phone. ask: her two questions; Mummy starts an answer, deletes it, sends "We'll see."; read.
// win: next term the same question; Mummy forwards her PayWella record; Tolu: a heart. Both end by pulling out to the whole phone.

function nightRoom(sh, u, side) {
  if (!NIGHT) return; let b = sh.querySelector('.npool'); if (!b) { sh.insertAdjacentHTML('afterbegin', '<div class="a npool"></div>'); b = sh.querySelector('.npool'); }
  const d = 1500, x = side > 0 ? W - d*0.35 + 60*Math.sin(u*0.5) : -d*0.65 + 60*Math.sin(u*0.5), y = H*0.62 - d/2 + 40*Math.cos(u*0.4);
  Object.assign(b.style, {left:x + 'px', top:y + 'px', width:d + 'px', height:d + 'px', borderRadius:'50%', zIndex:0,
    background:'radial-gradient(closest-side,rgba(31,201,8,1) 0%,rgba(31,201,8,.96) 22%,rgba(30,187,8,.82) 34%,rgba(25,150,9,.58) 46%,rgba(19,109,11,.34) 58%,rgba(12,70,8,.16) 70%,rgba(8,40,7,.06) 82%,rgba(4,21,5,0) 100%)', filter:'blur(60px)'});
}

// Tolu's avatar centre in screen coordinates of her phone (layout offsets only, no transforms), for the globe -> avatar match
const avatarPT = () => { let e = $('phPT').querySelector('.pav'), x = e.offsetWidth/2, y = e.offsetHeight/2;
  while (e && !e.classList.contains('scr')) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; };
function nightPhone(el, u, ry = -12, rx = 6, rz = -3, grow = null) {
  if (!NIGHT) return; const k = ex(u, 0, 0.11), spin = grow === null ? 78*(1 - k) : 0; if (grow !== null) { ry *= grow; rx *= grow; rz *= grow; }    // edge-on -> settled, exponential like the reference
  el.style.transformOrigin = '50% 50%'; el.style.transform = `perspective(3200px) rotateY(${ry + spin + (grow ?? 1)*2*Math.sin(u*0.6)}deg) rotateX(${rx + (grow ?? 1)*Math.sin(u*0.45)}deg) rotateZ(${rz}deg)`;
}

// a soft light sweep crosses the phone screen (diagonal band, once per cue, 0.9 s, exponential in-out); the screen glows as it passes
function nightSweep(ph, u, cues) {
  if (!NIGHT) return; const scr = ph.querySelector('.scr'); let b = scr.querySelector('.nsw');
  if (!b) { scr.insertAdjacentHTML('beforeend', '<div class="nsw" style="position:absolute;top:-20%;bottom:-20%;width:70%;left:0;z-index:20;pointer-events:none;background:linear-gradient(105deg,rgba(255,255,255,0) 0%,rgba(190,245,205,.16) 32%,rgba(255,255,255,.55) 50%,rgba(190,245,205,.16) 68%,rgba(255,255,255,0) 100%);box-shadow:none"></div>'); b = scr.querySelector('.nsw'); }
  const c = cues.find(c => u > c && u < c + 0.9); if (c === undefined) { b.style.opacity = 0; return; }
  const k = (u - c)/0.9, e = k < 0.5 ? 0.5*Math.pow(2, 20*k - 10) : 1 - 0.5*Math.pow(2, -20*k + 10);
  Object.assign(b.style, {opacity: 1, transform: `translateX(${-110 + 280*e}%)`});
}
function phoneThread(u, win) {
  $('sPT').style.display = 'block'; nightRoom($('sPT'), u, win ? -1 : 1); nightPhone($('phPT'), u, win ? 12 : -10, 6, -3, win ? null : (q => q*q*(3 - 2*q))(clamp(u/0.8, 0, 1))); nightSweep($('phPT'), u, win ? [0.2, 3.0] : [0.15, 4.05]); const px = win ? 1080 : CX - PHN.w/2, py = 120;
  Object.assign($('phPT').style, {left:px + 'px', top:py + 'px'});
  const p1 = $('pt1'), p2 = $('pt2'), p3 = $('pt3'), p4 = $('pt4'), p5 = $('pt5'), cm = $('ptc');
  p1.style.top = '230px'; p2.style.top = '390px'; p3.style.top = '540px'; p4.style.top = '400px'; p5.style.top = '690px';
  if (!win) {
    pop(p1, u, 0.05); pop(p2, u, 0.85); pop(p3, u, 3.35);
    // the gradient line passes across the new bubble and the words appear behind it (0.4 s), then it is gone
    { const k = clamp((u - 3.5)/0.42, 0, 1), e = k < 0.5 ? 0.5*Math.pow(2, 20*k - 10) : 1 - 0.5*Math.pow(2, -20*k + 10), x = -60 + 175*e;
      $('ptsw').style.left = x + '%'; $('ptsw').style.opacity = k > 0 && k < 1 ? 1 : 0;
      $('ptw').style.clipPath = `inset(0 ${clamp(100 - (x + 45), 0, 100)}% 0 0)`;
      const dots = $('ptd'); dots.style.opacity = u < 3.5 ? 1 : clamp(1 - (u - 3.5)/0.12, 0, 1);
      [...dots.children].forEach((d, i) => { d.style.transform = `translate(0,${-6*Math.max(0, Math.sin((u - i*0.09)*14))}px)`; }); } p4.style.opacity = 0; p5.style.opacity = 0;
    // she starts typing an honest answer, stops, deletes it, and types the easy one
    const a = 'We never save rea', del = clamp((u - 2.45)/0.3, 0, 1);
    if (u < 2.45) cm.innerHTML = u < 1.5 ? '<span style="color:#9aa39c">Message</span>' : ctypedRaw(a, clamp((u - 1.5)/0.75*a.length, 0, a.length), 2.25, u);
    else if (u < 2.8) cm.innerHTML = ctypedRaw(a, a.length*(1 - del), 99, u);
    else if (u < 3.35) cm.innerHTML = ctypedRaw("We'll see.", clamp((u - 2.85)/0.35*10, 0, 10), 3.2, u);
    else cm.innerHTML = '<span style="color:#9aa39c">Message</span>';
    $('pts').style.transform = `scale(${u >= 3.3 && u < 3.42 ? 0.86 : 1})`;
    $('ptk').innerHTML = TK(u > 3.9 ? (HIG ? '#1B74B0' : '#3FA2E0') : (HIG ? '#7d867f' : '#9aa39c'));
    phoneCam($('camPT'), u, px, py, [...(NIGHT ? [[0, ...avatarPT(), 505/76*1.052, 977.5, 621], [0, 300, 300, 1.9, CX, CY, 0.8]] : [[0, 300, 300, 1.9, CX, CY]]), [0.85, 300, 430, 1.75, CX, CY], [1.45, 300, 1190, 1.6, CX, CY], [3.35, 400, 590, 1.6, CX, CY], [4.0, 310, 650, 0.8, CX, CY]]);
    $('ptcap').innerHTML = '';
  } else {
    pop(p1, u, 0.5); p2.style.opacity = 0; p3.style.opacity = 0; pop(p4, u, 1.5); p4.style.top = '400px'; pop(p5, u, 2.6); p5.style.top = '640px';
    cm.innerHTML = '<span style="color:#9aa39c">Message</span>'; $('pts').style.transform = '';
    phoneCam($('camPT'), u, px, py, [[0, 300, 300, 1.0, 1080 + 330, CY], [1.5, 340, 470, 1.35, 1400, CY], [2.6, 300, 700, 1.35, 1400, CY], [3.4, 310, 650, 0.8, 1400, CY]]);
    pcap($('ptcap'), 'Next term, she asks again.', u, 0.05, 150, CY - 40, 64);
  }
}
// her chats: everyone's request answered and paid, one after another; Tolu's message last, unread
function phoneList(u) {
  $('sPL').style.display = 'block'; nightRoom($('sPL'), u, -1); nightPhone($('phPL'), u, 12); nightSweep($('phPL'), u, [0.1, 2.3]); const px = 1080, py = 40; Object.assign($('phPL').style, {left:px + 'px', top:py + 'px'});
  LROWS.forEach((r, i) => pop($('pl'+i), u, 0.15 + i*0.32, true, 60));
  const b = $('plb'), sb = spring(u - 1.75, 'snappy'); b.style.transform = `scale(${sb})`;
  phoneCam($('camPL'), u, px, py, [[0, 310, 520, 0.95, 1390, CY], [2.3, 310, 710, 1.42, 1380, CY]]);
  pcap($('plcap'), 'Little by little, it goes.', u, 0.3, 150, CY - 40, 72);
}
// PayWella: say it (her words), see it (the details), approve it (her PIN), saved
function phonePW(u) {
  $('sPW').style.display = 'block'; nightRoom($('sPW'), u, -1); nightPhone($('phPW'), u, 12); nightSweep($('phPW'), u, [0.1, 3.0, 6.2]); const px = 1080, py = 60; Object.assign($('phPW').style, {left:px + 'px', top:py + 'px'});
  const w1 = $('pw1'), w2 = $('pw2'), w3 = $('pw3'), cm = $('pwc'), sheet = $('pwp');
  w1.style.top = '240px'; w2.style.top = '420px';
  const q = "Save ₦1,000 for Tolu's school fees";
  cm.innerHTML = u < 1.8 ? (u < 0.3 ? '<span style="color:#9aa39c">Message</span>' : ctypedRaw(q, clamp((u - 0.3)/1.2*q.length, 0, q.length), 1.5, u)) : '<span style="color:#9aa39c">Message</span>';
  $('pws').style.transform = `scale(${u >= 1.7 && u < 1.82 ? 0.86 : 1})`;
  pop(w1, u, 1.8);
  w2.innerHTML = u < 2.85 ? [0,1,2].map(i => `<i style="display:inline-block;width:14px;height:14px;margin:8px 5px 8px 0;border-radius:50%;background:#8d988f;opacity:${0.35 + 0.65*Math.max(0, Math.sin(u*9 - i*0.9))}"></i>`).join('') : 'Of course. Here are the details to check.<span class="btm">8:58 PM</span>';
  pop(w2, u, 2.2);
  pop(w3, u, 3.4, true, 60);
  // tap Approve, the PIN sheet rises, four dots fill, the sheet drops, the card becomes the saved receipt
  const tap = u >= 5.3 && u < 5.45; $('pwa').style.transform = `scale(${tap ? 0.95 : 1})`;
  const up = spring(u - 5.45, 'default') - spring(u - 6.75, 'default'); sheet.style.transform = `translate(0,${(1 - up)*560}px)`;
  [0,1,2,3].forEach(i => $('pwd'+i).style.background = u > 5.95 + i*0.17 ? G : 'transparent');
  const saved = u >= 6.9; $('pw3h').textContent = saved ? '✓ Saved' : '↗ Review saving';
  $('pwa').textContent = saved ? 'Saved ✓' : 'Approve privately'; $('pwa').style.background = saved ? '#F6F8AC' : DG; $('pwa').style.color = saved ? DG : '#fff';
  if (saved) { const s = spring(u - 6.9, 'snappy'); w3.style.transform = `scale(${0.97 + 0.03*s})`; }
  phoneCam($('camPW'), u, px, py, [[0, 300, 1190, 1.55, 1390, CY], [1.8, 360, 300, 1.5, 1390, CY], [3.4, 300, 800, 1.15, 1390, CY], [5.1, 300, 1040, 1.6, 1390, CY], [5.5, 300, 1050, 1.05, 1390, CY], [6.9, 300, 800, 1.2, 1390, CY]]);
  const c1 = $('pwcap'), c2 = $('pwcap2');
  if (u < 2.8) { pcap(c1, 'Say it.', u, 0.1, 150, CY - 60, 110); c2.innerHTML = ''; }
  else if (u < 5.2) { pcap(c1, 'See it.', u, 2.85, 150, CY - 60, 110); c2.innerHTML = ''; }
  else { pcap(c1, 'Approve it.', u, 5.2, 150, CY - 60, 110, DG); pcap(c2, 'Nothing moves without your PIN.', u, 5.6, 154, CY + 80, 38); }
  if (u < 5.2) c1.style.color = '#111';
}
// ---------- the film: script A ("We'll see"), as segments [duration, render(u)] ----------
// run(): plays an existing shot's own time span [a, b] at 1/1.2 speed; when the segment is longer, the shot holds at h
// (its local hold time goes to X[key]) while the whole frame keeps a slow breathing push, so nothing freezes.

// The opening coin of the Monica film, measured frame by frame (videos/reference/monica-ref/STUDY.md §6), applied to our arrow:
// it flies in from ~6.8x while turning in plane, flips a full turn about the horizontal axis (slow start, speed peak at 0.87 s,
// then an exponential settle), dips ~2% of the frame at the flip and springs back with a small overshoot, and its glow and
// brightness rise as it turns to face us.
function coinArrow(el, r) {
  // fly-in: from 4.5x, decelerating (exponential ease-out over ~1.2 s) so the eye can follow it, then a small hop as it lands
  const fin = 1 - Math.exp(-r/0.32), S = 1 + 3.5*(1 - fin) + 0.06*(spring(r - 0.95, {k:260, c:13}) - spring(r - 1.1, {k:260, c:13}));
  const rz = -140*(1 - fin), P = gl(r, 1.6, 0.22, 0.3), th = 360*P;
  const bump = {k:300, c:14}, dy = 0.02*H*(spring(r - 1.42, bump) - spring(r - 1.65, bump));
  const face = Math.abs(Math.cos(th*Math.PI/180)), lit = clamp(0.45 + 0.55*clamp(r/1.2, 0, 1), 0, 1)*(0.5 + 0.5*face);
  el.style.transform += ` translate(0,${dy/(parseFloat(el.style.transform.split('scale(')[1]) || 1)}px) scale(${S})`;
  el.firstChild.style.transform = `perspective(500px) rotateZ(${rz}deg) rotateX(${th}deg)`;
  // the coin's light: a bright rim (#6FEC9E), a halo ~0.6 of its size, and a wide soft bloom, all rising as it faces us
  el.style.filter = `brightness(${(0.7 + 0.45*lit).toFixed(3)}) drop-shadow(0 0 ${(3*lit).toFixed(1)}px rgba(111,236,158,${lit.toFixed(3)})) drop-shadow(0 0 ${(22*lit).toFixed(1)}px rgba(80,220,130,${(0.95*lit).toFixed(3)})) drop-shadow(0 0 ${(64*lit).toFixed(1)}px rgba(65,174,91,${(0.6*lit).toFixed(3)}))`;
}

// NIGHT end card: the brand statement in the dark-green room (no photo, no sticky note); the arrow lands beside the name,
// the promise develops under it, and the call to action arrives last as a small label.

// NIGHT ending: the real lockup lands as before, then a light sweep crosses the logo and it glows, the promise develops
// under it word by word, and the camera keeps a slow push so the last frame still breathes.
function lockEnd(u) {
  run(Math.min(u, 2.2), 24.03, 26.09, 2.4);   // hold on the settled lockup (26.09 itself is the next shot)
  const h = Math.max(0, u - 2.2), c16 = $('cam16'), z = 1 + 0.035*(1 - Math.exp(-h/1.6));
  if (h > 0) c16.style.transform = `translate(${CX}px,${CY}px) scale(${z}) translate(${-CX}px,${-CY}px) ` + c16.style.transform;
  // the sweep: one soft white band, 1.0 s, exponential in-out, masked to the logo's own shape
  const k = clamp((u - 2.35)/1.0, 0, 1), e = k < 0.5 ? 0.5*Math.pow(2, 20*k - 10) : 1 - 0.5*Math.pow(2, -20*k + 10), sw = $('lsw16');
  Object.assign(sw.style, {left:0, top:0, width:$('lk16').style.width, height:$('lk16').style.height, opacity: k > 0 && k < 1 ? 1 : 0,
    background:'linear-gradient(105deg,rgba(255,255,255,0) 42%,rgba(235,255,240,.55) 47%,rgba(255,255,255,.95) 50%,rgba(235,255,240,.55) 53%,rgba(255,255,255,0) 58%) no-repeat',
    backgroundSize:'300% 100%', backgroundPosition:`${100 - 100*e}% 0`,
    clipPath:`polygon(0 0,100% 0,100% ${262/443*100}%,${425/1090*100}% ${262/443*100}%,${425/1090*100}% 100%,0 100%)`});   // same parts as the visible logo: never the file's hidden tagline
  // the glow rises as the band passes and settles to a soft halo that stays
  const g = h > 0 ? Math.exp(-Math.pow((u - 2.85)/0.45, 2)) : 0, rest = 0.35*clamp((u - 2.6)/0.6, 0, 1), L = Math.max(g, rest);
  c16.style.filter = L > 0.01 ? `drop-shadow(0 0 ${(4 + 8*L).toFixed(1)}px rgba(111,236,158,${(0.7*L).toFixed(3)})) drop-shadow(0 0 ${(30*L).toFixed(1)}px rgba(65,174,91,${(0.5*L).toFixed(3)}))` : 'none';
  // the promise, under the logo
  let c = $('lt16'); if (!c) { $('s16').insertAdjacentHTML('beforeend', '<div class="a" id="lt16" style="left:0;width:100%;text-align:center;font-family:I;font-weight:500;font-size:36px;letter-spacing:-.01em;white-space:nowrap;color:#8FD9A3;z-index:5"></div>'); c = $('lt16'); }
  c.style.top = CY + 650*443/1090/2 + 44 + 'px';
  c.style.transform = h > 0 ? `translate(0,${CY*(z - 1)*0.6}px) scale(${z})` : '';
  c.innerHTML = u > 2.7 ? devWords('keeps count. In the WhatsApp you already use.', (u - 2.7)*30) : '';
}
function endCard(u) {
  shotST(u, 'PayWella', 'keeps count. In the WhatsApp you already use.', true);
  let c = $('endL'); if (!c) { $('s9b').insertAdjacentHTML('beforeend', '<div class="a" id="endL" style="left:0;width:100%;text-align:center;font-family:I;font-weight:600;letter-spacing:.02em;white-space:nowrap;color:#7C827E"></div>'); c = $('endL'); }
  c.style.display = 'block'; c.style.fontSize = '30px'; c.style.top = CY + 170 + 'px';
  c.innerHTML = u > 1.9 ? devWords('Say hi on WhatsApp  ·  paywella.app', (u - 1.9)*30) : '';
}
function run(u, a, b, dur, h = null, key = null) {
  const span = (b - a)*1.2; let t, hl = -1;
  if (dur <= span || h === null) t = a + (b - a)*u/dur;
  else { const ex0 = dur - span, p = (h - a)*1.2; if (u < p) t = a + u/1.2; else if (u < p + ex0) { t = h; hl = u - p; } else { t = h + (u - p - ex0)/1.2; hl = ex0; } }
  if (key) X[key] = hl; seek(Math.min(t, b - 1e-4));   // never step onto the next shot's first frame (float rounding at a segment's end)
  if (hl > 0) { const sh = [...st.querySelectorAll('.sh')].find(e => e.style.display === 'block'), e = eo(hl, 0, 0.4, 1.4, 0.6);
    if (sh) sh.style.transform = `translate(0,${-5*K*e}px) scale(${1 + 0.025*e})`; }
}
// the jar (the user's own Flow clip, keyed off black): a coin goes in, the hand leaves, the coins settle. 96 frames, 24 fps.
// Every frame is a preloaded <img>; seek shows exactly one, so the clip is a pure function of time.
st.insertAdjacentHTML('beforeend', `<div class="sh" id="sJR"><div class="cam" id="camJR">${[...Array(96)].map((_, i) =>
  `<img class="a jrf" id="jr${i}" src="footage/jar/f${String(i + 1).padStart(3, '0')}.png" style="display:none;width:720px;height:1280px;left:0;top:0">`).join('')}</div>
  <div class="pcap" id="jrcap"></div></div>`);
window.__preload = (window.__preload || []).concat([...document.querySelectorAll('.jrf')].map(im => im.decode ? im.decode().catch(() => {}) : Promise.resolve()));
function jarShot(u) {
  $('sJR').style.display = 'block';
  const f = clamp(Math.floor(u*24), 0, 95);
  document.querySelectorAll('.jrf').forEach((im, i) => im.style.display = i === f ? 'block' : 'none');
  // clip placed right of centre, top at the frame top; a slow push towards the jar mouth (camera never still)
  const z0 = 1080/1280, px = 1360 - 360*z0, cam = $('camJR');
  const z = z0*(1 + 0.06*eo(u, 0, 1.2, 2.5, 0.5)), fx = 1360, fy = 560;
  cam.style.transformOrigin = '0 0';
  cam.style.transform = `translate(${fx - (fx - px)*z/z0}px,${fy - (fy + 50)*z/z0}px) scale(${z})`;
  pcap($('jrcap'), 'Little by little, it stays.', u, 0.1, 150, CY - 40, 72);
}
// Part A tells the story on her phone (the guilt); Part B shows PayWella in the reverse-engineered reference UI.
// NIGHT: behind the globe, the WhatsApp header's colour floods out (accelerating) until the frame is white; the next shot starts
// on her phone zoomed in so her avatar sits exactly where the globe was, and pulls out
function orbFlood(u) {
  // the green room brightens to the phone's white behind her face: it lifts through lighter greens to pure white
  // (never through black or grey), slowly, with an ease in and out over the last 0.7 s of the shot
  const o = $('orb'); let f = $('flood3'); if (!f) { o.insertAdjacentHTML('beforebegin', '<div class="a" id="flood3" style="left:-10%;top:-10%;width:120%;height:120%"></div>'); f = $('flood3'); }
  const k = clamp((u - 0.5)/0.7, 0, 1), e = k*k*(3 - 2*k);
  const stops = [[4, 21, 5], [22, 92, 34], [120, 196, 140], [214, 240, 219], [255, 255, 255]], x = e*(stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), q = x - i;
  const c = stops[i].map((v, j) => Math.round(v + (stops[i + 1][j] - v)*q));
  Object.assign(f.style, {display: k > 0 ? 'block' : 'none', opacity: 1, background: `rgb(${c})`}); f.dataset.e = e;
}
// scale a camera layer about the frame centre, on top of whatever the shot set this frame
const zoomAbout = (el, z) => { el.style.transform = `translate(${CX}px,${CY}px) scale(${z}) translate(${-CX}px,${-CY}px) ` + (el.style.transform || ''); };
const SEGS = [
  // ---- Part A: the story (WhatsApp, the pain, the guilt)
  [NIGHT ? 2.2 : 1.8, u => { X.r1 = u; run(u, 0, 1.47, NIGHT ? 2.2 : 1.8, 1.0); }],                                   // "Mummy," (NIGHT: longer, so the arrow's entrance can be watched)
  [1.2, u => { run(u, 2.81, 3.70, 1.2, 3.6); if (NIGHT) orbFlood(u); }],    // the orb becomes Tolu (NIGHT: the room floods white, her face becomes her avatar)
  [NIGHT ? 6.15 : 7.2, u => { phoneThread(u*5.0/7.2, false); if (NIGHT) zoomAbout($('camPT'), 1 - 0.08*(Math.exp(2.5*clamp((u - 5.6)/0.55, 0, 1)) - 1)/(Math.exp(2.5) - 1)); }],   // her phone: the questions, "We'll see.", read; pull out (NIGHT: still pulling out at the cut)
  [1.6, u => { run(u, 3.70, 4.31, 1.6, 4.28); if (NIGHT) zoomAbout($('s4').querySelector('.cam'), 1 + 0.08*Math.exp(-u/0.5)); }],   // "We'll see." on the giant card (NIGHT: carries on the phone's zoom-out at the same speed, ~0.17/s, then settles)
  [1.8, u => run(u, 1.47, 2.81, 1.8, 2.6)],                                // "Every parent has said it."
  [4.6, u => phoneList(u*3.8/4.6)],                                        // her chats: little by little, it goes; Tolu unread
  [2.0, u => run(u, 20.86, 22.14, 2.0, 21.9)],                             // "And on fees day…"
  [2.4, u => shotST(u, 'You never stopped saving.', 'Nobody kept count.', false, 120, '#111')],
  // ---- the turn
  [3.0, u => shotST(u, 'But what if\u2026', 'you could track your money and save, right in WhatsApp?', false, 150, '#111')],   // the turn asks; the name is kept for the ending
  // ---- Part B: PayWella in the reference UI
  [3.2, u => run(u, 22.14, 24.03, 3.2, 23.9, 'h15')],                      // types the saving, approves with the PIN
  [1.8, u => run(u, 9.11, 10.64, 1.8)],                                    // "Every evening": the field answers
  [2.4, u => run(u, 15.94, 17.89, 2.4)],                                   // the savings page
  [2.0, u => run(u, 17.89, 19.58, 2.0)],                                   // "Every naira, written down."
  [1.6, u => run(u, 19.58, 20.86, 1.6)],                                   // "Counting your days"
  [1.8, u => jarShot(u)],                                                  // the jar: little by little, it stays
  [1.6, u => run(u, 26.09, 27.41, 1.6)],                                   // the ring: "Your money, in your words."
  [1.6, u => run(u, 27.41, 28.36, 1.6, 28.2)],                             // the roll stops on "Look."
  [2.0, u => shotST(u, 'Never say \u201cwe\u2019ll see\u201d again.', 'Say hi on WhatsApp.', false, 110, '#111')],
  [1.6, u => run(u, 28.36, 29.64, 1.6)],                                   // two screens: "Say hi on WhatsApp"
  [NIGHT ? 5.2 : 2.4, u => NIGHT ? lockEnd(u) : run(u, 24.03, 26.09, 2.4)], // lockup (NIGHT: the film ends here, on the real logo)
  ...(NIGHT ? [] : [[3.6, u => run(u, 29.64, 32.4, 3.6, 31.8)]]),          // the note (light version only)
];
// Glue: from the turn on, every cut is carried by PayWella's own dart in the one gradient (deep green -> green -> butter).
// It crosses the frame through the cut (a camera-style ease in-out over 0.56 s) with a soft gradient streak behind it.
// (not into or out of the lockup: the logo keeps its own dart landing)
const GLUE_FROM = 8, LOCK = SEGS.length - 2, CUTS = []; { let acc = 0; SEGS.forEach(([d], i) => { if (i >= GLUE_FROM && i !== LOCK && i !== LOCK + 1) CUTS.push(acc); acc += d; }); }
st.insertAdjacentHTML('beforeend', `<div class="a" id="glueTr" style="z-index:50;height:${150*K/2.6}px;width:${1100*K/2.6}px;border-radius:999px;background:linear-gradient(90deg,rgba(65,174,91,0),${G} 60%,${BUT});filter:blur(${14*K/2.6}px);display:none"></div>
<div class="a" id="glueD" style="z-index:51;width:${560*K/2.6}px;height:${560*67/250*K/2.6}px;background:linear-gradient(100deg,${DG},${G} 45%,${BUT});-webkit-mask:url(${A}dart.svg) 0 0/100% 100% no-repeat;mask:url(${A}dart.svg) 0 0/100% 100% no-repeat;display:none"></div>`);
function glue(T) {
  const d = $('glueD'), tr = $('glueTr'); d.style.display = tr.style.display = 'none';
  const half = 0.28, c = CUTS.find(c => T > c - half && T < c + half); if (c === undefined) return;
  const x = (T - (c - half))/(2*half), p = x < 0.5 ? 0.5*Math.pow(2, 20*x - 10) : 1 - 0.5*Math.pow(2, -20*x + 10);   // exponential in-out
  const dw = 560*K/2.6, dh = dw*67/250, cx = -dw + (W + 2*dw)*p, cy = CY + 40*K/2.6*Math.sin(Math.PI*x);
  Object.assign(d.style, {display:'block', left:cx - dw/2 + 'px', top:cy - dh/2 + 'px'});
  const tw = 1100*K/2.6, th = 150*K/2.6;
  Object.assign(tr.style, {display:'block', left:cx - tw + dw*0.1 + 'px', top:cy - th/2 + 'px', opacity: Math.sin(Math.PI*x)});
}
window.seek = T => {
  st.querySelectorAll('.sh').forEach(e => { e.style.display = 'none'; e.style.transform = ''; });
  X.h15 = -1; $('capG').innerHTML = ''; glue(T);
  const T0 = T;
  for (let i = 0; i < SEGS.length; i++) { const [d, f] = SEGS[i]; if (T < d || i === SEGS.length - 1) { f(Math.min(T, d)); break; } T -= d; }
  // never hold still: a slow circular drift (constant speed, ~8 px/s at 1080p) over every shot, scaled 1.2% so no edge shows
  const dx = 4*K/2.6*Math.sin(T0*1.0), dy = 4*K/2.6*Math.cos(T0*1.0);
  st.querySelectorAll('.sh').forEach(e => { if (e.style.display === 'block') { e.style.transformOrigin = '50% 50%'; e.style.transform = `translate(${dx}px,${dy}px) scale(1.012) ` + e.style.transform; } });
};
const ff = (name, url, desc) => new FontFace(name, `url(${url})`, desc).load().then(f => document.fonts.add(f)).catch(() => 0);
window.__preload = [ff('GSF', A + 'Inter-0.ttf', {weight:'100 549'}), ff('GSF', A + 'Inter-1.ttf', {weight:'550 749'}), ff('GSF', A + 'Inter-2.ttf', {weight:'750 1000'})   /* display face is Inter: it carries ₦ and every Yoruba, Igbo and Hausa letter (Google Sans Flex has no ₦) */, ff('I', A + 'Inter-0.ttf', {weight:'400'}), ff('I', A + 'Inter-1.ttf', {weight:'600 700'}), ff('CV', A + 'Caveat-0.ttf'),
  ...[...st.querySelectorAll('img')].map(i => i.decode().catch(() => 0))];
if (NIGHT) document.head.insertAdjacentHTML('beforeend', `<style>
/* ground: PayWella's deep green pushed to near black, lit from the middle (a light pool, not a leak) */
/* ground: flat, one solid colour per part, exactly as measured on the reference (no vignette, so no visible rings) */
.sh{background:#041505 !important}
#s9b{background:#051F04 !important}
#s6,#s7,#s8,#s9,#s10,#s11,#s12,#s13,#s14,#s15,#s16,#s17,#s18,#s19{background:#061109 !important}
#s14,#s20{background:#010603 !important}
/* type on the void: soft white display, brand-green support, a faint green bloom on display type only */
#t1,#n9b,.pcap,#tx6,#tx10,#tx15,#cap15,#tx17,#tl19,#tr19,#pl13{color:#EAF6EC !important;text-shadow:0 0 ${18*K/2.6}px rgba(65,174,91,.35)}
#l9b{color:#6FD08A !important}
.dart{filter:brightness(1.1) drop-shadow(0 0 3px rgba(111,236,158,.9)) drop-shadow(0 0 14px rgba(80,220,130,.7)) drop-shadow(0 0 40px rgba(65,174,91,.4))}
#t2,#cap12{color:#EAF6EC !important}
#wash12{background:linear-gradient(90deg,rgba(6,17,9,0),rgba(6,17,9,.96) 25%,#061109) !important}
#lw16{background:#EAF6EC !important}
#dh16{background:#061109 !important}
#tx6,#pill7,#tx10,#tx15{color:#111 !important;text-shadow:none}
/* phones sit in a green light pool */
/* the phone reads as a phone on the dark ground: a thin graphite edge, a lit metal rim (measured #6C726E on the reference), the black bezel inside, and the island */
.phn{box-shadow:0 0 0 3px #1b1d1c,0 0 0 9px #6C726E,0 0 0 11px #3F4140,0 0 0 12px rgba(255,255,255,.12) !important}
.phn .scr::after{content:'';position:absolute;left:50%;top:22px;width:190px;height:54px;margin-left:-95px;border-radius:30px;background:#050505;z-index:30}
</style>`);
})();
