/**
 * score.mjs — the film's music and SFX, synthesized from the beat grid.
 *
 * Nothing is sampled: every sound here is generated, so the score is a
 * function of the same 120 BPM grid the picture cuts on and the two can
 * never drift. Writes a 48k stereo WAV plus beats.json.
 *
 *   node studio/score.mjs --out renders/raenest-score.wav
 */
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SR = 48000;
const BPM = 120;
const BEAT = 60 / BPM;              // 0.5s
const DUR = 22.0;
const n = Math.ceil(DUR * SR);

const L = new Float32Array(n);
const R = new Float32Array(n);

// ── deterministic noise, same contract as the picture ────────────────────
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(0x4F3FD7);

const add = (i, l, r) => { if (i >= 0 && i < n) { L[i] += l; R[i] += r; } };
const env = (k, a, d, curve = 2.2) =>
  k < a ? k / a : Math.pow(Math.max(0, 1 - (k - a) / d), curve);

/** One-pole lowpass, used per-voice so each keeps its own state. */
function lp(cut) {
  let z = 0;
  const c = Math.exp(-2 * Math.PI * cut / SR);
  return (x) => (z = x * (1 - c) + z * c);
}

// ── voices ───────────────────────────────────────────────────────────────
function kick(t0, gain = 1) {
  const len = 0.42;
  let ph = 0;
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    const f = 48 + 150 * Math.exp(-k_ * 34);        // pitch drop
    ph += (2 * Math.PI * f) / SR;
    const a = Math.exp(-k_ * 7.5) * gain;
    const v = Math.sin(ph) * a * 0.9;
    add(Math.round(t0 * SR) + k, v, v);
  }
}

function sub(t0, freq, len, gain = 0.5) {
  let ph = 0;
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    ph += (2 * Math.PI * freq) / SR;
    const a = env(k_, 0.012, len) * gain;
    const v = (Math.sin(ph) + 0.25 * Math.sin(ph * 2)) * a * 0.6;
    add(Math.round(t0 * SR) + k, v, v);
  }
}

function pluck(t0, freq, len, gain = 0.22, pan = 0) {
  const f = lp(1900 + freq * 2.2);
  let ph = 0;
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    ph += (2 * Math.PI * freq) / SR;
    const saw = ((ph / (2 * Math.PI)) % 1) * 2 - 1;  // naive saw, filtered
    const a = env(k_, 0.004, len, 3.0) * gain;
    const v = f(saw) * a;
    add(Math.round(t0 * SR) + k, v * (1 - Math.max(0, pan)), v * (1 + Math.min(0, pan)));
  }
}

function hat(t0, len = 0.055, gain = 0.09) {
  const f = lp(9000);
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    const a = Math.exp(-k_ * 90) * gain;
    const v = (rnd() * 2 - 1) - f(rnd() * 2 - 1);   // crude highpass
    add(Math.round(t0 * SR) + k, v * a, v * a * 0.92);
  }
}

/** A transition whoosh: noise through a sweeping bandpass. */
function whoosh(t0, len = 0.5, gain = 0.2, up = true) {
  let z1 = 0, z2 = 0;
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR, u = k_ / len;
    const cut = up ? 300 + 6200 * u * u : 6500 - 6000 * u * u;
    const c = Math.exp(-2 * Math.PI * cut / SR);
    const x = rnd() * 2 - 1;
    z1 = x * (1 - c) + z1 * c;                      // lowpass
    z2 = z1 * (1 - c * 0.2) + z2 * (c * 0.2);
    const bp = z1 - z2 * 0.6;
    const a = Math.sin(Math.PI * u) * gain;
    add(Math.round(t0 * SR) + k, bp * a, bp * a * 0.9);
  }
}

/** A hit: low boom plus a short bright transient. */
function impact(t0, gain = 1) {
  let ph = 0;
  const len = 1.1;
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    const f = 40 + 90 * Math.exp(-k_ * 20);
    ph += (2 * Math.PI * f) / SR;
    const boom = Math.sin(ph) * Math.exp(-k_ * 3.4);
    const tick = (rnd() * 2 - 1) * Math.exp(-k_ * 60) * 0.35;
    const v = (boom + tick) * gain * 0.75;
    add(Math.round(t0 * SR) + k, v, v);
  }
}

/** A soft bell for the lime badge. */
function ding(t0, freq = 1174, gain = 0.16) {
  const len = 1.2;
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    const a = Math.exp(-k_ * 4.2) * gain;
    const v = (Math.sin(2 * Math.PI * freq * k_) + 0.5 * Math.sin(2 * Math.PI * freq * 2.01 * k_)) * a * 0.5;
    add(Math.round(t0 * SR) + k, v, v * 0.96);
  }
}

