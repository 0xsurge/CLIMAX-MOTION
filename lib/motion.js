/**
 * motion.js — closed-form springs for a deterministic, seekable renderer.
 *
 * Every function here is a pure function of time. Nothing integrates, nothing
 * remembers: seek(9.4) gives the same number whether it is called after
 * seek(9.39) or on a cold page. That is what lets render.mjs screenshot frames
 * independently and still get continuous motion.
 *
 * Springs are specified the way a designer thinks about them — `response` is
 * roughly how long the move takes, `bounce` is how much it overshoots — and
 * solved analytically rather than stepped.
 */

// ── spring configuration ──────────────────────────────────────────────────
// response: seconds to settle (sets the natural frequency)
// bounce:   0 = critically damped (no overshoot), >0 = overshoot, <0 = sluggish
export const PRESETS = {
  snappy:  { response: 0.30, bounce: 0.06 },  // buttons, toggles, leading edges
  default: { response: 0.45, bounce: 0.04 },  // cards, containers, camera
  heavy:   { response: 0.70, bounce: 0.00 },  // big type, logo lockups
  playful: { response: 0.55, bounce: 0.30 },  // visible overshoot — mascots only
};

function resolve(cfg) {
  if (typeof cfg === 'string') cfg = PRESETS[cfg] || PRESETS.default;
  const response = cfg.response ?? 0.45;
  const bounce = cfg.bounce ?? 0;
  return { w0: (2 * Math.PI) / response, zeta: 1 - bounce };
}

/**
 * Evaluate a spring `tau` seconds after it started.
 * Returns both position and velocity so the next spring can take over without
 * a visible kink — this is what "never restart a spring" buys you.
 */
export function evalSpring(from, to, v0, cfg, tau) {
  if (tau <= 0) return { x: from, v: v0 };
  const { w0, zeta } = resolve(cfg);
  const A = from - to;                       // displacement still to cover

  if (Math.abs(zeta - 1) < 1e-4) {           // critically damped
    const C = v0 + w0 * A;
    const e = Math.exp(-w0 * tau);
    return {
      x: to + (A + C * tau) * e,
      v: e * (C - w0 * A - w0 * C * tau),
    };
  }

  if (zeta < 1) {                            // underdamped — overshoots
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const B = (v0 + zeta * w0 * A) / wd;
    const e = Math.exp(-zeta * w0 * tau);
    const c = Math.cos(wd * tau), s = Math.sin(wd * tau);
    return {
      x: to + e * (A * c + B * s),
      v: e * (-zeta * w0 * (A * c + B * s) + wd * (B * c - A * s)),
    };
  }

  // overdamped — crawls in without crossing
  const d = w0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -zeta * w0 + d, r2 = -zeta * w0 - d;
  const c1 = (v0 - A * r2) / (r1 - r2);
  const c2 = A - c1;
  const e1 = Math.exp(r1 * tau), e2 = Math.exp(r2 * tau);
  return { x: to + c1 * e1 + c2 * e2, v: c1 * r1 * e1 + c2 * r2 * e2 };
}

/** One spring, one target. `start` is when it fires. */
export function spring(t, start, from, to, cfg = 'default') {
  return evalSpring(from, to, 0, cfg, t - start).x;
}

/**
 * track(keys, t) — a value with more than one target over its life.
 *
 * keys: [{ t, to, cfg }], first entry is the resting value before anything
 * happens. Each later key starts a *new* spring from wherever the value and
 * its velocity happen to be at that instant, so a retarget mid-flight bends
 * the curve instead of snapping it.
 *
 *   track([{t:0,to:0},{t:1,to:300,cfg:'default'},{t:1.6,to:120,cfg:'snappy'}], t)
 */
export function track(keys, t) {
  if (!keys.length) return 0;
  let x = keys[0].to, v = 0;
  let active = null, startedAt = keys[0].t ?? 0;

  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (t < k.t) break;
    if (active) {
      const s = evalSpring(active.from, active.to, active.v0, active.cfg, k.t - startedAt);
      x = s.x; v = s.v;
    }
    active = { from: x, to: k.to, v0: v, cfg: k.cfg || 'default' };
    startedAt = k.t;
  }
  if (!active) return x;
  return evalSpring(active.from, active.to, active.v0, active.cfg, t - startedAt).x;
}

// ── deterministic noise ───────────────────────────────────────────────────
/** mulberry32 — seeded PRNG. Never Math.random: it would differ per frame. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fixed table of random numbers, drawn once, read by index forever. */
export function noiseTable(seed, n = 512) {
  const r = mulberry32(seed);
  return Array.from({ length: n }, () => r());
}

/** Smooth, seeded, continuous-in-time wander. Pure in t. */
export function drift(table, lane, t, speed = 0.2) {
  const n = table.length;
  const p = (t * speed + lane * 7.13) % 1 * (n - 2);
  const i = Math.floor(p), f = p - i;
  const a = table[i % n], b = table[(i + 1) % n];
  const s = f * f * (3 - 2 * f);                 // smoothstep between samples
  return (a + (b - a) * s) * 2 - 1;              // -1..1
}

// ── small helpers ─────────────────────────────────────────────────────────
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export const inv = (v, a, b) => (b === a ? 0 : clamp((v - a) / (b - a)));
export const mapRange = (v, a, b, c, d) => lerp(c, d, inv(v, a, b));
export const smoothstep = (v, a, b) => { const k = inv(v, a, b); return k * k * (3 - 2 * k); };

/**
 * swapAlpha — text inside a morphing box enters after the morph starts and
 * leaves before the next one. Returns 0..1 opacity for a label that lives
 * between `inAt` and `outAt`.
 */
export function swapAlpha(t, inAt, outAt, fade = 0.12) {
  return clamp(Math.min(inv(t, inAt, inAt + fade), 1 - inv(t, outAt - fade, outAt)));
}

/** Beat grid helper: beat index -> seconds. */
export const grid = (bpm) => (beats) => (60 / bpm) * beats;
