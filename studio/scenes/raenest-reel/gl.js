/**
 * gl.js — the two WebGL shots.
 *
 *   cluster  (4.6-7.4)   real app screens on a tilted plane, camera parallax
 *   orbit   (13.0-16.2)  a depth-displaced photograph with the camera arcing
 *                        across it, the move the brief calls "the orbit"
 *
 * Nothing here runs on a clock. render(t) positions the camera and the meshes
 * from t alone and draws exactly one frame, so the renderer can screenshot
 * frames in any order and get the same picture every time.
 */
import * as THREE from '/node_modules/three/build/three.module.js';
import { track, clamp, inv, lerp, drift, noiseTable } from '../../../lib/motion.js';
import { A } from './stage.js';

const N = noiseTable(0x340A7B, 256);

const SCREENS = [
  'ui/home.png', 'ui/accounts.png', 'ui/cards.png',
  'ui/stocks.png', 'ui/transfer.png', 'ui/invoice.png',
  'frames/shot4.png', 'frames/shot2.png', 'frames/shot5.png', 'ui/home.png',
];

// where each screen sits on the tilted plane, and the beat it arrives on
const SLOTS = [
  { x:  0.0, y:  0.05, z:  0.0, s: 1.00, beat: 0.00 },
  { x: -3.3, y:  0.70, z: -1.5, s: 0.88, beat: 0.16 },
  { x:  3.3, y: -0.45, z: -1.1, s: 0.92, beat: 0.28 },
  { x: -6.1, y: -0.95, z: -2.8, s: 0.76, beat: 0.42 },
  { x:  6.2, y:  1.05, z: -2.6, s: 0.78, beat: 0.54 },
  { x: -1.9, y: -2.15, z: -3.8, s: 0.70, beat: 0.68 },
  { x:  1.9, y:  2.25, z: -4.1, s: 0.68, beat: 0.80 },
  { x: -8.6, y:  1.55, z: -5.4, s: 0.60, beat: 0.92 },
  { x:  8.8, y: -1.70, z: -5.6, s: 0.58, beat: 1.02 },
  { x:  0.3, y:  3.20, z: -6.8, s: 0.52, beat: 1.14 },
];

/** A soft elliptical shadow, drawn once and reused behind every screen. */
function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0.00, 'rgba(0,0,0,0.72)');
  r.addColorStop(0.45, 'rgba(0,0,0,0.38)');
  r.addColorStop(1.00, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.NoColorSpace;
  return tx;
}

function loadTexture(loader, url) {
  return new Promise((ok, bad) =>
    loader.load(url, (tx) => {
      tx.colorSpace = THREE.SRGBColorSpace;
      tx.anisotropy = 8;
      ok(tx);
    }, undefined, () => bad(new Error('texture failed: ' + url))));
}

/**
 * A depth map for the orbit plate, painted procedurally.
 *
 * There is no real depth channel in a photograph, so we describe the one
 * thing the shot needs: the card and the hand are near, the tower and sky are
 * far, and the street falls away between them. Painted once, read as a
 * displacement map - that is what makes the card part company with the city
 * when the camera swings.
 */
function paintDepth(w = 512, h = 305) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');

  // sky far, pavement near
  const base = g.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.00, '#000000');
  base.addColorStop(0.46, '#0a0a0a');
  base.addColorStop(0.72, '#3a3a3a');
  base.addColorStop(1.00, '#5e5e5e');
  g.fillStyle = base; g.fillRect(0, 0, w, h);

  // the card and the hand: the near plane
  const card = g.createRadialGradient(w * 0.74, h * 0.62, 0, w * 0.74, h * 0.62, w * 0.30);
  card.addColorStop(0.00, '#ffffff');
  card.addColorStop(0.42, '#eaeaea');
  card.addColorStop(1.00, '#00000000');
  g.fillStyle = card;
  g.save(); g.translate(w * 0.74, h * 0.62); g.scale(1, 1.35); g.translate(-w * 0.74, -h * 0.62);
  g.fillRect(0, 0, w, h); g.restore();

  // the lamp on the right sits just in front of the city
  const lamp = g.createRadialGradient(w * 0.93, h * 0.34, 0, w * 0.93, h * 0.34, w * 0.13);
  lamp.addColorStop(0, '#6f6f6f'); lamp.addColorStop(1, '#00000000');
  g.fillStyle = lamp; g.fillRect(0, 0, w, h);

  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.NoColorSpace;
  return tx;
}

