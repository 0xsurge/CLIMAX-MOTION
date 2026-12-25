// Climax FX: the After Effects side. ExtendScript (ES3): var only, no arrow functions, no JSON, no Array.indexOf.
// All names start with cfx_ so it never clashes with Climax Tools or Climax Ring (they share one script engine).
//
// How an effect works: applying it adds sliders named "<Effect> / <Setting>" to the layer (Effect Controls) and
// expressions that read them, so everything stays tunable after Apply. Every expression starts "// CFX <Effect>",
// text animators are named "CFX <Effect>", so cfx_remove() can take an effect off cleanly.
// Motion is a closed-form spring: Duration = settle time, Bounce 0 = no overshoot, 100 = very springy.

// ---------------------------------------------------------------- basics
function cfx_comp() { var c = app.project.activeItem; return (c && c instanceof CompItem) ? c : null; }
function cfx_isText(L) { return L instanceof TextLayer; }
function cfx_usable(L) { return !(L instanceof CameraLayer) && !(L instanceof LightLayer); }
function cfx_sel(comp) { var s = comp.selectedLayers, o = [], i; for (i = 0; i < s.length; i++) if (cfx_usable(s[i])) o.push(s[i]); return o; }
function cfx_isMine(name, label) { return name === 'CFX ' + label || name.indexOf('CFX ' + label + ' / ') === 0; }
function cfx_has(arr, v) { for (var i = 0; i < arr.length; i++) if (arr[i] === v) return true; return false; }
function cfx_num(v, d) { return (typeof v === 'number' && !isNaN(v)) ? v : d; }
function cfx_unique(comp, base) {
  var n = 1, name = base, i, taken;
  do { taken = false; for (i = 1; i <= comp.numLayers; i++) if (comp.layer(i).name === name) { taken = true; break; } if (taken) name = base + ' ' + (++n); } while (taken);
  return name;
}
function cfx_rgb(c, d) { c = (c && c.length >= 3) ? c : d; return [c[0], c[1], c[2]]; }
function cfx_tr(L, m) { return L.property('ADBE Transform Group').property(m); }
function cfx_rect(L, t) {   // visible bounds in layer space
  try { var r = L.sourceRectAtTime(t, false); if (r && r.width > 0) return r; } catch (e) {}
  return { left: 0, top: 0, width: L.width || 100, height: L.height || 100 };
}

// ---------------------------------------------------------------- controls (Effect Controls sliders)
var CFX_CTL = { s: 'ADBE Slider Control', a: 'ADBE Angle Control', c: 'ADBE Color Control', k: 'ADBE Checkbox Control', p: 'ADBE Point Control' };
function cfx_addCtl(L, label, name, type, value) {
  var m = CFX_CTL[type], e = L.property('ADBE Effect Parade').addProperty(m);
  e.name = label + ' / ' + name;
  var v = value; if (type === 'c') v = cfx_rgb(value, [1, 1, 1]); if (type === 'k') v = value ? 1 : 0;
  e.property(m + '-0001').setValue(v);
}
function cfx_ctls(L, label, list) { for (var i = 0; i < list.length; i++) cfx_addCtl(L, label, list[i][0], list[i][1], list[i][2]); }
function cfx_addFx(L, match, name) {   // a real effect, renamed; fetched again by name (adding effects invalidates older references)
  var fx = L.property('ADBE Effect Parade'), e = fx.addProperty(match); e.name = name; return fx.property(name);
}
function cfx_fxSet(e, idx, v) { try { e.property(idx).setValue(v); } catch (x) {} }

// ---------------------------------------------------------------- removing an effect
function cfx_walk(g, fn, depth) {
  if (!g || depth > 8 || !g.numProperties) return;
  for (var i = 1; i <= g.numProperties; i++) {
    var p = g.property(i); if (!p) continue;
    if (p.propertyType === PropertyType.PROPERTY) fn(p); else cfx_walk(p, fn, depth + 1);
  }
}
function cfx_strip(L, label) {
  var mark = '// CFX ' + label + '\n', fx = L.property('ADBE Effect Parade'), i, n = 0;
  cfx_walk(L, function (p) { try { if (p.canSetExpression && p.expression.indexOf(mark) === 0) { p.expression = ''; n++; } } catch (e) {} }, 0);
  for (i = fx.numProperties; i >= 1; i--) {
    var nm = fx.property(i).name;
    if (nm === label || nm.indexOf(label + ' / ') === 0) { fx.property(i).remove(); n++; }
  }
  if (cfx_isText(L)) {
    var an = L.property('ADBE Text Properties').property('ADBE Text Animators');
    for (i = an.numProperties; i >= 1; i--) if (cfx_isMine(an.property(i).name, label)) { an.property(i).remove(); n++; }
  }
  var mk = L.property('ADBE Mask Parade');
  if (mk) for (i = mk.numProperties; i >= 1; i--) if (mk.property(i).name === 'CFX ' + label) { mk.property(i).remove(); n++; }
  return n;
}

// ---------------------------------------------------------------- expression pieces
var CFX_SPRING = 'function cfxS(t, d, z) {\n' +
  '  if (t <= 0) return 0;\n  if (t >= d * 2.5) return 1;\n' +
  '  if (z < 1) {\n    var w = 4.6 / (z * d), wd = w * Math.sqrt(1 - z * z);\n' +
  '    return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t));\n  }\n' +
  '  var w2 = 6.6 / d;\n  return 1 - Math.exp(-w2 * t) * (1 + w2 * t);\n}\n';
function cfx_ref(label) { return '// CFX ' + label + '\nvar L = thisLayer, P = "' + label + ' / ";\nfunction c(n) { return L.effect(P + n)(1); }\n'; }
// timing header: T(o) is the time since this part started (In) or until it must be gone (Out); R() the spring
function cfx_head(label, dir, bounce) {
  return cfx_ref(label) + CFX_SPRING +
    (dir === 'out' ? 'var T0 = L.outPoint - c("Delay");\nfunction T(o) { return T0 - time - (o || 0); }\n'
                   : 'var T0 = L.inPoint + c("Delay");\nfunction T(o) { return time - T0 - (o || 0); }\n') +
    'function R(d, z, o) { return cfxS(T(o), Math.max(0.01, d), z); }\n' +
    'function F(d, o) { return Math.min(1, Math.max(0, R(d, 1, o))); }\n' +
    'var D = Math.max(0.01, c("Duration")), Z = ' + (bounce ? '1 - 0.7 * Math.min(100, Math.max(0, c("Bounce"))) / 100' : '1') + ';\n';
}
function cfx_delay(ctx, L, extra) {
  var base = 0;
  if (ctx.p.start === 'playhead') base = (ctx.p.dir === 'out') ? (L.outPoint - ctx.comp.time) : (ctx.comp.time - L.inPoint);
  return base + (extra || 0);
}
function cfx_timing(ctx, L, label, bounce, extra) {   // the Duration / Bounce / Delay sliders every timed effect has
  var l = [['Duration', 's', cfx_num(ctx.p.dur, 0.8)]];
  if (bounce) l.push(['Bounce', 's', cfx_num(ctx.p.bounce, 0)]);
  l.push(['Delay', 's', cfx_delay(ctx, L, extra)]);
  cfx_ctls(L, label, l);
}
function cfx_setExpr(prop, code) { prop.expression = code; }
// Position offset that works for joined or separated dimensions
function cfx_posExpr(L, label, head, body) {   // body defines var o = [x, y] and var r
  var pos = cfx_tr(L, 'ADBE Position');
  if (pos.dimensionsSeparated) {
    cfx_setExpr(cfx_tr(L, 'ADBE Position_0'), head + body + '\nvalue + o[0] * (1 - r);');
    cfx_setExpr(cfx_tr(L, 'ADBE Position_1'), head + body + '\nvalue + o[1] * (1 - r);');
  } else cfx_setExpr(pos, head + body + '\nif (value.length > 2) o.push(0);\nadd(value, mul(o, 1 - r));');
}

// ---------------------------------------------------------------- whole-layer motion (transitions, stagger)
// spec: pos ('L','R','T','B' side the layer comes from), scale (uses "Scale start"), rot (uses "Angle"),
//       blur (Gaussian), fade, dblur (directional blur), glitch
function cfx_side(side) { return side === 'L' ? '[-c("Distance"), 0]' : side === 'R' ? '[c("Distance"), 0]' : side === 'T' ? '[0, -c("Distance")]' : '[0, c("Distance")]'; }
function cfx_layerMotion(ctx, L, label, spec, extraDelay) {
  var p = ctx.p, dir = p.dir === 'out' ? 'out' : 'in';
  cfx_strip(L, label);
  cfx_timing(ctx, L, label, spec.bounce, extraDelay);
  if (spec.pos) cfx_addCtl(L, label, 'Distance', 's', cfx_num(p.dist, 200));
  if (spec.scale) cfx_addCtl(L, label, 'Scale start', 's', cfx_num(p.scale0, 0));
  if (spec.rot) cfx_addCtl(L, label, 'Angle', 's', cfx_num(p.angle, -180));
  if (spec.blur) cfx_addCtl(L, label, 'Blur', 's', cfx_num(p.blur, 30));
  if (spec.glitch) cfx_addCtl(L, label, 'Glitch shift', 's', cfx_num(p.glitch, 30));
  var h = cfx_head(label, dir, spec.bounce);
  if (spec.pos || spec.glitch) {
    var o = spec.pos ? cfx_side(spec.pos) : '[0, 0]';
    var g = spec.glitch ? '\nif (r < 0.97) { seedRandom(Math.floor(time * 24), true); o[0] += random(-1, 1) * c("Glitch shift") / Math.max(0.03, 1 - r); }' : '';
    cfx_posExpr(L, label, h, 'var r = ' + (spec.pos ? 'R(D, Z)' : 'F(D)') + ', o = ' + o + ';' + g);
  }
  if (spec.scale) cfx_setExpr(cfx_tr(L, 'ADBE Scale'), h + 'var s0 = c("Scale start") / 100, r = R(D, Z);\nmul(value, s0 + (1 - s0) * r);');
  if (spec.rot) cfx_setExpr(cfx_tr(L, 'ADBE Rotate Z'), h + 'value + c("Angle") * (1 - R(D, Z));');
  if (spec.fade) cfx_setExpr(cfx_tr(L, 'ADBE Opacity'), h + 'value * F(D * ' + (spec.fade === 'slow' ? '1' : '0.6') + ');');
  if (spec.blur) {
    var b = cfx_addFx(L, 'ADBE Gaussian Blur 2', label);
    cfx_fxSet(b, 'ADBE Gaussian Blur 2-0003', 1);   // repeat edge pixels
    cfx_setExpr(b.property('ADBE Gaussian Blur 2-0001'), h + 'c("Blur") * (1 - F(D * 0.8));');
  }
  if (spec.dblur) {
    var m = cfx_addFx(L, 'ADBE Motion Blur', label + ' / Streak');
    cfx_fxSet(m, 'ADBE Motion Blur-0001', (spec.pos === 'T' || spec.pos === 'B') ? 0 : 90);
    cfx_setExpr(m.property('ADBE Motion Blur-0002'), h + 'var a = R(D, Z), b = R(D, Z, thisComp.frameDuration);\nMath.min(400, Math.abs(a - b) * c("Distance") * 0.9);');
  }
}

