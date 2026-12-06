/**
 * film.js — the master timeline.
 *
 * seek(t) is the whole contract: it paints frame t and nothing else. No
 * element keeps state between calls, so frames can be rendered in any order
 * and the film is identical every time.
 */
import * as act1 from './act1.js';
import * as act2 from './act2.js';
import * as act3 from './act3.js';
import * as gl from './gl.js';

const DURATION = 22.0;
export const BPM = 120;
export const beat = (n) => (60 / BPM) * n;   // 0.5s per beat, 2.0s per bar

/** Shot windows, in seconds. One place to retime the film. */
export const WIN = {
  cluster: { in: 4.60, out: 7.40 },
  orbit:   { in: 13.00, out: 16.20 },
};

let S = null;

export async function boot() {
  const stage = document.getElementById('stage');
  const layers = {
    stage,
    bg:   document.getElementById('bg'),
    gl:   document.getElementById('gl'),
    ui:   document.getElementById('ui'),
    type: document.getElementById('type'),
    fx:   document.getElementById('fx'),
  };

  // Scale the fixed 1920x1080 stage to whatever viewport the renderer opened.
  const fitStage = () => {
    const k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `translate(-50%,-50%) scale(${k})`;
  };
  fitStage();
  window.addEventListener('resize', fitStage);

  await document.fonts.ready;

  const a1 = await act1.build(layers);
  a1.measure();                       // after fonts, so boxes spring to real widths
  const a2 = await act2.build(layers);
  const a3 = await act3.build(layers);
  const G = await gl.build(layers.gl);

  S = { layers, a1, a2, a3, G };
  window.__DURATION = DURATION;
  window.seek = seek;
  seek(0);
}

export function seek(t) {
  t = Math.max(0, Math.min(DURATION, t));
  act1.update(t, S.a1);
  act2.update(t, S.a2);
  act3.update(t, S.a3);
  gl.render(t, S.G, WIN);
}
