// Run: node tools/build/test_host.js tools/climax-tools/host.jsx
// A stand-in for the After Effects scripting objects, to run host.jsx actions outside After Effects.
const fs = require('fs');
const PropertyType = { PROPERTY: 6212, INDEXED_GROUP: 6213, NAMED_GROUP: 6214 };
const PropertyValueType = { NO_VALUE: 1, ThreeD_SPATIAL: 2, ThreeD: 3, TwoD_SPATIAL: 4, TwoD: 5, OneD: 6, COLOR: 7, CUSTOM_VALUE: 8 };
const KeyframeInterpolationType = { LINEAR: 1, BEZIER: 2, HOLD: 3 };
class KeyframeEase { constructor(s, i) { this.speed = s; this.influence = i; } }
class Shape { }
class CompItem { }
class CameraLayer { } class LightLayer { }
const DEFAULTS = { 'ADBE Anchor Point': [0, 0], 'ADBE Position': [960, 540], 'ADBE Scale': [100, 100] };
class P {
  constructor(name, parent) { this.matchName = name; this.name = name; this.parentProperty = parent; this.kids = []; this.expression = ''; this.canSetExpression = true; this.numKeys = 0;
    this.value = DEFAULTS[name] !== undefined ? DEFAULTS[name].slice() : 0; this.dimensionsSeparated = false;
    this.propertyType = /Group|Parade|Vectors|Dashes|^ADBE Vector Graphic|^ADBE Vector Shape - Rect$/.test(name) ? PropertyType.NAMED_GROUP : PropertyType.PROPERTY; }
  get numProperties() { return this.kids.length; }
  property(n) { if (typeof n === 'number') return this.kids[n - 1]; let k = this.kids.find(c => c.matchName === n || c.name === n); if (!k) { k = new P(n, this); this.kids.push(k); } return k; }
  addProperty(n) { const k = new P(n, this); this.kids.push(k); return k; }
  setValue(v) { this.value = v; } setValueAtTime(t, v) { this.value = v; }
}
class KP extends P {   // keyframed property
  constructor(name, vt, keys) { super(name); this.propertyValueType = vt; this.keys = keys; this.canVaryOverTime = true; this.selectedKeys = keys.map((_, i) => i + 1);
    const dims = (vt === PropertyValueType.TwoD_SPATIAL || vt === PropertyValueType.ThreeD_SPATIAL || vt === PropertyValueType.OneD || vt === PropertyValueType.COLOR) ? 1 : keys[0].v.length;
    keys.forEach(k => { k.ein = Array.from({ length: dims }, () => new KeyframeEase(0, 16.67)); k.eout = Array.from({ length: dims }, () => new KeyframeEase(0, 16.67)); k.ii = 1; k.oi = 1; }); }
  get numKeys() { return this.keys.length; } set numKeys(v) {}
  keyTime(i) { return this.keys[i - 1].t; } keyValue(i) { return this.keys[i - 1].v; }
  keyInTemporalEase(i) { return this.keys[i - 1].ein; } keyOutTemporalEase(i) { return this.keys[i - 1].eout; }
  keyInInterpolationType(i) { return this.keys[i - 1].ii; } keyOutInterpolationType(i) { return this.keys[i - 1].oi; }
  setInterpolationTypeAtKey(i, a, b) { this.keys[i - 1].ii = a; this.keys[i - 1].oi = b; }
  setTemporalEaseAtKey(i, a, b) { if (a.length !== this.keys[i - 1].ein.length) throw new Error('ease dims'); this.keys[i - 1].ein = a; this.keys[i - 1].eout = b; }
}
let comp;
class Layer extends P {
  constructor(name, kind) { super('ADBE ' + (kind || 'AV') + ' Layer'); this.matchName = kind === 'shape' ? 'ADBE Vector Layer' : 'ADBE AV Layer'; this.name = name; this._in = 0; this._out = 5; this.startTime = 0; this.threeDLayer = false; this.parent = null; this.width = 100; this.height = 100; }
  get inPoint() { return this.startTime + this._in; } set inPoint(v) { this._in = v - this.startTime; }
  get outPoint() { return this.startTime + this._out; } set outPoint(v) { this._out = v - this.startTime; }
  get index() { return comp._layers.indexOf(this) + 1; }
  get containingComp() { return comp; }
  sourceRectAtTime() { return { left: -50, top: -50, width: 100, height: 100 }; }
  moveBefore(l) { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.splice(comp._layers.indexOf(l), 0, this); }
  moveAfter(l) { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.splice(comp._layers.indexOf(l) + 1, 0, this); }
  moveToEnd() { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.push(this); }
}
function makeComp() {
  comp = Object.assign(new CompItem(), { width: 1920, height: 1080, pixelAspect: 1, duration: 10, frameDuration: 1 / 30, time: 1, workAreaStart: 0.5, workAreaDuration: 3, _layers: [], selectedProperties: [], _sel: [] });
  Object.defineProperty(comp, 'numLayers', { get: () => comp._layers.length });
  Object.defineProperty(comp, 'selectedLayers', { get: () => comp._sel });
  comp.layer = i => comp._layers[i - 1];
  const add = (l) => { comp._layers.unshift(l); return l; };
  comp.layers = { addNull: () => add(new Layer('Null')), addSolid: (c, n) => add(new Layer(n)), addCamera: (n) => add(Object.assign(new Layer(n), { __cam: true })),
    addShape: () => add(new Layer('Shape', 'shape')), addText: (t) => add(new Layer(t)), precompose: (idx, n) => { if (!idx.length) throw new Error('none'); return {}; } };
  return comp;
}
const app = { depth: 0, beginUndoGroup() { this.depth = (this.depth || 0) + 1; }, endUndoGroup() { this.depth--; }, project: {} };
const src = fs.readFileSync(process.argv[2], 'utf8');
const host = new Function('app', 'CompItem', 'PropertyType', 'PropertyValueType', 'KeyframeInterpolationType', 'KeyframeEase', 'Shape', 'CameraLayer', 'LightLayer',
  src + '\nreturn { ct_ring, ct_applyEase, ct_readEase, ct_tool, ct_align, ct_stagger, ct_dash, ct_motionExpr };')(app, CompItem, PropertyType, PropertyValueType, KeyframeInterpolationType, KeyframeEase, Shape, CameraLayer, LightLayer);