// layout and order for several layers
function cfx_order(layers, how) {
  var a = layers.slice(0), i, j, t;
  if (how === 'top') a.sort(function (x, y) { return x.index - y.index; });
  else if (how === 'center') { a.sort(function (x, y) { return x.index - y.index; }); var mid = (a.length - 1) / 2, idx = []; for (i = 0; i < a.length; i++) idx.push(i); idx.sort(function (x, y) { return Math.abs(x - mid) - Math.abs(y - mid); }); var b = []; for (i = 0; i < idx.length; i++) b.push(a[idx[i]]); a = b; }
  else if (how === 'random') { var s = 7; for (i = a.length - 1; i > 0; i--) { s = (s * 16807) % 2147483647; j = s % (i + 1); t = a[i]; a[i] = a[j]; a[j] = t; } }
  return a;   // 'selection': the order you clicked them
}
function cfx_layout(comp, layers, how, gap) {
  if (!how || how === 'keep') return;
  var n = layers.length, w = 0, h = 0, i;
  for (i = 0; i < n; i++) { var r = cfx_rect(layers[i], comp.time), sc = cfx_tr(layers[i], 'ADBE Scale').value; w = Math.max(w, r.width * Math.abs(sc[0]) / 100); h = Math.max(h, r.height * Math.abs(sc[1]) / 100); }
  var cols = how === 'grid' ? Math.ceil(Math.sqrt(n)) : n, rows = Math.ceil(n / cols), cx = comp.width / 2, cy = comp.height / 2;
  for (i = 0; i < n; i++) {
    var L = layers[i], pos = cfx_tr(L, 'ADBE Position'); if (pos.numKeys > 0 || pos.dimensionsSeparated) continue;
    var x = cx, y = cy;
    if (how === 'row') x = cx + (i - (n - 1) / 2) * (w + gap);
    else if (how === 'grid') { x = cx + ((i % cols) - (cols - 1) / 2) * (w + gap); y = cy + (Math.floor(i / cols) - (rows - 1) / 2) * (h + gap); }
    else if (how === 'diagonal') { x = cx + (i - (n - 1) / 2) * (w * 0.6 + gap); y = cy + (i - (n - 1) / 2) * (h * 0.35 + gap * 0.5); }
    else if (how === 'stack') { y = cy + (i - (n - 1) / 2) * gap * 0.6; }
    // keep the layer's own anchor: move it so its visible centre lands on (x, y)
    var rr = cfx_rect(L, comp.time), ap = cfx_tr(L, 'ADBE Anchor Point').value, s = cfx_tr(L, 'ADBE Scale').value;
    var dx = (rr.left + rr.width / 2 - ap[0]) * s[0] / 100, dy = (rr.top + rr.height / 2 - ap[1]) * s[1] / 100;
    var v = pos.value; v[0] = x - dx; v[1] = y - dy; pos.setValue(v);
  }
}

// ---------------------------------------------------------------- text engine
// One text animator per part, driven by an Expression Selector so each letter, word or line runs its own spring.
var CFX_BASIS = { chars: 2, words: 3, lines: 4 };
function cfx_textGroup(L) { return L.property('ADBE Text Properties').property('ADBE Text Animators'); }
function cfx_animator(L, name, basis, props, amountCode) {
  var an = cfx_textGroup(L).addProperty('ADBE Text Animator'); an.name = name;
  an = cfx_textGroup(L).property(name);
  for (var i = 0; i < props.length; i++) {
    var pr = an.property('ADBE Text Animator Properties').addProperty(props[i][0]);
    if (props[i][1] !== undefined && props[i][1] !== null) { if (typeof props[i][1] === 'string') pr.expression = props[i][1]; else pr.setValue(props[i][1]); }
    an = cfx_textGroup(L).property(name);
  }
  var s = an.property('ADBE Text Selectors').addProperty('ADBE Text Expressible Selector');
  try { s.property('ADBE Text Range Type2').setValue(basis); } catch (e) {}
  s.property('ADBE Text Expressible Amount').expression = amountCode;
}
function cfx_orderCode(order) {
  var c = 'var n = textTotal, i = textIndex - 1, k = i;\n';
  if (order === 'rev') c += 'k = n - 1 - i;\n';
  else if (order === 'center') c += 'k = Math.abs(i - (n - 1) / 2);\n';
  else if (order === 'random') c += 'seedRandom(textIndex * 17 + 3, true); k = random() * (n - 1);\n';
  return c;
}
function cfx_v(label, expr) { return cfx_ref(label) + expr; }   // an animator value that reads a slider

// spec: basis, order, bounce, stagger (default s), parts: {pos:[x,y] exprs, scale, blur, rot, track, rotX, skew}, fade, ctls
function cfx_text(ctx, L, label, spec) {
  var p = ctx.p, dir = p.dir === 'out' ? 'out' : 'in', basis = CFX_BASIS[spec.basis] || 2, order = p.order || spec.order || 'fwd';
  cfx_strip(L, label);
  cfx_timing(ctx, L, label, spec.bounce, 0);
  if (spec.stagger !== undefined) cfx_addCtl(L, label, 'Stagger', 's', cfx_num(p.stagger, spec.stagger));
  if (spec.ctls) cfx_ctls(L, label, spec.ctls(p));
  var h = cfx_head(label, dir, spec.bounce) + cfx_orderCode(order), off = spec.stagger !== undefined ? 'k * c("Stagger")' : '0';
  var props = [], P = spec.parts || {};
  if (P.pos) props.push(['ADBE Text Position 3D', cfx_v(label, '[' + P.pos[0] + ', ' + P.pos[1] + ', 0]')]);
  if (P.scale) props.push(['ADBE Text Scale 3D', cfx_v(label, 'var s = ' + P.scale + ';\n[s, s, 100]')]);
  if (P.rot) props.push(['ADBE Text Rotation', cfx_v(label, P.rot)]);
  if (P.skew) props.push(['ADBE Text Skew', cfx_v(label, P.skew)]);
  if (P.blur) props.push(['ADBE Text Blur', cfx_v(label, 'var b = ' + P.blur + ';\n[b, b]')]);
  if (P.track) props.push(['ADBE Text Tracking Amount', cfx_v(label, P.track)]);
  if (P.rotX) { try { L.threeDPerChar = true; } catch (e) {} props.push(['ADBE Text Rotation X', cfx_v(label, P.rotX)]); }
  if (P.op) props.push(['ADBE Text Opacity', 0]);
  var amount;
  if (spec.mode === 'step') amount = h + 'var a = T(' + off + ') >= 0 ? 0 : 100;\n[a, a, a]';
  else if (spec.mode === 'osc') amount = h + 'var t = T(' + off + ');\nvar a = t < 0 ? 100 : 100 * Math.exp(-c("Decay") * t) * Math.cos(2 * Math.PI * c("Frequency") * t);\n[a, a, a]';
  else amount = h + 'var a = 100 * (1 - R(D, Z, ' + off + '));\n[a, a, a]';
  if (props.length) cfx_animator(L, 'CFX ' + label, basis, props, amount);
  if (spec.fade) cfx_animator(L, 'CFX ' + label + ' / fade', basis, [['ADBE Text Opacity', 0]], h + 'var a = 100 * (1 - F(D * 0.55, ' + off + '));\n[a, a, a]');
  return 'ok';
}

// ---------------------------------------------------------------- registry
var CFX_DEF = {}, CFX_LABELS = [];
function cfx_def(id, label, need, run) { CFX_DEF[id] = { label: label, need: need, run: run }; CFX_LABELS.push(label); }
function cfx_eachText(ctx, spec) { for (var i = 0; i < ctx.layers.length; i++) cfx_text(ctx, ctx.layers[i], ctx.label, spec); return ctx.label + ' on ' + ctx.layers.length + ' text layer' + (ctx.layers.length > 1 ? 's' : '') + '.'; }
function cfx_textFX(id, label, spec) { cfx_def(id, label, 'text', function (ctx) { return cfx_eachText(ctx, spec); }); }
function cfx_eachLayer(ctx, spec) { for (var i = 0; i < ctx.layers.length; i++) cfx_layerMotion(ctx, ctx.layers[i], ctx.label, spec, 0); return ctx.label + ' on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.'; }
function cfx_layerFX(id, label, spec) { cfx_def(id, label, 'layers', function (ctx) { return cfx_eachLayer(ctx, spec); }); }