export async function build(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: true, alpha: true,
    preserveDrawingBuffer: true,          // the screenshot reads this buffer
  });
  renderer.setPixelRatio(1);
  renderer.setSize(1920, 1080, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const loader = new THREE.TextureLoader();

  // ── cluster rig ─────────────────────────────────────────────────────────
  const clusterScene = new THREE.Scene();
  const clusterCam = new THREE.PerspectiveCamera(38, 1920 / 1080, 0.1, 100);
  const clusterGrp = new THREE.Group();
  clusterGrp.rotation.set(-0.13, 0.30, 0.05);          // the tilted plane
  clusterScene.add(clusterGrp);

  const shadow = shadowTexture();
  const texes = await Promise.all(SCREENS.map((p) => loadTexture(loader, `/${A}/${p}`)));
  const cards = texes.map((tx, i) => {
    const img = tx.image;
    const aspect = img.width / img.height;
    const H = 4.75;
    const geo = new THREE.PlaneGeometry(H * aspect, H);
    const mat = new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false });
    const m = new THREE.Mesh(geo, mat);
    const s = SLOTS[i];
    m.position.set(s.x, s.y, s.z);
    m.userData = s;

    // shadow sits just behind, a touch wider, and travels with its screen
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(H * aspect * 1.9, H * 1.75),
      new THREE.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false, toneMapped: false }),
    );
    sh.position.set(0, -0.18, -0.06);
    m.add(sh);
    m.userData.shadow = sh;

    clusterGrp.add(m);
    return m;
  });

  // ── orbit rig ───────────────────────────────────────────────────────────
  const orbitScene = new THREE.Scene();
  const orbitCam = new THREE.PerspectiveCamera(50, 1920 / 1080, 0.1, 100);
  const plate = await loadTexture(loader, `/${A}/photo/paris-card-night.png`);
  const depth = paintDepth();
  const pAspect = plate.image.width / plate.image.height;
  const PH = 10.4;
  const plateGeo = new THREE.PlaneGeometry(PH * pAspect, PH, 220, 140);
  const plateMat = new THREE.MeshBasicMaterial({
    map: plate, displacementMap: depth, displacementScale: 1.15, displacementBias: -0.55,
    toneMapped: false,
  });
  const plateMesh = new THREE.Mesh(plateGeo, plateMat);
  orbitScene.add(plateMesh);

  return {
    renderer, canvas,
    cluster: { scene: clusterScene, cam: clusterCam, grp: clusterGrp, cards },
    orbit:   { scene: orbitScene, cam: orbitCam, mesh: plateMesh, mat: plateMat },
  };
}

/** Which rig owns the frame, and how opaque the canvas is. */
export function render(t, G, win) {
  const { cluster: CL, orbit: OR } = win;
  let active = null;

  if (t >= CL.in - 0.2 && t < CL.out + 0.2) {
    const k = inv(t, CL.in, CL.out);                       // 0..1 through the shot
    // camera: a slow push with a little parallax drift, settling on the beat
    const cz = track([
      { t: CL.in - 0.6, to: 17.6 },
      { t: CL.in,       to: 11.0, cfg: 'heavy' },
      { t: CL.out - 0.5,to: 8.3,  cfg: 'default' },
    ], t);
    G.cluster.cam.position.set(
      drift(N, 1, t, 0.16) * 0.8 + lerp(-0.8, 0.9, k),
      drift(N, 2, t, 0.13) * 0.5 + lerp(0.3, -0.2, k),
      cz,
    );
    G.cluster.cam.lookAt(0, 0.25, -2.2);
    G.cluster.grp.rotation.y = 0.30 + drift(N, 3, t, 0.10) * 0.06 - k * 0.28;
    G.cluster.grp.rotation.x = -0.13 + drift(N, 4, t, 0.09) * 0.035;

    // each screen arrives on its own beat, on its own spring
    for (const m of G.cluster.cards) {
      const s = m.userData;
      const at = CL.in + s.beat;
      const pop = track([{ t: at - 0.3, to: 0 }, { t: at, to: 1, cfg: 'default' }], t);
      const sc = Math.max(0.0001, pop * s.s);
      m.scale.set(sc, sc, 1);
      if (s.shadow) s.shadow.material.opacity = clamp(pop * 0.9);
      m.position.z = s.z + (1 - pop) * 3.2;
      m.material.opacity = clamp(pop * 1.4);
    }
    active = G.cluster;
  }

  if (t >= OR.in - 0.2 && t < OR.out + 0.2) {
    const k = inv(t, OR.in, OR.out);
    // the arc: the camera swings across the plate while the plate stays put
    const ang = lerp(-0.20, 0.46, k * k * (3 - 2 * k));    // eased, not linear
    const rad = track([
      { t: OR.in - 0.5, to: 9.9 },
      { t: OR.in,       to: 8.6, cfg: 'heavy' },
      { t: OR.out - 0.4,to: 7.7, cfg: 'default' },
    ], t);
    G.orbit.cam.position.set(
      Math.sin(ang) * rad,
      drift(N, 7, t, 0.10) * 0.22 + lerp(0.55, -0.30, k),
      Math.cos(ang) * rad,
    );
    // drift the look-at a little so the card never leaves the frame
    G.orbit.cam.lookAt(lerp(-0.9, 1.7, k), lerp(0.15, -0.35, k), 0);
    G.orbit.mat.displacementScale = 1.15;
    active = G.orbit;
  }

  if (!active) { G.renderer.clear(); G.canvas.style.opacity = '0'; return; }
  G.canvas.style.opacity = '1';
  G.renderer.render(active.scene, active.cam);
}
