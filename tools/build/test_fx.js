// Run: node tools/build/test_fx.js tools/climax-fx/host.jsx
// A stand-in for After Effects: runs every Climax FX effect, then evaluates every expression it wrote
// (with the sliders it made) at many times, so syntax and runtime errors show up outside After Effects.
const fs = require('fs');
const PropertyType = { PROPERTY: 6212, INDEXED_GROUP: 6213, NAMED_GROUP: 6214 };
const PropertyValueType = { NO_VALUE: 1, ThreeD_SPATIAL: 2, ThreeD: 3, TwoD_SPATIAL: 4, TwoD: 5, OneD: 6, COLOR: 7, CUSTOM_VALUE: 8 };
const KeyframeInterpolationType = { LINEAR: 1, BEZIER: 2, HOLD: 3 };
const TrackMatteType = { ALPHA: 1, NO_TRACK_MATTE: 0 };
const BlendingMode = { ADD: 5, NORMAL: 1 };
class KeyframeEase { constructor(s, i) { this.speed = s; this.influence = i; } }
class Shape { }
class CompItem { }
class AVLayer { } class TextLayer { } class ShapeLayer { } class CameraLayer { } class LightLayer { }
const GROUPISH = /Group|Parade|Animators?$|Animator Properties|Selectors|Vectors|Mask Atom|^ADBE Text Properties$|^ADBE Vector Layer$/;
const DEFAULTS = { 'ADBE Anchor Point': [0, 0], 'ADBE Position': [960, 540], 'ADBE Scale': [100, 100], 'ADBE Opacity': 100, 'ADBE Rotate Z': 0 };
class P {
  constructor(name, parent) {
    this.matchName = name; this.name = name; this.parentProperty = parent || null; this.kids = []; this.expression = ''; this.canSetExpression = true;
    this.canVaryOverTime = true; this.numKeys = 0; this.selectedKeys = []; this.dimensionsSeparated = false;
    this.value = DEFAULTS[name] !== undefined ? JSON.parse(JSON.stringify(DEFAULTS[name])) : 0;
    this.propertyType = GROUPISH.test(name) ? PropertyType.NAMED_GROUP : PropertyType.PROPERTY;
  }
  get numProperties() { return this.kids.length; }
  property(n) {
    if (typeof n === 'number') { while (this.kids.length < n) this.kids.push(new P(this.matchName + '-' + String(this.kids.length + 1).padStart(4, '0'), this)); return this.kids[n - 1]; }
    let k = this.kids.find(c => c.matchName === n || c.name === n);
    if (!k) { k = new P(n, this); this.kids.push(k); }
    return k;
  }
  addProperty(n) { const k = new P(n, this); k.propertyType = (GROUPISH.test(n) || /^ADBE Text Animator$|Selector$|^ADBE Vector Group$|Effect|Control$|^ADBE (Glo2|Mosaic|Fill|Ramp|Bulge|Drop Shadow|Bevel Alpha|Box Blur2|Linear Wipe|Gaussian Blur 2|Motion Blur|Exposure2|Set Matte3|4ColorGradient|Turbulent Displace|Brightness & Contrast 2|Color Balance \(HLS\))$|^CC /.test(n)) ? PropertyType.NAMED_GROUP : PropertyType.PROPERTY; this.kids.push(k); return k; }
  remove() { const a = this.parentProperty.kids; a.splice(a.indexOf(this), 1); }
  setValue(v) { this.value = v; }
}
let comp;
class Layer extends P {
  constructor(name, kind) {
    super(kind === 'text' ? 'ADBE Text Layer' : kind === 'shape' ? 'ADBE Vector Layer' : 'ADBE AV Layer'); this.name = name; this.kind = kind || 'av';
    this.propertyType = PropertyType.NAMED_GROUP;
    this._in = 0; this._out = 5; this.startTime = 0; this.threeDLayer = false; this.parent = null; this.width = 400; this.height = 200; this.comment = ''; this.label = 0;
    if (kind === 'text') { const td = this.property('ADBE Text Properties').property('ADBE Text Document'); td.value = { text: 'Climax FX motion', fontSize: 80, tracking: 0, font: 'Arial' }; }
  }
  get inPoint() { return this.startTime + this._in; } set inPoint(v) { this._in = v - this.startTime; }
  get outPoint() { return this.startTime + this._out; } set outPoint(v) { this._out = v - this.startTime; }
  get index() { return comp._layers.indexOf(this) + 1; }
  sourceRectAtTime() { return { left: -this.width / 2, top: -this.height / 2, width: this.width, height: this.height }; }
  moveBefore(l) { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.splice(comp._layers.indexOf(l), 0, this); }
  moveAfter(l) { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.splice(comp._layers.indexOf(l) + 1, 0, this); }
  remove() { comp._layers.splice(comp._layers.indexOf(this), 1); }
  duplicate() { const d = makeLayer(this.name, this.kind); this.property('ADBE Effect Parade').kids.forEach(k => d.property('ADBE Effect Parade').addProperty(k.matchName)); comp._layers.splice(comp._layers.indexOf(this), 0, d); return d; }
}
function makeLayer(name, kind) {
  const l = new Layer(name, kind);
  Object.setPrototypeOf(l, Object.create(Layer.prototype, {}));
  if (kind === 'text') Object.setPrototypeOf(Object.getPrototypeOf(l), TextLayerProto);
  return l;
}
const TextLayerProto = Object.create(Layer.prototype);
Object.defineProperty(TextLayer, Symbol.hasInstance, { value: o => o instanceof Layer && o.kind === 'text' });
Object.defineProperty(CameraLayer, Symbol.hasInstance, { value: o => !!(o && o.__cam) });
Object.defineProperty(LightLayer, Symbol.hasInstance, { value: () => false });
function makeComp() {
  comp = Object.assign(new CompItem(), { width: 1920, height: 1080, pixelAspect: 1, duration: 10, frameDuration: 1 / 30, time: 1, _layers: [], selectedProperties: [], _sel: [] });
  Object.defineProperty(comp, 'numLayers', { get: () => comp._layers.length });
  Object.defineProperty(comp, 'selectedLayers', { get: () => comp._sel });
  comp.layer = i => comp._layers[i - 1];
  const add = l => { comp._layers.unshift(l); return l; };
  comp.layers = { addNull: () => add(makeLayer('Null')), addSolid: (c, n) => add(makeLayer(n)), addShape: () => add(makeLayer('Shape', 'shape')), addText: t => add(makeLayer(t, 'text')) };
  return comp;
}
const app = { depth: 0, beginUndoGroup() { this.depth++; }, endUndoGroup() { this.depth--; }, project: {} };
const src = fs.readFileSync(process.argv[2], 'utf8');
const host = new Function('app', 'CompItem', 'PropertyType', 'PropertyValueType', 'KeyframeInterpolationType', 'KeyframeEase', 'Shape', 'CameraLayer', 'LightLayer', 'TextLayer', 'TrackMatteType', 'BlendingMode',
  src + '\nreturn { cfx_apply, cfx_ease, cfx_springEase, cfx_status, cfx_remove, CFX_DEF };')(app, CompItem, PropertyType, PropertyValueType, KeyframeInterpolationType, KeyframeEase, Shape, CameraLayer, LightLayer, TextLayer, TrackMatteType, BlendingMode);

