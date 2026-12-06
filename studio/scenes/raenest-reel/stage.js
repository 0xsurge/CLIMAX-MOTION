/**
 * stage.js — tiny DOM builders and brand constants for the Raenest film.
 *
 * Everything here is layout only. No element carries a CSS transition and
 * nothing animates itself; each shot writes transforms from seek(t).
 */

export const C = {
  deep:   '#080615',
  indigo: '#340A7B',
  violet: '#4F3FD7',
  lilac:  '#A79FEB',
  lime:   '#E6FF00',
  paper:  '#F7F7FF',
  ink:    '#24201E',
  pb02:   '#EDECFB',
  pb03:   '#CAC5F3',
  grey:   '#7C7978',
};

export const A = 'projects/raenest-reel/assets';   // served from the repo root

/** el('div.foo#bar', {style}, children) */
export function el(spec, props = {}, kids = []) {
  const [tagAndId, ...classes] = String(spec).split('.');
  const [tag, id] = tagAndId.split('#');
  const n = document.createElement(tag || 'div');
  if (id) n.id = id;
  if (classes.length) n.className = classes.join(' ');
  for (const [k, v] of Object.entries(props)) {
    if (k === 'style') Object.assign(n.style, v);
    else if (k === 'text') n.textContent = v;
    else if (k === 'html') n.innerHTML = v;
    else n.setAttribute(k, v);
  }
  for (const c of [].concat(kids)) if (c) n.appendChild(c);
  return n;
}

/** Absolute box helper — every shot positions in 1920x1080 space. */
export function box(style = {}) {
  return el('div', { style: { position: 'absolute', ...style } });
}

export const px = (v) => `${v}px`;

/** Format a number with thousands separators and fixed decimals. */
export function money(v, decimals = 2) {
  const neg = v < 0;
  const [i, d] = Math.abs(v).toFixed(decimals).split('.');
  const s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + s + (d ? '.' + d : '');
}

/** Load an <img> and resolve once it has actually decoded. */
export function loadImage(src) {
  return new Promise((ok, bad) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => bad(new Error('image failed: ' + src));
    im.src = src;
  });
}

/** Drive one of the SVG blur filters declared in the scene shell. */
export function setBlur(id, x, y = x) {
  const n = document.getElementById(id);
  if (n) n.setAttribute('stdDeviation', `${Math.max(0, x).toFixed(3)} ${Math.max(0, y).toFixed(3)}`);
}

/**
 * A gradient-mesh bloom: the connective tissue of the film. Several large
 * soft radial blobs in brand colours, composited additively. Returns a node
 * plus a paint(t, k) that moves the blobs — pure in t.
 */
export function bloom(seedColors) {
  const wrap = box({ inset: '0', overflow: 'hidden', pointerEvents: 'none' });
  const blobs = seedColors.map((col, i) => {
    const b = box({
      width: '1400px', height: '1400px', left: '50%', top: '50%',
      marginLeft: '-700px', marginTop: '-700px',
      borderRadius: '50%',
      // The gradient is already soft, so no blur filter: a blur on a 1400px
      // layer gets re-rasterized on every frame once a parent transform
      // animates, and that alone was costing more than the whole 3D rig.
      background: `radial-gradient(circle at 50% 50%, ${col} 0%, ${col}00 72%)`,
      mixBlendMode: i === 0 ? 'normal' : 'screen',
    });
    wrap.appendChild(b);
    return b;
  });
  return { node: wrap, blobs };
}

/**
 * Fetch an SVG and return a live node, so its `currentColor` fills can be
 * driven from CSS. An <img> would seal the fill at black.
 */
export async function loadSVG(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('svg failed: ' + url);
  const doc = new DOMParser().parseFromString(await res.text(), 'image/svg+xml');
  const svg = doc.documentElement;
  svg.removeAttribute('class');
  return svg;
}

/**
 * A mask that reveals its contents from the bottom up. Entrances are a real
 * move behind a hard edge, never an opacity ramp.
 */
export function reveal(child, h) {
  const win = el('div', { style: { overflow: 'hidden', height: `${h}px`, position: 'relative' } });
  win.appendChild(child);
  return win;
}
