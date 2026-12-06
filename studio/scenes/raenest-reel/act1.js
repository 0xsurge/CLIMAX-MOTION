/**
 * act1.js — shots 1-3. The hook, the lockup, the flythrough.
 *
 *   0.00-2.00  the figure retargets: 8 currencies / 70+ countries / 1 app
 *   2.00-3.30  bloom wipes the field to indigo, the wordmark lands
 *   3.30-4.60  RAENEST scales past the camera
 *
 * Entrances are masked moves, not opacity ramps. Every value with more than
 * one target goes through track(), so a retarget bends the curve instead of
 * restarting it.
 */
import { track, swapAlpha, clamp, inv, drift, noiseTable } from '../../../lib/motion.js';
import { C, A, el, box, bloom, loadSVG } from './stage.js';

const N = noiseTable(0x4F3FD7, 256);   // seeded on the brand violet

const FIGURES = ['8', '70+', '1'];
const NOUNS   = ['currencies', 'countries', 'app.'];
const SWAP    = [0.62, 1.20];          // when the figure retargets
const X       = 200;                   // left margin of the editorial block
const FIG_H   = 260;
const NOUN_H  = 170;

export async function build(layers) {
  const { bg, type, fx } = layers;

  const paper = box({ inset: '0', background: C.paper });
  bg.appendChild(paper);

  // The bloom lives on the deep field and wipes outward over the paper.
  // field + bloom are appended after the block in build(), so the wipe
  // covers the type instead of dissolving into it
  const field = box({ inset: '0', background: C.deep, opacity: '0' });
  const bl = bloom([C.violet, C.indigo, C.lilac]);

  // ── shot 1 ──────────────────────────────────────────────────────────────
  // figure: a vertical wheel inside a lime pill whose width springs to fit
  // One group for the whole editorial block: the camera push is a single
  // transform about the stage centre, not three transform-origin hacks.
  const blockGrp = box({ inset: '0', transformOrigin: '960px 540px' });
  bg.appendChild(blockGrp);

  const pill = box({
    left: `${X}px`, top: '300px', height: `${FIG_H}px`, overflow: 'hidden',
    background: C.lime, borderRadius: '24px', display: 'block',
  });
  const wheel = el('div', { style: { position: 'absolute', left: '30px', top: '0px' } });
  FIGURES.forEach((f) => wheel.appendChild(el('div', {
    text: f,
    style: {
      height: `${FIG_H}px`, lineHeight: `${FIG_H}px`, fontSize: '210px',
      fontWeight: 700, color: C.ink, letterSpacing: '-0.05em', whiteSpace: 'nowrap',
    },
  })));
  pill.appendChild(wheel);
  blockGrp.appendChild(pill);

  // noun: masked window, each word rides in from below on its own spring
  const nounWin = box({ left: `${X}px`, top: `${300 + FIG_H + 30}px`, height: `${NOUN_H}px`, overflow: 'hidden', width: '1500px' });
  const nouns = NOUNS.map((w) => el('div', {
    text: w,
    style: {
      position: 'absolute', left: '0px', top: '0px', height: `${NOUN_H}px`,
      lineHeight: `${NOUN_H}px`, fontSize: '140px', fontWeight: 700,
      color: C.ink, letterSpacing: '-0.045em', whiteSpace: 'nowrap',
    },
  }));
  nouns.forEach((n) => nounWin.appendChild(n));
  blockGrp.appendChild(nounWin);

  // a thin lime rule that wipes in under the block
  const rule = box({ left: `${X}px`, top: `${300 + FIG_H + 30 + NOUN_H + 18}px`, height: '10px', background: C.lime, borderRadius: '5px' });
  blockGrp.appendChild(rule);

  // ── shot 2: the wordmark, inlined so it can take the paper colour ───────
  const lockup = box({ left: '50%', top: '50%', width: '720px', marginLeft: '-360px', marginTop: '-62px', color: C.paper });
  const mark = await loadSVG(`/${A}/logo/raenest-wordmark.svg`);
  mark.setAttribute('width', '720');
  mark.style.display = 'block';
  lockup.appendChild(mark);
  type.appendChild(lockup);

  // ── shot 3: the flythrough ──────────────────────────────────────────────
  const giant = box({
    left: '50%', top: '50%', fontSize: '280px', fontWeight: 700,
    letterSpacing: '-0.055em', color: C.paper, whiteSpace: 'nowrap',
  });
  giant.textContent = 'RAENEST';
  type.appendChild(giant);

  bg.appendChild(field);
  bg.appendChild(bl.node);

  const s = { paper, field, bl, blockGrp, pill, wheel, nouns, nounWin, rule, lockup, giant, figW: [], nounW: [] };
  s.measure = () => {
    // offsetWidth is layout pixels — getBoundingClientRect would return the
    // scaled viewport size and throw every centring calculation off.
    [...wheel.children].forEach((c, i) => { s.figW[i] = c.offsetWidth; });
    nouns.forEach((n, i) => { s.nounW[i] = n.offsetWidth; });
    s.giantW = giant.offsetWidth;
  };
  return s;
}