// ---------------------------------------------------------------- TEXT (26 + 2 loops)
var D_ = 'c("Distance")', S_ = 'c("Scale start")', B_ = 'c("Blur")', A_ = 'c("Angle")';
function cDist(d) { return function (p) { return [['Distance', 's', cfx_num(p.dist, d)]]; }; }
function cMix(list) { return function (p) { var o = [], i; for (i = 0; i < list.length; i++) o.push([list[i][0], 's', cfx_num(p[list[i][1]], list[i][2])]); return o; }; }
cfx_textFX('hero', 'Hero Reveal', { basis: 'lines', parts: { scale: S_, blur: B_ }, fade: true, ctls: cMix([['Scale start', 'scale0', 60], ['Blur', 'blur', 14]]) });
cfx_textFX('slideup', 'Slide Up', { basis: 'words', stagger: 0.05, bounce: true, parts: { pos: ['0', D_] }, fade: true, ctls: cDist(40) });
cfx_textFX('wordstagger', 'Word Stagger', { basis: 'words', stagger: 0.08, bounce: true, parts: { pos: ['0', D_], blur: B_ }, fade: true, ctls: cMix([['Distance', 'dist', 30], ['Blur', 'blur', 8]]) });
cfx_textFX('letterstagger', 'Letter Stagger', { basis: 'chars', stagger: 0.03, bounce: true, parts: { pos: ['0', D_], scale: S_ }, fade: true, ctls: cMix([['Distance', 'dist', 24], ['Scale start', 'scale0', 80]]) });
cfx_textFX('wordbounce', 'Word Bounce', { basis: 'words', stagger: 0.08, bounce: true, parts: { scale: S_ }, fade: true, ctls: cMix([['Scale start', 'scale0', 0]]) });
cfx_textFX('burst', 'Burst', { basis: 'chars', stagger: 0.025, bounce: true, parts: { scale: S_, pos: ['0', D_], blur: B_ }, fade: true, ctls: cMix([['Scale start', 'scale0', 180], ['Distance', 'dist', -20], ['Blur', 'blur', 10]]) });
cfx_textFX('typewriter', 'Typewriter', { basis: 'chars', stagger: 0.05, mode: 'step', parts: { op: true } });
cfx_textFX('bounceup', 'Bounce Up', { basis: 'chars', stagger: 0.03, bounce: true, parts: { pos: ['0', D_] }, fade: true, ctls: cDist(60) });
cfx_textFX('bouncerotate', 'Bounce Rotate', { basis: 'chars', stagger: 0.04, mode: 'osc', parts: { rot: A_ }, fade: true, ctls: cMix([['Angle', 'angle', 25], ['Frequency', 'freq', 2.5], ['Decay', 'decay', 6]]) });
cfx_textFX('softbounce', 'Soft Bounce', { basis: 'chars', stagger: 0.035, bounce: true, parts: { pos: ['0', D_] }, fade: true, ctls: cDist(30) });
cfx_textFX('textiris', 'Iris Text', { basis: 'lines', parts: { scale: S_, blur: B_ }, fade: true, ctls: cMix([['Scale start', 'scale0', 140], ['Blur', 'blur', 16]]) });
cfx_textFX('elastic', 'Elastic In', { basis: 'chars', stagger: 0.03, bounce: true, parts: { scale: S_ }, fade: true, ctls: cMix([['Scale start', 'scale0', 0]]) });
cfx_textFX('wavedrop', 'Wave Drop', { basis: 'words', stagger: 0.07, bounce: true, parts: { pos: ['0', D_], rot: A_ }, fade: true, ctls: cMix([['Distance', 'dist', -60], ['Angle', 'angle', 8]]) });
cfx_textFX('trackin', 'Tracking In', { basis: 'lines', parts: { track: 'c("Tracking")', blur: B_ }, fade: true, ctls: cMix([['Tracking', 'track', 40], ['Blur', 'blur', 10]]) });
cfx_textFX('flipup', 'Flip Up', { basis: 'chars', stagger: 0.03, bounce: true, parts: { rotX: A_, pos: ['0', D_] }, fade: true, ctls: cMix([['Angle', 'angle', 90], ['Distance', 'dist', 20]]) });
cfx_textFX('blurfocus', 'Blur Focus', { basis: 'chars', stagger: 0.02, order: 'random', parts: { blur: B_ }, fade: true, ctls: cMix([['Blur', 'blur', 20]]) });
cfx_textFX('popletters', 'Pop Letters', { basis: 'chars', stagger: 0.02, order: 'random', bounce: true, parts: { scale: S_ }, fade: true, ctls: cMix([['Scale start', 'scale0', 0]]) });
cfx_textFX('cascade', 'Cascade', { basis: 'chars', stagger: 0.03, order: 'rev', bounce: true, parts: { pos: [D_, '0'] }, fade: true, ctls: cDist(40) });
cfx_textFX('linerise', 'Line Rise', { basis: 'lines', stagger: 0.12, bounce: true, parts: { pos: ['0', D_] }, fade: true, ctls: cDist(80) });
cfx_textFX('fromcenter', 'From Center', { basis: 'chars', stagger: 0.03, order: 'center', bounce: true, parts: { pos: ['0', D_], scale: S_ }, fade: true, ctls: cMix([['Distance', 'dist', 30], ['Scale start', 'scale0', 70]]) });
cfx_textFX('skewslide', 'Skew Slide', { basis: 'words', stagger: 0.06, bounce: true, parts: { pos: [D_, '0'], skew: 'c("Skew")' }, fade: true, ctls: cMix([['Distance', 'dist', 60], ['Skew', 'skew', -20]]) });

// Number Counter: the text becomes a number that counts with a spring ease
cfx_def('counter', 'Number Counter', 'text', function (ctx) {
  var p = ctx.p, dir = p.dir === 'out' ? 'out' : 'in';
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i]; cfx_strip(L, ctx.label);
    cfx_timing(ctx, L, ctx.label, false, 0);
    cfx_ctls(L, ctx.label, [['From', 's', cfx_num(p.from, 0)], ['To', 's', cfx_num(p.to, 100)], ['Decimals', 's', cfx_num(p.decimals, 0)], ['Commas', 'k', p.commas !== false]]);
    var pre = String(p.prefix || '').replace(/[\\"]/g, ''), suf = String(p.suffix || '').replace(/[\\"]/g, '');
    L.property('ADBE Text Properties').property('ADBE Text Document').expression = cfx_head(ctx.label, dir, false) +
      'var r = F(D), v = c("From") + (c("To") - c("From")) * r, d = Math.max(0, Math.min(6, Math.round(c("Decimals"))));\n' +
      'var s = v.toFixed(d);\nif (c("Commas") == 1) { var q = s.split("."); q[0] = q[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ","); s = q.join("."); }\n' +
      '"' + pre + '" + s + "' + suf + '";';
  }
  return 'Number Counter on ' + ctx.layers.length + ' text layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

// Scramble: letters decode from random characters, left to right
cfx_def('scramble', 'Scramble', 'text', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, dir = ctx.p.dir === 'out' ? 'out' : 'in'; cfx_strip(L, label);
    cfx_timing(ctx, L, label, false, 0);
    cfx_ctls(L, label, [['Stagger', 's', cfx_num(ctx.p.stagger, 0.04)], ['Amount', 's', cfx_num(ctx.p.amount, 30)], ['Rate', 's', cfx_num(ctx.p.rate, 20)]]);
    var h = cfx_head(label, dir, false) + cfx_orderCode('fwd');
    cfx_animator(L, 'CFX ' + label, 2, [['ADBE Text Character Offset', cfx_v(label, 'Math.round(c("Amount"))')]],
      h + 'var t = T(k * c("Stagger"));\nseedRandom(textIndex * 31 + Math.floor(time * c("Rate")), true);\nvar a = (t < D) ? random(-100, 100) : 0;\n[a, a, a]');
    cfx_animator(L, 'CFX ' + label + ' / fade', 2, [['ADBE Text Opacity', 0]], h + 'var a = T(k * c("Stagger") * 0.5) >= 0 ? 0 : 100;\n[a, a, a]');
  }
  return 'Scramble on ' + ctx.layers.length + ' text layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

// Glow Reveal: a bright sweep runs along the line, lighting each letter as it appears
cfx_def('glowreveal', 'Glow Reveal', 'text', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, dir = ctx.p.dir === 'out' ? 'out' : 'in'; cfx_strip(L, label);
    cfx_timing(ctx, L, label, false, 0);
    cfx_ctls(L, label, [['Stagger', 's', cfx_num(ctx.p.stagger, 0.03)], ['Color', 'c', ctx.p.color || [0.36, 0.62, 1]]]);
    var h = cfx_head(label, dir, false) + cfx_orderCode('fwd');
    cfx_animator(L, 'CFX ' + label + ' / fade', 2, [['ADBE Text Opacity', 0], ['ADBE Text Blur', cfx_v(label, '[6, 6]')]], h + 'var a = 100 * (1 - F(D * 0.4, k * c("Stagger")));\n[a, a, a]');
    cfx_animator(L, 'CFX ' + label + ' / light', 2, [['ADBE Text Fill Color', cfx_v(label, 'c("Color")')]], h + 'var t = T(k * c("Stagger"));\nvar a = t < 0 ? 0 : 100 * Math.exp(-t * 6 / D);\n[a, a, a]');
    var g = cfx_addFx(L, 'ADBE Glo2', label + ' / Glow');
    cfx_fxSet(g, 'ADBE Glo2-0002', 60); cfx_fxSet(g, 'ADBE Glo2-0003', 25); cfx_fxSet(g, 'ADBE Glo2-0004', 0.8);
  }
  return 'Glow Reveal on ' + ctx.layers.length + ' text layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

