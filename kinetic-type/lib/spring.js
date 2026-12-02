// spring.js — closed-form springs.
//
// WHY A SPRING AND NOT AN EASING CURVE
// An easing curve is a fixed shape: it always takes the same time and always
// lands the same way. A spring is physics. You give it a frequency (how fast it
// wants to move) and a damping ratio (how much it resists overshooting), and it
// settles naturally. Motion built from springs feels weighted; motion built from
// ease-in-out feels like a slideshow.
//
// "Closed-form" means we solve the spring's position with one equation instead of
// simulating it step by step. That matters here: there is no previous frame to
// carry forward, so the same time t ALWAYS produces the same value. That is what
// makes the whole film reproducible.

// Each preset is { f, z }:
//   f = frequency in Hz. Higher = faster.
//   z = damping ratio. z < 1 overshoots and settles. z = 1 never overshoots.
export const PRESETS = {
  snappy:  { f: 3.2, z: 0.90 },  // buttons, bars, leading edges — a trace of overshoot
  default: { f: 2.2, z: 0.85 },  // cards, containers, camera
  heavy:   { f: 1.4, z: 1.00 },  // big type and logo lockups — NO overshoot
  playful: { f: 2.6, z: 0.55 },  // visible bounce. mascots only. not type.
};

// spring(t, t0, preset)
//   t      current time in seconds
//   t0     the time this spring STARTS
//   preset one of the names above
// Returns a number that travels 0 -> 1 (and may pass 1 briefly if it overshoots).
//
// Before t0 it returns exactly 0, so a spring that has not started yet
// contributes nothing. Each spring starts once, at its own time, and is never
// restarted — restarting mid-flight is what makes motion look broken.
export function spring(t, t0, preset = "default") {
  const { f, z } = PRESETS[preset] ?? PRESETS.default;
  const dt = t - t0;
  if (dt <= 0) return 0;

  const w = 2 * Math.PI * f;            // angular frequency

  if (z < 1) {
    // Underdamped: it overshoots, then rings down to 1.
    const wd = w * Math.sqrt(1 - z * z);   // damped frequency
    const decay = Math.exp(-z * w * dt);   // envelope that shrinks the wobble
    return 1 - decay * (Math.cos(wd * dt) + ((z * w) / wd) * Math.sin(wd * dt));
  }

  // Critically damped: the fastest approach to 1 with no overshoot at all.
  return 1 - Math.exp(-w * dt) * (1 + w * dt);
}

// Convenience: spring from one value to another instead of 0 -> 1.
export function springTo(t, t0, from, to, preset = "default") {
  return from + (to - from) * spring(t, t0, preset);
}