let fails = 0;
function check(label, got, okRe) { const ok = okRe.test(String(got)) && !/^Error/.test(String(got)) && app.depth === 0; if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label.padEnd(34) + ' -> ' + got + (app.depth ? '  [undo group left open]' : '')); }

// no comp
app.project.activeItem = null; check('no comp open', host.ct_tool('null', ''), /Open a comp/);
app.project.activeItem = makeComp();
// easing on several property kinds, then read it back
const curve = [0.7, 0, 0.3, 1];
for (const [name, vt, keys] of [
  ['Position (2D spatial)', PropertyValueType.TwoD_SPATIAL, [{ t: 0, v: [0, 0] }, { t: 1, v: [300, 400] }]],
  ['Scale (3 dims)', PropertyValueType.ThreeD, [{ t: 0, v: [100, 100, 100] }, { t: 0.5, v: [50, 80, 100] }]],
  ['Opacity (1D, falling)', PropertyValueType.OneD, [{ t: 0, v: 100 }, { t: 2, v: 0 }]],
  ['Rotation, 3 keys', PropertyValueType.OneD, [{ t: 0, v: 0 }, { t: 1, v: 90 }, { t: 2, v: 45 }]],
  ['Colour', PropertyValueType.COLOR, [{ t: 0, v: [1, 0, 0, 1] }, { t: 1, v: [0, 0, 1, 1] }]]]) {
  const p = new KP(name, vt, keys); comp.selectedProperties = [p];
  check('ease ' + name, host.ct_applyEase(...curve), /Eased/);
  const r = host.ct_readEase().split(',').map(Number);
  const ok = r.every((v, i) => Math.abs(v - curve[i]) < 0.01);
  if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + ('read back ' + name).padEnd(34) + ' -> ' + r.map(v => v.toFixed(3)).join(', '));
}
const back = new KP('Position overshoot', PropertyValueType.TwoD_SPATIAL, [{ t: 0, v: [0, 0] }, { t: 1, v: [100, 0] }]); comp.selectedProperties = [back];
check('ease with overshoot on Position', host.ct_applyEase(0.3, 0, 0.2, 1.12), /Eased/);
comp.selectedProperties = []; check('ease, nothing selected', host.ct_applyEase(...curve), /Select keyframes/);

