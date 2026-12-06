/**
 * act2.js — shots 5-7, built as live DOM rather than moving screenshots.
 *
 *   7.40-9.60   the currency rail: eight accounts cascade in, balances count up
 *   9.60-11.60  the conversion: USD retargets to NGN, rate ticks, 30s badge
 *  11.60-13.00  the card: the real Raenest VISA, tilted, with a specular sweep
 *
 * These three moments have no single screenshot behind them - they are states
 * the app passes through. Built in the brand's own component language so the
 * numbers can actually move; a PNG could only slide.
 */
import { track, clamp, inv, lerp, swapAlpha, drift, noiseTable } from '../../../lib/motion.js';
import { C, A, el, box, money } from './stage.js';

const N = noiseTable(0xE6FF00, 256);

export const T = {
  railIn: 7.40, railOut: 9.60,
  convIn: 9.60, convOut: 11.60,
  cardIn: 11.60, cardOut: 13.00,
};

const CURRENCIES = [
  { flag: '🇺🇸', name: 'US Dollar',        sym: '$',   amt: 3300.00 },
  { flag: '🇳🇬', name: 'Nigerian Naira',   sym: '₦',   amt: 12839290.00 },
  { flag: '🇬🇧', name: 'British Pound',    sym: '£',   amt: 850.00 },
  { flag: '🇪🇺', name: 'Euro',             sym: '€',   amt: 1200.00 },
  { flag: '🇬🇭', name: 'Ghanaian Cedi',    sym: 'GHS ', amt: 750.00 },
  { flag: '🇰🇪', name: 'Kenyan Shilling',  sym: 'KES ', amt: 3000.00 },
  { flag: '🇪🇬', name: 'Egyptian Pound',   sym: 'EGP ', amt: 1000.00 },
  { flag: '🇺🇬', name: 'Ugandan Shilling', sym: 'UGX ', amt: 2500.00 },
];

const ROW_H = 96;