// Glide Glow: words glide in sideways and flash with colour; optional zoom and a soft pill behind the text
cfx_def('glideglow', 'Glide Glow', 'text', function (ctx) {
  var p = ctx.p;
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, dir = p.dir === 'out' ? 'out' : 'in';
    cfx_text(ctx, L, label, { basis: 'words', stagger: 0.07, bounce: true, parts: { pos: [D_, '0'], blur: '8' }, fade: true,
      ctls: function (q) { return [['Distance', 's', cfx_num(q.dist, -120)], ['Color', 'c', q.color || [0.36, 0.62, 1]], ['Glow', 's', cfx_num(q.glow, 100)]]; } });
    var h = cfx_head(label, dir, true) + cfx_orderCode('fwd');
    cfx_animator(L, 'CFX ' + label + ' / light', 3, [['ADBE Text Fill Color', cfx_v(label, 'c("Color")')]], h + 'var t = T(k * c("Stagger"));\nvar a = t < 0 ? 100 : 100 * Math.exp(-t * 5 / D);\n[a, a, a]');
    var g = cfx_addFx(L, 'ADBE Glo2', label + ' / Glow fx');
    cfx_fxSet(g, 'ADBE Glo2-0002', 55);
    cfx_setExpr(g.property('ADBE Glo2-0003'), cfx_ref(label) + '20 * c("Glow") / 100;');
    cfx_setExpr(g.property('ADBE Glo2-0004'), cfx_head(label, dir, true) + 'c("Glow") / 100 * (1.5 - F(D));');
    if (p.zoom) cfx_setExpr(cfx_tr(L, 'ADBE Scale'), cfx_head(label, dir, true) + 'mul(value, 0.9 + 0.1 * R(D * 1.6, Z));');
    if (p.background) cfx_pill(ctx.comp, L, label);
  }
  return 'Glide Glow on ' + ctx.layers.length + ' text layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});
function cfx_pill(comp, T, label) {   // rounded box that follows the text's size, parented to it, under it
  var s = comp.layers.addShape(); s.name = cfx_unique(comp, T.name + ' pill');
  var g = s.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); g.name = 'Pill';
  var rc = g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect');
  var ref = 'var T = thisComp.layer("' + T.name.replace(/"/g, '\\"') + '"), r = T.sourceRectAtTime(time, false);\n';
  rc.property('ADBE Vector Rect Size').expression = '// CFX ' + label + '\n' + ref + '[r.width + 64, r.height + 36];';
  rc = s.property('ADBE Root Vectors Group').property('Pill').property('ADBE Vectors Group').property(1);
  rc.property('ADBE Vector Rect Position').expression = '// CFX ' + label + '\n' + ref + '[r.left + r.width / 2, r.top + r.height / 2];';
  rc.property('ADBE Vector Rect Roundness').setValue(999);
  var f = s.property('ADBE Root Vectors Group').property('Pill').property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill');
  f.property('ADBE Vector Fill Color').setValue([1, 1, 1]);
  cfx_tr(s, 'ADBE Opacity').setValue(14);
  s.moveAfter(T); s.parent = T; cfx_tr(s, 'ADBE Position').setValue(cfx_tr(T, 'ADBE Anchor Point').value);
  cfx_tr(s, 'ADBE Anchor Point').setValue([0, 0]);
  s.inPoint = T.inPoint; s.outPoint = T.outPoint;
}

// Prompt Type: types word by word like an AI prompt, newest word in the accent colour, with a caret symbol
var CFX_SYMBOLS = [124, 95, 36, 8364, 163, 165, 8381, 37, 9679, 8594, 62, 94, 10022];
cfx_def('prompt', 'Prompt Type', 'text', function (ctx) {
  var p = ctx.p, sym = cfx_num(p.symbol, 124);
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label; cfx_strip(L, label);
    cfx_ctls(L, label, [['Word interval', 's', cfx_num(p.interval, 12)], ['Accent color', 'c', p.color || [0.36, 0.62, 1]], ['Symbol size', 's', cfx_num(p.symsize, 120)], ['Delay', 's', cfx_delay(ctx, L, 0)]]);
    var count = cfx_ref(label) + 'var full = "" + value, w = full.split(" ");\nvar I = Math.max(1, c("Word interval")) * thisComp.frameDuration;\n' +
      'var k = Math.max(0, Math.min(w.length, Math.floor((time - L.inPoint - c("Delay")) / I) + 1));\n';
    L.property('ADBE Text Properties').property('ADBE Text Document').expression = count + 'w.slice(0, k).join(" ") + " " + String.fromCharCode(' + sym + ');';
    var tail = cfx_ref(label) + 'var I = Math.max(1, c("Word interval")) * thisComp.frameDuration, t = time - L.inPoint - c("Delay");\n';
    cfx_animator(L, 'CFX ' + label + ' / accent', 3, [['ADBE Text Fill Color', cfx_v(label, 'c("Accent color")')]],
      tail + 'var a = (textIndex >= textTotal - 1) ? 100 * Math.max(0, 1 - (t % I) / (I * 3)) : 0;\nif (textIndex == textTotal) a = 100;\n[a, a, a]');
    cfx_animator(L, 'CFX ' + label + ' / caret', 3, [['ADBE Text Scale 3D', cfx_v(label, 'var s = c("Symbol size");\n[s, s, 100]')], ['ADBE Text Opacity', 0]],
      tail + 'var blink = (Math.floor(t * 2) % 2 == 1) ? 100 : 0;\nvar a = (textIndex == textTotal) ? blink : 0;\n[a, a, a]');
  }
  return 'Prompt Type on ' + ctx.layers.length + ' text layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

// Ambient loops for any layer
cfx_def('drift', 'Drift', 'layers', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i]; cfx_strip(L, ctx.label);
    cfx_ctls(L, ctx.label, [['Amount', 's', cfx_num(ctx.p.amount, 14)], ['Speed', 's', cfx_num(ctx.p.speed, 0.25)], ['Seed', 's', i * 3]]);
    cfx_posExpr(L, ctx.label, cfx_ref(ctx.label), 'var a = c("Amount"), f = c("Speed") * 2 * Math.PI, s = c("Seed"), r = 0;\nvar o = [-a * Math.sin(time * f + s), -a * 0.6 * Math.sin(time * f * 0.73 + s * 1.7 + 1)];');
  }
  return 'Drift on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});
cfx_def('hover', 'Hover', 'layers', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i]; cfx_strip(L, ctx.label);
    cfx_ctls(L, ctx.label, [['Height', 's', cfx_num(ctx.p.height, 10)], ['Speed', 's', cfx_num(ctx.p.speed, 0.5)], ['Tilt', 's', cfx_num(ctx.p.tilt, 1.5)]]);
    cfx_posExpr(L, ctx.label, cfx_ref(ctx.label), 'var r = 0, o = [0, c("Height") * Math.sin(time * c("Speed") * 2 * Math.PI + ' + i + ')];');
    cfx_setExpr(cfx_tr(L, 'ADBE Rotate Z'), cfx_ref(ctx.label) + 'value + c("Tilt") * Math.sin(time * c("Speed") * Math.PI + ' + i + ');');
  }
  return 'Hover on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

// ---------------------------------------------------------------- TRANSITIONS (8 single + 6 stagger)
cfx_layerFX('popin', 'Pop In', { scale: true, bounce: true, fade: true });
cfx_layerFX('spinin', 'Spin In', { scale: true, rot: true, bounce: true, fade: true });
cfx_layerFX('blurin', 'Blur', { blur: true, scale: true, fade: 'slow' });
cfx_layerFX('zoomin', 'Zoom In', { scale: true, blur: true, fade: true });
cfx_def('whippan', 'Whip Pan', 'layers', function (ctx) { return cfx_eachLayer(ctx, { pos: ctx.p.side === 'R' ? 'R' : 'L', dblur: true, fade: true }); });

cfx_def('iris', 'Iris', 'layers', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, dir = ctx.p.dir === 'out' ? 'out' : 'in'; cfx_strip(L, label);
    cfx_timing(ctx, L, label, false, 0);
    cfx_addCtl(L, label, 'Feather', 's', cfx_num(ctx.p.feather, 40));
    var r = cfx_rect(L, ctx.comp.time), cx = r.left + r.width / 2, cy = r.top + r.height / 2, a = r.width / 2, b = r.height / 2, k = 0.5523;
    var sh = new Shape();
    sh.vertices = [[cx, cy - b], [cx + a, cy], [cx, cy + b], [cx - a, cy]];
    sh.inTangents = [[-a * k, 0], [0, -b * k], [a * k, 0], [0, b * k]];
    sh.outTangents = [[a * k, 0], [0, b * k], [-a * k, 0], [0, -b * k]];
    sh.closed = true;
    var m = L.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'); m.name = 'CFX ' + label;
    m = L.property('ADBE Mask Parade').property('CFX ' + label);
    m.property('ADBE Mask Shape').setValue(sh);
    var M = Math.max(a, b);
    cfx_setExpr(m.property('ADBE Mask Feather'), cfx_ref(label) + 'var f = c("Feather");\n[f, f];');
    cfx_setExpr(m.property('ADBE Mask Offset'), cfx_head(label, dir, false) + 'var r = F(D);\n' + (-M - 10) + ' + ' + (M * 1.45 + 10) + ' * r + c("Feather") * r;');
  }
  return 'Iris on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

cfx_def('pixelscan', 'Pixel Scan', 'layers', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, dir = ctx.p.dir === 'out' ? 'out' : 'in';
    cfx_layerMotion(ctx, L, label, { glitch: true }, 0);
    cfx_ctls(L, label, [['Block size', 's', cfx_num(ctx.p.block, 40)], ['Hue shift', 's', cfx_num(ctx.p.hue, 90)]]);
    var h = cfx_head(label, dir, false);
    var mo = cfx_addFx(L, 'ADBE Mosaic', label + ' / Blocks');
    cfx_fxSet(mo, 'ADBE Mosaic-0003', 1);
    var blocks = 'var r = F(D), full = Math.max(thisLayer.width, thisLayer.height);\nvar n = r >= 0.999 ? full : Math.max(1, Math.round(full / Math.max(1, c("Block size") * Math.pow(1 - r, 1.5))));\n';
    cfx_setExpr(mo.property('ADBE Mosaic-0001'), h + blocks + 'Math.round(n * thisLayer.width / full);');
    cfx_setExpr(mo.property('ADBE Mosaic-0002'), h + blocks + 'Math.round(n * thisLayer.height / full);');
    var w = cfx_addFx(L, 'ADBE Linear Wipe', label + ' / Wipe');
    cfx_fxSet(w, 'ADBE Linear Wipe-0002', ctx.p.side === 'R' ? 270 : 90); cfx_fxSet(w, 'ADBE Linear Wipe-0003', 0);
    cfx_setExpr(w.property('ADBE Linear Wipe-0001'), h + 'var r = F(D * 0.7);\nr >= 0.999 ? 0 : 100 * (1 - r);');
    var hl = cfx_addFx(L, 'ADBE Color Balance (HLS)', label + ' / Hue');
    cfx_setExpr(hl.property('ADBE Color Balance (HLS)-0001'), h + 'var r = F(D);\nseedRandom(Math.floor(time * 12), true);\nr >= 0.99 ? 0 : random(-1, 1) * c("Hue shift") * (1 - r);');
  }
  return 'Pixel Scan on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

