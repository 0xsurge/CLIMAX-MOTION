// Climax Ring: the After Effects side. ExtendScript (ES3): var only, no arrow functions, no JSON.
// All names start with cr_ so this extension never clashes with Climax Tools (they share one script engine).
// A ring = a 3D "Ring hub" null (comment "climax-ring") with controls, cards parented to it, and a "Ring line".

var CR_TAG = 'climax-ring';
var CR_CTL = { 'Radius': 'ADBE Slider Control', 'Tilt': 'ADBE Angle Control', 'Spin speed': 'ADBE Slider Control',
               'Start angle': 'ADBE Angle Control', 'Face outward': 'ADBE Checkbox Control' };

function cr_comp() { var c = app.project.activeItem; return (c && c instanceof CompItem) ? c : null; }
function cr_sel(comp) { var s = comp.selectedLayers, o = [], i; for (i = 0; i < s.length; i++) o.push(s[i]); return o; }
function cr_unique(comp, base) {
  var n = 1, name = base, i, taken;
  do { taken = false; for (i = 1; i <= comp.numLayers; i++) if (comp.layer(i).name === name) { taken = true; break; } if (taken) name = base + ' ' + (++n); } while (taken);
  return name;
}
function cr_isHub(L) { return !!L && L.comment === CR_TAG; }
function cr_isCard(L, hub) {
  if (!L || L.parent !== hub || cr_isLine(L)) return false;
  var p = L.property('ADBE Transform Group').property('ADBE Position');
  return p.expression.indexOf('// Climax ring') === 0;
}
function cr_isLine(L) { return !!L && L.comment === CR_TAG + '-line'; }
function cr_usable(L) { return !(L instanceof CameraLayer) && !(L instanceof LightLayer) && !cr_isHub(L) && !cr_isLine(L); }

// the ring to work on: a selected hub, the hub of a selected card or line, else the top-most ring in the comp
function cr_findHub(comp) {
  var s = comp.selectedLayers, i;
  for (i = 0; i < s.length; i++) { if (cr_isHub(s[i])) return s[i]; if (s[i].parent && cr_isHub(s[i].parent)) return s[i].parent; }
  for (i = 1; i <= comp.numLayers; i++) if (cr_isHub(comp.layer(i))) return comp.layer(i);
  return null;
}
function cr_cards(comp, hub) { var o = [], i; for (i = 1; i <= comp.numLayers; i++) if (cr_isCard(comp.layer(i), hub)) o.push(comp.layer(i)); return o; }
function cr_line(comp, hub) { for (var i = 1; i <= comp.numLayers; i++) if (cr_isLine(comp.layer(i)) && comp.layer(i).parent === hub) return comp.layer(i); return null; }

// give each card its place on the ring (index i of n)
function cr_wire(hub, cards) {
  var n = cards.length;
  for (var i = 0; i < n; i++) {
    var L = cards[i], tr = L.property('ADBE Transform Group');
    L.threeDLayer = true;
    if (L.parent !== hub) L.parent = hub;
    var lead = '// Climax ring: card ' + (i + 1) + ' of ' + n + '\nvar i = ' + i + ', n = ' + n + ', h = parent;\n' +
      'var a = degreesToRadians(i * 360 / n + h.effect("Start angle")(1) + h.effect("Spin speed")(1) * time);\n';
    tr.property('ADBE Position').expression = lead + 'var r = h.effect("Radius")(1);\n[50 + r * Math.sin(a), 50, -r * Math.cos(a)]';
    tr.property('ADBE Rotate Y').expression = lead + '// face outward, or keep facing the front\nh.effect("Face outward")(1) == 1 ? -radiansToDegrees(a) : 0';
    tr.property('ADBE Orientation').setValue([0, 0, 0]);
  }
}

// build a ring from the selected layers. sizePct: radius as a percent of comp width
function cr_build(sizePct, tilt, spin, faceOut, withLine) {
  var comp = cr_comp(); if (!comp) return 'Open a comp first.';
  var sel = cr_sel(comp), cards = [], i;
  for (i = 0; i < sel.length; i++) if (cr_usable(sel[i])) cards.push(sel[i]);
  if (cards.length < 2) return 'Select two or more layers (your cards) to build a ring.';
  cards.sort(function (a, b) { return a.index - b.index; });
  var hub;
  app.beginUndoGroup('Climax Ring: build');
  try {
    hub = comp.layers.addNull(); hub.name = cr_unique(comp, 'Ring hub'); hub.comment = CR_TAG; hub.threeDLayer = true; hub.label = 9;
    var ht = hub.property('ADBE Transform Group');
    ht.property('ADBE Anchor Point').setValue([50, 50, 0]);
    ht.property('ADBE Position').setValue([comp.width / 2, comp.height * 0.35, 0]);
    var fx = hub.property('ADBE Effect Parade');
    var vals = { 'Radius': Math.round(comp.width * (sizePct || 44) / 100), 'Tilt': tilt, 'Spin speed': spin, 'Start angle': 0, 'Face outward': faceOut ? 1 : 0 };
    for (var k in CR_CTL) { var e = fx.addProperty(CR_CTL[k]); e.name = k; e.property(CR_CTL[k] + '-0001').setValue(vals[k]); }
    ht.property('ADBE Rotate X').expression = '// tilt the ring toward the camera\n-effect("Tilt")(1)';
    hub.moveBefore(cards[0]);
    if (withLine) cr_makeLine(comp, hub);
    cr_wire(hub, cards);
  } catch (err) { app.endUndoGroup(); return 'Error: ' + err.toString(); }
  app.endUndoGroup();
  return 'Ring of ' + cards.length + ' built on "' + hub.name + '".';
}