let fails = 0, exprCount = 0;
function check(label, got, okRe) { const ok = okRe.test(String(got)) && !/^Error/.test(String(got)) && app.depth === 0; if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label.padEnd(26) + ' -> ' + got + (app.depth ? ' [undo open]' : '')); }

// ---- expression evaluator: the After Effects expression globals, enough to run what Climax FX writes
const add = (a, b) => Array.isArray(a) ? a.map((v, i) => v + (Array.isArray(b) ? (b[i] || 0) : b)) : a + b;
const sub = (a, b) => Array.isArray(a) ? a.map((v, i) => v - (b[i] || 0)) : a - b;
const mul = (a, k) => Array.isArray(a) ? a.map(v => v * k) : a * k;
function ctlValue(L, name) {
  const e = L.property('ADBE Effect Parade').kids.find(k => k.name === name);
  if (!e) throw new Error('no control "' + name + '" on ' + L.name);
  return e.kids.length ? e.kids[0].value : 0;
}
function findLayer(prop) { let p = prop; while (p.parentProperty) p = p.parentProperty; return p; }
function walk(g, fn) { g.kids.forEach(k => { if (k.expression) fn(k); walk(k, fn); }); }
function sample(value) { return value; }
function evalExpr(L, prop, code, t, ti, tt) {
  let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const base = prop.value !== undefined && prop.value !== 0 ? prop.value : (/Color/.test(prop.matchName) ? [1, 1, 1, 1] : /Size|Position|Point|Centre|Center|-0001$|-0003$/.test(prop.matchName) ? [0, 0] : 0);
  const value = /Text Document/.test(prop.matchName) ? 'Climax FX motion' : base;
  const keys = [{ time: 0.5, value: Array.isArray(value) ? value.map(v => v) : 0 }, { time: 1.5, value: Array.isArray(value) ? value.map(v => v + 100) : 100 }];
  const lay = (Lx) => ({ effect: n => () => ctlValue(Lx, n), inPoint: Lx.inPoint, outPoint: Lx.outPoint, width: Lx.width, height: Lx.height, name: Lx.name,
    sourceRectAtTime: () => Lx.sourceRectAtTime(), toComp: p => p, anchorPoint: [0, 0], index: Lx.index });
  const env = Object.assign(lay(L), {
    thisLayer: lay(L), thisComp: { frameDuration: 1 / 30, width: 1920, height: 1080, layer: n => { const x = comp._layers.find(l => l.name === n); if (!x) throw new Error('no layer ' + n); return lay(x); } },
    time: t, value, textIndex: ti, textTotal: tt, add, sub, mul, Math,
    seedRandom: s => { seed = Math.abs(Math.floor(s * 7919)) % 2147483646 + 1; }, random: (a, b) => a === undefined ? rnd() : (b === undefined ? rnd() * a : a + rnd() * (b - a)),
    wiggle: () => value, loopOut: () => value, degreesToRadians: d => d * Math.PI / 180, radiansToDegrees: r => r * 180 / Math.PI,
    numKeys: 2, key: i => keys[i - 1], nearestKey: tt2 => ({ index: Math.abs(tt2 - 0.5) < Math.abs(tt2 - 1.5) ? 1 : 2 }), velocityAtTime: () => Array.isArray(value) ? value.map(() => 50) : 50,
  });
  const keysOf = Object.keys(env);
  const fn = new Function(...keysOf, 'return eval(' + JSON.stringify(code) + ');');
  return fn(...keysOf.map(k => env[k]));
}
function evalAll(label) {
  let bad = 0, n = 0;
  comp._layers.forEach(L => walk(L, prop => {
    n++; exprCount++;
    for (const t of [0, 0.3, 1, 1.7, 3, 4.9]) for (const [ti, tt] of [[1, 12], [7, 12], [12, 12]]) {
      try {
        const v = evalExpr(L, prop, prop.expression, t, ti, tt);
        const flat = Array.isArray(v) ? v : [v];
        if (!/Text Document/.test(prop.matchName) && flat.some(x => typeof x !== 'number' || !isFinite(x))) throw new Error('not a finite number: ' + JSON.stringify(v));
        if (/Text Document/.test(prop.matchName) && typeof v !== 'string') throw new Error('text expression did not return text');
      } catch (e) { bad++; if (bad <= 3) console.log('   expression error on ' + L.name + ' / ' + prop.name + ' at t=' + t + ': ' + e.message + '\n' + prop.expression.split('\n').map(s => '      | ' + s).join('\n')); break; }
    }
  }));
  const ok = bad === 0; if (!ok) fails++;
  console.log((ok ? 'PASS ' : 'FAIL ') + ('  expressions ' + label).padEnd(26) + ' -> ' + n + ' evaluated, ' + bad + ' failing');
}

