// Climax Tools: the After Effects side. ExtendScript (ES3): var only, no arrow functions, no let/const.
// Every function returns a short status string that the panel shows.

function ct_comp() {
  var c = app.project.activeItem;
  return (c && c instanceof CompItem) ? c : null;
}
function ct_done(msg) { return msg; }

// ---------------- easing ----------------
// Selected keyframe pairs on every selected property get the cubic-bezier (x1, y1, x2, y2),
// converted to After Effects influence and speed (the same maths as CSS cubic-bezier).
function ct_propsWithKeys(comp) {
  var out = [], sp = comp.selectedProperties, i;
  for (i = 0; i < sp.length; i++) {
    var p = sp[i];
    if (p.propertyType === PropertyType.PROPERTY && p.canVaryOverTime && p.selectedKeys && p.selectedKeys.length > 0) out.push(p);
  }
  return out;
}
function ct_isSpatial(p) {
  return p.propertyValueType === PropertyValueType.TwoD_SPATIAL || p.propertyValueType === PropertyValueType.ThreeD_SPATIAL;
}
function ct_diff(p, a, b) {   // value change between key a and b, as an array
  var va = p.keyValue(a), vb = p.keyValue(b), d = [], i;
  if (!(va instanceof Array)) return [vb - va];
  for (i = 0; i < va.length; i++) d.push(vb[i] - va[i]);
  return d;
}
function ct_len(d) { var s = 0, i; for (i = 0; i < d.length; i++) s += d[i] * d[i]; return Math.sqrt(s); }