cfx_def('halftone', 'Halftone Reveal', 'layers', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, dir = ctx.p.dir === 'out' ? 'out' : 'in';
    cfx_layerMotion(ctx, L, label, { fade: true }, 0);
    cfx_ctls(L, label, [['Dot size', 's', cfx_num(ctx.p.dot, 24)], ['Brightness', 's', cfx_num(ctx.p.bright, 1.5)]]);
    var h = cfx_head(label, dir, false);
    var w = cfx_addFx(L, 'ADBE Linear Wipe', label + ' / Wipe');
    cfx_fxSet(w, 'ADBE Linear Wipe-0002', ctx.p.side === 'T' ? 0 : 180); cfx_fxSet(w, 'ADBE Linear Wipe-0003', 120);
    cfx_setExpr(w.property('ADBE Linear Wipe-0001'), h + 'var r = F(D * 0.6);\nr >= 0.999 ? 0 : 100 * (1 - r);');
    var ba = cfx_addFx(L, 'CC Ball Action', label + ' / Dots');
    try { cfx_setExpr(ba.property('Grid Spacing'), h + 'var r = F(D);\nr >= 0.999 ? 1 : Math.max(1, c("Dot size") * (1 - r));'); } catch (e1) {}
    try { cfx_setExpr(ba.property('Ball Size'), h + 'var r = F(D);\n60 + 40 * r;'); } catch (e2) {}
    var ex = cfx_addFx(L, 'ADBE Brightness & Contrast 2', label + ' / Light');
    cfx_setExpr(ex.property('ADBE Brightness & Contrast 2-0001'), h + 'c("Brightness") * 40 * (1 - F(D));');
  }
  return 'Halftone Reveal on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.';
});

// stagger family: several layers, one after another
function cfx_staggerFX(id, label, specFn) {
  cfx_def(id, label, 'layers', function (ctx) {
    var p = ctx.p, list = cfx_order(ctx.layers, p.order || 'selection'), spec = specFn(p), i;
    cfx_layout(ctx.comp, list, p.layout || 'keep', cfx_num(p.gap, 40));
    for (i = 0; i < list.length; i++) cfx_layerMotion(ctx, list[i], label, spec, i * cfx_num(p.interval, 0.08));
    return label + ' on ' + list.length + ' layer' + (list.length > 1 ? 's' : '') + '.';
  });
}
cfx_staggerFX('rise', 'Rise', function () { return { pos: 'B', fade: true, bounce: true }; });
cfx_staggerFX('drop', 'Drop', function () { return { pos: 'T', fade: true, bounce: true }; });
cfx_staggerFX('pop', 'Pop', function () { return { scale: true, fade: true, bounce: true }; });
cfx_staggerFX('slide', 'Slide', function (p) { return { pos: p.side === 'R' ? 'R' : 'L', fade: true, bounce: true }; });
cfx_staggerFX('fade', 'Fade', function () { return { fade: 'slow' }; });

cfx_def('carousel', 'Carousel', 'layers', function (ctx) {
  var comp = ctx.comp, p = ctx.p, list = cfx_order(ctx.layers, p.order || 'selection'), n = list.length, gap = cfx_num(p.gap, 40), w = 0, i;
  if (n < 2) return 'Select two or more layers for a carousel.';
  for (i = 0; i < n; i++) { var r0 = cfx_rect(list[i], comp.time), sc = cfx_tr(list[i], 'ADBE Scale').value; w = Math.max(w, r0.width * Math.abs(sc[0]) / 100); }
  var hub = comp.layers.addNull(); hub.name = cfx_unique(comp, 'Carousel'); hub.label = 9;
  cfx_addCtl(hub, 'Carousel', 'Speed', 's', cfx_num(p.speed, 120));
  var span = n * (w + gap), left = comp.width / 2 - span / 2, ref = hub.name.replace(/"/g, '\\"');
  cfx_layout(comp, list, 'row', gap);
  for (i = 0; i < n; i++) {
    var L = list[i]; cfx_strip(L, 'Carousel');
    var base = cfx_tr(L, 'ADBE Position').value[0];
    cfx_setExpr(cfx_tr(L, 'ADBE Position'), '// CFX Carousel\nvar C = thisComp.layer("' + ref + '"), sp = C.effect("Carousel / Speed")(1);\n' +
      'var span = ' + span + ', left = ' + (left - (w + gap) / 2) + ';\nvar x = ' + base + ' + sp * (time - C.inPoint);\nx = left + (((x - left) % span) + span) % span;\n' +
      'var v = value; v[0] = x; v;');
  }
  hub.moveBefore(list[0].index < hub.index ? list[0] : comp.layer(1));
  return 'Carousel of ' + n + ' built. Speed is on "' + hub.name + '".';
});

// ---------------------------------------------------------------- GLASS (inserted cards, or a layer made glassy)
function cfx_rectShape(comp, name, label, nullName, fill, stroke) {
  var s = comp.layers.addShape(); s.name = cfx_unique(comp, name);
  var g = s.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); g.name = 'Card';
  var ref = cfx_ref(label).replace('var L = thisLayer', 'var L = thisComp.layer("' + nullName + '")');
  var rc = g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect');
  rc.property('ADBE Vector Rect Size').expression = ref + '[c("Width"), c("Height")];';
  rc = s.property('ADBE Root Vectors Group').property('Card').property('ADBE Vectors Group').property(1);
  rc.property('ADBE Vector Rect Roundness').expression = ref + 'c("Roundness");';
  var vg = function () { return s.property('ADBE Root Vectors Group').property('Card').property('ADBE Vectors Group'); };
  if (fill) { var f = vg().addProperty('ADBE Vector Graphic - Fill'); f.property('ADBE Vector Fill Color').setValue(fill); }
  if (stroke) {
    var st = vg().addProperty('ADBE Vector Graphic - Stroke');
    st.property('ADBE Vector Stroke Color').setValue([1, 1, 1]);
    st.property('ADBE Vector Stroke Width').expression = ref + 'c("Rim");';
  }
  return s;
}
function cfx_glass(ctx, colored) {
  var comp = ctx.comp, p = ctx.p, label = ctx.label, cx = comp.width / 2, cy = comp.height / 2;
  var W = cfx_num(p.width, Math.round(comp.width * 0.34)), H = cfx_num(p.height, Math.round(W * 0.6));
  var nullName = cfx_unique(comp, label);
  // shadow, glass (adjustment, matted by the card shape), rim, controller null; created bottom to top
  var adj = comp.layers.addSolid([1, 1, 1], cfx_unique(comp, label + ' plate'), comp.width, comp.height, comp.pixelAspect, comp.duration);
  adj.adjustmentLayer = true;
  var shadow = cfx_rectShape(comp, label + ' shadow', label, nullName, [0, 0, 0], false);
  shadow.moveAfter(adj);
  var matte = cfx_rectShape(comp, label + ' shape', label, nullName, [1, 1, 1], false);
  var rim = cfx_rectShape(comp, label + ' rim', label, nullName, null, true);
  var n = comp.layers.addNull(); n.name = nullName; n.label = 9;
  cfx_ctls(n, label, [['Width', 's', W], ['Height', 's', H], ['Roundness', 's', cfx_num(p.round, 48)], ['Refraction', 's', cfx_num(p.refraction, 60)],
    ['Frost', 's', cfx_num(p.frost, 18)], ['Brightness', 's', cfx_num(p.bright, 12)], ['Rim', 's', 1.5], ['Shadow', 's', cfx_num(p.shadow, 35)]]);
  if (colored) {
    var cols = p.colors || [[0.2, 0.55, 1], [0.35, 0.9, 0.95], [0.85, 0.95, 1], [1, 0.75, 0.85]];
    cfx_ctls(n, label, [['Color 1', 'c', cols[0]], ['Color 2', 'c', cols[1]], ['Color 3', 'c', cols[2]], ['Color 4', 'c', cols[3]], ['Tint', 's', cfx_num(p.tint, 55)]]);
  }
  cfx_tr(n, 'ADBE Position').setValue([cx, cy]);
  var kids = [shadow, matte, rim], i;
  for (i = 0; i < kids.length; i++) { kids[i].parent = n; cfx_tr(kids[i], 'ADBE Position').setValue(cfx_tr(n, 'ADBE Anchor Point').value); cfx_tr(kids[i], 'ADBE Anchor Point').setValue([0, 0]); }
  cfx_tr(rim, 'ADBE Opacity').setValue(60);
  var ref = cfx_ref(label).replace('var L = thisLayer', 'var L = thisComp.layer("' + nullName + '")');
  // shadow: soft, offset down
  cfx_tr(shadow, 'ADBE Position').expression = ref + 'add(value, [0, c("Height") * 0.08]);';
  cfx_setExpr(cfx_tr(shadow, 'ADBE Opacity'), ref + 'c("Shadow");');
  var sb = cfx_addFx(shadow, 'ADBE Gaussian Blur 2', label + ' / Soft');
  cfx_setExpr(sb.property('ADBE Gaussian Blur 2-0001'), ref + 'c("Height") * 0.12;');
  // the glass: refraction (bulge), frost (blur), lift (brightness), tint (4-colour gradient)
  matte.moveBefore(adj); adj.trackMatteType = TrackMatteType.ALPHA;
  var centre = 'var C = L.toComp(L.anchorPoint);\n';
  var bu = cfx_addFx(adj, 'ADBE Bulge', label + ' / Refraction');
  cfx_setExpr(bu.property('ADBE Bulge-0001'), ref + 'c("Width") * 0.62;');
  cfx_setExpr(bu.property('ADBE Bulge-0002'), ref + 'c("Height") * 0.62;');
  cfx_setExpr(bu.property('ADBE Bulge-0003'), ref + centre + 'C;');
  cfx_setExpr(bu.property('ADBE Bulge-0004'), ref + 'c("Refraction") / 100 * 1.2;');
  var fb = cfx_addFx(adj, 'ADBE Box Blur2', label + ' / Frost');
  cfx_fxSet(fb, 'ADBE Box Blur2-0002', 3); cfx_fxSet(fb, 'ADBE Box Blur2-0004', 1);
  cfx_setExpr(fb.property('ADBE Box Blur2-0001'), ref + 'c("Frost");');
  var bc = cfx_addFx(adj, 'ADBE Brightness & Contrast 2', label + ' / Lift');
  cfx_setExpr(bc.property('ADBE Brightness & Contrast 2-0001'), ref + 'c("Brightness");');
  if (colored) {
    var g = cfx_addFx(adj, 'ADBE 4ColorGradient', label + ' / Tint');
    var corner = function (sx, sy) { return ref + centre + 'add(C, [' + sx + ' * c("Width") / 2, ' + sy + ' * c("Height") / 2]);'; };
    cfx_setExpr(g.property('ADBE 4ColorGradient-0001'), corner(-1, -1)); cfx_setExpr(g.property('ADBE 4ColorGradient-0002'), ref + 'c("Color 1");');
    cfx_setExpr(g.property('ADBE 4ColorGradient-0003'), corner(1, -1)); cfx_setExpr(g.property('ADBE 4ColorGradient-0004'), ref + 'c("Color 2");');
    cfx_setExpr(g.property('ADBE 4ColorGradient-0005'), corner(-1, 1)); cfx_setExpr(g.property('ADBE 4ColorGradient-0006'), ref + 'c("Color 3");');
    cfx_setExpr(g.property('ADBE 4ColorGradient-0007'), corner(1, 1)); cfx_setExpr(g.property('ADBE 4ColorGradient-0008'), ref + 'c("Color 4");');
    cfx_fxSet(g, 'ADBE 4ColorGradient-0009', 200);
    cfx_setExpr(g.property('ADBE 4ColorGradient-0011'), ref + 'c("Tint");');
  }
  // rim light: bevelled edge on the rim stroke
  var bv = cfx_addFx(rim, 'ADBE Bevel Alpha', label + ' / Edge light');
  cfx_fxSet(bv, 'ADBE Bevel Alpha-0001', 2); cfx_fxSet(bv, 'ADBE Bevel Alpha-0004', 0.8);
  return label + ' inserted. Size, refraction and frost are on "' + nullName + '". Put it above what it should bend.';
}
cfx_def('liquidglass', 'Liquid Glass', 'none', function (ctx) { return cfx_glass(ctx, false); });
cfx_def('coloredglass', 'Colored Glass', 'none', function (ctx) { return cfx_glass(ctx, true); });
cfx_def('glassobject', 'Glass Object', 'layers', function (ctx) {
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label; cfx_strip(L, label);
    var g = cfx_addFx(L, 'CC Glass', label);
    try { g.property('Softness').setValue(cfx_num(ctx.p.soft, 14)); } catch (e1) {}
    try { g.property('Height').setValue(cfx_num(ctx.p.height, 40)); } catch (e2) {}
    try { g.property('Displacement').setValue(cfx_num(ctx.p.refraction, 120)); } catch (e3) {}
    var b = cfx_addFx(L, 'ADBE Bevel Alpha', label + ' / Edge light');
    cfx_fxSet(b, 'ADBE Bevel Alpha-0001', 3); cfx_fxSet(b, 'ADBE Bevel Alpha-0004', 0.7);
    var d = cfx_addFx(L, 'ADBE Drop Shadow', label + ' / Shadow');
    cfx_fxSet(d, 'ADBE Drop Shadow-0002', 70); cfx_fxSet(d, 'ADBE Drop Shadow-0004', 18); cfx_fxSet(d, 'ADBE Drop Shadow-0005', 50);
  }
  return 'Glass Object on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '. Tune it in Effect Controls.';
});