/** A held pad: detuned saws, heavily filtered. */
function pad(t0, freqs, len, gain = 0.09) {
  const f1 = lp(620), f2 = lp(700);
  const ph = freqs.map(() => 0);
  for (let k = 0; k < len * SR; k++) {
    const k_ = k / SR;
    let a = 0, b = 0;
    for (let v = 0; v < freqs.length; v++) {
      ph[v] += (2 * Math.PI * freqs[v] * (1 + (v % 2 ? 0.003 : -0.003))) / SR;
      const saw = ((ph[v] / (2 * Math.PI)) % 1) * 2 - 1;
      if (v % 2) a += saw; else b += saw;
    }
    const e = Math.min(1, k_ / 0.4) * Math.min(1, (len - k_) / 0.6) * gain;
    add(Math.round(t0 * SR) + k, f1(a) * e, f2(b) * e);
  }
}

// ── arrangement ──────────────────────────────────────────────────────────
// A minor: root 55 Hz. The picture's hard moments get impacts; the orbit
// drops the drums so the film can breathe before the last act.
const A1 = 55, C2 = 65.41, D2 = 73.42, E2 = 82.41, G2 = 98.00;
const SCALE = [440, 523.25, 587.33, 659.25, 783.99, 880];   // A minor pentatonic

const HITS = [
  { t: 2.00, g: 1.00 },   // bloom
  { t: 3.30, g: 0.70 },   // RAENEST
  { t: 4.60, g: 1.00 },   // cluster
  { t: 7.40, g: 0.70 },   // rail
  { t: 9.60, g: 0.70 },   // conversion
  { t: 11.60, g: 0.80 },  // card
  { t: 13.00, g: 0.55 },  // orbit (soft - the drums leave here)
  { t: 16.20, g: 1.00 },  // wall
  { t: 18.60, g: 1.00 },  // payoff
];

// pads under the whole film
pad(0.0, [A1 * 4, C2 * 4, E2 * 4], 13.2, 0.075);
pad(12.6, [A1 * 4, D2 * 4, G2 * 4], 6.2, 0.085);   // the orbit opens up
pad(18.3, [A1 * 4, C2 * 4, E2 * 4, G2 * 4], 3.7, 0.085);

// drums: in at the bloom, out for the orbit, back for the wall
const DRUM_WINDOWS = [[2.0, 13.0], [16.2, 21.4]];
for (const [a, b] of DRUM_WINDOWS) {
  for (let t = a; t < b; t += BEAT) {
    const i = Math.round((t - a) / BEAT);
    kick(t, i % 4 === 2 ? 0.75 : 1.0);
    hat(t + BEAT / 2, 0.05, 0.075);
    if (i % 2 === 1) hat(t + BEAT * 0.75, 0.035, 0.05);
  }
}

// bass: one note per bar, walking the progression
const BASS = [A1, A1, C2, C2, G2, G2, D2, E2, A1, C2, A1];
for (let bar = 1; bar < 11; bar++) {
  const t = bar * BEAT * 4;
  if (t >= 13.0 && t < 16.0) continue;               // the orbit stays open
  sub(t, BASS[bar % BASS.length], 1.9, 0.42);
}

// arp: eighth notes through the busy middle, seeded so it never repeats badly
for (let t = 4.6; t < 13.0; t += BEAT / 2) {
  const d = SCALE[Math.floor(rnd() * SCALE.length)];
  pluck(t, d, 0.42, 0.115, (rnd() - 0.5) * 0.5);
}
for (let t = 16.2; t < 20.6; t += BEAT / 2) {
  const d = SCALE[Math.floor(rnd() * SCALE.length)];
  pluck(t, d, 0.42, 0.125, (rnd() - 0.5) * 0.5);
}

// hits and transitions
for (const h of HITS) { impact(h.t, h.g); whoosh(h.t - 0.42, 0.44, 0.16 * h.g, true); }
whoosh(12.78, 0.6, 0.12, false);                     // falling, into the orbit
ding(10.78, 1174, 0.17);                             // the "30 seconds" badge
for (let i = 0; i < 8; i++) ding(19.46 + i * 0.085, SCALE[i % SCALE.length] * 2, 0.045);

// counter ticks while the balances run up
for (let t = 7.45; t < 8.3; t += 0.085) hat(t, 0.03, 0.035);

// ── tail, limiter, write ─────────────────────────────────────────────────
const fadeFrom = Math.round((DUR - 1.1) * SR);
for (let i = fadeFrom; i < n; i++) {
  const g = 1 - (i - fadeFrom) / (n - fadeFrom);
  L[i] *= g; R[i] *= g;
}
// soft clip, so the loudness pass has headroom to work with
const sat = (x) => Math.tanh(x * 1.18) * 0.86;
const buf = Buffer.alloc(44 + n * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8);
buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
for (let i = 0; i < n; i++) {
  buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(sat(L[i]) * 32767))), 44 + i * 4);
  buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(sat(R[i]) * 32767))), 46 + i * 4);
}

const argv = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, A) =>
  x.startsWith('--') ? [...a, [x.slice(2), A[i + 1]]] : a, []));
const out = argv.out || 'renders/raenest-score.wav';
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, buf);

const beats = [];
for (let t = 0; t < DUR; t += BEAT) beats.push(+t.toFixed(4));
await writeFile('renders/beats.json', JSON.stringify({ bpm: BPM, beat: BEAT, beats, hits: HITS }, null, 2));
console.log(`wrote ${out} (${DUR}s, ${BPM} BPM) and renders/beats.json`);
