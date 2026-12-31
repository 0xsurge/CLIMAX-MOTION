// PayWella motion test, shots 1-5 (0-6.2 s). Every curve is fitted to the reference, measured frame by frame
// (18 fps source, 736 px wide; K maps reference px to ours). Display face: Google Sans Flex (OFL), UI face: Inter.
// Pure function of t: springs (Motion) for element pops, measured exponential curves for camera moves.
(() => {
const {spring, track, clamp, lerp} = window.Motion;
const W = FORMAT.w, H = FORMAT.h, CX = W/2, CY = H/2, K = W/736;
const A = '../paywella-film/assets/', P = '../paywella-storyboard/v3/photos/', FD = 'assets/fonts/';
const G = '#41AE5B', DG = '#053B00', BUT = '#F9FCAD';
const ex = (t, tc, tau) => t < tc ? 0 : 1 - Math.exp(-(t - tc)/tau);   // ease-out from tc
const ei = (t, tc, tau) => Math.exp(Math.min(0, t - tc)/tau);          // ease-in reaching 1 at tc
const ARW = `<svg viewBox="0 0 120 120"><path d="M112 60L10 22L40 60L10 98Z" stroke-width="5" stroke-linejoin="round"/></svg>`;   // bare arrowhead: no shaft, no circle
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
<div class="sh" id="s1"><div class="cam"><div class="a D" id="t1" style="font-size:104px;font-weight:600;letter-spacing:-.02em;white-space:nowrap;line-height:1"></div><div class="dart" id="d1">${ARW}</div>${[0,1,2,3].map(i=>`<i class="dot" id="x${i}"></i>`).join('')}</div></div>
<div class="sh" id="s2"><canvas id="cv" width="${Math.round(W*DPR)}" height="${Math.round(H*DPR)}" class="a" style="left:0;top:0;width:${W}px;height:${H}px"></canvas><div class="a" id="o2" style="inset:0"></div></div>
<div class="sh" id="s3"><div class="cam"><div class="a" id="g3"></div><div class="a orb" id="orb"></div></div></div>
<div class="sh" id="s4"><div class="cam"><div class="a" id="g4"></div><div class="a orb" id="o4"></div><div class="a" id="card4" style="background:#fff;border-radius:22px;box-shadow:0 0 0 1.5px #ececec,0 24px 60px rgba(20,40,25,.07)"><div class="a D" id="t4" style="font-size:308px;font-weight:400;letter-spacing:-.035em;white-space:nowrap;line-height:1"></div></div><div class="dart" id="d4">${ARW}</div></div></div>
<div class="sh" id="s5"><div class="cam"><div class="a" style="width:84px;height:84px;border-radius:50%;overflow:hidden" id="o5"><img src="${P}girl.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 42%"></div><div class="a D" id="b5" style="width:470px;background:#fff;border-radius:12px;box-shadow:0 0 0 1.5px #ececec,0 14px 36px rgba(20,40,25,.06);padding:24px 32px;font-size:44px;line-height:1.12;font-weight:400;letter-spacing:-.01em"></div><div class="a" id="m5" style="width:84px;height:84px;border-radius:50%;overflow:hidden;transform-origin:50% 50%"><img src="${P}mum.jpg" style="width:100%;height:100%;object-fit:cover;object-position:55% 22%"></div><div class="a" id="r5" style="width:558px;height:146px;border-radius:12px;background:#E6ECE7;transform-origin:0 0"></div><div class="dart" id="d5">${ARW}</div></div></div>`;
const $ = id => document.getElementById(id);
const orbHTML = `<div class="a" style="inset:0" data-swirl></div><img data-face src="${P}girl.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 42%">`;
$('orb').innerHTML = orbHTML; $('o4').innerHTML = orbHTML;
const glow = (el, cx, cy, d) => Object.assign(el.style, {left:cx-d+'px', top:cy-d+'px', width:2*d+'px', height:2*d+'px', borderRadius:'50%', background:'radial-gradient(closest-side,rgba(40,60,45,.10),rgba(40,60,45,.035) 60%,rgba(40,60,45,0))'});
const dart = (el, x, y, w, rot = 0, op = 1, col = G) => { const d = w*0.75; el.style.transform = `translate(${x-60}px,${y-60}px) scale(${d/120})`; el.firstChild.style.transform = `rotate(${rot}deg)`; el.style.opacity = op; const p = el.querySelector('path'); p.style.fill = col; p.style.stroke = col; };
// typing: the newest character shows in the accent until the next one lands; settles 2 frames after the last
const typed = (str, n, tEnd, t) => { n = Math.floor(n); const s = str.slice(0, n); if (!s) return ''; if (n >= str.length && t > tEnd + 0.11) return s; return `${s.slice(0,-1)}<span style="color:${G}">${s.slice(-1)}</span>`; };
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
      px[o] = c[0]; px[o+1] = c[1]; px[o+2] = c[2]; px[o+3] = 255;
    }
  }
  cx2.putImageData(img, 0, 0);
  // text types in the inner well; the arrow is its full stop (no dots: removed at the user's request)
  let h = '';
  const txt = 'Day after day.', n = clamp((t - 1.66)/(2.40 - 1.66)*txt.length, 0, txt.length), fs = r1*0.21;
  h += `<div class="a D" id="t2" style="font-size:${fs}px;font-weight:600;color:${DG};white-space:nowrap;line-height:1;left:0;top:${cyw - fs*0.55}px">${typed(txt, n, 2.40, t)}</div>`;
  $('o2').innerHTML = h + `<div class="dart" id="d2">${ARW}</div>`;
  const t2 = $('t2'); t2.textContent = txt; const full = t2.offsetWidth; t2.innerHTML = typed(txt, n, 2.40, t);
  const aw = fs*1.25, gx = CX - (full + fs*0.35 + aw)/2; t2.style.left = gx + 'px';
  const tw = n > 0 ? t2.offsetWidth : 0, land = spring(dt, 'snappy');
  dart($('d2'), lerp(CX + 460, gx + tw + fs*0.35 + aw/2, land), lerp(-90, cyw, land), lerp(150, aw/0.75, land), lerp(112, 0, spring(dt - 0.04, 'default')));
}

function seek(t) {
  ['s1','s2','s3','s4','s5'].forEach(s => $(s).style.display = 'none');
  if (t < 1.47) {
    // ---- shot 1: mark alone at centre; dots pop right (0.17), left+top (0.28), bottom (0.39); text types on twos
    // 0.11-0.56 while the group re-centres in steps; hold; from 1.0 s an accelerating zoom to x1.2 into the cut.
    $('s1').style.display = 'block';
    const zoom = 1 + 0.03*ex(t, 0.45, 0.9) + 0.196*ei(t, 1.444, 0.13);   // ref keeps spreading slowly through the hold
    $('s1').firstChild.style.transform = `translate(${-30*ex(t, 0.5, 0.7)}px,${-8*ex(t, 0.5, 0.7)}px) scale(${zoom})`;
    const txt = '₦20,000', times = [0.111, 0.167, 0.222, 0.278, 0.333, 0.389, 0.444], n = stepChars(t, times);
    const el = $('t1'); el.innerHTML = typed(txt, n, 0.444, t) || '';
    const tw = n ? el.offsetWidth : 0, mw = 150, gap = n ? 34 : 0;
    const gx = CX - (mw + gap + tw)/2 + (n ? 0 : 18);                 // recentres as each character lands (no easing: steps, like the ref)
    dart($('d1'), gx + mw/2, CY + 4, mw, 0);
    el.style.left = gx + mw + gap + 'px'; el.style.top = CY - 52 + "px";
    const dots = [[0,-1,0.278],[1,0,0.167],[0,1,0.389],[-1,0,0.278]];
    dots.forEach(([a,b,t0],i)=>{ const d=$('x'+i), s=spring(t - t0, 'snappy'); d.style.left=CX+a*370+'px'; d.style.top=CY+b*160+'px'; d.style.transform=`scale(${s})`; d.style.background='radial-gradient(circle at 40% 35%,#fffbe6,#ecd47a 75%)'; d.style.boxShadow='0 2px 6px rgba(60,50,10,.18)'; });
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
    const txt = 'Mummy,', times = [3.833, 3.889, 3.972, 4.056, 4.139, 4.222], n = stepChars(t, times), t4 = $('t4');
    t4.innerHTML = 'Mummy,'; const full = t4.offsetWidth; t4.innerHTML = txt.slice(0, n);
    const cw = 130 + full + 150, od = 183, gap = 55, total = od + gap + cw, x0 = CX - total/2;
    const o = $('o4'); Object.assign(o.style, {left:x0+'px', top:CY-od/2+'px', width:od+'px', height:od+'px'}); glow($('g4'), x0+od/2, CY, od*0.9);
    swirl(o.querySelector('[data-swirl]'), t);
    const c = $('card4'); Object.assign(c.style, {left:x0+od+gap+'px', top:CY-225+'px', width:cw+'px', height:450+'px'});
    Object.assign(t4.style, {left:'130px', top:'72px'});
    const tw = n ? t4.offsetWidth : 0; dart($('d4'), x0 + od + gap + 130 + tw + 70, CY + 30, 120, 0);
  } else {
    // ---- shot 5: axial jump cut out; question keeps typing (to 5.0); thread scrolls up 61 ref px as the reply lands
    // (5.03, tau 0.12); creeps up; then accelerates up out of shot (ease-in to 6.22). Reply stays empty (our twist).
    $('s5').style.display = 'block';
    const sx = 7*K*ex(t, 4.33, 0.12) + 6*K*ex(t, 4.45, 0.8), sy = -6*K*ex(t, 4.4, 0.7) - 61*K*ex(t, 5.03, 0.12) - 11*K*ex(t, 5.6, 0.5) - 60*K*ei(t, 6.22, 0.06);
    $('s5').firstChild.style.transform = `translate(${sx}px,${sy}px)`;
    const q = 'Mummy, how much we don save?', n = Math.max(7, clamp(7 + (t - 4.36)/(5.0 - 4.36)*(q.length - 7), 0, q.length));
    const b = $('b5'), bx = 184*K, by = 186*K - 55; b.innerHTML = typed(q, n, 5.0, t);
    Object.assign(b.style, {left:bx+'px', top:by+'px'});
    Object.assign($('o5').style, {left:bx-106+'px', top:by+12+'px'});
    const r = $('r5'), rs = spring(t - 5.111, 'snappy'); Object.assign(r.style, {left:bx+148*K+'px', top:by+72*K+40+'px', transform:`scale(${0.92+0.08*rs})`, opacity: t >= 5.111 ? 1 : 0});
    const ms = spring(t - 5.16, 'snappy'); Object.assign($('m5').style, {left:bx+148*K+558+22+'px', top:by+72*K+40+28+'px', transform:`scale(${ms})`});
    // the arrow comes to the empty reply, hovers, then droops and falls (falls down while the thread leaves up)
    const arrive = spring(t - 5.2, 'default'), fall = Math.max(0, t - 5.7);
    const ax = bx + 148*K + 558 + lerp(270, 180, arrive) - fall*80, ay = by + 72*K + 40 + 70 - sy*0 + 1400*fall*fall;
    const rot = 180 - 75*spring(t - 5.7, 'default');
    dart($('d5'), ax, ay - sy + sy, 80, rot, t >= 5.2 ? 1 : 0);
  }
}
window.seek = seek;
const ff = (name, url, desc) => new FontFace(name, `url(${url})`, desc).load().then(f => document.fonts.add(f)).catch(() => 0);
window.__preload = [ff('GSF', FD + 'GoogleSansFlex.ttf', {weight:'100 1000'}), ff('I', A + 'Inter-0.ttf', {weight:'400'}), ff('I', A + 'Inter-1.ttf', {weight:'600 700'}),
  ...[...st.querySelectorAll('img')].map(i => i.decode().catch(() => 0))];
})();