// ---------------------------------------------------------------- STYLES
function cfx_eachStyle(ctx, fn) { for (var i = 0; i < ctx.layers.length; i++) { cfx_strip(ctx.layers[i], ctx.label); fn(ctx.layers[i], ctx.p, ctx.label); } return ctx.label + ' on ' + ctx.layers.length + ' layer' + (ctx.layers.length > 1 ? 's' : '') + '.'; }
cfx_def('softshadow', 'Soft Shadow', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var d = cfx_addFx(L, 'ADBE Drop Shadow', label);
  cfx_fxSet(d, 'ADBE Drop Shadow-0001', [0, 0, 0]); cfx_fxSet(d, 'ADBE Drop Shadow-0002', 255 * cfx_num(p.opacity, 30) / 100);
  cfx_fxSet(d, 'ADBE Drop Shadow-0003', 180); cfx_fxSet(d, 'ADBE Drop Shadow-0004', cfx_num(p.dist, 24)); cfx_fxSet(d, 'ADBE Drop Shadow-0005', cfx_num(p.soft, 60));
}); });
cfx_def('glow', 'Glow', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var g = cfx_addFx(L, 'ADBE Glo2', label);
  cfx_fxSet(g, 'ADBE Glo2-0002', 50); cfx_fxSet(g, 'ADBE Glo2-0003', cfx_num(p.radius, 30)); cfx_fxSet(g, 'ADBE Glo2-0004', cfx_num(p.intensity, 1));
}); });
cfx_def('hairline', 'Hairline', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var w = cfx_num(p.width, 1.5), col = cfx_rgb(p.color, [1, 1, 1]);
  if (cfx_isText(L)) {
    var sp = L.property('ADBE Text Properties').property('ADBE Text Document'), td = sp.value;
    td.applyStroke = true; td.strokeColor = col; td.strokeWidth = w; td.strokeOverFill = false; sp.setValue(td);
  } else if (L.property('ADBE Root Vectors Group')) {
    var root = L.property('ADBE Root Vectors Group');
    var st = root.addProperty('ADBE Vector Graphic - Stroke'); st.name = 'CFX ' + label;
    st = root.property('CFX ' + label); st.property('ADBE Vector Stroke Width').setValue(w); st.property('ADBE Vector Stroke Color').setValue(col);
  } else {
    var e = cfx_addFx(L, 'ADBE Bevel Alpha', label);   // no stroke on images: a crisp light edge instead
    cfx_fxSet(e, 'ADBE Bevel Alpha-0001', w); cfx_fxSet(e, 'ADBE Bevel Alpha-0004', 1);
  }
}); });
cfx_def('innerhighlight', 'Inner Highlight', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var b = cfx_addFx(L, 'ADBE Bevel Alpha', label);
  cfx_fxSet(b, 'ADBE Bevel Alpha-0001', cfx_num(p.size, 2.5)); cfx_fxSet(b, 'ADBE Bevel Alpha-0002', -60); cfx_fxSet(b, 'ADBE Bevel Alpha-0004', cfx_num(p.strength, 60) / 100);
}); });
cfx_def('lightsweep', 'Light Sweep', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  cfx_timing(ctx, L, label, false, 0);
  cfx_ctls(L, label, [['Color', 'c', p.color || [1, 1, 1]], ['Width', 's', cfx_num(p.width, 60)]]);
  var s = cfx_addFx(L, 'CC Light Sweep', label);
  var h = cfx_head(label, 'in', false);
  cfx_setExpr(s.property(1), h + 'var rc = L.sourceRectAtTime(time, false), t = Math.min(1, Math.max(0, T() / D));\nvar e = t * t * (3 - 2 * t);\n[rc.left - rc.width * 0.3 + e * rc.width * 1.6, rc.top + rc.height / 2];');
  try { s.property(2).setValue(-25); } catch (e1) {}
  try { cfx_setExpr(s.property(4), h + 'c("Width");'); } catch (e2) {}
  try { cfx_setExpr(s.property(8), h + 'c("Color");'); } catch (e3) {}
}); });
cfx_def('display', 'Display', 'text', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var sp = L.property('ADBE Text Properties').property('ADBE Text Document'), td = sp.value;
  td.font = p.font || 'SFProDisplay-Bold'; td.tracking = cfx_num(p.tracking, -20);
  try { td.autoLeading = false; td.leading = Math.round(td.fontSize * 1.05); } catch (e) {}
  sp.setValue(td);
}); });
function cfx_selfMatte(L, label) { var m = cfx_addFx(L, 'ADBE Set Matte3', label + ' / Keep shape'); cfx_fxSet(m, 'ADBE Set Matte3-0001', L.index); }
cfx_def('chrome', 'Chrome', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var r = cfx_addFx(L, 'ADBE Ramp', label), rc = 'var rc = thisLayer.sourceRectAtTime(time, false);\n';
  cfx_setExpr(r.property('ADBE Ramp-0001'), '// CFX ' + label + '\n' + rc + '[rc.left + rc.width / 2, rc.top];');
  cfx_setExpr(r.property('ADBE Ramp-0003'), '// CFX ' + label + '\n' + rc + '[rc.left + rc.width / 2, rc.top + rc.height];');
  cfx_fxSet(r, 'ADBE Ramp-0002', [0.97, 0.97, 0.98]); cfx_fxSet(r, 'ADBE Ramp-0004', [0.42, 0.45, 0.5]);
  var t = cfx_addFx(L, 'CC Toner', label + ' / Metal');
  try { t.property('Midtones').setValue([0.72, 0.74, 0.78]); } catch (e) {}
  cfx_selfMatte(L, label);
  var b = cfx_addFx(L, 'ADBE Bevel Alpha', label + ' / Edge');
  cfx_fxSet(b, 'ADBE Bevel Alpha-0001', 2); cfx_fxSet(b, 'ADBE Bevel Alpha-0004', 0.9);
}); });
cfx_def('liquidcolor', 'Liquid Color', 'layers', function (ctx) { return cfx_eachStyle(ctx, function (L, p, label) {
  var cols = p.colors || [[0.2, 0.45, 1], [0.95, 0.35, 0.75], [0.3, 0.95, 0.85], [1, 0.8, 0.3]];
  cfx_ctls(L, label, [['Speed', 's', cfx_num(p.speed, 0.3)], ['Color 1', 'c', cols[0]], ['Color 2', 'c', cols[1]], ['Color 3', 'c', cols[2]], ['Color 4', 'c', cols[3]]]);
  var g = cfx_addFx(L, 'ADBE 4ColorGradient', label + ' / Gradient'), ref = cfx_ref(label) + 'var rc = L.sourceRectAtTime(time, false), cx = rc.left + rc.width / 2, cy = rc.top + rc.height / 2, s = c("Speed") * time;\n';
  var pt = function (ph) { return ref + '[cx + rc.width * 0.45 * Math.sin(s * 2.1 + ' + ph + '), cy + rc.height * 0.45 * Math.cos(s * 1.7 + ' + ph + ' * 1.3)];'; };
  var idx = ['0001', '0003', '0005', '0007'], col = ['0002', '0004', '0006', '0008'];
  for (var k = 0; k < 4; k++) { cfx_setExpr(g.property('ADBE 4ColorGradient-' + idx[k]), pt(k * 1.57)); cfx_setExpr(g.property('ADBE 4ColorGradient-' + col[k]), cfx_ref(label) + 'c("Color ' + (k + 1) + '");'); }
  cfx_fxSet(g, 'ADBE 4ColorGradient-0009', 300);
  var td = cfx_addFx(L, 'ADBE Turbulent Displace', label + ' / Flow');
  cfx_fxSet(td, 'ADBE Turbulent Displace-0002', 25);
  cfx_setExpr(td.property('ADBE Turbulent Displace-0006'), cfx_ref(label) + 'time * c("Speed") * 60;');
  cfx_selfMatte(L, label);
}); });
cfx_def('anamorphic', 'Anamorphic Streak', 'layers', function (ctx) {
  var n = 0;
  for (var i = 0; i < ctx.layers.length; i++) {
    var L = ctx.layers[i], label = ctx.label, s = L.duplicate();
    s.name = cfx_unique(ctx.comp, L.name + ' streak');
    // the copy keeps its sliders so any Climax FX motion on it still runs in step with the original
    var fl = cfx_addFx(s, 'ADBE Fill', label + ' / Color'); cfx_fxSet(fl, 'ADBE Fill-0002', cfx_rgb(ctx.p.color, [0.3, 0.55, 1]));
    var b = cfx_addFx(s, 'ADBE Box Blur2', label + ' / Length');
    cfx_fxSet(b, 'ADBE Box Blur2-0001', cfx_num(ctx.p.length, 180)); cfx_fxSet(b, 'ADBE Box Blur2-0002', 3); cfx_fxSet(b, 'ADBE Box Blur2-0003', 2);
    var g = cfx_addFx(s, 'ADBE Glo2', label + ' / Glow'); cfx_fxSet(g, 'ADBE Glo2-0003', 40);
    s.blendingMode = BlendingMode.ADD; cfx_tr(s, 'ADBE Opacity').setValue(cfx_num(ctx.p.opacity, 80));
    s.moveBefore(L); n++;
  }
  return 'Anamorphic Streak added above ' + n + ' layer' + (n > 1 ? 's' : '') + ' (a "streak" copy you can tune or move).';
});