// tools with nothing selected, then with layers selected
for (const t of ['null', 'adjust', 'solid', 'camera', 'shape', 'text']) check('create ' + t, host.ct_tool(t, t === 'solid' ? '#0c4ce0' : ''), /added/);
check('precomp, nothing selected', host.ct_tool('precomp', ''), /Select layers/);
const A = new Layer('A'), Bl = new Layer('B'), Cl = new Layer('C'); comp._layers.push(A, Bl, Cl);
A.property('ADBE Transform Group').property('ADBE Position').value = [200, 300];
Bl.property('ADBE Transform Group').property('ADBE Position').value = [900, 500];
Cl.property('ADBE Transform Group').property('ADBE Position').value = [1500, 800];
comp._sel = [A, Bl, Cl];
for (const t of ['precomp', 'flip', 'fill', 'blur', 'tint', 'mirror', 'centre', 'tocentre', 'parent', 'sequence', 'trim']) check('tool ' + t, host.ct_tool(t, ''), /\.$/);
for (const m of ['left', 'hcentre', 'right', 'top', 'vcentre', 'bottom', 'hdist', 'vdist']) check('align ' + m, host.ct_align(m), /Aligned/);
A.property('ADBE Transform Group').property('ADBE Position').value = [200, 300]; Bl.property('ADBE Transform Group').property('ADBE Position').value = [900, 500]; Cl.property('ADBE Transform Group').property('ADBE Position').value = [1500, 800];
host.ct_align('left'); const xs = [A, Bl, Cl].map(l => l.property('ADBE Transform Group').property('ADBE Position').value[0]);
{ const ok = xs.every(x => x === 200); if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + 'align left lines up x'.padEnd(34) + ' -> ' + xs.join(', ')); }
check('stagger 2f step 1', host.ct_stagger(2, 1, false), /Staggered/);
{ const st = [A, Bl, Cl].map(l => +(l.inPoint + l.startTime).toFixed(4)); const ins = [A, Bl, Cl].map(l => l.inPoint); const gaps = [ins[1]-ins[0], ins[2]-ins[1]].map(g => +(g*30).toFixed(3)); const ok = gaps.every(g => g === 2); if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + 'stagger gaps in frames'.padEnd(34) + ' -> ' + gaps.join(', ')); }
check('stagger 3f step 2 reversed', host.ct_stagger(3, 2, true), /reversed/);
comp._sel = [A]; check('stagger one layer', host.ct_stagger(2, 1, false), /two or more/);
comp._sel = []; check('dash, no selection -> new line', host.ct_dash(), /Dashed line added/);
const sh = new Layer('S', 'shape'); sh.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group').property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Stroke');
comp._layers.push(sh); comp._sel = [sh]; check('dash on a shape stroke', host.ct_dash(), /Dashes on 1/);
// expressions
const kp = new KP('Position', PropertyValueType.TwoD_SPATIAL, [{ t: 0, v: [0, 0] }, { t: 1, v: [10, 0] }]); comp.selectedProperties = [kp];
for (const t of ['spring', 'drift', 'clearexpr']) check('expr ' + t, host.ct_tool(t, ''), /\.$/);
check('expr back', host.ct_motionExpr('back'), /Back on 1/);
check('expr bounce', host.ct_motionExpr('bounce'), /Bounce on 1/);
check('clear after bounce', host.ct_tool('clearexpr', ''), /cleared/);
check('unknown tool', host.ct_tool('nope', ''), /Unknown/);
// ring: build it, then evaluate the card expressions to prove they sit on a circle and spin
comp._sel = []; check('ring, nothing selected', host.ct_ring(), /two or more/);
const cards = [0, 1, 2, 3, 4, 5].map(k => { const l = new Layer('Card ' + k); comp._layers.push(l); return l; });
comp._sel = cards.slice(); check('ring of 6', host.ct_ring(), /Ring of 6 built/);
const hubL = cards[0].parent;
{ const ok = !!hubL && cards.every(c => c.parent === hubL && c.threeDLayer); if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + 'cards parented, 3D'.padEnd(34)); }
const fxv = { 'Radius': 400, 'Tilt': 18, 'Spin speed': 12, 'Start angle': 0, 'Face outward': 0 };
function evalExpr(code, time) { const h = { effect: n => () => fxv[n] }; return new Function('parent', 'time', 'degreesToRadians', 'radiansToDegrees', code.replace(/\n([^\n]*)$/, '\nreturn $1'))(h, time, d => d * Math.PI / 180, r => r * 180 / Math.PI); }
for (const t of [0, 2.5]) {
  const pts = cards.map(c => evalExpr(c.property('ADBE Transform Group').property('ADBE Position').expression, t));
  const radii = pts.map(p => Math.hypot(p[0] - 50, p[2])); const angs = pts.map(p => Math.atan2(p[0] - 50, -p[2]) * 180 / Math.PI);
  const steps = angs.map((a, k) => ((angs[(k + 1) % 6] - a + 360) % 360).toFixed(1));
  const ok = radii.every(r => Math.abs(r - 400) < 1e-6) && steps.every(st => st === '60.0') && pts.every(p => p[1] === 50);
  if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + ('ring at t=' + t + 's').padEnd(34) + ' -> radius 400, steps ' + steps.join('/') + ', card 1 at ' + angs[0].toFixed(1) + ' deg');
}
const lineL = comp._layers.find(l => /^Ring line/.test(l.name));
{ const d = evalExpr(lineL.property('ADBE Root Vectors Group').property(1).property('ADBE Vectors Group').property(1).property('ADBE Vector Ellipse Size').expression, 0);
  const ok = d[0] === 800 && lineL.parent === hubL; if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + 'ring line diameter = 2 x radius'.padEnd(34) + ' -> ' + d.join(' x ')); }
fxv['Face outward'] = 1;
{ const r = evalExpr(cards[1].property('ADBE Transform Group').property('ADBE Rotate Y').expression, 0); const ok = Math.abs(r + 60) < 1e-9; if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + 'face outward turns card 2'.padEnd(34) + ' -> ' + r.toFixed(1) + ' deg'); }
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
