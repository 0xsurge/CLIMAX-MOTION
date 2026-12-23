// Run: node tools/build/test_ring.js tools/climax-ring/host.jsx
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
  setValue(v) { this.value = v; } valueAtTime(t) { return this.value; } setValueAtTime(t, v) { this.value = v; }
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
  constructor(name, kind) { super('ADBE ' + (kind || 'AV') + ' Layer'); this.matchName = kind === 'shape' ? 'ADBE Vector Layer' : 'ADBE AV Layer'; this.name = name; this._in = 0; this._out = 5; this.startTime = 0; this.threeDLayer = false; this.parent = null; this.comment = ''; this.enabled = true; this.width = 100; this.height = 100; }
  get inPoint() { return this.startTime + this._in; } set inPoint(v) { this._in = v - this.startTime; }
  get outPoint() { return this.startTime + this._out; } set outPoint(v) { this._out = v - this.startTime; }
  get index() { return comp._layers.indexOf(this) + 1; }
  get containingComp() { return comp; }
  sourceRectAtTime() { return { left: -50, top: -50, width: 100, height: 100 }; }
  moveBefore(l) { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.splice(comp._layers.indexOf(l), 0, this); }
  moveAfter(l) { comp._layers.splice(comp._layers.indexOf(this), 1); comp._layers.splice(comp._layers.indexOf(l) + 1, 0, this); }
  remove() { comp._layers.splice(comp._layers.indexOf(this), 1); }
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
  src + '\nreturn { cr_build, cr_get, cr_set, cr_add, cr_remove };')(app, CompItem, PropertyType, PropertyValueType, KeyframeInterpolationType, KeyframeEase, Shape, CameraLayer, LightLayer);

let fails = 0;
function check(label, got, okRe) { const ok = okRe.test(String(got)) && !/^Error/.test(String(got)) && app.depth === 0; if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label.padEnd(30) + ' -> ' + got); }
function ok(label, cond, info) { if (!cond) fails++; console.log((cond ? 'PASS ' : 'FAIL ') + label.padEnd(30) + (info ? ' -> ' + info : '')); }
app.project.activeItem = null; check('no comp', host.cr_build(44, 18, 12, false, true), /Open a comp/);
app.project.activeItem = makeComp(); comp.width = 1080; comp.height = 1920;
check('get, no ring', host.cr_get(), /^ERR:No ring/);
check('build, nothing selected', host.cr_build(44, 18, 12, false, true), /two or more/);
const cards = [0,1,2,3,4,5,6,7].map(k => { const l = new Layer('Thumb ' + k); comp._layers.push(l); return l; });
comp._sel = cards.slice(0, 6);
check('build ring of 6', host.cr_build(44, 18, 12, false, true), /Ring of 6 built/);
const hubL = comp._layers.find(l => l.comment === 'climax-ring'), lineL = comp._layers.find(l => l.comment === 'climax-ring-line');
ok('hub + line made', !!hubL && !!lineL && lineL.parent === hubL);
check('get', host.cr_get(), /^Ring hub\|475\|18\|12\|0\|0\|6\|1$/);
check('set Radius 600', host.cr_set('Radius', 600), /Radius: 600/);
check('set Tilt -10', host.cr_set('Tilt', -10), /Tilt/);
check('set Spin 0', host.cr_set('Spin speed', 0), /Spin speed: 0/);
check('set Face outward', host.cr_set('Face outward', 1), /Face/);
check('get after sets', host.cr_get(), /^Ring hub\|600\|-10\|0\|0\|1\|6\|1$/);
check('line off', host.cr_set('Line', 0), /off/); ok('line disabled', lineL.enabled === false);
check('line on', host.cr_set('Line', 1), /on/);
check('unknown control', host.cr_set('Nope', 1), /Unknown/);
comp._sel = [cards[6], cards[7], cards[0]];
check('add 2 cards', host.cr_add(), /Added 2\. The ring now has 8/);
const fxv = { 'Radius': 600, 'Tilt': -10, 'Spin speed': 0, 'Start angle': 0, 'Face outward': 0 };
function evalExpr(code, time) { const h = { effect: n => () => fxv[n] }; return new Function('parent', 'time', 'degreesToRadians', 'radiansToDegrees', code.replace(/\n([^\n]*)$/, '\nreturn $1'))(h, time, d => d * Math.PI / 180, r => r * 180 / Math.PI); }
const ring = comp._layers.filter(l => l.parent === hubL && l.comment === '');
const pts = ring.map(c => evalExpr(c.property('ADBE Transform Group').property('ADBE Position').expression, 0));
const angs = pts.map(p => (Math.atan2(p[0] - 50, -p[2]) * 180 / Math.PI + 360) % 360).sort((a, b) => a - b);
const steps = angs.map((a, k) => (((angs[(k + 1) % angs.length] - a) + 360) % 360).toFixed(1));
ok('8 cards evenly spaced', ring.length === 8 && steps.every(s => s === '45.0'), steps.join('/'));
comp._sel = [];
check('remove ring', host.cr_remove(), /Ring removed; 8 cards kept/);
ok('hub and line gone, cards free', !comp._layers.some(l => /climax-ring/.test(l.comment)) && cards.every(c => c.parent === null && c.property('ADBE Transform Group').property('ADBE Position').expression === ''));
check('get after remove', host.cr_get(), /^ERR:No ring/);
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