// ---- run every effect on fresh layers
const TEXT = ['hero', 'slideup', 'wordstagger', 'letterstagger', 'wordbounce', 'burst', 'typewriter', 'bounceup', 'bouncerotate', 'softbounce', 'textiris', 'elastic', 'wavedrop', 'trackin', 'flipup', 'blurfocus', 'popletters', 'cascade', 'linerise', 'fromcenter', 'skewslide', 'counter', 'scramble', 'glowreveal', 'glideglow', 'prompt'];
const LAYER = ['drift', 'hover', 'popin', 'spinin', 'blurin', 'zoomin', 'whippan', 'iris', 'pixelscan', 'halftone', 'rise', 'drop', 'pop', 'slide', 'fade', 'carousel', 'glassobject', 'softshadow', 'glow', 'hairline', 'innerhighlight', 'lightsweep', 'chrome', 'liquidcolor', 'anamorphic'];
const NONE = ['liquidglass', 'coloredglass', 'pixeltap', 'ripple'];
const PROPS = ['wiggle', 'bounce', 'bounceout', 'loopout', 'randomseed', 'sinewave', 'hoverfloat', 'throw'];
const all = Object.keys(host.CFX_DEF);
const listed = [...TEXT, ...LAYER, ...NONE, ...PROPS, 'display'];
const missing = all.filter(k => !listed.includes(k)); if (missing.length) { fails++; console.log('FAIL not tested: ' + missing.join(', ')); }

