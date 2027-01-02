/*  PayWella "Mummy, how much have we saved?"  PART 1 (0 - 11.2 s) as an editable After Effects project.
    For After Effects 2022 or newer.  Built from the film itself: every position, size, colour and keyframe below was read
    from the rendered film and fitted to bezier keyframes within 0.35 px of it.

    HOW TO RUN
    1. Install the three fonts in the "fonts" folder (Inter Medium, Inter Bold, Inter ExtraBold). Restart After Effects.
    2. Keep this file in the kit folder, next to "footage" and "fonts".
    3. File > Scripts > Run Script File... and choose this file. Then File > Save As... to keep it as a .aep.

    WHAT YOU GET (folder "PayWella - part 1")
    - "PayWella - part 1": the four shots in order, with the rendered film as a hidden guide layer to compare against.
    - Shots: 01 Mummy (arrow), 02 Tolu's globe, 03 Her phone, 04 We'll see (card). In every shot a null called "Camera"
      carries the camera move (push-ins, drift, hold push); everything else is parented to it.
    - Parts: the phone (bezel and rim), her chat screen (every bubble, icon and text is its own layer), the globe photo.
    - Moves are normal keyframes with bezier ease: drag them, or reshape them in the Graph Editor. Chat bubbles pop on nulls
      (pt1, pt2, pt3); their text and time layers follow the null, including its opacity.
    - 3D: the phone and the arrow flip are 3D layers. A camera follows them so the perspective matches the film; you do not
      need to touch it. If a tilt turns the wrong way on your version of AE, set FLIP3D below to 1 and run again.
*/
(function () {
    var DATA = /*__DATA__*/null;
    var FLIP3D = -1;      // browser 3D -> AE 3D: X and Y rotations change sign
    var BLUR_K = 2.0;     // CSS blur radius -> AE Gaussian Blur blurriness

    app.beginUndoGroup("Build PayWella part 1");
    var KIT = File($.fileName).parent, FPS = DATA.FPS, W = DATA.W, H = DATA.H;
    var proj = app.newProject(); if (!proj) { app.endUndoGroup(); return; }   // a clean project, so nothing else ends up in the .aep
    var root = proj.items.addFolder("PayWella - part 1");
    function sub(n) { var f = proj.items.addFolder(n); f.parentFolder = root; return f; }
    var fFoot = sub("Footage"), fShots = sub("Shots"), fParts = sub("Parts");
    var missing = [], cache = {};
    var G = hex("#41AE5B");

    // ---------------------------------------------------------------- helpers
    function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
    function rgb(c) { return [c[0], c[1], c[2]]; }
    function cssRGB(s) { var m = /rgba?\(([^)]*)\)/.exec(s); if (!m) return [0, 0, 0]; var v = m[1].split(","); return [parseFloat(v[0]) / 255, parseFloat(v[1]) / 255, parseFloat(v[2]) / 255]; }
    function shot(id) { for (var i = 0; i < DATA.shots.length; i++) if (DATA.shots[i].id === id) return DATA.shots[i]; return null; }
    function foot(name) {
        if (cache[name]) return cache[name];
        var f = new File(KIT.fsName + "/footage/" + name); if (!f.exists) { missing.push(name); return null; }
        var it = proj.importFile(new ImportOptions(f)); it.parentFolder = fFoot; cache[name] = it; return it;
    }
    function mkComp(name, w, h, dur, folder, bg) { var c = proj.items.addComp(name, Math.round(w), Math.round(h), 1, dur, FPS); c.parentFolder = folder; if (bg) c.bgColor = bg; return c; }
    function P(l, n) { return l.property("ADBE Transform Group").property(n); }
    function parent(child, par) { if (child.setParentWithJump) child.setParentWithJump(par); else child.parent = par; }
    function sep(l) { P(l, "ADBE Position").dimensionsSeparated = true; return [P(l, "ADBE Position_0"), P(l, "ADBE Position_1")]; }
    function ke(s, inf) { return new KeyframeEase(s, Math.max(0.1, Math.min(100, inf))); }
    function dims(prop) {
        var t = prop.propertyValueType;
        if (t === PropertyValueType.TwoD_SPATIAL || t === PropertyValueType.ThreeD_SPATIAL) return 1;
        return (prop.value instanceof Array) ? prop.value.length : 1;
    }
    // tr: {value} | {keys: [[t, v, inSpeed, inInfluence, outSpeed, outInfluence], ...]} | {hold: [[t, v], ...]}
    // map(v) -> the property's value; spd(s) -> speeds per dimension
    function apply(prop, tr, map, spd) {
        var i, d;
        if (!tr) return;
        if (tr.value !== undefined) { prop.setValue(map(tr.value)); return; }
        if (tr.hold) {
            if (tr.hold.length === 1) { prop.setValue(map(tr.hold[0][1])); return; }
            for (i = 0; i < tr.hold.length; i++) prop.setValueAtTime(tr.hold[i][0], map(tr.hold[i][1]));
            for (i = 1; i <= prop.numKeys; i++) prop.setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            return;
        }
        var K = tr.keys, n;
        for (i = 0; i < K.length; i++) prop.setValueAtTime(K[i][0], map(K[i][1]));
        n = dims(prop);
        for (i = 0; i < K.length; i++) {
            var k = K[i], a = spd(k[2]), b = spd(k[4]), ei = [], eo = [];
            for (d = 0; d < n; d++) { ei.push(ke(d < a.length ? a[d] : a[a.length - 1], k[3])); eo.push(ke(d < b.length ? b[d] : b[b.length - 1], k[5])); }
            prop.setInterpolationTypeAtKey(i + 1, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            prop.setTemporalEaseAtKey(i + 1, ei, eo);
        }
    }
    function lin(m, a) { return function (v) { return v * m + (a || 0); }; }
    function sp(m) { return function (s) { return [s * m]; }; }
    function uni(m, a) { return function (v) { var x = v * m + (a || 0); return [x, x]; }; }
    // a rounded rectangle path with four corner radii [tl, tr, br, bl]
    function rr(x, y, w, h, r) {
        var k = 0.5523, a = r[0], b = r[1], c = r[2], e = r[3], s = new Shape();
        s.vertices = [[x + a, y], [x + w - b, y], [x + w, y + b], [x + w, y + h - c], [x + w - c, y + h], [x + e, y + h], [x, y + h - e], [x, y + a]];
        s.inTangents = [[-a * k, 0], [0, 0], [0, -b * k], [0, 0], [c * k, 0], [0, 0], [0, e * k], [0, 0]];
        s.outTangents = [[0, 0], [b * k, 0], [0, 0], [0, c * k], [0, 0], [-e * k, 0], [0, 0], [0, -a * k]];
        s.closed = true; return s;
    }
    function circle(cx, cy, r) { return rr(cx - r, cy - r, 2 * r, 2 * r, [r, r, r, r]); }
    function shapeLayer(c, name) { var l = c.layers.addShape(); l.name = name; P(l, "ADBE Anchor Point").setValue([0, 0]); P(l, "ADBE Position").setValue([0, 0]); return l; }
    // After Effects invalidates every property reference on a layer when anything is added to it ("Object is invalid"),
    // so shape parts are always looked up again by their group's name, never kept.
    function vg(l, name) { return l.property("ADBE Root Vectors Group").property(name).property("ADBE Vectors Group"); }
    function addPath(l, shp, fill, fillOp, stroke, sw, join, name) {
        var root = l.property("ADBE Root Vectors Group"), base = name || "Shape", nm = base, n = 2;
        while (root.property(nm) !== null) { nm = base + " " + n; n++; }
        root.addProperty("ADBE Vector Group").name = nm;
        vg(l, nm).addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shp);
        if (stroke) { var s = vg(l, nm).addProperty("ADBE Vector Graphic - Stroke"); s.property("ADBE Vector Stroke Color").setValue(stroke); s.property("ADBE Vector Stroke Width").setValue(sw); if (join) s.property("ADBE Vector Stroke Line Join").setValue(join); }
        if (fill) { var f = vg(l, nm).addProperty("ADBE Vector Graphic - Fill"); f.property("ADBE Vector Fill Color").setValue(fill); f.property("ADBE Vector Fill Opacity").setValue(fillOp === undefined ? 100 : fillOp); }
        return { path: function () { return vg(l, nm).property("ADBE Vector Shape - Group").property("ADBE Vector Shape"); },
                 fill: function () { return vg(l, nm).property("ADBE Vector Graphic - Fill"); },
                 stroke: function () { return vg(l, nm).property("ADBE Vector Graphic - Stroke"); } };
    }
    function fx(l, match, name) { var e = l.property("ADBE Effect Parade").addProperty(match); if (name) e.name = name; return e; }
    function slider(l, name) { return fx(l, "ADBE Slider Control", name).property("ADBE Slider Control-0001"); }
    function dshadow(l, name, col, op, soft, dist) {
        var e = fx(l, "ADBE Drop Shadow", name), o = e.property("ADBE Drop Shadow-0002"), mx = o.hasMax ? o.maxValue : 100;
        e.property("ADBE Drop Shadow-0001").setValue(col); o.setValue(op * mx);
        e.property("ADBE Drop Shadow-0003").setValue(180); e.property("ADBE Drop Shadow-0004").setValue(dist || 0); e.property("ADBE Drop Shadow-0005").setValue(soft);
        return { fx: e, op: o, soft: e.property("ADBE Drop Shadow-0005"), max: mx };
    }
    function textLayer(c, name, str, st, x, y, just) {
        var l = c.layers.addText(str); l.name = name;
        var p = l.property("ADBE Text Properties").property("ADBE Text Document"), d = p.value;
        try { d.resetCharStyle(); d.resetParagraphStyle(); } catch (e0) {}
        d.fontSize = st.size; d.fillColor = rgb(st.color); d.applyFill = true; d.applyStroke = false;
        try { d.font = st.font; } catch (e1) {}
        d.tracking = Math.round(st.track || 0); d.justification = just || ParagraphJustification.LEFT_JUSTIFY;
        try { d.autoLeading = false; d.leading = st.lh; } catch (e2) {}
        p.setValue(d); P(l, "ADBE Anchor Point").setValue([0, 0]); P(l, "ADBE Position").setValue([x, y]); return l;
    }
    function textKeys(l, tr, fn) { // Source Text hold keys: fn(value) -> [string, colour or null]
        var p = l.property("ADBE Text Properties").property("ADBE Text Document"), i;
        for (i = 0; i < tr.hold.length; i++) { var d = p.value, r = fn(tr.hold[i][1]); d.text = r[0] === "" ? " " : r[0]; if (r[1]) d.fillColor = r[1]; p.setValueAtTime(tr.hold[i][0], d); }
        for (i = 1; i <= p.numKeys; i++) p.setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
    }
    function png(c, name, file, x, y, pxScale) {
        var it = foot(file); if (!it) return null; var l = c.layers.add(it); l.name = name;
        P(l, "ADBE Anchor Point").setValue([0, 0]); P(l, "ADBE Scale").setValue([100 / pxScale, 100 / pxScale]); P(l, "ADBE Position").setValue([x, y]); return l;
    }
    function maskOn(l, shp, feather) { var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); m.property("ADBE Mask Shape").setValue(shp); if (feather) m.property("ADBE Mask Feather").setValue([feather, feather]); return m; }
    // a photo filling a box like CSS object-fit: cover, with object-position px/py; round = circle clip (soft = the film's 90-100% edge)
    function photo(c, name, file, b, px, py, round, soft) {
        var it = foot(file); if (!it) return null; var l = c.layers.add(it); l.name = name;
        var s = Math.max(b.w / it.width, b.h / it.height), dx = b.x + (b.w - it.width * s) * px, dy = b.y + (b.h - it.height * s) * py;
        P(l, "ADBE Anchor Point").setValue([0, 0]); P(l, "ADBE Scale").setValue([s * 100, s * 100]); P(l, "ADBE Position").setValue([dx, dy]);
        if (round) { var r = b.w / 2 / s; maskOn(l, circle((b.x + b.w / 2 - dx) / s, (b.y + b.h / 2 - dy) / s, soft ? r * 0.95 : r), soft ? r * 0.1 : 0); }
        return l;
    }
    function matte(l, m) { try { if (l.setTrackMatte) { l.setTrackMatte(m, TrackMatteType.ALPHA); return; } } catch (e) {} l.trackMatteType = TrackMatteType.ALPHA; }
    function nul(c, name, a) { var n = c.layers.addNull(c.duration); n.name = name; n.label = 9; P(n, "ADBE Anchor Point").setValue(a || [0, 0]); P(n, "ADBE Position").setValue(a || [0, 0]); return n; }
    function camNull(c, tr) {
        var n = nul(c, "Camera", [W / 2, H / 2]), xy = sep(n);
        apply(xy[0], tr["cam.x"], lin(1), sp(1)); apply(xy[1], tr["cam.y"], lin(1), sp(1)); apply(P(n, "ADBE Scale"), tr["cam.s"], uni(1), sp(1));
        return n;
    }
    // a 3D view whose perspective matches the browser's: the camera sits over the 3D layer's centre at (perspective x scale)
    function rig(c, persp, centreExpr) {
        var cm = c.layers.addCamera("3D view (follows, no need to edit)", [W / 2, H / 2]);
        cm.property("ADBE Camera Options Group").property("ADBE Camera Zoom").expression = centreExpr + " " + persp + " * length(c, e) / 100;";
        P(cm, "ADBE Position").expression = centreExpr + " [c[0], c[1], -cameraOption.zoom];";
        P(cm, "ADBE Anchor Point").expression = centreExpr + " [c[0], c[1], 0];";
        return cm;
    }
    var OPX = "var o = value / 100, L = thisLayer; while (L.hasParent) { L = L.parent; o *= L.transform.opacity / 100; } o * 100;";   // opacity follows the parent nulls
    function arrowPath() { var s = new Shape(); s.vertices = [[116, 60], [4, 8], [30, 60], [4, 112]]; s.closed = true; return s; }

    // ---------------------------------------------------------------- 01 "Mummy," and the arrow
    var S1 = shot("S1"), T1 = DATA.tracks.S1, c1 = mkComp("01 Mummy (arrow)", W, H, S1.frames / FPS, fShots, hex("#041505"));
    c1.layers.addSolid(hex("#041505"), "Ground", W, H, 1, c1.duration);
    var cam1 = camNull(c1, T1);
    var t1s = DATA.stat.t1, t1 = textLayer(c1, "Mummy,", t1s.text, t1s, t1s.x, t1s.y); parent(t1, cam1);
    apply(P(t1, "ADBE Opacity"), T1["t1.o"], lin(1), sp(1));
    var wg = dshadow(t1, "Word glow", G, 0.45, 36.4); apply(wg.op, T1["t1.ga"], lin(wg.max / 100), sp(wg.max / 100)); apply(wg.soft, T1["t1.gb"], lin(1), sp(1));
    // the arrow: a 2D null carries the move and size, a 3D shape carries the coin flip
    var an = nul(c1, "Arrow"), axy = sep(an); parent(an, cam1);
    apply(axy[0], T1["arw.x"], lin(1), sp(1)); apply(axy[1], T1["arw.y"], lin(1), sp(1)); apply(P(an, "ADBE Scale"), T1["arw.s"], uni(1), sp(1));
    var dep = c1.layers.addNull(c1.duration); dep.name = "Arrow depth (follows)"; dep.threeDLayer = true; dep.label = 9;
    P(dep, "ADBE Anchor Point").setValue([0, 0, 0]); parent(dep, an); P(dep, "ADBE Position").setValue([0, 0, 0]);
    P(dep, "ADBE Scale").expression = 'var a = thisComp.layer("Arrow"), c = a.toComp([0, 0]), e = a.toComp([100, 0]); [100, 100, length(c, e)];';
    var ar = shapeLayer(c1, "Arrow 3D"), ap = addPath(ar, arrowPath(), G, 100, G, 9, 2, "Arrowhead"); ar.threeDLayer = true;
    P(ar, "ADBE Anchor Point").setValue([60, 60, 0]); parent(ar, dep); P(ar, "ADBE Position").setValue([0, 0, 0]);
    apply(P(ar, "ADBE Rotate X"), T1["arw.rx"], lin(FLIP3D), sp(FLIP3D)); apply(P(ar, "ADBE Rotate Z"), T1["arw.rz"], lin(1), sp(1));
    apply(slider(ar, "Brightness"), T1["arw.br"], lin(1), sp(1)); apply(slider(ar, "Light"), T1["arw.lit"], lin(1), sp(1));
    var BR = 'var b = effect("Brightness")("Slider"); [' + G[0] + ' * b, ' + G[1] + ' * b, ' + G[2] + ' * b, 1];';
    ap.fill().property("ADBE Vector Fill Color").expression = BR; ap.stroke().property("ADBE Vector Stroke Color").expression = BR;
    var GL = [[3, hex("#6FEC9E"), 1], [22, [80 / 255, 220 / 255, 130 / 255], 0.95], [64, G, 0.6]];
    for (var gi = 0; gi < GL.length; gi++) { var ds = dshadow(ar, "Coin light " + (gi + 1), GL[gi][1], GL[gi][2], GL[gi][0]);
        ds.op.expression = 'effect("Light")("Slider") * ' + (GL[gi][2] * ds.max); ds.soft.expression = 'effect("Light")("Slider") * ' + GL[gi][0]; }
    rig(c1, 500, 'var n = thisComp.layer("Arrow"), c = n.toComp([0, 0]), e = n.toComp([100, 0]);');
    // the four dots (DOM order puts them above the arrow)
    for (var k = 0; k < 4; k++) {
        var dl = shapeLayer(c1, "Dot " + (k + 1)); addPath(dl, circle(0, 0, 9.5), hex("#ecd47a"), 100);
        var rp = fx(dl, "ADBE Ramp", "Dot gradient"); rp.property("ADBE Ramp-0001").setValue([-1.9, -2.85]); rp.property("ADBE Ramp-0002").setValue(hex("#fffbe6"));
        rp.property("ADBE Ramp-0003").setValue([-1.9 + 12.6, -2.85]); rp.property("ADBE Ramp-0004").setValue(hex("#ecd47a")); rp.property("ADBE Ramp-0005").setValue(2);
        dshadow(dl, "Dot shadow", [60 / 255, 50 / 255, 10 / 255], 0.18, 6, 2);
        parent(dl, cam1); var dxy = sep(dl); apply(dxy[0], T1["dot" + k + ".x"], lin(1), sp(1)); apply(dxy[1], T1["dot" + k + ".y"], lin(1), sp(1)); apply(P(dl, "ADBE Scale"), T1["dot" + k + ".s"], uni(1), sp(1));
    }

    // ---------------------------------------------------------------- 02 Tolu's globe (the room fades to white; her face becomes her avatar)
    var S2 = shot("S2"), T2 = DATA.tracks.S2, c2 = mkComp("02 Tolu's globe", W, H, S2.frames / FPS, fShots, hex("#041505"));
    c2.layers.addSolid(hex("#041505"), "Ground", W, H, 1, c2.duration);
    var cam2 = camNull(c2, T2);
    var g3 = png(c2, "Soft glow", "soft_glow.png", 0, 0, 1);
    if (g3) { P(g3, "ADBE Anchor Point").setValue([256, 256]); parent(g3, cam2); var gxy = sep(g3);
        apply(gxy[0], T2["glow.x"], lin(1), sp(1)); apply(gxy[1], T2["glow.y"], lin(1), sp(1)); apply(P(g3, "ADBE Scale"), T2["glow.d"], uni(100 / 512), sp(100 / 512)); }
    // the room lifts from green to white: one "Whiten" slider (0 = the green room, 1 = white) runs through lighter greens, never dark
    var fl = c2.layers.addSolid([1, 1, 1], "Green to white", W, H, 1, c2.duration);
    apply(slider(fl, "Whiten"), T2["flood.e"], lin(1), sp(1));
    var ff = fx(fl, "ADBE Fill", "Room colour");
    ff.property("ADBE Fill-0002").expression = 'var S = [[4,21,5],[22,92,34],[120,196,140],[214,240,219],[255,255,255]], e = clamp(effect("Whiten")("Slider"), 0, 1), x = e * 4, i = Math.min(3, Math.floor(x)), q = x - i, c = [0, 0, 0, 1];\nfor (var j = 0; j < 3; j++) c[j] = (S[i][j] + (S[i + 1][j] - S[i][j]) * q) / 255;\nc;';
    P(fl, "ADBE Opacity").expression = 'effect("Whiten")("Slider") > 0 ? 100 : 0;';
    var gc = mkComp("Tolu globe (photo)", 600, 600, c2.duration, fParts), gi2 = foot("girl.jpg");
    if (gi2) { var gp = gc.layers.add(gi2); gp.name = "Tolu photo";
        var gs = Math.max(600 / gi2.width, 600 / gi2.height), ox = (600 - gi2.width * gs) * 0.5, oy = (600 - gi2.height * gs) * 0.42;
        P(gp, "ADBE Anchor Point").setValue([(300 - ox) / gs, (300 - oy) / gs]); var fxy = sep(gp);
        apply(fxy[0], T2["face.x"], lin(600, 300), sp(600)); apply(fxy[1], T2["face.y"], lin(600, 300), sp(600));
        apply(P(gp, "ADBE Scale"), T2["face.s"], uni(gs), sp(gs)); apply(P(gp, "ADBE Rotate Z"), T2["face.r"], lin(1), sp(1));
        apply(slider(gp, "Blur (px)"), T2["face.blur"], lin(600), sp(600)); apply(slider(gp, "Saturate"), T2["face.sat"], lin(1), sp(1));
        var gb = fx(gp, "ADBE Gaussian Blur 2", "Develop blur"); gb.property("ADBE Gaussian Blur 2-0001").expression = BLUR_K + ' * effect("Blur (px)")("Slider") / (transform.scale[0] / 100);';
        try { gb.property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (eR) {}
        var hs = fx(gp, "ADBE Color Balance (HLS)", "Develop saturation"); try { hs.property(3).expression = '(effect("Saturate")("Slider") - 1) * 100;'; } catch (eH) {} }
    var gl = c2.layers.add(gc); gl.name = "Tolu globe"; P(gl, "ADBE Anchor Point").setValue([300, 300]); parent(gl, cam2);
    maskOn(gl, circle(300, 300, 285), 30); var oxy = sep(gl);
    apply(oxy[0], T2["orb.x"], lin(1), sp(1)); apply(oxy[1], T2["orb.y"], lin(1), sp(1)); apply(P(gl, "ADBE Scale"), T2["orb.d"], uni(100 / 600), sp(100 / 600));

    // ---------------------------------------------------------------- 03 her phone: the chat screen, every element a layer
    var S3 = shot("S3"), T3 = DATA.tracks.S3, s3 = DATA.stat.s3, dur3 = S3.frames / FPS;
    var sc = mkComp("Tolu chat - screen", s3.scrW, s3.scrH, dur3, fParts, rgb(s3.wallColor)), B = s3.boxes;
    sc.layers.addSolid(rgb(s3.wallColor), "Screen background", s3.scrW, s3.scrH, 1, dur3);
    if (s3.wall && s3.wall !== "none") png(sc, "Wallpaper", "wallpaper.png", 0, 0, 4);
    // the nulls that carry the motion (bubbles pop, typing dots bounce, the send button presses)
    var NG = {};
    function grpNull(id) {
        var b = B[id], a = [b.x + b.o[0], b.y + b.o[1]], n = nul(sc, id, a); NG[id] = n;
        if (T3[id + ".x"]) { var xy = sep(n); apply(xy[0], T3[id + ".x"], lin(1), sp(1)); apply(xy[1], T3[id + ".y"], lin(1), sp(1)); }
        if (T3[id + ".s"]) apply(P(n, "ADBE Scale"), T3[id + ".s"], uni(1), sp(1));
        if (T3[id + ".o"]) apply(P(n, "ADBE Opacity"), T3[id + ".o"], lin(1), sp(1));
        return n;
    }
    grpNull("pt1"); grpNull("pt2"); grpNull("pt3"); grpNull("pts");
    NG.ptd = nul(sc, "ptd (typing dots)"); parent(NG.ptd, NG.pt3); apply(P(NG.ptd, "ADBE Opacity"), T3["ptd.o"], lin(1), sp(1));
    for (var di = 0; di < 3; di++) { var db = B["dot" + di], dn = nul(sc, "dot" + di, [db.x + 6, db.y + 6]); parent(dn, NG.ptd); NG["dot" + di] = dn;
        apply(sep(dn)[1], T3["dot" + di + ".dy"], lin(1, db.y + 6), sp(1)); }
    NG.ptd.name = "ptd (typing dots)";
    function place(l, grp) { if (!grp || !NG[grp]) return; parent(l, NG[grp]); P(l, "ADBE Opacity").expression = OPX; }
    // composer: the bar and field grow when the draft wraps onto two lines (hold keys, exactly as the film)
    function cmpY(q, t0) { return T3["cmp" + q + ".y"]; }
    function holdTimes(a, b) { var t = [], i, seen = {}; var L = [a, b]; for (var j = 0; j < 2; j++) if (L[j] && L[j].hold) for (i = 0; i < L[j].hold.length; i++) { var x = L[j].hold[i][0]; if (!seen[x]) { seen[x] = 1; t.push(x); } } t.sort(function (p, q) { return p - q; }); return t; }
    function at(tr, t, dflt) { if (!tr) return dflt; if (tr.value !== undefined) return tr.value; var v = dflt, i; for (i = 0; i < tr.hold.length; i++) if (tr.hold[i][0] <= t + 1e-6) v = tr.hold[i][1]; return v; }
    function parseShadows(s) { var re = /(rgba?\([^)]*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px(?:\s+(-?[\d.]+)px)?/g, m, out = []; while ((m = re.exec(s)) !== null) out.push({ c: m[1], x: parseFloat(m[2]), y: parseFloat(m[3]), b: parseFloat(m[4]), s: m[5] ? parseFloat(m[5]) : 0 }); return out; }
    function alphaOf(s) { var m = /rgba\([^)]*,\s*([\d.]+)\)/.exec(s); return m ? parseFloat(m[1]) : 1; }
    function rectLayer(L) {
        var l = shapeLayer(sc, L.id ? L.id : "Box"), sh = parseShadows(L.shadow || ""), i, rings = [];
        for (i = sh.length - 1; i >= 0; i--) if (sh[i].b === 0 && sh[i].s > 0) { var e = sh[i].s; rings.push(addPath(l, rr(L.x - e, L.y - e, L.w + 2 * e, L.h + 2 * e, [L.rad[0] + e, L.rad[1] + e, L.rad[2] + e, L.rad[3] + e]), cssRGB(sh[i].c), alphaOf(sh[i].c) * 100, null, 0, 0, "Ring")); }
        var main = L.fill ? addPath(l, rr(L.x, L.y, L.w, L.h, L.rad), rgb(L.fill), L.fill[3] * 100, null, 0, 0, "Fill") : null;
        var top = L.bw[0] ? addPath(l, rr(L.x, L.y, L.w, L.bw[0], [0, 0, 0, 0]), rgb(L.bc), 100, null, 0, 0, "Border top") : null;
        var bot = L.bw[2] ? addPath(l, rr(L.x, L.y + L.h - L.bw[2], L.w, L.bw[2], [0, 0, 0, 0]), rgb(L.bcB), 100, null, 0, 0, "Border bottom") : null;
        for (i = 0; i < sh.length; i++) if (sh[i].b > 0) dshadow(l, "Shadow", cssRGB(sh[i].c), alphaOf(sh[i].c), sh[i].b, sh[i].y);
        // composer parts change height: key the paths (holds)
        if (L.cmp >= 0 && (T3["cmp" + L.cmp + ".y"] || T3["cmp" + L.cmp + ".h"])) {
            var ty = T3["cmp" + L.cmp + ".y"], th = T3["cmp" + L.cmp + ".h"], ts = holdTimes(ty, th);
            if (ts.length > 1) for (i = 0; i < ts.length; i++) { var y = at(ty, ts[i], L.y), h = at(th, ts[i], L.h), j;
                if (main) { main.path().setValueAtTime(ts[i], rr(L.x, y, L.w, h, L.rad)); }
                if (top) top.path().setValueAtTime(ts[i], rr(L.x, y, L.w, L.bw[0], [0, 0, 0, 0]));
                for (j = 0; j < rings.length; j++) { var e2 = sh[sh.length - 1 - j].s; rings[j].path().setValueAtTime(ts[i], rr(L.x - e2, y - e2, L.w + 2 * e2, h + 2 * e2, [L.rad[0] + e2, L.rad[1] + e2, L.rad[2] + e2, L.rad[3] + e2])); } }
            var all = [main, top].concat(rings); for (j = 0; j < all.length; j++) if (all[j]) for (i = 1; i <= all[j].path().numKeys; i++) all[j].path().setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }
        return l;
    }
    function shiftY(l, L, y0) { // composer items that move up when the bar grows
        if (L.cmp < 0) return; var ty = T3["cmp" + L.cmp + ".y"]; if (!ty || !ty.hold || ty.hold.length < 2) return;
        var p = sep(l)[1], i; for (i = 0; i < ty.hold.length; i++) p.setValueAtTime(ty.hold[i][0], y0 + ty.hold[i][1] - L.y);
        for (i = 1; i <= p.numKeys; i++) p.setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
    }
    // extras that are not static layout, slotted into the film's paint order
    var items = s3.layers.slice(0), lastPt3 = 0, ptcOrder = 0, ptcCmp = -1, ptcY = 0;
    for (var ii = 0; ii < items.length; ii++) { if (items[ii].group === "pt3" && items[ii].order > lastPt3) lastPt3 = items[ii].order; if (items[ii].id === "ptc") { ptcOrder = items[ii].order; ptcCmp = items[ii].cmp; ptcY = items[ii].y; } }
    items.push({ kind: "ticks", z: 0, order: lastPt3 + 0.1, group: "pt3" }, { kind: "ptsw", z: 0, order: lastPt3 + 0.2, group: "pt3" },
        { kind: "ctext", z: 3, order: ptcOrder + 0.1 }, { kind: "caret", z: 3, order: ptcOrder + 0.2 }, { kind: "nsw", z: 20, order: 0 }, { kind: "island", z: 30, order: 0 });
    items.sort(function (a, b) { return a.z !== b.z ? a.z - b.z : a.order - b.order; });
    for (ii = 0; ii < items.length; ii++) {
        var L = items[ii], l = null;
        if (L.kind === "rect") { l = rectLayer(L); place(l, L.group); }
        else if (L.kind === "text") {
            var strs = [], x0 = 1e9, x1 = -1e9, li; for (li = 0; li < L.lines.length; li++) { strs.push(L.lines[li].text); x0 = Math.min(x0, L.lines[li].x0); x1 = Math.max(x1, L.lines[li].x1); }
            var right = L.align === "right" || L.align === "end", cen = L.align === "center";
            l = textLayer(sc, strs.join(" ").substr(0, 24), strs.join("\r"), L, right ? x1 : cen ? (x0 + x1) / 2 : x0, L.lines[0].base, right ? ParagraphJustification.RIGHT_JUSTIFY : cen ? ParagraphJustification.CENTER_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY);
            place(l, L.group); shiftY(l, L, L.lines[0].base);
            if (L.id === "ptw") { // "We'll see." is revealed behind the gradient line: an alpha matte whose width is keyed
                var wb = B.ptw, mt = shapeLayer(sc, "We'll see reveal (matte)"); addPath(mt, rr(wb.x, wb.y - 4, wb.w, wb.h + 8, [0, 0, 0, 0]), [1, 1, 1], 100);
                P(mt, "ADBE Anchor Point").setValue([wb.x, wb.y]); P(mt, "ADBE Position").setValue([wb.x, wb.y]); parent(mt, NG.pt3);
                apply(P(mt, "ADBE Scale"), T3["ptw.r"], function (v) { return [100 - v, 100]; }, function (s) { return [-s, 0, 0]; });
                matte(l, mt);
            }
        }
        else if (L.kind === "img") { l = photo(sc, "Avatar", L.src, L, parseFloat(L.pos.split(" ")[0]) / 100, parseFloat(L.pos.split(" ")[1]) / 100, L.round, false); if (l) place(l, L.group); }
        else if (L.kind === "svg") { if (!L.file) continue; l = png(sc, "Icon " + L.file.replace(".png", ""), L.file, L.x, L.y, 8); if (l) { place(l, L.group); shiftY(l, L, L.y); } }
        else if (L.kind === "ticks") { var tk = s3.tick; l = textLayer(sc, "Read ticks", "\u2713\u2713", tk, tk.x, tk.y); textKeys(l, T3["ptk.c"], function (v) { return ["\u2713\u2713", cssRGB(v)]; }); place(l, "pt3"); }
        else if (L.kind === "ptsw") { // the gradient line across the new bubble, clipped to the bubble
            var p3 = B.pt3, sw = png(sc, "Gradient line", "bubble_line.png", p3.x, p3.y, 4);
            if (sw) { apply(sep(sw)[0], T3["ptsw.x"], lin(1, p3.x), sp(1)); apply(P(sw, "ADBE Opacity"), T3["ptsw.o"], lin(1), sp(1)); place(sw, "pt3");
                var bm = shapeLayer(sc, "Bubble shape (matte)"), bl = null; for (var q = 0; q < s3.layers.length; q++) if (s3.layers[q].id === "pt3" && s3.layers[q].kind === "rect") bl = s3.layers[q];
                addPath(bm, rr(bl.x, bl.y, bl.w, bl.h, bl.rad), [1, 1, 1], 100); parent(bm, NG.pt3); matte(sw, bm); }
        }
        else if (L.kind === "ctext") { // the draft she types, deletes and retypes (hold keys, the film's own line breaks)
            var cs = s3.comp, tl = textLayer(sc, "Draft (composer text)", "Message", cs, cs.x, cs.y);
            textKeys(tl, T3["ptc.t"], function (v) { return v.charAt(0) === "\u0001" ? [v.substr(1), [0.604, 0.639, 0.612]] : [v, [0.067, 0.067, 0.067]]; });
            if (ptcCmp >= 0) shiftY(tl, { cmp: ptcCmp, y: ptcY }, cs.y);
        }
        else if (L.kind === "caret") { var cr = shapeLayer(sc, "Caret"); addPath(cr, rr(0, 0, 2.1, 31.5, [1, 1, 1, 1]), G, 100); var cxy = sep(cr);
            apply(cxy[0], T3["caret.x"], lin(1), sp(1)); apply(cxy[1], T3["caret.y"], lin(1), sp(1)); apply(P(cr, "ADBE Opacity"), T3["caret.o"], lin(1), sp(1)); }
        else if (L.kind === "nsw") { var nw = png(sc, "Light sweep", "screen_sweep.png", 0, DATA.nsw.top, 2); if (nw) { apply(sep(nw)[0], T3["nsw.x"], lin(1), sp(1)); apply(P(nw, "ADBE Opacity"), T3["nsw.o"], lin(1), sp(1)); } }
        else if (L.kind === "island") { var isl = shapeLayer(sc, "Island"); addPath(isl, rr(s3.scrW / 2 - 95, 22, 190, 54, [27, 27, 27, 27]), hex("#050505"), 100); }
    }
    // the phone: rim and bezel around the screen
    var PAD = 20, pc = mkComp("Phone (Tolu)", s3.phW + 2 * PAD, s3.phH + 2 * PAD, dur3, fParts);
    var rim = shapeLayer(pc, "Rim and bezel"), RINGS = [[12, [1, 1, 1], 12], [11, hex("#3F4140"), 100], [9, hex("#6C726E"), 100], [3, hex("#1b1d1c"), 100]];
    for (var ri = 0; ri < RINGS.length; ri++) { var e3 = RINGS[ri][0]; addPath(rim, rr(PAD - e3, PAD - e3, s3.phW + 2 * e3, s3.phH + 2 * e3, [92 + e3, 92 + e3, 92 + e3, 92 + e3]), RINGS[ri][1], RINGS[ri][2], null, 0, 0, "Rim " + e3 + " px"); }
    addPath(rim, rr(PAD, PAD, s3.phW, s3.phH, [92, 92, 92, 92]), hex("#111111"), 100, null, 0, 0, "Bezel");
    var scl = pc.layers.add(sc); scl.name = "Screen"; P(scl, "ADBE Anchor Point").setValue([0, 0]); P(scl, "ADBE Position").setValue([PAD + s3.pad, PAD + s3.pad]);
    scl.collapseTransformation = true; maskOn(scl, rr(0, 0, s3.scrW, s3.scrH, [78, 78, 78, 78]), 0);
    // the shot
    var c3 = mkComp("03 Her phone", W, H, dur3, fShots, hex("#041505"));
    c3.layers.addSolid(hex("#041505"), "Ground", W, H, 1, dur3);
    var pool = png(c3, "Light pool", "light_pool.png", 0, 0, 0.5);
    if (pool) { P(pool, "ADBE Anchor Point").setValue([930, 930]); var pxy = sep(pool); apply(pxy[0], T3["pool.x"], lin(1), sp(1)); apply(pxy[1], T3["pool.y"], lin(1), sp(1)); apply(P(pool, "ADBE Scale"), T3["pool.s"], uni(2), sp(2)); }
    var cam3 = camNull(c3, T3);
    var pn = c3.layers.addNull(dur3); pn.name = "Phone"; pn.label = 9; pn.threeDLayer = true; P(pn, "ADBE Anchor Point").setValue([0, 0, 0]); parent(pn, cam3);
    P(pn, "ADBE Position").setValue([s3.px + s3.phW / 2, s3.py + s3.phH / 2, 0]);
    P(pn, "ADBE Scale").expression = 'var c = thisComp.layer("Camera"); [100, 100, c.transform.scale[0]];';
    var ph3 = c3.layers.add(pc); ph3.name = "Phone 3D"; ph3.threeDLayer = true; ph3.collapseTransformation = true;
    P(ph3, "ADBE Anchor Point").setValue([pc.width / 2, pc.height / 2, 0]); parent(ph3, pn); P(ph3, "ADBE Position").setValue([0, 0, 0]);
    apply(P(ph3, "ADBE Rotate X"), T3["ph.rx"], lin(FLIP3D), sp(FLIP3D)); apply(P(ph3, "ADBE Rotate Y"), T3["ph.ry"], lin(FLIP3D), sp(FLIP3D)); apply(P(ph3, "ADBE Rotate Z"), T3["ph.rz"], lin(1), sp(1));
    rig(c3, 3200, 'var n = thisComp.layer("Camera"), p = thisComp.layer("Phone").transform.position, c = n.toComp([p[0], p[1]]), e = n.toComp([p[0] + 100, p[1]]);');

    // ---------------------------------------------------------------- 04 "We'll see." on the card
    var S4 = shot("S4"), T4 = DATA.tracks.S4, s4 = DATA.stat.s4, c4 = mkComp("04 We'll see (card)", W, H, S4.frames / FPS, fShots, hex("#041505"));
    c4.layers.addSolid(hex("#041505"), "Ground", W, H, 1, c4.duration);
    var cam4 = camNull(c4, T4);
    var g4 = png(c4, "Soft glow", "soft_glow.png", 0, 0, 1);
    if (g4) { P(g4, "ADBE Anchor Point").setValue([256, 256]); P(g4, "ADBE Position").setValue([s4.g4.x + s4.g4.w / 2, s4.g4.y + s4.g4.h / 2]); P(g4, "ADBE Scale").setValue([s4.g4.w / 5.12, s4.g4.w / 5.12]); parent(g4, cam4); }
    var mum = photo(c4, "Mum photo", "mum.jpg", s4.o4, 0.55, 0.22, true, true); if (mum) parent(mum, cam4);
    var card = shapeLayer(c4, "Card"), cb = s4.card;
    addPath(card, rr(cb.x - 1.5, cb.y - 1.5, cb.w + 3, cb.h + 3, [23.5, 23.5, 23.5, 23.5]), hex("#ececec"), 100, null, 0, 0, "Ring");
    addPath(card, rr(cb.x, cb.y, cb.w, cb.h, [22, 22, 22, 22]), [1, 1, 1], 100, null, 0, 0, "Fill");
    dshadow(card, "Card shadow", [20 / 255, 40 / 255, 25 / 255], 0.07, 60, 24); parent(card, cam4);
    var t4s = s4.t4, t4 = textLayer(c4, "We'll see.", t4s.text, t4s, t4s.x, t4s.y); parent(t4, cam4);
    textKeys(t4, T4["t4.t"], function (v) { return [v, null]; });
    var d4 = shapeLayer(c4, "Arrow"), d4p = addPath(d4, arrowPath(), [G[0] * 1.1, G[1] * 1.1, G[2] * 1.1], 100, [G[0] * 1.1, G[1] * 1.1, G[2] * 1.1], 9, 2, "Arrowhead");
    dshadow(d4, "Light 1", hex("#6FEC9E"), 0.9, 3); dshadow(d4, "Light 2", [80 / 255, 220 / 255, 130 / 255], 0.7, 14); dshadow(d4, "Light 3", G, 0.4, 40);
    P(d4, "ADBE Anchor Point").setValue([60, 60]); parent(d4, cam4); var d4xy = sep(d4);
    apply(d4xy[0], T4["arw.x"], lin(1), sp(1)); apply(d4xy[1], T4["arw.y"], lin(1), sp(1)); apply(P(d4, "ADBE Scale"), T4["arw.s"], uni(1), sp(1));

    // ---------------------------------------------------------------- the sequence
    var last = DATA.shots[DATA.shots.length - 1], total = last.start + last.frames / FPS;
    var main = mkComp("PayWella - part 1", W, H, total, root, hex("#041505"));
    var gd = foot("guide_film.mp4"); if (gd) { var gl2 = main.layers.add(gd); gl2.name = "GUIDE: the rendered film (eye off; turn on to compare)"; gl2.guideLayer = true; gl2.enabled = false; }
    var SC = [[c1, S1], [c2, S2], [c3, S3], [c4, S4]];
    for (var si = 0; si < SC.length; si++) { var sl = main.layers.add(SC[si][0]); sl.startTime = SC[si][1].start; sl.collapseTransformation = false; }
    main.openInViewer();
    app.endUndoGroup();
    // save it as a real After Effects project next to this script
    var aep = new File(KIT.fsName + "/PayWella_part1.aep"), saved = false;
    try { proj.save(aep); saved = true; } catch (eS) {}
    alert((saved ? "Saved as " + aep.fsName + "\nFrom now on just open that .aep (double-click it)." : "Built. Save it with File > Save As.")
        + (missing.length ? "\n\nThese files were not found in the footage folder:\n" + missing.join("\n") : ""));
})();
