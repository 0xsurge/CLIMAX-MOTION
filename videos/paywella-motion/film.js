// PayWella motion test: shots 1-5 of storyboard v3 (0-6.2 s), timings measured frame by frame from the reference.
// Pure function of t. Springs from Motion for elements; camMove (camera-style) for camera moves.
(() => {
const M = window.Motion, {spring, track, clamp, lerp} = M;
const W = FORMAT.w, H = FORMAT.h, CX = W/2, CY = H/2;
const A = '../paywella-film/assets/', P = '../paywella-storyboard/v3/photos/';
const G = '#41AE5B', DG = '#053B00', BUT = '#F9FCAD';
const camMove = (t, tc, tau) => t < tc ? 0.5*Math.exp((t-tc)/tau) : 1 - 0.5*Math.exp(-(t-tc)/tau);
const st = document.getElementById('stage');
st.innerHTML = `<style>
@font-face{font-family:I;font-weight:400;src:url(${A}Inter-0.ttf)}
@font-face{font-family:I;font-weight:700;src:url(${A}Inter-1.ttf)}
@font-face{font-family:I;font-weight:800;src:url(${A}Inter-2.ttf)}
#stage{background:#fff;font-family:I;color:#111}
.sh{position:absolute;inset:0;display:none;background:#fff;overflow:hidden}
.cam{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:${CX}px ${CY}px}
.a{position:absolute}
.dart{position:absolute;width:250px;height:67px;background:${G};-webkit-mask:url(${A}dart.svg) center/contain no-repeat;mask:url(${A}dart.svg) center/contain no-repeat;transform-origin:50% 50%}
.dot{position:absolute;width:12px;height:12px;border-radius:6px;background:${G};margin:-6px 0 0 -6px}
</style>
<div class="sh" id="s1"><div class="cam"><div class="a" id="t1" style="font:800 150px/1 I;letter-spacing:-.035em;white-space:nowrap"></div><div class="dart" id="d1"></div>${[0,1,2,3].map(i=>`<i class="dot" id="x${i}"></i>`).join('')}</div></div>
<div class="sh" id="s2"><div class="cam" id="c2"></div></div>
<div class="sh" id="s3"><div class="cam"><div class="a" id="glow3" style="border-radius:50%;background:radial-gradient(closest-side,rgba(65,174,91,.30),rgba(65,174,91,.12) 55%,rgba(65,174,91,0))"></div><div class="a" id="orb" style="border-radius:50%;overflow:hidden"></div></div></div>
<div class="sh" id="s4"><div class="cam"><div class="a" id="o4" style="border-radius:50%;overflow:hidden"></div><div class="a" id="card4" style="background:#fff;border-radius:44px;box-shadow:0 0 0 2px #eee,0 30px 70px rgba(0,0,0,.08)"><div class="a" id="t4" style="left:70px;top:50%;transform:translateY(-50%);font:400 300px/1 I;letter-spacing:-.05em;white-space:nowrap"></div></div><div class="dart" id="d4"></div></div></div>
<div class="sh" id="s5"><div class="cam"><div class="a" id="o5" style="border-radius:50%;overflow:hidden;width:70px;height:70px"><img src="${P}tolu.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 30%"></div><div class="a" id="b5" style="background:#fff;border-radius:22px;box-shadow:0 0 0 2px #eee,0 16px 40px rgba(0,0,0,.06);padding:26px 34px;font:400 40px/1 I;white-space:nowrap"></div><div class="a" id="r5" style="width:420px;height:96px;border-radius:22px;background:#E8EEE9"></div><div class="dart" id="d5"></div></div></div>`;
const $ = id => document.getElementById(id);
const imgOrb = () => `<div class="a" style="inset:0" data-swirl></div><img data-face src="${P}tolu.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%">`;
$('orb').innerHTML = imgOrb(); $('o4').innerHTML = imgOrb();
const dart = (el, x, y, w, rot = 0, op = 1, col = G) => { el.style.transform = `translate(${x-125}px,${y-33.5}px) rotate(${rot}deg) scale(${w/250})`; el.style.opacity = op; el.style.background = col; };
const typed = (str, n, accent = G) => { n = Math.floor(n); const s = str.slice(0, n); if (!s.length) return ''; if (n >= str.length && typed.done) return s; return `${s.slice(0,-1)}<span style="color:${accent}">${s.slice(-1)}</span>`; };
const chars = (t, t0, t1, len) => { typed.done = t > t1 + 0.12; return clamp((t - t0) / (t1 - t0) * len, 0, len); };
const swirl = (el, t) => { // liquid green/butter swirl, pure function of t
  const b = [[G,0],[BUT,2.1],[DG,4.2],['#9FDCAB',1.1]].map(([c,ph],i)=>{const a=t*1.9+ph, r=22+8*Math.sin(t*1.3+i);return `radial-gradient(circle at ${50+r*Math.cos(a)}% ${50+r*Math.sin(a*1.2)}%, ${c} 0%, transparent 55%)`;}).join(',');
  el.style.background = b + ',#CDEBD3'; };

// ---------- ring well (shot 2), all numbers from the reference measurements ----------
const c2 = $('c2'); c2.innerHTML = [0,1,2,3].map(i=>`<div class="a" id="rim${i}" style="border-radius:50%;background:linear-gradient(180deg,#1E7A3A 0%,${G} 4%,#8ED29E 14%,#D3EFD9 30%,#fff 50%);box-shadow:0 0 0 2px ${G},0 14px 30px rgba(5,59,0,.08)"></div><div class="a" id="flo${i}" style="border-radius:50%;background:radial-gradient(closest-side,#fff 76%,#F3FBF4 92%,#DDF2E1 100%)"></div>`).join('') + Array.from({length:12},(_,i)=>`<i class="dot" id="rd${i}"></i>`).join('') + `<div class="a" id="t2" style="font:700 30px/1 I;color:${DG};white-space:nowrap"></div><div class="dart" id="d2"></div>`;
const K = W/736; // reference px -> ours
function shot2(t) {
  const dt = t - 1.50;
  const w = (85 + 115*(1 - Math.exp(-dt/0.28))) * K;              // inner well width: hard exponential ease-out push
  const ratio = 0.37 + 0.06*(1 - Math.exp(-Math.max(dt,0)/0.06)) + Math.min(0.27*Math.exp((t-2.83)/0.2), 0.33); // hold, then accelerating tilt
  const r1 = w/2, R = [10, 6.6, 3.1, 1], cy = CY + 10;
  R.forEach((m, i) => {
    const k = 3 - i, rip = spring(dt - 0.10 - k*0.045, 'snappy');  // ripple from the arrow's landing, inner first
    const rx = r1*m*(0.9 + 0.1*rip), ry = rx*ratio, wall = Math.max(6, ry*0.16), drop = (1-rip)*18*(k+1);
    const rim = $('rim'+i), flo = $('flo'+i);
    Object.assign(rim.style, {left:CX-rx+'px', top:cy-ry+drop+'px', width:rx*2+'px', height:ry*2+'px'});
    Object.assign(flo.style, {left:CX-rx*.985+'px', top:cy-ry*.985+wall+drop+'px', width:rx*1.97+'px', height:ry*1.97+'px'});
    if (i < 3) { const d = r1*(m + R[i+1])/2;
      [[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b],j)=>{ const el=$('rd'+(i*4+j)); el.style.left=CX+a*d+'px'; el.style.top=cy+wall*.5+b*d*ratio+drop+'px'; el.style.transform=`scale(${spring(dt-0.2-i*0.05,'snappy')})`; }); }
  });
  const txt = 'Day after day.', n = chars(t, 1.66, 2.45, txt.length), fs = r1*0.17;
  const t2 = $('t2'); t2.style.fontSize = fs+'px'; t2.innerHTML = typed(txt, n);
  const tw = t2.offsetWidth; t2.style.left = CX - tw/2 + 'px'; t2.style.top = cy + r1*ratio*0.16 - fs*0.55 + 'px';
  // the arrow dives in from top-right, lands in the centre (1.50-1.62), then rests as the caret / full stop
  const land = spring(dt, 'snappy');
  const ax = lerp(CX+420, CX + tw/2 + fs*0.55, land), ay = lerp(-80, cy + r1*ratio*0.16, land);
  dart($('d2'), ax, ay, lerp(120, fs*1.1, land), lerp(110, 0, spring(dt-0.05,'default')));
}

function seek(t) {
  ['s1','s2','s3','s4','s5'].forEach(s => $(s).style.display = 'none');
  if (t < 1.47) { // ---- shot 1: arrow, four dots, "₦1,000" types (0.22-0.56), slow drift
    $('s1').style.display = 'block';
    const cam = $('s1').firstChild; cam.style.transform = `translate(${-18*t}px,${10*t}px) scale(${1 + 0.03*t})`;
    const txt = '₦1,000', n = chars(t, 0.22, 0.56, txt.length), el = $('t1');
    el.innerHTML = typed(txt, Math.max(n, 0)) || '&#8203;';
    const tw = n > 0 ? el.offsetWidth : 0, gw = track(t, [{t:0,v:0},{t:0.22,v:560,spring:'default'}]) , x0 = CX - (gw + 140)/2; el.style.left = x0+'px'; el.style.top = CY-75+'px';
    dart($('d1'), x0 + tw + 70 - 60*(1-spring(t,'snappy')), CY + 6, 110, 0);
    [[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b],i)=>{ const d=$('x'+i), s=spring(t-0.17-i*0.02,'snappy'); d.style.left=CX+a*330+'px'; d.style.top=CY+b*150+'px'; d.style.transform=`scale(${s})`; d.style.background=BUT; d.style.boxShadow='0 0 0 2px #E3E9B0'; });
  } else if (t < 2.81) { $('s2').style.display = 'block'; shot2(t);
  } else if (t < 3.70) { // ---- shot 3: orb grows (25 px -> 60% of frame height in 0.34 s), swirl resolves into Tolu
    $('s3').style.display = 'block'; const dt = t - 2.83;
    $('s3').firstChild.style.transform = `translate(${-12*dt}px,0) scale(${1+0.02*dt})`;
    const d = lerp(65, 0.6*H, spring(dt, 'default')), o = $('orb');
    Object.assign(o.style, {left:CX-d/2+'px', top:CY-d/2+'px', width:d+'px', height:d+'px', boxShadow:`0 0 0 ${d*0.05}px rgba(65,174,91,.16)`}); const g=$('glow3'), gd=d*1.9; Object.assign(g.style,{left:CX-gd/2+'px',top:CY-gd/2+'px',width:gd+'px',height:gd+'px'});
    swirl(o.querySelector('[data-swirl]'), t);
    const f = o.querySelector('[data-face]'), dev = spring(dt - 0.38, 'heavy'); f.style.opacity = dev; f.style.transform = `scale(${1.35 - 0.35*dev})`;
  } else if (t < 4.31) { // ---- shot 4: orb jumps small left, empty card 2 frames, "Mummy," types huge, card drifts left
    $('s4').style.display = 'block'; const dt = t - 3.72;
    $('s4').firstChild.style.transform = `translate(${-60*dt}px,0)`;
    const o = $('o4'), od = 190; Object.assign(o.style, {left:170+'px', top:CY-od/2+'px', width:od+'px', height:od+'px', boxShadow:'0 0 0 10px rgba(65,174,91,.16)'});
    swirl(o.querySelector('[data-swirl]'), t);
    const c = $('card4'); Object.assign(c.style, {left:420+'px', top:CY-230+'px', width:1280+'px', height:460+'px'});
    const n = chars(t, 3.84, 4.27, 6); $('t4').innerHTML = typed('Mummy,', n);
    const tw = n > 0 ? $('t4').offsetWidth : 0; dart($('d4'), 420 + 70 + tw + 90, CY + 20, 120, 0);
  } else { // ---- shot 5: axial jump cut OUT mid-typing; empty grey reply at 5.11; arrow droops and falls
    $('s5').style.display = 'block'; const dt = t - 4.33;
    const driftX = 40*camMove(t, 4.9, 0.6), driftY = -70*camMove(t, 6.05, 0.25);
    $('s5').firstChild.style.transform = `translate(${driftX}px,${driftY}px) scale(${1 + 0.02*dt})`;
    const q = 'Mummy, how much we don save?', n = chars(t, 4.30, 5.06, q.length);
    const b = $('b5'); b.innerHTML = typed(q, Math.max(n, 7));
    const bw = 700, bx = CX - bw/2 + 40, by = CY - 120; Object.assign(b.style, {left:bx+'px', top:by+'px'});
    Object.assign($('o5').style, {left:bx-95+'px', top:by+8+'px'});
    const r = $('r5'), rs = spring(t - 5.11, 'snappy'); Object.assign(r.style, {left:bx+260+'px', top:by+150+'px', transform:`scale(${0.85+0.15*rs})`, opacity: rs > 0.01 ? 1 : 0, transformOrigin:'0 0'});
    // the arrow arrives at the empty reply (5.15), hovers, then droops and falls out of frame (5.65+)
    const arrive = spring(t - 5.15, 'default'), fall = Math.max(0, t - 5.65);
    const ax = lerp(bx + 260 + 520, bx + 260 + 470, arrive) - fall*60, ay = by + 198 + 900*fall*fall + 6*Math.sin(t*9)*(fall > 0 ? 0 : 1);
    const rot = 180 + track(t, [{t:0, v:0}, {t:5.65, v:-70, spring:'default'}]);
    dart($('d5'), ax, ay, 70, rot, arrive > 0.01 ? 1 : 0);
  }
}
window.seek = seek;
window.__preload = [...['Inter-0','Inter-1','Inter-2'].map(f => new FontFace('I', `url(${A}${f}.ttf)`, {weight: {'Inter-0':'400','Inter-1':'700','Inter-2':'800'}[f]}).load().then(ff => document.fonts.add(ff)).catch(()=>0)),
  ...[...st.querySelectorAll('img')].map(i => i.decode().catch(()=>0))];
})();