app.project.activeItem = null; check('no comp', host.cfx_apply('hero', {}), /Open a comp/);
app.project.activeItem = makeComp(); check('unknown effect', host.cfx_apply('nope', {}), /Unknown/);
check('text fx, nothing selected', host.cfx_apply('hero', {}), /text layers/);
check('layer fx, nothing selected', host.cfx_apply('popin', {}), /Select one or more layers/);

for (const id of TEXT) {
  for (const dir of ['in', 'out']) {
    makeComp(); app.project.activeItem = comp;
    const T = comp.layers.addText('Climax FX motion'); comp._sel = [T];
    check('text ' + id + ' ' + dir, host.cfx_apply(id, { dir, dur: 0.8, bounce: 30, start: dir === 'out' ? 'playhead' : 'in', symbol: 9679, zoom: true, background: true, prefix: '$', suffix: '+' }), /on 1 text layer/);
    evalAll(id + ' ' + dir);
  }
}
// text effects stack and come off cleanly
makeComp(); app.project.activeItem = comp; { const T = comp.layers.addText('Stack'); comp._sel = [T];
  host.cfx_apply('hero', {}); host.cfx_apply('glowreveal', {}); host.cfx_apply('hero', {});
  check('status lists effects', host.cfx_status(), /^1\|Hero Reveal,Glow Reveal$|^1\|Glow Reveal,Hero Reveal$/);
  check('remove Hero Reveal', host.cfx_remove('Hero Reveal'), /removed from 1/);
  const left = T.property('ADBE Effect Parade').kids.filter(k => /^Hero Reveal/.test(k.name)).length + T.property('ADBE Text Properties').property('ADBE Text Animators').kids.filter(k => /Hero/.test(k.name)).length;
  check('nothing of it left', left === 0 ? 'clean' : left + ' left', /clean/);
  check('status after remove', host.cfx_status(), /^1\|Glow Reveal$/);
}
for (const id of LAYER) {
  for (const dir of ['in', 'out']) {
    makeComp(); app.project.activeItem = comp;
    const ls = [0, 1, 2, 3].map(i => { const l = makeLayer('Card ' + i, i === 3 ? 'shape' : (i === 2 ? 'text' : 'av')); comp._layers.push(l); return l; });
    comp._sel = ls;
    check('layer ' + id + ' ' + dir, host.cfx_apply(id, { dir, layout: 'grid', order: 'random', interval: 0.1, side: 'R', gap: 30, start: 'playhead' }), /\.$/);
    evalAll(id + ' ' + dir);
  }
}
makeComp(); app.project.activeItem = comp; { const T = comp.layers.addText('Title'); comp._sel = [T]; check('display', host.cfx_apply('display', {}), /on 1/); check('font set', T.property('ADBE Text Properties').property('ADBE Text Document').value.font, /SFPro/); }
for (const id of NONE) { makeComp(); app.project.activeItem = comp; check('insert ' + id, host.cfx_apply(id, { dur: 0.8 }), /inserted|placed/); evalAll(id); }
for (const id of PROPS) {
  makeComp(); app.project.activeItem = comp;
  const L = makeLayer('Keyed'); comp._layers.push(L); const pos = L.property('ADBE Transform Group').property('ADBE Position'); pos.numKeys = 2;
  comp._sel = [L]; comp.selectedProperties = [];
  check('expr ' + id + ' (layer)', host.cfx_apply(id, { loop: 'pingpong' }), /on 1 property/); evalAll(id);
}
makeComp(); app.project.activeItem = comp; comp._sel = []; check('expr, nothing selected', host.cfx_apply('wiggle', {}), /Select a property/);