function cr_makeLine(comp, hub) {
  var line = comp.layers.addShape(); line.name = cr_unique(comp, 'Ring line'); line.comment = CR_TAG + '-line'; line.threeDLayer = true;
  var g = line.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); g.name = 'Ring';
  var v = g.property('ADBE Vectors Group');
  v.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').expression = '// diameter follows the hub Radius\nvar r = parent.effect("Radius")(1);\n[r * 2, r * 2]';
  var st = v.addProperty('ADBE Vector Graphic - Stroke');
  st.property('ADBE Vector Stroke Width').setValue(3); st.property('ADBE Vector Stroke Color').setValue([1, 1, 1]);
  var lt = line.property('ADBE Transform Group');
  lt.property('ADBE Opacity').setValue(55);
  line.parent = hub;
  lt.property('ADBE Anchor Point').setValue([0, 0, 0]);
  lt.property('ADBE Position').setValue([50, 50, 0]);
  lt.property('ADBE Rotate X').setValue(90);
  try { line.property('ADBE Effect Parade').addProperty('ADBE Glo2').property('ADBE Glo2-0003').setValue(18); } catch (eg) {}   // glow is optional
  line.moveAfter(hub);
  return line;
}

// read the current ring for the panel: "name|radius|tilt|spin|start|face|cards|line"
function cr_get() {
  var comp = cr_comp(); if (!comp) return 'ERR:Open a comp first.';
  var hub = cr_findHub(comp); if (!hub) return 'ERR:No ring in this comp yet.';
  var fx = hub.property('ADBE Effect Parade'), out = [hub.name];
  for (var k in CR_CTL) out.push(fx.property(k).property(CR_CTL[k] + '-0001').value);
  var line = cr_line(comp, hub);
  out.push(cr_cards(comp, hub).length); out.push(line ? (line.enabled ? 1 : 0) : -1);
  return out.join('|');
}

// set one control live (Radius, Tilt, Spin speed, Start angle, Face outward) or the line on/off
function cr_set(name, value) {
  var comp = cr_comp(); if (!comp) return 'Open a comp first.';
  var hub = cr_findHub(comp); if (!hub) return 'No ring in this comp yet.';
  try {
    if (name === 'Line') {
      var line = cr_line(comp, hub);
      app.beginUndoGroup('Climax Ring: line');
      if (!line && value) cr_makeLine(comp, hub); else if (line) line.enabled = !!value;
      app.endUndoGroup();
      return value ? 'Ring line on.' : 'Ring line off.';
    }
    if (!CR_CTL[name]) return 'Unknown control: ' + name;
    app.beginUndoGroup('Climax Ring: ' + name);
    hub.property('ADBE Effect Parade').property(name).property(CR_CTL[name] + '-0001').setValue(value);
    app.endUndoGroup();
  } catch (err) { try { app.endUndoGroup(); } catch (e2) {} return 'Error: ' + err.toString(); }
  return name + ': ' + value + '.';
}

// add the selected layers to the ring and re-space every card evenly
function cr_add() {
  var comp = cr_comp(); if (!comp) return 'Open a comp first.';
  var hub = cr_findHub(comp); if (!hub) return 'No ring in this comp yet. Build one first.';
  var cards = cr_cards(comp, hub), sel = cr_sel(comp), added = 0, i, j, have;
  for (i = 0; i < sel.length; i++) {
    if (!cr_usable(sel[i])) continue;
    have = false; for (j = 0; j < cards.length; j++) if (cards[j] === sel[i]) have = true;
    if (!have) { cards.push(sel[i]); added++; }
  }
  if (!added) return 'Select the new layers to add (and keep the ring in the comp).';
  app.beginUndoGroup('Climax Ring: add cards');
  try { cr_wire(hub, cards); } catch (err) { app.endUndoGroup(); return 'Error: ' + err.toString(); }
  app.endUndoGroup();
  return 'Added ' + added + '. The ring now has ' + cards.length + ' cards.';
}

// take the ring apart: cards keep where they are at the current time, hub and line are deleted
function cr_remove() {
  var comp = cr_comp(); if (!comp) return 'Open a comp first.';
  var hub = cr_findHub(comp); if (!hub) return 'No ring in this comp.';
  var cards = cr_cards(comp, hub), line = cr_line(comp, hub), i, t = comp.time;
  app.beginUndoGroup('Climax Ring: remove');
  try {
    for (i = 0; i < cards.length; i++) {
      var tr = cards[i].property('ADBE Transform Group'), p = tr.property('ADBE Position'), ry = tr.property('ADBE Rotate Y');
      var pv = p.valueAtTime(t, false), rv = ry.valueAtTime(t, false);
      p.expression = ''; ry.expression = ''; p.setValue(pv); ry.setValue(rv);
      cards[i].parent = null;   // After Effects keeps the layer where it is on screen
    }
    if (line) line.remove();
    hub.remove();
  } catch (err) { app.endUndoGroup(); return 'Error: ' + err.toString(); }
  app.endUndoGroup();
  return 'Ring removed; ' + cards.length + ' cards kept in place.';
}