// ---------------------------------------------------------------- EXPRESSIONS (on selected properties)
function cfx_targets(comp, needKeys) {
  var out = [], sp = comp.selectedProperties, i;
  for (i = 0; i < sp.length; i++) if (sp[i].propertyType === PropertyType.PROPERTY && sp[i].canSetExpression && (!needKeys || sp[i].numKeys > 1)) out.push(sp[i]);
  if (out.length) return out;
  var ls = cfx_sel(comp);   // no property selected: use Position (or every keyframed transform property)
  for (i = 0; i < ls.length; i++) {
    var tg = ls[i].property('ADBE Transform Group'), names = needKeys ? ['ADBE Position', 'ADBE Scale', 'ADBE Rotate Z', 'ADBE Opacity'] : ['ADBE Position'];
    for (var k = 0; k < names.length; k++) { var p = tg.property(names[k]); if (p && (!needKeys || p.numKeys > 1)) out.push(p); }
  }
  return out;
}
function cfx_layerOf(prop) { var p = prop; while (p.parentProperty) p = p.parentProperty; return p; }
function cfx_expr(id, label, needKeys, ctlsFn, bodyFn) {
  cfx_def(id, label, 'props', function (ctx) {
    var ps = cfx_targets(ctx.comp, needKeys), done = [], i;
    if (!ps.length) return needKeys ? 'Select properties with two or more keyframes (or layers with keyed Position, Scale, Rotation or Opacity).' : 'Select a property, or a layer to use its Position.';
    for (i = 0; i < ps.length; i++) {
      var L = cfx_layerOf(ps[i]);
      if (!cfx_has(done, L)) { var fx = L.property('ADBE Effect Parade'), k; for (k = fx.numProperties; k >= 1; k--) if (fx.property(k).name.indexOf(label + ' / ') === 0) fx.property(k).remove(); cfx_ctls(L, label, ctlsFn(ctx.p, L)); done.push(L); }
    }
    ps = cfx_targets(ctx.comp, needKeys);   // fetch again: adding sliders can invalidate property references
    for (i = 0; i < ps.length; i++) ps[i].expression = cfx_ref(label) + bodyFn(ctx.p);
    return label + ' on ' + ps.length + ' propert' + (ps.length > 1 ? 'ies' : 'y') + '.';
  });
}
var CFX_SEG = 'var n = 0;\nif (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\n';
cfx_expr('wiggle', 'Wiggle', false, function (p) { return [['Frequency', 's', cfx_num(p.freq, 2)], ['Amount', 's', cfx_num(p.amount, 30)]]; }, function () { return 'wiggle(c("Frequency"), c("Amount"));'; });
cfx_expr('bounce', 'Bounce', true, function (p) { return [['Frequency', 's', cfx_num(p.freq, 1.6)], ['Decay', 's', cfx_num(p.decay, 5)]]; }, function () {
  return CFX_SEG + 'if (n < 1 || n >= numKeys) value;\nelse {\n  var k1 = key(n), k2 = key(n + 1), d = k2.time - k1.time, t = time - k1.time;\n' +
    '  var s = 1 - Math.exp(-c("Decay") * t / Math.max(0.2, d)) * Math.cos(2 * Math.PI * c("Frequency") * t / Math.max(0.2, d)) * (1 - Math.pow(t / d, 4));\n' +
    '  add(k1.value, mul(sub(k2.value, k1.value), s));\n}'; });
cfx_expr('bounceout', 'Bounce Out', true, function (p) { return [['Amplitude', 's', cfx_num(p.amp, 5)], ['Frequency', 's', cfx_num(p.freq, 2.5)], ['Decay', 's', cfx_num(p.decay, 6)]]; }, function () {
  return CFX_SEG + 'var t = n > 0 ? time - key(n).time : 0;\nif (n > 0 && t < 2) {\n  var v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\n' +
    '  add(value, mul(v, c("Amplitude") / 100 * Math.sin(c("Frequency") * t * 2 * Math.PI) / Math.exp(c("Decay") * t)));\n} else value;'; });
cfx_expr('loopout', 'Loop Out', true, function () { return []; }, function (p) { var t = p.loop || 'cycle'; if (t !== 'pingpong' && t !== 'offset' && t !== 'continue') t = 'cycle'; return 'loopOut("' + t + '");'; });
cfx_expr('randomseed', 'Random Seed', false, function (p) { return [['Frequency', 's', cfx_num(p.freq, 1.5)], ['Amount', 's', cfx_num(p.amount, 40)], ['Seed', 's', cfx_num(p.seed, 7)]]; }, function () {
  return 'seedRandom(index * c("Seed"), false);\nwiggle(c("Frequency"), c("Amount"));'; });
cfx_expr('sinewave', 'Sine Wave', false, function (p) { return [['Amplitude', 's', cfx_num(p.amp, 40)], ['Frequency', 's', cfx_num(p.freq, 0.5)], ['Phase', 's', 0]]; }, function () {
  return 'var s = c("Amplitude") * Math.sin(2 * Math.PI * c("Frequency") * time + c("Phase") * Math.PI / 180);\n' +
    'if (typeof value == "number") value + s;\nelse { var o = mul(value, 0); o[Math.min(1, value.length - 1)] = s; add(value, o); }'; });
cfx_expr('hoverfloat', 'Hover Float', false, function (p) { return [['Height', 's', cfx_num(p.height, 12)], ['Speed', 's', cfx_num(p.speed, 0.4)]]; }, function () {
  return 'var a = c("Height"), w = 2 * Math.PI * c("Speed") * time + index;\n' +
    'if (typeof value == "number") value + a * Math.sin(w);\nelse { var o = mul(value, 0); o[0] = a * 0.35 * Math.sin(w * 0.7); if (value.length > 1) o[1] = a * Math.sin(w); add(value, o); }'; });
cfx_expr('throw', 'Throw', false, function (p, L) { return [['Velocity X', 's', cfx_num(p.vx, 900)], ['Velocity Y', 's', cfx_num(p.vy, -300)], ['Friction', 's', cfx_num(p.friction, 3)], ['Delay', 's', 0]]; }, function () {
  return 'var t = Math.max(0, time - inPoint - c("Delay")), k = Math.max(0.01, c("Friction")), m = (1 - Math.exp(-k * t)) / k;\n' +
    'if (typeof value == "number") value + c("Velocity X") * m;\nelse { var o = mul(value, 0); o[0] = c("Velocity X") * m; if (value.length > 1) o[1] = c("Velocity Y") * m; add(value, o); }'; });