export function update(t, s) {
  const { paper, field, bl, blockGrp, pill, wheel, nouns, rule, lockup, giant } = s;

  // ── shot 1 ──────────────────────────────────────────────────────────────
  const y = track([
    { t: 0, to: 0 },
    { t: SWAP[0], to: -FIG_H, cfg: 'default' },
    { t: SWAP[1], to: -FIG_H * 2, cfg: 'default' },
  ], t);
  wheel.style.transform = `translateY(${y.toFixed(3)}px)`;

  // the pill morphs to fit the figure it is holding
  const pw = track([
    { t: 0, to: (s.figW[0] || 120) + 60 },
    { t: SWAP[0], to: (s.figW[1] || 300) + 60, cfg: 'default' },
    { t: SWAP[1], to: (s.figW[2] || 110) + 60, cfg: 'default' },
  ], t);
  pill.style.width = `${Math.max(0, pw).toFixed(2)}px`;

  // entrance: the pill grows out of the rule line rather than fading in
  const ph = track([{ t: -0.62, to: 0 }, { t: -0.56, to: FIG_H, cfg: 'heavy' }], t);
  pill.style.height = `${Math.max(0, ph).toFixed(2)}px`;
  pill.style.top = `${(300 + FIG_H - Math.max(0, ph)).toFixed(2)}px`;

  // nouns: each rides up behind the mask on its own spring, and leaves before
  // the next one arrives
  const slots = [[-0.54, SWAP[0]], [SWAP[0], SWAP[1]], [SWAP[1], 2.05]];
  nouns.forEach((n, i) => {
    const [a, b] = slots[i];
    const up = track([{ t: -0.5, to: NOUN_H }, { t: a + 0.02, to: 0, cfg: 'heavy' }, { t: b, to: -NOUN_H, cfg: 'snappy' }], t);
    n.style.transform = `translateY(${up.toFixed(2)}px)`;
    n.style.opacity = swapAlpha(t, a - 0.02, b + 0.14, 0.07).toFixed(3);
  });

  const ruleW = track([{ t: -0.66, to: 0 }, { t: -0.60, to: 1180, cfg: 'heavy' }, { t: 1.86, to: 0, cfg: 'snappy' }], t);
  rule.style.width = `${Math.max(0, ruleW).toFixed(1)}px`;

  // the camera pushes through the block on the last bar
  const push = track([{ t: 0, to: 1 }, { t: 1.52, to: 1.05, cfg: 'default' }, { t: 1.96, to: 2.4, cfg: 'default' }], t);
  blockGrp.style.transform = `scale(${push.toFixed(4)})`;

  // ── field: the deep ground wipes over the paper from the centre out ─────
  const wipe = track([{ t: 0, to: 0 }, { t: 1.88, to: 1, cfg: 'default' }], t);
  field.style.opacity = '1';
  field.style.clipPath = `circle(${(wipe * 128).toFixed(2)}% at 50% 50%)`;
  paper.style.opacity = '1';

  // ── bloom ───────────────────────────────────────────────────────────────
  const bloomK = track([{ t: 0, to: 0 }, { t: 1.90, to: 1, cfg: 'default' }, { t: 4.4, to: 1.3, cfg: 'heavy' }], t);
  bl.node.style.opacity = clamp(bloomK).toFixed(3);
  bl.node.style.clipPath = field.style.clipPath;
  bl.blobs.forEach((b, i) => {
    const sc = (0.5 + i * 0.2) * bloomK;
    const dx = drift(N, i * 3 + 1, t, 0.10) * 340;
    const dy = drift(N, i * 3 + 2, t, 0.08) * 200;
    b.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${Math.max(0.001, sc).toFixed(4)})`;
    b.style.opacity = (i === 2 ? 0.45 : 0.9).toFixed(2);   // lilac stays faint
  });

  // ── shot 2: the wordmark ────────────────────────────────────────────────
  const lkY = track([{ t: 0, to: 70 }, { t: 2.06, to: 0, cfg: 'heavy' }], t);
  const lkS = track([{ t: 0, to: 0.9 }, { t: 2.06, to: 1, cfg: 'heavy' }, { t: 3.24, to: 1.35, cfg: 'default' }], t);
  const lkA = clamp(inv(t, 2.04, 2.22)) * (1 - clamp(inv(t, 3.20, 3.36)));
  lockup.style.opacity = lkA.toFixed(3);
  lockup.style.transform = `translateY(${lkY.toFixed(2)}px) scale(${lkS.toFixed(4)})`;

  // ── shot 3: RAENEST past the camera ─────────────────────────────────────
  const gKeys = [{ t: 0, to: 0.55 }, { t: 3.32, to: 1.1, cfg: 'heavy' }, { t: 4.02, to: 6.4, cfg: 'default' }];
  const gS = track(gKeys, t);
  const gA = clamp(inv(t, 3.30, 3.44)) * (1 - clamp(inv(t, 4.40, 4.58)));
  giant.style.marginLeft = `${(-(s.giantW || 1700) / 2).toFixed(1)}px`;
  giant.style.marginTop = '-176px';
  giant.style.opacity = gA.toFixed(3);
  giant.style.transform = `scale(${gS.toFixed(4)})`;
  const dz = (track(gKeys, t + 1 / 60) - gS) * 60;      // growth rate -> blur
  giant.style.filter = `blur(${clamp(Math.abs(dz) * 0.42, 0, 10).toFixed(2)}px)`;
}

export { FIG_H, NOUN_H };
