/**
 * act3.js — shots 9-10. The proof, then the payoff.
 *
 *  16.20-18.60  the proof wall: the global cast, one face per beat, each
 *               carrying the currency that person gets paid in
 *  18.60-22.00  the payoff: wordmark, line, address
 *
 * The cast is the argument. "Every currency" is only true if the faces are
 * from everywhere, so the wall runs Lagos, Mumbai, Manila, Accra, Shanghai,
 * Nairobi - all from the brand's own photography, in one grade.
 */
import { track, clamp, inv, lerp, drift, noiseTable } from '../../../lib/motion.js';
import { C, A, el, box, loadSVG, bloom } from './stage.js';

const N = noiseTable(0x24201E, 256);

export const T = { wallIn: 16.20, wallOut: 18.60, payIn: 18.60, payOut: 22.00 };

// A 3x2 grid: five faces and one lime panel. Each cell lands on its own
// beat. The currency on a tile is what that person gets paid in - the claim
// "every currency" only holds if the faces come from everywhere, so the grid
// runs Lagos, Mumbai, Manila, Sao Paulo and Shanghai.
const GX = [56, 664, 1272], GY = [96, 546], GW = 584, GH = 430;
const CAST = [
  { img: 'cast/africa-3.webp',   city: 'Lagos',     cur: '₦ NGN', col: 0, row: 0, at: 0.00 },
  { img: 'cast/india.png',       city: 'Mumbai',    cur: '$ USD', col: 1, row: 0, at: 0.16 },
  { img: 'cast/philippines.png', city: 'Manila',    cur: '€ EUR', col: 2, row: 0, at: 0.32 },
  { img: 'cast/latam.webp',      city: 'São Paulo', cur: 'BRL',   col: 0, row: 1, at: 0.48 },
  { lime: true,                                                   col: 1, row: 1, at: 0.78 },
  { img: 'cast/east-asia.png',   city: 'Shanghai',  cur: '£ GBP', col: 2, row: 1, at: 0.64 },
];