// ---------------------------------------------------------------- CURSOR (taps placed at the playhead)
function cfx_tap(ctx, pixel) {
  var comp = ctx.comp, p = ctx.p, label = ctx.label, s = comp.layers.addShape();
  s.name = cfx_unique(comp, label);
  var D = cfx_num(p.dur, 0.8), size = cfx_num(p.size, 160);
  cfx_ctls(s, label, [['Duration', 's', D], ['Size', 's', size], ['Color', 'c', p.color || [0.36, 0.62, 1]], ['Block size', 's', cfx_num(p.block, 8)]]);
  var ref = cfx_ref(label) + CFX_SPRING + 'var D = Math.max(0.05, c("Duration")), t = time - L.inPoint;\n';
  var groups = pixel ? [['Ring', 0]] : [['Ring', 0], ['Ring 2', 0.12]];
  for (var g = 0; g < groups.length; g++) {
    var nm = groups[g][0], lag = groups[g][1];
    var grp = s.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); grp.name = nm;
    var el = grp.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Ellipse');
    el.property('ADBE Vector Ellipse Size').expression = ref + 'var r = cfxS(t - ' + lag + ', D, 1), d = c("Size") * (0.15 + 0.85 * r);\n[d, d];';
    var st = s.property('ADBE Root Vectors Group').property(nm).property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Stroke');
    st.property('ADBE Vector Stroke Color').expression = ref + 'c("Color");';
    st.property('ADBE Vector Stroke Width').expression = ref + 'var r = cfxS(t - ' + lag + ', D, 1);\nMath.max(0, c("Size") * 0.09 * (1 - r));';
  }
  var dot = s.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); dot.name = 'Dot';
  var de = dot.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Ellipse');
  de.property('ADBE Vector Ellipse Size').expression = ref + 'var a = cfxS(t, D * 0.35, 0.5), b = cfxS(t - D * 0.3, D * 0.5, 1), d = c("Size") * 0.28 * Math.max(0, a - b);\n[d, d];';
  var df = s.property('ADBE Root Vectors Group').property('Dot').property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill');
  df.property('ADBE Vector Fill Color').expression = ref + 'c("Color");';
  cfx_tr(s, 'ADBE Position').setValue([comp.width / 2, comp.height / 2]);
  if (pixel) {
    var m = cfx_addFx(s, 'ADBE Mosaic', label + ' / Pixels');
    cfx_fxSet(m, 'ADBE Mosaic-0003', 1);
    cfx_setExpr(m.property('ADBE Mosaic-0001'), cfx_ref(label) + 'Math.max(1, Math.round(thisComp.width / Math.max(1, c("Block size"))));');
    cfx_setExpr(m.property('ADBE Mosaic-0002'), cfx_ref(label) + 'Math.max(1, Math.round(thisComp.height / Math.max(1, c("Block size"))));');
  }
  var gl = cfx_addFx(s, 'ADBE Glo2', label + ' / Glow'); cfx_fxSet(gl, 'ADBE Glo2-0003', 20); cfx_fxSet(gl, 'ADBE Glo2-0004', 1.2);
  s.inPoint = comp.time; s.outPoint = Math.min(comp.duration, comp.time + D * 2.5 + 0.1);
  return label + ' placed at the playhead. Drag "' + s.name + '" to the tap point; apply again for another tap.';
}
cfx_def('pixeltap', 'Pixel Tap', 'none', function (ctx) { return cfx_tap(ctx, true); });
cfx_def('ripple', 'Tap Ripple', 'none', function (ctx) { return cfx_tap(ctx, false); });

// ---------------------------------------------------------------- EASING (selected keyframes)
function cfx_propsWithKeys(comp) {
  var out = [], sp = comp.selectedProperties, i;
  for (i = 0; i < sp.length; i++) { var p = sp[i]; if (p.propertyType === PropertyType.PROPERTY && p.canVaryOverTime && p.selectedKeys && p.selectedKeys.length > 0) out.push(p); }
  return out;
}
function cfx_isSpatial(p) { return p.propertyValueType === PropertyValueType.TwoD_SPATIAL || p.propertyValueType === PropertyValueType.ThreeD_SPATIAL; }
function cfx_diff(p, a, b) { var va = p.keyValue(a), vb = p.keyValue(b), d = [], i; if (!(va instanceof Array)) return [vb - va]; for (i = 0; i < va.length; i++) d.push(vb[i] - va[i]); return d; }
function cfx_len(d) { var s = 0, i; for (i = 0; i < d.length; i++) s += d[i] * d[i]; return Math.sqrt(s); }
function cfx_ease(x1, y1, x2, y2) {
  var comp = cfx_comp(); if (!comp) return 'Open a comp first.';
  var props = cfx_propsWithKeys(comp); if (!props.length) return 'Select keyframes first.';
  x1 = Math.max(0.001, Math.min(1, x1)); x2 = Math.max(0, Math.min(0.999, x2));
  var inflOut = Math.max(0.1, Math.min(100, x1 * 100)), inflIn = Math.max(0.1, Math.min(100, (1 - x2) * 100));
  var slopeOut = y1 / x1, slopeIn = (1 - y2) / (1 - x2), pairs = 0;
  app.beginUndoGroup('Climax FX: ease');
  try {
    for (var n = 0; n < props.length; n++) {
      var p = props[n], keys = p.selectedKeys.slice(0).sort(function (a, b) { return a - b; });
      if (p.propertyValueType === PropertyValueType.NO_VALUE || p.propertyValueType === PropertyValueType.CUSTOM_VALUE) continue;
      if (keys.length === 1 && keys[0] < p.numKeys) keys.push(keys[0] + 1);
      for (var k = 0; k < keys.length - 1; k++) {
        var a = keys[k], b = keys[k + 1]; if (b !== a + 1) continue;
        var dt = p.keyTime(b) - p.keyTime(a); if (dt <= 0) continue;
        var d = cfx_diff(p, a, b), dims = p.keyOutTemporalEase(a).length, outE = [], inE = [], i;
        for (i = 0; i < dims; i++) {
          var avg = (dims === 1) ? ((cfx_isSpatial(p) || d.length > 1) ? cfx_len(d) / dt : d[0] / dt) : d[i] / dt;
          var so = avg * slopeOut, si = avg * slopeIn;
          if (cfx_isSpatial(p)) { so = Math.max(0, so); si = Math.max(0, si); }
          outE.push(new KeyframeEase(so, inflOut)); inE.push(new KeyframeEase(si, inflIn));
        }
        p.setInterpolationTypeAtKey(a, p.keyInInterpolationType(a), KeyframeInterpolationType.BEZIER);
        p.setInterpolationTypeAtKey(b, KeyframeInterpolationType.BEZIER, p.keyOutInterpolationType(b));
        p.setTemporalEaseAtKey(a, p.keyInTemporalEase(a), outE);
        p.setTemporalEaseAtKey(b, inE, p.keyOutTemporalEase(b));
        pairs++;
      }
    }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return pairs ? 'Eased ' + pairs + ' segment' + (pairs > 1 ? 's' : '') + '.' : 'Select two neighbouring keyframes.';
}
// spring easings: a smooth ease on the keys plus a spring between them (an expression you can tune)
function cfx_springEase(label, freq, decay) {
  var comp = cfx_comp(); if (!comp) return 'Open a comp first.';
  var props = cfx_propsWithKeys(comp); if (!props.length) return 'Select keyframes first.';
  var done = [], i;
  app.beginUndoGroup('Climax FX: ' + label);
  try {
    for (i = 0; i < props.length; i++) {
      var L = cfx_layerOf(props[i]);
      if (!cfx_has(done, L)) { var fx = L.property('ADBE Effect Parade'), k; for (k = fx.numProperties; k >= 1; k--) if (fx.property(k).name.indexOf(label + ' / ') === 0) fx.property(k).remove(); cfx_ctls(L, label, [['Frequency', 's', freq], ['Decay', 's', decay]]); done.push(L); }
    }
    props = cfx_propsWithKeys(comp);
    for (i = 0; i < props.length; i++) props[i].expression = cfx_ref(label) + CFX_SEG +
      'if (n < 1 || n >= numKeys) value;\nelse {\n  var k1 = key(n), k2 = key(n + 1), d = k2.time - k1.time, t = time - k1.time, u = t / d;\n' +
      '  var s = 1 - Math.exp(-c("Decay") * u) * Math.cos(2 * Math.PI * c("Frequency") * u) * (1 - Math.pow(u, 6));\n  add(k1.value, mul(sub(k2.value, k1.value), s));\n}';
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return label + ' on ' + props.length + ' propert' + (props.length > 1 ? 'ies' : 'y') + '. Tune Frequency and Decay in Effect Controls.';
}

// ---------------------------------------------------------------- panel entry points
function cfx_apply(id, p) {
  var d = CFX_DEF[id]; if (!d) return 'Unknown effect: ' + id;
  var comp = cfx_comp(); if (!comp) return 'Open a comp first.';
  var ctx = { comp: comp, p: p || {}, label: d.label, layers: cfx_sel(comp) }, i, t = [];
  if (d.need === 'text') { for (i = 0; i < ctx.layers.length; i++) if (cfx_isText(ctx.layers[i])) t.push(ctx.layers[i]); if (!t.length) return 'Select one or more text layers first.'; ctx.layers = t; }
  if (d.need === 'layers' && !ctx.layers.length) return 'Select one or more layers first.';
  app.beginUndoGroup('Climax FX: ' + d.label);
  var msg;
  try { msg = d.run(ctx); } catch (e) { msg = 'Error: ' + e.toString() + (e.line ? ' (line ' + e.line + ')' : ''); }
  app.endUndoGroup();
  return msg;
}
// "count|Effect A,Effect B" for the first selected layer, so the panel can show what is on it
function cfx_status() {
  var comp = cfx_comp(); if (!comp) return '-1|';
  var sel = cfx_sel(comp); if (!sel.length) return '0|';
  var L = sel[0], fx = L.property('ADBE Effect Parade'), found = [], i, k;
  for (i = 1; i <= fx.numProperties; i++) {
    var nm = fx.property(i).name, base = nm.indexOf(' / ') > 0 ? nm.substring(0, nm.indexOf(' / ')) : nm;
    for (k = 0; k < CFX_LABELS.length; k++) if (CFX_LABELS[k] === base && !cfx_has(found, base)) found.push(base);
  }
  if (cfx_isText(L)) { var an = cfx_textGroup(L); for (i = 1; i <= an.numProperties; i++) { var a = an.property(i).name; for (k = 0; k < CFX_LABELS.length; k++) if (cfx_isMine(a, CFX_LABELS[k]) && !cfx_has(found, CFX_LABELS[k])) found.push(CFX_LABELS[k]); } }
  return sel.length + '|' + found.join(',');
}
function cfx_remove(label) {
  var comp = cfx_comp(); if (!comp) return 'Open a comp first.';
  var sel = cfx_sel(comp), n = 0, i; if (!sel.length) return 'Select the layer first.';
  app.beginUndoGroup('Climax FX: remove ' + label);
  try { for (i = 0; i < sel.length; i++) if (cfx_strip(sel[i], label)) n++; } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return n ? label + ' removed from ' + n + ' layer' + (n > 1 ? 's' : '') + '.' : 'No ' + label + ' on the selected layers.';
}