export async function build(layers) {
  const { ui } = layers;
  const root = box({ inset: '0' });
  ui.appendChild(root);

  // ── shot 5: the currency rail ───────────────────────────────────────────
  const rail = box({ left: '0px', top: '0px', width: '1920px', height: '1080px' });
  root.appendChild(rail);

  const railTitle = el('div', {
    text: 'Every currency you earn in.',
    style: {
      position: 'absolute', left: '150px', top: '132px', fontSize: '84px',
      fontWeight: 700, color: C.paper, letterSpacing: '-0.035em', whiteSpace: 'nowrap',
    },
  });
  rail.appendChild(railTitle);

  const panel = box({
    left: '150px', top: '258px', width: '1240px', borderRadius: '34px',
    background: 'rgba(255,255,255,0.045)', border: `1px solid rgba(255,255,255,0.09)`,
    padding: '16px 0', overflow: 'hidden', backdropFilter: 'blur(2px)',
  });
  rail.appendChild(panel);

  const rows = CURRENCIES.map((c, i) => {
    const row = el('div', {
      style: {
        position: 'relative', height: `${ROW_H}px`, display: 'flex',
        alignItems: 'center', padding: '0 42px', gap: '26px',
      },
    });
    const flag = el('div', { text: c.flag, style: { fontSize: '44px', width: '60px', lineHeight: 1 } });
    const name = el('div', {
      text: c.name,
      style: { fontSize: '38px', fontWeight: 500, color: C.paper, flex: '1', letterSpacing: '-0.015em' },
    });
    const amt = el('div', {
      style: {
        fontSize: '38px', fontWeight: 700, color: C.paper, letterSpacing: '-0.02em',
        fontVariantNumeric: 'tabular-nums',
      },
    });
    row.appendChild(flag); row.appendChild(name); row.appendChild(amt);
    panel.appendChild(row);
    return { row, amt, data: c };
  });

  // a lime marker that slides down the rail, picking out one row at a time
  const marker = box({
    left: '0px', top: '16px', width: '6px', height: `${ROW_H}px`, background: C.lime,
    borderRadius: '0 4px 4px 0',
  });
  panel.appendChild(marker);

  const railCount = el('div', {
    style: {
      position: 'absolute', left: '1480px', top: '286px', fontSize: '220px',
      fontWeight: 700, color: C.lime, letterSpacing: '-0.05em', lineHeight: '1',
      fontVariantNumeric: 'tabular-nums',
    },
  });
  const railCountCap = el('div', {
    text: 'currencies,\none balance.',
    style: {
      position: 'absolute', left: '1486px', top: '528px', fontSize: '42px',
      fontWeight: 500, color: C.lilac, letterSpacing: '-0.02em', whiteSpace: 'pre-line', lineHeight: '1.25',
    },
  });
  rail.appendChild(railCount); rail.appendChild(railCountCap);

  // ── shot 6: the conversion ──────────────────────────────────────────────
  const conv = box({ inset: '0' });
  root.appendChild(conv);

  const convCard = box({
    left: '50%', top: '50%', width: '1080px', marginLeft: '-540px', marginTop: '-320px',
    borderRadius: '44px', background: C.paper, padding: '58px 62px',
    boxShadow: '0 60px 140px rgba(0,0,0,0.55)',
  });
  conv.appendChild(convCard);

  const convLabel = el('div', {
    text: 'You send', style: { fontSize: '30px', fontWeight: 500, color: C.grey, letterSpacing: '-0.01em' },
  });
  const convFrom = el('div', {
    style: {
      fontSize: '110px', fontWeight: 700, color: C.ink, letterSpacing: '-0.04em',
      fontVariantNumeric: 'tabular-nums', marginTop: '6px',
    },
  });
  const convArrow = el('div', {
    text: '↓', style: { fontSize: '54px', color: C.violet, margin: '14px 0 10px', fontWeight: 700 },
  });
  const convLabel2 = el('div', {
    text: 'They receive', style: { fontSize: '30px', fontWeight: 500, color: C.grey, letterSpacing: '-0.01em' },
  });
  const convTo = el('div', {
    style: {
      fontSize: '110px', fontWeight: 700, color: C.violet, letterSpacing: '-0.04em',
      fontVariantNumeric: 'tabular-nums', marginTop: '6px',
    },
  });
  const convRate = el('div', {
    style: { fontSize: '30px', fontWeight: 500, color: C.grey, marginTop: '26px', fontVariantNumeric: 'tabular-nums' },
  });
  [convLabel, convFrom, convArrow, convLabel2, convTo, convRate].forEach((n) => convCard.appendChild(n));

  const badge = box({
    left: '50%', top: '50%', marginLeft: '-200px', marginTop: '268px',
    background: C.lime, color: C.ink, borderRadius: '999px',
    padding: '22px 44px', fontSize: '40px', fontWeight: 700, letterSpacing: '-0.02em',
    whiteSpace: 'nowrap', transformOrigin: '50% 50%',
  });
  badge.textContent = 'Arrives in 30 seconds';
  conv.appendChild(badge);

  // ── shot 7: the card ────────────────────────────────────────────────────
  const cardShot = box({ inset: '0' });
  root.appendChild(cardShot);

  // the real product render, full bleed - the card already sits on its own
  // violet set, so it carries the whole frame rather than floating on black
  const cardWrap = box({
    left: '0px', top: '0px', width: '1920px', height: '1080px',
    overflow: 'hidden', transformOrigin: '58% 52%',
  });
  const cardImg = el('img', {
    src: `/${A}/card/card-in-light.png`,
    style: { position: 'absolute', left: '50%', top: '50%', width: '2120px',
             marginLeft: '-1060px', marginTop: '-623px', display: 'block' },
  });
  cardWrap.appendChild(cardImg);
  cardShot.appendChild(cardWrap);

  // a specular band that travels across the card face
  const spec = box({
    left: '0px', top: '0px', width: '1920px', height: '1080px',
    overflow: 'hidden', pointerEvents: 'none', mixBlendMode: 'screen',
  });
  const specBand = box({
    left: '-60%', top: '-30%', width: '26%', height: '170%',
    background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.46) 50%, rgba(255,255,255,0) 100%)',
    transform: 'rotate(14deg)', filter: 'blur(14px)',
  });
  spec.appendChild(specBand);
  cardShot.appendChild(spec);

  const cardLine = el('div', {
    text: 'Spend it anywhere.',
    style: {
      position: 'absolute', left: '132px', top: '112px', textAlign: 'left',
      fontSize: '84px', fontWeight: 700, color: C.paper, letterSpacing: '-0.035em',
      textShadow: '0 12px 70px rgba(10,4,40,0.9)', whiteSpace: 'nowrap',
    },
  });
  cardShot.appendChild(cardLine);

  return {
    root, rail, railTitle, panel, rows, marker, railCount, railCountCap,
    conv, convCard, convFrom, convTo, convRate, badge,
    cardShot, cardWrap, specBand, cardLine,
  };
}