export async function build(layers) {
  const { ui, type } = layers;
  const root = box({ inset: '0' });
  ui.appendChild(root);

  // ── shot 9: the proof wall ──────────────────────────────────────────────
  const wall = box({ inset: '0', background: C.deep });
  root.appendChild(wall);

  const tiles = CAST.map((c) => {
    const tile = box({
      left: `${GX[c.col]}px`, top: `${GY[c.row]}px`, width: `${GW}px`, height: `${GH}px`,
      borderRadius: '28px', overflow: 'hidden',
      background: c.lime ? C.lime : '#0d0a1f',
      boxShadow: '0 40px 110px rgba(0,0,0,0.55)',
    });

    if (c.lime) {
      // the accent cell carries the line, so no type sits over a face
      tile.appendChild(el('div', {
        text: 'Paid in theirs.\nSpent in yours.',
        style: {
          position: 'absolute', left: '40px', top: '44px', right: '34px',
          fontSize: '54px', fontWeight: 700, color: C.ink,
          letterSpacing: '-0.04em', lineHeight: '1.08', whiteSpace: 'pre-line',
        },
      }));
    } else {
      tile.appendChild(el('img', {
        src: `/${A}/${c.img}`,
        style: {
          width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 32%',
          display: 'block', filter: 'saturate(1.06) contrast(1.05) brightness(0.98)',
        },
      }));
      // a faint violet wash unifies photography shot in different light
      tile.appendChild(box({
        inset: '0', background: C.indigo, opacity: '0.14', mixBlendMode: 'color',
      }));
      const cap = box({
        left: '0px', right: '0px', bottom: '0px', padding: '22px 26px',
        background: 'linear-gradient(0deg, rgba(8,6,21,0.94) 0%, rgba(8,6,21,0) 100%)',
        display: 'flex', alignItems: 'baseline', gap: '14px',
      });
      cap.appendChild(el('div', {
        text: c.city,
        style: { fontSize: '32px', fontWeight: 700, color: C.paper, letterSpacing: '-0.02em' },
      }));
      cap.appendChild(el('div', {
        text: c.cur,
        style: { fontSize: '28px', fontWeight: 700, color: C.lime, letterSpacing: '-0.01em' },
      }));
      tile.appendChild(cap);
    }

    wall.appendChild(tile);
    return { tile, c };
  });

  // ── shot 10: the payoff ─────────────────────────────────────────────────
  const pay = box({ inset: '0', background: C.deep, overflow: 'hidden' });
  root.appendChild(pay);
  const pbl = bloom([C.violet, C.indigo, C.lilac]);
  pay.appendChild(pbl.node);

  const lock = box({ left: '50%', top: '50%', width: '860px', marginLeft: '-430px', marginTop: '-210px', color: C.paper });
  const mark = await loadSVG(`/${A}/logo/raenest-wordmark.svg`);
  mark.setAttribute('width', '860');
  mark.style.display = 'block';
  lock.appendChild(mark);
  pay.appendChild(lock);

  const payWin = box({ left: '0px', right: '0px', top: '620px', height: '140px', overflow: 'hidden' });
  const payLine = el('div', {
    text: 'One app. Every currency.',
    style: {
      fontSize: '96px', fontWeight: 700, color: C.paper, letterSpacing: '-0.04em',
      textAlign: 'center', lineHeight: '140px', whiteSpace: 'nowrap',
    },
  });
  payWin.appendChild(payLine);
  pay.appendChild(payWin);

  const rule = box({ left: '50%', top: '790px', height: '10px', background: C.lime, borderRadius: '5px' });
  pay.appendChild(rule);

  // the currency symbols the film has been counting, snapping in one per beat
  const symRow = box({
    left: '0px', right: '0px', top: '824px', height: '88px',
    display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '30px',
  });
  const SYMS = ['₦', '$', '€', '£', '₵', 'KSh', '₹', '₱'];
  const syms = SYMS.map((ch) => {
    const n = el('div', {
      text: ch,
      style: {
        fontSize: '46px', fontWeight: 700, color: C.lilac, letterSpacing: '-0.01em',
        lineHeight: '88px',
      },
    });
    symRow.appendChild(n);
    return n;
  });
  pay.appendChild(symRow);

  const trustWin = box({ left: '0px', right: '0px', top: '934px', height: '70px', overflow: 'hidden' });
  const trust = el('div', {
    text: '1,000,000+ global citizens  ·  raenest.com',
    style: {
      fontSize: '38px', fontWeight: 500, color: C.lilac, letterSpacing: '0.005em',
      textAlign: 'center', lineHeight: '70px', opacity: '0.85',
    },
  });
  trustWin.appendChild(trust);
  pay.appendChild(trustWin);

  const addrWin = box({ left: '0px', right: '0px', top: '828px', height: '90px', overflow: 'hidden', display: 'none' });
  const addr = el('div', {
    text: 'raenest.com',
    style: {
      fontSize: '46px', fontWeight: 500, color: C.lilac, letterSpacing: '0.01em',
      textAlign: 'center', lineHeight: '90px',
    },
  });
  addrWin.appendChild(addr);
  pay.appendChild(addrWin);

  return { root, wall, tiles, pay, pbl, lock, payWin, payLine, rule, addrWin, addr, syms, trust };
}

