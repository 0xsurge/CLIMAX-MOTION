// The i'llTip mark in 3D (same build as ../logo3d): glossy petals, pearl ring, lit globe, the city network.
// makeMark(THREE, tex) returns { group, pose(t, u) } where u = 0..1 assembly progress driven by the film's springs.
export const CITY = { lagos: [6.5, 3.4], accra: [5.6, -0.2], london: [51.5, -0.1], cairo: [30.0, 31.2], berlin: [52.5, 13.4], sao: [-23.5, -46.6], nairobi: [-1.3, 36.8], toronto: [43.7, -79.4] };
const LINKS = [['accra', 'lagos'], ['lagos', 'berlin'], ['accra', 'berlin'], ['london', 'lagos'], ['lagos', 'sao'], ['lagos', 'cairo'], ['cairo', 'berlin'], ['lagos', 'nairobi'], ['london', 'toronto']];
export function makeMark(THREE, cmap, bmap) {
  const group = new THREE.Group();
  const PET = [{ c: '#f0001f', x: -1, y: 1 }, { c: '#ffd21a', x: 1, y: 1 }, { c: '#1fbf55', x: -1, y: -1 }, { c: '#1f78c8', x: 1, y: -1 }];
  const disc = new THREE.Shape(); disc.absarc(0, 0, 0.66, 0, Math.PI * 2, false);
  const pg = new THREE.ExtrudeGeometry(disc, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 12, curveSegments: 96 }); pg.translate(0, 0, -0.08);
  const petals = PET.map(p => { const m = new THREE.Mesh(pg, new THREE.MeshPhysicalMaterial({ color: p.c, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.06 })); group.add(m); return m; });
  const ring = new THREE.Shape(); ring.absarc(0, 0, 1.14, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absarc(0, 0, 0.98, 0, Math.PI * 2, true); ring.holes.push(hole);
  const rg = new THREE.ExtrudeGeometry(ring, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 10, curveSegments: 128 }); rg.translate(0, 0, -0.06);
  const ringM = new THREE.Mesh(rg, new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.25, iridescenceIOR: 1.3 })); group.add(ringM);
  const globe = new THREE.Group(); group.add(globe);
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshPhysicalMaterial({ map: cmap, bumpMap: bmap, bumpScale: 1.2, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.12 })));
  const ll = (lat, lon, r = 1) => { const ph = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)); };
  const white = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.25, clearcoat: 1, emissive: '#ffffff', emissiveIntensity: 0.2 });
  const arcs = LINKS.map(([a, b]) => { const A = ll(...CITY[a]), B = ll(...CITY[b]); const pts = [];
    for (let i = 0; i <= 64; i++) { const u = i / 64; const v = A.clone().lerp(B, u).normalize(); v.multiplyScalar(1.012 + 0.09 * Math.sin(Math.PI * u) * A.angleTo(B) / 1.2); pts.push(v); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.017, 12, false), white); globe.add(m); return m; });
  const nodes = {}; for (const k in CITY) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 32, 24), white); m.position.copy(ll(...CITY[k], 1.015)); globe.add(m); nodes[k] = m; }
  const HOME = { lon: -2, lat: 14 };
  // pose: u = assembly (0..1 spring), d = network draw (0..1), spin = extra turn (radians), t = time for the float
  function pose(t, u, d, spin = 0) {
    globe.scale.setScalar(0.001 + 0.999 * u);
    globe.rotation.set(HOME.lat * Math.PI / 180 + 0.03 * Math.sin(t * 0.7), -HOME.lon * Math.PI / 180 - Math.PI / 2 + spin + 0.05 * Math.sin(t * 0.45), 0);
    const r = Math.min(1, Math.max(0, (u - 0.15) / 0.85)); ringM.scale.setScalar(0.85 + 0.15 * r); ringM.position.z = -0.5 * (1 - r); ringM.visible = r > 0.01;
    petals.forEach((m, i) => { const p = PET[i]; const s = Math.min(1, Math.max(0, (u - 0.3 - i * 0.06) / 0.55));
      m.position.set(p.x * 0.66 * s, p.y * 0.66 * s, -0.36 - 0.02 * i + 0.03 * Math.sin(t * 1.3 + i)); m.scale.setScalar(0.4 + 0.6 * s); m.visible = s > 0.01; });
    arcs.forEach((m, i) => { const q = Math.min(1, Math.max(0, d * 1.6 - i * 0.08)); m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * q / 6) * 6); m.visible = q > 0; });
    for (const k in nodes) nodes[k].scale.setScalar(Math.max(0.001, Math.min(1, d * 3)));
  }
  return { group, globe, nodes, pose };
}