export function update(t, s) {
  const inRail = t >= T.railIn - 0.4 && t < T.railOut + 0.3;
  const inConv = t >= T.convIn - 0.4 && t < T.convOut + 0.3;
  const inCard = t >= T.cardIn - 0.3 && t < T.cardOut + 0.3;

  s.rail.style.display = inRail ? 'block' : 'none';
  s.conv.style.display = inConv ? 'block' : 'none';
  s.cardShot.style.display = inCard ? 'block' : 'none';

  // ── shot 5: the rail ────────────────────────────────────────────────────
  if (inRail) {
    const titleY = track([{ t: T.railIn - 0.5, to: 90 }, { t: T.railIn - 0.16, to: 0, cfg: 'heavy' }], t);
    s.railTitle.style.transform = `translateY(${titleY.toFixed(2)}px)`;
    s.railTitle.style.opacity = clamp(inv(t, T.railIn - 0.20, T.railIn - 0.02)).toFixed(3);

    const panelH = track([
      { t: T.railIn - 0.34, to: 0 },
      { t: T.railIn - 0.22, to: ROW_H * 8 + 32, cfg: 'heavy' },
    ], t);
    s.panel.style.height = `${Math.max(0, panelH).toFixed(1)}px`;

    s.rows.forEach((r, i) => {
      const at = T.railIn + i * 0.085;
      const x = track([{ t: at - 0.3, to: 220 }, { t: at, to: 0, cfg: 'default' }], t);
      const a = clamp(inv(t, at - 0.04, at + 0.16));
      r.row.style.transform = `translateX(${x.toFixed(2)}px)`;
      r.row.style.opacity = a.toFixed(3);
      // balances count up on their own spring, so the digits actually move
      const v = track([{ t: at - 0.1, to: 0 }, { t: at + 0.06, to: r.data.amt, cfg: { response: 0.42, bounce: 0 } }], t);
      r.amt.textContent = r.data.sym + money(Math.max(0, v), r.data.amt >= 100000 ? 0 : 2);
    });

    // the marker walks the rail, one row per beat
    const mk = track([
      { t: T.railIn + 0.75, to: 0 },
      { t: T.railIn + 1.05, to: 2, cfg: 'snappy' },
      { t: T.railIn + 1.45, to: 5, cfg: 'snappy' },
      { t: T.railIn + 1.85, to: 7, cfg: 'snappy' },
    ], t);
    s.marker.style.transform = `translateY(${(mk * ROW_H).toFixed(2)}px)`;
    s.marker.style.opacity = clamp(inv(t, T.railIn + 0.72, T.railIn + 0.86)).toFixed(3);

    const cnt = track([{ t: T.railIn + 0.2, to: 0 }, { t: T.railIn + 0.42, to: 8, cfg: 'heavy' }], t);
    s.railCount.textContent = String(Math.round(clamp(cnt, 0, 8)));
    const cs = track([{ t: T.railIn + 0.18, to: 0.6 }, { t: T.railIn + 0.42, to: 1, cfg: 'snappy' }], t);
    s.railCount.style.transform = `scale(${cs.toFixed(3)})`;
    s.railCount.style.opacity = clamp(inv(t, T.railIn + 0.20, T.railIn + 0.36)).toFixed(3);
    s.railCountCap.style.opacity = clamp(inv(t, T.railIn + 0.46, T.railIn + 0.66)).toFixed(3);

    // the whole rail drifts left as the camera leaves
    // the rail leaves the frame rather than dissolving out of it
    const exit = track([{ t: T.railOut - 0.46, to: 0 }, { t: T.railOut - 0.30, to: -2150, cfg: 'default' }], t);
    s.rail.style.transform = `translateX(${exit.toFixed(1)}px)`;
  }

  // ── shot 6: the conversion ──────────────────────────────────────────────
  if (inConv) {
    const cIn = track([{ t: T.convIn - 0.42, to: 150 }, { t: T.convIn - 0.22, to: 0, cfg: 'default' }], t);
    const cS = track([{ t: T.convIn - 0.42, to: 0.9 }, { t: T.convIn - 0.22, to: 1, cfg: 'default' }], t);
    s.convCard.style.transform = `translateY(${cIn.toFixed(2)}px) scale(${cS.toFixed(4)})`;
    s.convCard.style.opacity = clamp(inv(t, T.convIn - 0.40, T.convIn - 0.18)).toFixed(3);

    const from = track([{ t: T.convIn - 0.34, to: 0 }, { t: T.convIn - 0.22, to: 1500, cfg: { response: 0.42, bounce: 0 } }], t);
    s.convFrom.textContent = '$' + money(Math.max(0, from));

    // the receiving figure lands a beat later and counts much further
    const to = track([{ t: T.convIn + 0.34, to: 0 }, { t: T.convIn + 0.52, to: 2235000, cfg: { response: 0.42, bounce: 0 } }], t);
    const toLive = t >= T.convIn + 0.34;
    s.convTo.textContent = toLive ? '₦' + money(Math.max(0, to), 0) : '';
    s.convTo.style.opacity = clamp(inv(t, T.convIn + 0.34, T.convIn + 0.46)).toFixed(3);

    const rate = track([{ t: T.convIn + 0.6, to: 0 }, { t: T.convIn + 0.78, to: 1490, cfg: { response: 0.42, bounce: 0 } }], t);
    s.convRate.textContent = `Rate  $1 = ₦${money(Math.max(0, rate), 2)}   ·   Fee  $0.00`;
    s.convRate.style.opacity = clamp(inv(t, T.convIn + 0.62, T.convIn + 0.80)).toFixed(3);

    const bS = track([{ t: T.convIn + 1.04, to: 0 }, { t: T.convIn + 1.18, to: 1, cfg: 'snappy' }], t);
    s.badge.style.transform = `scale(${Math.max(0, bS).toFixed(4)})`;

    // the conversion card drops out of frame rather than dissolving
    const outY = track([{ t: T.convOut - 0.34, to: 0 }, { t: T.convOut - 0.22, to: 1500, cfg: 'default' }], t);
    s.conv.style.transform = `translateY(${outY.toFixed(1)}px)`;
  }

  // ── shot 7: the card ────────────────────────────────────────────────────
  if (inCard) {
    // a slow push into the card, settling rather than easing
    const sc = track([
      { t: T.cardIn - 0.26, to: 1.30 },
      { t: T.cardIn - 0.14, to: 1.10, cfg: 'heavy' },
      { t: T.cardOut - 0.6, to: 1.02, cfg: 'default' },
    ], t);
    const dx = drift(N, 11, t, 0.26) * 14;
    s.cardWrap.style.transform = `translateX(${dx.toFixed(2)}px) scale(${sc.toFixed(4)})`;
    s.cardWrap.style.opacity = clamp(inv(t, T.cardIn - 0.26, T.cardIn - 0.18)).toFixed(3);
    s.specBand.style.opacity = clamp(inv(t, T.cardIn + 0.10, T.cardIn + 0.16)).toFixed(3);

    // the specular band crosses once, on the beat
    const sp = track([{ t: T.cardIn + 0.12, to: -70 }, { t: T.cardIn + 0.40, to: 150, cfg: 'heavy' }], t);
    s.specBand.style.left = `${sp.toFixed(1)}%`;

    const lY = track([{ t: T.cardIn + 0.14, to: -90 }, { t: T.cardIn + 0.30, to: 0, cfg: 'heavy' }], t);
    s.cardLine.style.transform = `translateY(${lY.toFixed(2)}px)`;
    s.cardLine.style.opacity = clamp(inv(t, T.cardIn + 0.16, T.cardIn + 0.34)).toFixed(3);

    const out = 1 - clamp(inv(t, T.cardOut - 0.24, T.cardOut - 0.02));
    s.cardShot.style.opacity = out.toFixed(3);
  }
}