// easing on keyframes
class KP extends P { constructor(vt, keys) { super('Position'); this.propertyValueType = vt; this.keys = keys; this.selectedKeys = [1, 2];
  keys.forEach(k => { k.ein = [new KeyframeEase(0, 16.7)]; k.eout = [new KeyframeEase(0, 16.7)]; k.ii = 1; k.oi = 1; }); }
  get numKeys() { return this.keys.length; } set numKeys(v) {}
  keyTime(i) { return this.keys[i - 1].t; } keyValue(i) { return this.keys[i - 1].v; }
  keyInTemporalEase(i) { return this.keys[i - 1].ein; } keyOutTemporalEase(i) { return this.keys[i - 1].eout; }
  keyInInterpolationType(i) { return this.keys[i - 1].ii; } keyOutInterpolationType(i) { return this.keys[i - 1].oi; }
  setInterpolationTypeAtKey(i, a, b) { this.keys[i - 1].ii = a; this.keys[i - 1].oi = b; }
  setTemporalEaseAtKey(i, a, b) { this.keys[i - 1].ein = a; this.keys[i - 1].eout = b; } }
makeComp(); app.project.activeItem = comp;
{ const L = makeLayer('E'); comp._layers.push(L); const kp = new KP(PropertyValueType.TwoD_SPATIAL, [{ t: 0, v: [0, 0] }, { t: 1, v: [300, 400] }]);
  L.property('ADBE Transform Group').kids.push(kp); kp.parentProperty = L.property('ADBE Transform Group');
  comp.selectedProperties = [kp];
  check('ease Apple Standard', host.cfx_ease(0.4, 0, 0.2, 1), /Eased 1/);
  const e = kp.keys[0].eout[0]; check('influence out 40', e.influence.toFixed(1), /^40\.0$/);
  check('spring ease', host.cfx_springEase('Spring Soft', 1.6, 5), /on 1 property/);
  evalAll('spring ease');
  comp.selectedProperties = []; check('ease, nothing selected', host.cfx_ease(0.4, 0, 0.2, 1), /Select keyframes/);
}
// panel round trip: run the exact calls the panel sent (node tools/build/test_fx.js host.jsx codes.json)
if (process.argv[3]) {
  const codes = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  for (const code of codes) {
    makeComp(); app.project.activeItem = comp;
    const ls = [makeLayer('Title', 'text'), makeLayer('Sub', 'text'), makeLayer('Card A'), makeLayer('Card B')]; ls.forEach(l => comp._layers.push(l)); comp._sel = ls;
    const kp = new KP(PropertyValueType.TwoD_SPATIAL, [{ t: 0, v: [0, 0] }, { t: 1, v: [300, 400] }]); kp.parentProperty = ls[2].property('ADBE Transform Group'); ls[2].property('ADBE Transform Group').kids.push(kp);
    comp.selectedProperties = /cfx_ease|cfx_springEase|"(bounce|bounceout|loopout)"/.test(code) ? [kp] : [];
    if (/"(bounce|bounceout|loopout)"/.test(code)) kp.numKeys = 2;
    const r = new Function('h', 'with (h) { return ' + code + '; }')(host);
    check('panel ' + code.slice(0, 22), r, /\.$/); evalAll('from panel');
  }
}
console.log('\n' + exprCount + ' expressions checked. ' + (fails ? fails + ' FAILED' : 'ALL PASSED'));