export function update(t, s) {
  const inWall = t >= T.wallIn - 0.35 && t < T.wallOut + 0.2;
  const inPay = t >= T.payIn - 0.3;
  s.wall.style.display = inWall ? 'block' : 'none';
  s.pay.style.display = inPay ? 'block' : 'none';

  // ── shot 9: the wall ────────────────────────────────────────────────────
  if (inWall) {
    for (const { tile, c } of s.tiles) {
      const at = T.wallIn + c.at;
      // each tile snaps up behind its own spring, one per beat
      const y = track([{ t: at - 0.26, to: 90 }, { t: at, to: 0, cfg: 'snappy' }], t);
      const sc = track([{ t: at - 0.26, to: 0.88 }, { t: at, to: 1, cfg: 'snappy' }], t);
      tile.style.transform = `translateY(${y.toFixed(2)}px) scale(${sc.toFixed(4)})`;
      tile.style.opacity = clamp(inv(t, at - 0.22, at - 0.06)).toFixed(3);
    }
    // the wall pushes away as the payoff arrives
    const push = track([{ t: T.wallOut - 0.44, to: 1 }, { t: T.wallOut - 0.28, to: 1.26, cfg: 'default' }], t);
    s.wall.style.transformOrigin = '960px 540px';
    s.wall.style.transform = `scale(${push.toFixed(4)})`;
  }

  // ── shot 10: the payoff ─────────────────────────────────────────────────
  if (inPay) {
    // the payoff field wipes over the wall, it never dissolves into it
    const wipe = track([{ t: T.payIn - 0.26, to: 0 }, { t: T.payIn - 0.16, to: 1, cfg: 'default' }], t);
    s.pay.style.clipPath = `circle(${(clamp(wipe) * 126).toFixed(2)}% at 50% 52%)`;

    const bk = track([{ t: T.payIn - 0.2, to: 0.45 }, { t: T.payIn, to: 1.05, cfg: 'heavy' }], t);
    s.pbl.node.style.opacity = '1';
    s.pbl.blobs.forEach((b, i) => {
      const sc = (0.55 + i * 0.2) * bk;
      const dx = drift(N, i * 3 + 1, t, 0.09) * 300;
      const dy = drift(N, i * 3 + 2, t, 0.07) * 180;
      b.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${Math.max(0.001, sc).toFixed(4)})`;
      b.style.opacity = (i === 2 ? 0.4 : 0.85).toFixed(2);
    });

    const lkY = track([{ t: T.payIn - 0.34, to: 80 }, { t: T.payIn - 0.22, to: 0, cfg: 'heavy' }], t);
    const lkS = track([{ t: T.payIn - 0.34, to: 0.9 }, { t: T.payIn - 0.22, to: 1, cfg: 'heavy' }], t);
    s.lock.style.transform = `translateY(${lkY.toFixed(2)}px) scale(${lkS.toFixed(4)})`;
    s.lock.style.opacity = clamp(inv(t, T.payIn - 0.32, T.payIn - 0.18)).toFixed(3);

    // line and address ride up behind their masks
    const pl = track([{ t: T.payIn + 0.30, to: 150 }, { t: T.payIn + 0.46, to: 0, cfg: 'heavy' }], t);
    s.payLine.style.transform = `translateY(${pl.toFixed(2)}px)`;

    const rw = track([{ t: T.payIn + 0.62, to: 0 }, { t: T.payIn + 0.74, to: 420, cfg: 'snappy' }], t);
    s.rule.style.width = `${Math.max(0, rw).toFixed(1)}px`;
    s.rule.style.marginLeft = `${(-Math.max(0, rw) / 2).toFixed(1)}px`;

    // the symbols land one per half-beat, so the last bars still move
    s.syms.forEach((n, i) => {
      const at = T.payIn + 0.86 + i * 0.085;
      const sc = track([{ t: at - 0.16, to: 0 }, { t: at, to: 1, cfg: 'snappy' }], t);
      const yy = track([{ t: at - 0.16, to: 26 }, { t: at, to: 0, cfg: 'snappy' }], t);
      n.style.transform = `translateY(${yy.toFixed(2)}px) scale(${Math.max(0, sc).toFixed(3)})`;
      // the one being counted takes the accent, then hands it on
      const hot = t >= at && t < at + 0.30;
      n.style.color = hot ? C.lime : C.lilac;
    });

    const tr = track([{ t: T.payIn + 1.68, to: 80 }, { t: T.payIn + 1.84, to: 0, cfg: 'heavy' }], t);
    s.trust.style.transform = `translateY(${tr.toFixed(2)}px)`;

    // one last breath: the whole lockup settles a hair closer
    const hold = track([
      { t: T.payIn + 1.2, to: 1 },
      { t: T.payIn + 1.45, to: 1.025, cfg: 'heavy' },
      { t: T.payIn + 2.6, to: 1.05, cfg: 'heavy' },
    ], t);
    s.pay.style.transformOrigin = '960px 540px';
    s.pay.style.transform = `scale(${hold.toFixed(4)})`;
  }
}