function ct_applyEase(x1, y1, x2, y2) {
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var props = ct_propsWithKeys(comp); if (!props.length) return 'Select keyframes first.';
  x1 = Math.max(0.001, Math.min(1, x1)); x2 = Math.max(0, Math.min(0.999, x2));
  var inflOut = Math.max(0.1, Math.min(100, x1 * 100)), inflIn = Math.max(0.1, Math.min(100, (1 - x2) * 100));
  var slopeOut = y1 / x1, slopeIn = (1 - y2) / (1 - x2), pairs = 0;
  app.beginUndoGroup('Climax Tools: ease');
  try {
    for (var n = 0; n < props.length; n++) {
      var p = props[n], keys = p.selectedKeys.slice(0).sort(function (a, b) { return a - b; });
      if (p.propertyValueType === PropertyValueType.NO_VALUE || p.propertyValueType === PropertyValueType.CUSTOM_VALUE) continue;
      if (keys.length === 1 && keys[0] < p.numKeys) keys.push(keys[0] + 1);   // one key selected: ease the segment after it
      for (var k = 0; k < keys.length - 1; k++) {
        var a = keys[k], b = keys[k + 1];
        if (b !== a + 1) continue;
        var dt = p.keyTime(b) - p.keyTime(a); if (dt <= 0) continue;
        var d = ct_diff(p, a, b), dims = p.keyOutTemporalEase(a).length;
        var outE = [], inE = [], i;
        for (i = 0; i < dims; i++) {
          var avg;
          if (dims === 1) avg = (ct_isSpatial(p) || d.length > 1) ? ct_len(d) / dt : d[0] / dt;
          else avg = d[i] / dt;
          var so = avg * slopeOut, si = avg * slopeIn;
          if (ct_isSpatial(p)) { so = Math.max(0, so); si = Math.max(0, si); }   // position cannot take negative speed
          outE.push(new KeyframeEase(so, inflOut));
          inE.push(new KeyframeEase(si, inflIn));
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

// Read the curve of the first selected segment back into the graph: returns "x1,y1,x2,y2"
function ct_readEase() {
  var comp = ct_comp(); if (!comp) return 'ERR:Open a comp first.';
  var props = ct_propsWithKeys(comp); if (!props.length) return 'ERR:Select keyframes first.';
  var p = props[0], keys = p.selectedKeys.slice(0).sort(function (a, b) { return a - b; });
  var a = keys[0], b = keys.length > 1 ? keys[1] : a + 1;
  if (b > p.numKeys) return 'ERR:Select two neighbouring keyframes.';
  var dt = p.keyTime(b) - p.keyTime(a), d = ct_diff(p, a, b);
  var eo = p.keyOutTemporalEase(a)[0], ei = p.keyInTemporalEase(b)[0];
  var avg = (p.keyOutTemporalEase(a).length === 1) ? ((ct_isSpatial(p) || d.length > 1) ? ct_len(d) / dt : d[0] / dt) : d[0] / dt;
  if (Math.abs(avg) < 1e-9) return 'ERR:Those keyframes hold the same value.';
  var x1 = eo.influence / 100, x2 = 1 - ei.influence / 100;
  var y1 = eo.speed / avg * x1, y2 = 1 - ei.speed / avg * (1 - x2);
  return [x1, y1, x2, y2].join(',');
}

// ---------------- quick tools ----------------
function ct_sel(comp) { var s = comp.selectedLayers, o = [], i; for (i = 0; i < s.length; i++) o.push(s[i]); return o; }
function ct_placeAbove(comp, layer, sel) { if (sel.length) { var top = sel[0]; for (var i = 1; i < sel.length; i++) if (sel[i].index < top.index) top = sel[i]; layer.moveBefore(top); } }
function ct_uniqueName(comp, base) {
  var n = 1, name = base, i, taken;
  do { taken = false; for (i = 1; i <= comp.numLayers; i++) if (comp.layer(i).name === name) { taken = true; break; } if (taken) name = base + ' ' + (++n); } while (taken);
  return name;
}

function ct_tool(id, arg) {
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var sel = ct_sel(comp), L, i, msg = '';
  app.beginUndoGroup('Climax Tools: ' + id);
  try {
    switch (id) {
      case 'null':
        L = comp.layers.addNull(); L.name = ct_uniqueName(comp, 'Control');
        L.property('ADBE Transform Group').property('ADBE Anchor Point').setValue([50, 50]);
        L.property('ADBE Transform Group').property('ADBE Position').setValue([comp.width / 2, comp.height / 2]);
        for (i = 0; i < sel.length; i++) if (sel[i].threeDLayer) { L.threeDLayer = true; break; }
        ct_placeAbove(comp, L, sel); msg = 'Null added.'; break;
      case 'adjust':
        L = comp.layers.addSolid([1, 1, 1], ct_uniqueName(comp, 'Adjustment'), comp.width, comp.height, comp.pixelAspect, comp.duration);
        L.adjustmentLayer = true; L.label = 5; ct_placeAbove(comp, L, sel); msg = 'Adjustment layer added.'; break;
      case 'solid':
        var col = arg ? [parseInt(arg.substr(1, 2), 16) / 255, parseInt(arg.substr(3, 2), 16) / 255, parseInt(arg.substr(5, 2), 16) / 255] : [0.063, 0.078, 0.094];
        L = comp.layers.addSolid(col, ct_uniqueName(comp, 'Ground'), comp.width, comp.height, comp.pixelAspect, comp.duration);
        if (sel.length) ct_placeAbove(comp, L, sel); else L.moveToEnd(); msg = 'Solid added.'; break;
      case 'precomp':
        if (!sel.length) { msg = 'Select layers to precompose.'; break; }
        var idx = []; for (i = 0; i < sel.length; i++) idx.push(sel[i].index);
        comp.layers.precompose(idx, ct_uniqueName(comp, sel.length === 1 ? sel[0].name + ' comp' : 'Precomp'), true); msg = 'Precomposed.'; break;
      case 'camera':
        // a camera on a rig null: animate the null for moves, the camera's zoom for dives
        var cam = comp.layers.addCamera(ct_uniqueName(comp, 'Camera'), [comp.width / 2, comp.height / 2]);
        var rig = comp.layers.addNull(); rig.name = ct_uniqueName(comp, 'Camera rig'); rig.threeDLayer = true;
        rig.property('ADBE Transform Group').property('ADBE Anchor Point').setValue([50, 50, 0]);
        rig.property('ADBE Transform Group').property('ADBE Position').setValue([comp.width / 2, comp.height / 2, 0]);
        cam.parent = rig; rig.moveBefore(cam); msg = 'Camera on a rig added.'; break;
      case 'shape':
        L = comp.layers.addShape(); L.name = ct_uniqueName(comp, 'Shape');
        var g = L.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); g.name = 'Rect';
        var v = g.property('ADBE Vectors Group');
        v.addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue([400, 400]);
        v.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([0.957, 0.949, 0.929]);
        L.property('ADBE Transform Group').property('ADBE Position').setValue([comp.width / 2, comp.height / 2]);
        ct_placeAbove(comp, L, sel); msg = 'Shape added.'; break;
      case 'text':
        L = comp.layers.addText(arg || 'Text'); L.name = ct_uniqueName(comp, 'Text');
        ct_placeAbove(comp, L, sel); ct_centreAnchor(L); L.property('ADBE Transform Group').property('ADBE Position').setValue([comp.width / 2, comp.height / 2]);
        msg = 'Text added.'; break;
      case 'mirror':
        for (i = 0; i < sel.length; i++) sel[i].property('ADBE Effect Parade').addProperty('ADBE Mirror');
        msg = sel.length ? 'Mirror added.' : 'Select layers first.'; break;
      case 'flip':
        for (i = 0; i < sel.length; i++) { var sc = sel[i].property('ADBE Transform Group').property('ADBE Scale'), s = sc.value; s[0] = -s[0]; if (sc.numKeys) sc.setValueAtTime(comp.time, s); else sc.setValue(s); }
        msg = sel.length ? 'Flipped.' : 'Select layers to flip.'; break;
      case 'fill': case 'blur': case 'tint':
        var match = { fill: 'ADBE Fill', blur: 'ADBE Gaussian Blur 2', tint: 'ADBE Tint' }[id];
        for (i = 0; i < sel.length; i++) sel[i].property('ADBE Effect Parade').addProperty(match);
        msg = sel.length ? 'Effect added.' : 'Select layers first.'; break;
      case 'centre':
        for (i = 0; i < sel.length; i++) ct_centreAnchor(sel[i]);
        msg = sel.length ? 'Anchor centred.' : 'Select layers first.'; break;
      case 'tocentre':
        for (i = 0; i < sel.length; i++) { var pos = sel[i].property('ADBE Transform Group').property('ADBE Position'), pv = pos.value; pv[0] = comp.width / 2; pv[1] = comp.height / 2; if (pos.numKeys) pos.setValueAtTime(comp.time, pv); else pos.setValue(pv); }
        msg = sel.length ? 'Moved to centre.' : 'Select layers first.'; break;
      case 'parent':
        if (!sel.length) { msg = 'Select layers to parent.'; break; }
        L = comp.layers.addNull(); L.name = ct_uniqueName(comp, 'Parent');
        L.property('ADBE Transform Group').property('ADBE Anchor Point').setValue([50, 50]);
        var cx = 0, cy = 0; for (i = 0; i < sel.length; i++) { var pp = sel[i].property('ADBE Transform Group').property('ADBE Position').value; cx += pp[0]; cy += pp[1]; }
        L.property('ADBE Transform Group').property('ADBE Position').setValue([cx / sel.length, cy / sel.length]);
        ct_placeAbove(comp, L, sel); for (i = 0; i < sel.length; i++) sel[i].parent = L; msg = 'Parented to a new null.'; break;
      case 'stagger':   // arg = frames between layers, in selection order
        var f = parseFloat(arg) || 2, fd = comp.frameDuration;
        for (i = 1; i < sel.length; i++) sel[i].startTime = sel[0].startTime + i * f * fd;
        msg = sel.length > 1 ? 'Staggered by ' + f + ' frames.' : 'Select two or more layers.'; break;
      case 'sequence':  // end to end, in selection order
        for (i = 1; i < sel.length; i++) sel[i].startTime += sel[i - 1].outPoint - sel[i].inPoint;
        msg = sel.length > 1 ? 'Sequenced.' : 'Select two or more layers.'; break;
      case 'trim':      // trim selected layers to the work area
        for (i = 0; i < sel.length; i++) { sel[i].inPoint = Math.max(sel[i].inPoint, comp.workAreaStart); sel[i].outPoint = Math.min(sel[i].outPoint, comp.workAreaStart + comp.workAreaDuration); }
        msg = sel.length ? 'Trimmed to the work area.' : 'Select layers first.'; break;
      case 'spring':    // a closed-form spring on the selected animated properties (house motion: springs)
        var sp = comp.selectedProperties, c = 0;
        var expr = '// Climax spring: overshoot and settle after each keyframe\nvar k = 220, d = 25; // stiffness, damping\nvar n = 0; if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\nif (n < 1 || n >= numKeys && time > key(numKeys).time + 3) value; else {\n  var t = time - key(n).time, v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\n  var w = Math.sqrt(k), z = d / (2 * w), wd = w * Math.sqrt(Math.max(1e-6, 1 - z * z));\n  value + v * Math.exp(-z * w * t) * Math.sin(wd * t) / wd;\n}';
        for (i = 0; i < sp.length; i++) if (sp[i].propertyType === PropertyType.PROPERTY && sp[i].canSetExpression) { sp[i].expression = expr; c++; }
        msg = c ? 'Spring on ' + c + ' propert' + (c > 1 ? 'ies' : 'y') + '.' : 'Select animated properties.'; break;
      case 'drift':     // a slow seamless drift so nothing ever freezes (house rule: never hold still)
        var dp = comp.selectedProperties, dc = 0;
        for (i = 0; i < dp.length; i++) if (dp[i].propertyType === PropertyType.PROPERTY && dp[i].canSetExpression) {
          dp[i].expression = '// Climax drift: a gentle sway that always returns to centre\nvar a = 6, f = 0.25; // pixels, cycles per second\nvalue + (value instanceof Array ? [a * Math.sin(time * f * 2 * Math.PI), a * 0.6 * Math.sin(time * f * 1.3 * 2 * Math.PI + 1)].concat(value.length > 2 ? [0] : []) : a * Math.sin(time * f * 2 * Math.PI));'; dc++; }
        msg = dc ? 'Drift on ' + dc + ' propert' + (dc > 1 ? 'ies' : 'y') + '.' : 'Select a property (e.g. Position).'; break;
      case 'clearexpr':
        var ep = comp.selectedProperties, ec = 0;
        for (i = 0; i < ep.length; i++) if (ep[i].propertyType === PropertyType.PROPERTY && ep[i].canSetExpression && ep[i].expression !== '') { ep[i].expression = ''; ec++; }
        msg = ec ? 'Expressions cleared.' : 'No expressions on the selection.'; break;
      default: msg = 'Unknown tool: ' + id;
    }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return msg;
}

function ct_centreAnchor(L) {
  if (!L.sourceRectAtTime) return;
  var t = L.containingComp.time, r = L.sourceRectAtTime(t, false), tr = L.property('ADBE Transform Group');
  var ap = tr.property('ADBE Anchor Point'), old = ap.value, nw = [r.left + r.width / 2, r.top + r.height / 2];
  if (old.length > 2) nw.push(old[2]);
  var sc = tr.property('ADBE Scale').value, pos = tr.property('ADBE Position');
  if (!ap.numKeys) ap.setValue(nw);
  if (!pos.numKeys && !pos.dimensionsSeparated) {
    var pv = pos.value; pv[0] += (nw[0] - old[0]) * sc[0] / 100; pv[1] += (nw[1] - old[1]) * sc[1] / 100; pos.setValue(pv);
  }
}

// ---------------- v2: align, stepped stagger, dashes, mirror, back and bounce ----------------
function ct_bounds(L, t) {   // comp-space box of a layer (ignores rotation and parents)
  var r = L.sourceRectAtTime ? L.sourceRectAtTime(t, false) : { left: 0, top: 0, width: L.width, height: L.height };
  var tr = L.property('ADBE Transform Group'), a = tr.property('ADBE Anchor Point').value, p = tr.property('ADBE Position').value, s = tr.property('ADBE Scale').value;
  var x1 = p[0] + (r.left - a[0]) * s[0] / 100, y1 = p[1] + (r.top - a[1]) * s[1] / 100, x2 = x1 + r.width * s[0] / 100, y2 = y1 + r.height * s[1] / 100;
  return { l: Math.min(x1, x2), t: Math.min(y1, y2), r: Math.max(x1, x2), b: Math.max(y1, y2) };
}
function ct_move(L, dx, dy, t) {
  var pos = L.property('ADBE Transform Group').property('ADBE Position');
  if (pos.dimensionsSeparated) {
    var px = L.property('ADBE Transform Group').property('ADBE Position_0'), py = L.property('ADBE Transform Group').property('ADBE Position_1');
    if (px.numKeys) px.setValueAtTime(t, px.value + dx); else px.setValue(px.value + dx);
    if (py.numKeys) py.setValueAtTime(t, py.value + dy); else py.setValue(py.value + dy);
    return;
  }
  var v = pos.value; v[0] += dx; v[1] += dy;
  if (pos.numKeys) pos.setValueAtTime(t, v); else pos.setValue(v);
}
function ct_align(mode) {   // left | hcentre | right | top | vcentre | bottom | hdist | vdist
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var sel = ct_sel(comp), t = comp.time, i; if (!sel.length) return 'Select layers to align.';
  app.beginUndoGroup('Climax Tools: align');
  try {
    var B = [], box;
    var keep = []; for (i = 0; i < sel.length; i++) if (!(sel[i] instanceof CameraLayer) && !(sel[i] instanceof LightLayer)) keep.push(sel[i]);
    sel = keep; if (!sel.length) { app.endUndoGroup(); return 'Select layers to align (not cameras or lights).'; }
    for (i = 0; i < sel.length; i++) B.push(ct_bounds(sel[i], t));
    if (sel.length === 1) box = { l: 0, t: 0, r: comp.width, b: comp.height };   // one layer: align to the comp
    else { box = { l: B[0].l, t: B[0].t, r: B[0].r, b: B[0].b }; for (i = 1; i < B.length; i++) { box.l = Math.min(box.l, B[i].l); box.t = Math.min(box.t, B[i].t); box.r = Math.max(box.r, B[i].r); box.b = Math.max(box.b, B[i].b); } }
    if (mode === 'hdist' || mode === 'vdist') {
      if (sel.length < 3) { app.endUndoGroup(); return 'Select three or more layers to distribute.'; }
      var h = mode === 'hdist', order = [];
      for (i = 0; i < sel.length; i++) order.push(i);
      order.sort(function (a, b) { return h ? (B[a].l + B[a].r) - (B[b].l + B[b].r) : (B[a].t + B[a].b) - (B[b].t + B[b].b); });
      var first = B[order[0]], last = B[order[order.length - 1]];
      var c0 = h ? (first.l + first.r) / 2 : (first.t + first.b) / 2, c1 = h ? (last.l + last.r) / 2 : (last.t + last.b) / 2;
      for (i = 1; i < order.length - 1; i++) {
        var bb = B[order[i]], c = h ? (bb.l + bb.r) / 2 : (bb.t + bb.b) / 2, target = c0 + (c1 - c0) * i / (order.length - 1);
        ct_move(sel[order[i]], h ? target - c : 0, h ? 0 : target - c, t);
      }
    } else {
      for (i = 0; i < sel.length; i++) {
        var b = B[i], dx = 0, dy = 0;
        if (mode === 'left') dx = box.l - b.l; else if (mode === 'right') dx = box.r - b.r; else if (mode === 'hcentre') dx = (box.l + box.r) / 2 - (b.l + b.r) / 2;
        else if (mode === 'top') dy = box.t - b.t; else if (mode === 'bottom') dy = box.b - b.b; else if (mode === 'vcentre') dy = (box.t + box.b) / 2 - (b.t + b.b) / 2;
        ct_move(sel[i], dx, dy, t);
      }
    }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return 'Aligned.';
}

// stagger: every `step` layers move `frames` later; reverse flips the order
function ct_stagger(frames, step, reverse) {
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var sel = ct_sel(comp), i; if (sel.length < 2) return 'Select two or more layers.';
  if (reverse) sel.reverse();
  step = Math.max(1, Math.round(step)); frames = parseFloat(frames) || 0;
  app.beginUndoGroup('Climax Tools: stagger');
  try {
    var base = sel[0].inPoint;
    for (i = 0; i < sel.length; i++) {
      var target = base + Math.floor(i / step) * frames * comp.frameDuration;
      sel[i].startTime += target - sel[i].inPoint;
    }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return 'Staggered: ' + frames + ' frames every ' + step + ' layer' + (step > 1 ? 's' : '') + (reverse ? ', reversed.' : '.');
}

// dashes on the strokes of selected shape layers, or a new dashed line when none is selected
function ct_dash() {
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var sel = ct_sel(comp), n = 0, i;
  app.beginUndoGroup('Climax Tools: dashes');
  try {
    function walk(g) {
      for (var k = 1; k <= g.numProperties; k++) {
        var p = g.property(k);
        if (p.matchName === 'ADBE Vector Graphic - Stroke') {
          var d = p.property('ADBE Vector Stroke Dashes');
          if (d && d.numProperties === 0) { d.addProperty('ADBE Vector Stroke Dash 1').setValue(24); d.addProperty('ADBE Vector Stroke Gap 1').setValue(16); n++; }
        } else if (p.propertyType !== PropertyType.PROPERTY) walk(p);
      }
    }
    for (i = 0; i < sel.length; i++) if (sel[i].matchName === 'ADBE Vector Layer') walk(sel[i].property('ADBE Root Vectors Group'));
    if (!n) {
      var L = comp.layers.addShape(); L.name = ct_uniqueName(comp, 'Dashed line');
      var g = L.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'), v = g.property('ADBE Vectors Group');
      var path = v.addProperty('ADBE Vector Shape - Group'), sh = new Shape();
      sh.vertices = [[-300, 0], [300, 0]]; sh.closed = false; path.property('ADBE Vector Shape').setValue(sh);
      var st = v.addProperty('ADBE Vector Graphic - Stroke');
      st.property('ADBE Vector Stroke Width').setValue(6); st.property('ADBE Vector Stroke Color').setValue([0.957, 0.949, 0.929]);
      st.property('ADBE Vector Stroke Line Cap').setValue(2);
      var d2 = st.property('ADBE Vector Stroke Dashes'); d2.addProperty('ADBE Vector Stroke Dash 1').setValue(24); d2.addProperty('ADBE Vector Stroke Gap 1').setValue(16);
      d2.addProperty('ADBE Vector Stroke Offset').expression = '// marching dashes: pixels per second\ntime * -60';
      L.property('ADBE Transform Group').property('ADBE Position').setValue([comp.width / 2, comp.height / 2]);
      ct_placeAbove(comp, L, sel);
      app.endUndoGroup(); return 'Dashed line added (offset marches; delete its expression to stop).';
    }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return 'Dashes on ' + n + ' stroke' + (n > 1 ? 's' : '') + '.';
}

// Back and Bounce: expressions that act after each keyframe, so they work on any property (Position included)
function ct_motionExpr(kind) {
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var sp = comp.selectedProperties, c = 0, i, expr;
  if (kind === 'back') expr = '// Climax back: one soft overshoot after each keyframe\nvar amp = 0.06, freq = 2.2, decay = 7;\nvar n = 0; if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\nif (n < 1) value; else {\n  var t = time - key(n).time, v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\n  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\n}';
  else expr = '// Climax bounce: lands and bounces back after each keyframe\nvar e = 0.6, g = 4000, nMax = 6;\nvar n = 0; if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\nif (n < 2) value; else {\n  var t = time - key(n).time, v = -velocityAtTime(key(n).time - thisComp.frameDuration / 10) * e;\n  var arr = v instanceof Array, vl = arr ? length(v) : Math.abs(v), vu = vl > 0 ? (arr ? normalize(v) : (v > 0 ? 1 : -1)) : (arr ? v * 0 : 0), tCur = 0, segDur = vl / g, tNext = segDur * 2, nb = 1;\n  while (tNext < t && nb <= nMax) { vl *= e; segDur = vl / g; tCur = tNext; tNext += segDur * 2; nb++; }\n  if (nb <= nMax) { var d = t - tCur; value + vu * d * (vl - g * d); } else value;\n}';
  app.beginUndoGroup('Climax Tools: ' + kind);
  try {
    for (i = 0; i < sp.length; i++) if (sp[i].propertyType === PropertyType.PROPERTY && sp[i].canSetExpression && sp[i].numKeys > 1) { sp[i].expression = expr; c++; }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return c ? (kind === 'back' ? 'Back' : 'Bounce') + ' on ' + c + ' propert' + (c > 1 ? 'ies' : 'y') + '.' : 'Select a property with two or more keyframes.';
}

// ---------------- v1.2: 3D ring (carousel) of the selected layers ----------------
// A 3D hub null with controls (Radius, Tilt, Spin speed, Start angle, Face outward), the selected layers spaced
// evenly round a circle on it, and a glowing ring line. Every expression reads its own parent, so renaming is safe.
function ct_ring() {
  var comp = ct_comp(); if (!comp) return 'Open a comp first.';
  var sel = ct_sel(comp), cards = [], i;
  for (i = 0; i < sel.length; i++) if (!(sel[i] instanceof CameraLayer) && !(sel[i] instanceof LightLayer)) cards.push(sel[i]);
  if (cards.length < 2) return 'Select two or more layers (your thumbnails) for the ring.';
  var n = cards.length;
  app.beginUndoGroup('Climax Tools: ring');
  try {
    var hub = comp.layers.addNull(); hub.name = ct_uniqueName(comp, 'Ring hub'); hub.threeDLayer = true; hub.label = 9;
    var ht = hub.property('ADBE Transform Group');
    ht.property('ADBE Anchor Point').setValue([50, 50, 0]);
    ht.property('ADBE Position').setValue([comp.width / 2, comp.height * 0.35, 0]);
    var fx = hub.property('ADBE Effect Parade');
    function ctl(match, name, val) { var e = fx.addProperty(match); e.name = name; e.property(match + '-0001').setValue(val); return e; }
    ctl('ADBE Slider Control', 'Radius', Math.round(Math.min(comp.width, comp.height) * 0.38));
    ctl('ADBE Angle Control', 'Tilt', 18);
    ctl('ADBE Slider Control', 'Spin speed', 12);
    ctl('ADBE Angle Control', 'Start angle', 0);
    ctl('ADBE Checkbox Control', 'Face outward', 0);
    ht.property('ADBE Rotate X').expression = '// tilt the ring toward the camera\n-effect("Tilt")(1)';
    var hubTop = cards[0]; for (i = 1; i < n; i++) if (cards[i].index < hubTop.index) hubTop = cards[i];
    hub.moveBefore(hubTop);

    // the ring line: a circle lying flat in the hub's plane
    var line = comp.layers.addShape(); line.name = ct_uniqueName(comp, 'Ring line'); line.threeDLayer = true;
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
    lt.property('ADBE Orientation').setValue([0, 0, 0]);
    try { var glow = line.property('ADBE Effect Parade').addProperty('ADBE Glo2'); glow.property('ADBE Glo2-0003').setValue(18); } catch (eg) {}   // glow is optional
    line.moveAfter(hub);

    for (i = 0; i < n; i++) {
      var L = cards[i], tr = L.property('ADBE Transform Group');
      L.threeDLayer = true;
      L.parent = hub;
      var lead = '// Climax ring: card ' + (i + 1) + ' of ' + n + '\nvar i = ' + i + ', n = ' + n + ', h = parent;\n' +
        'var a = degreesToRadians(i * 360 / n + h.effect("Start angle")(1) + h.effect("Spin speed")(1) * time);\n';
      tr.property('ADBE Position').expression = lead + 'var r = h.effect("Radius")(1);\n[50 + r * Math.sin(a), 50, -r * Math.cos(a)]';
      tr.property('ADBE Rotate Y').expression = lead + '// face outward, or keep facing the front\nh.effect("Face outward")(1) == 1 ? -radiansToDegrees(a) : 0';
      tr.property('ADBE Orientation').setValue([0, 0, 0]);
    }
  } catch (e) { app.endUndoGroup(); return 'Error: ' + e.toString(); }
  app.endUndoGroup();
  return 'Ring of ' + n + ' built. Tweak Radius, Tilt and Spin speed on "' + hub.name + '" in Effect Controls.';
}
