import { escapeXml, pts, round } from './iso';
import type { AssetRenderOptions, IsoPoint } from './types';

export interface IsoBoxOptions {
  cx?: number;
  cy?: number;
  /** Half-extent along the down-right axis (in horizontal SVG px) */
  ux: number;
  /** Half-extent along the down-left axis (in horizontal SVG px) */
  uy: number;
  /** Vertical extrusion height (px) */
  h: number;
  top?: string;
  left?: string;
  right?: string;
  stroke?: string;
  strokeWidth?: number;
}

/**
 * Computes the 8 vertices of a 2:1 isometric box whose bottom center sits at (cx, cy).
 */
export function isoBoxVertices(
  cx: number,
  cy: number,
  ux: number,
  uy: number,
  h: number
) {
  const N: IsoPoint = { x: round(cx - ux + uy), y: round(cy - (ux + uy) / 2) };
  const E: IsoPoint = { x: round(cx + ux + uy), y: round(cy + (ux - uy) / 2) };
  const S: IsoPoint = { x: round(cx + ux - uy), y: round(cy + (ux + uy) / 2) };
  const W: IsoPoint = { x: round(cx - ux - uy), y: round(cy + (-ux + uy) / 2) };

  const Nt: IsoPoint = { x: N.x, y: round(N.y - h) };
  const Et: IsoPoint = { x: E.x, y: round(E.y - h) };
  const St: IsoPoint = { x: S.x, y: round(S.y - h) };
  const Wt: IsoPoint = { x: W.x, y: round(W.y - h) };

  return { N, E, S, W, Nt, Et, St, Wt };
}

/**
 * Renders a 3-face isometric box anchored at ground center (cx, cy).
 */
export function isoBox(opts: IsoBoxOptions): string {
  const {
    cx = 0,
    cy = 0,
    ux,
    uy,
    h,
    top = 'var(--iso-slab-top)',
    left = 'var(--iso-slab-left)',
    right = 'var(--iso-slab-right)',
    stroke = 'var(--iso-ink)',
    strokeWidth = 1.7,
  } = opts;

  const { E, S, W, Nt, Et, St, Wt } = isoBoxVertices(cx, cy, ux, uy, h);
  const strokeAttr = `stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`;

  return `<g class="iso-box">
  <polygon points="${pts([Wt, St, S, W])}" fill="${left}" ${strokeAttr} />
  <polygon points="${pts([St, Et, E, S])}" fill="${right}" ${strokeAttr} />
  <polygon points="${pts([Nt, Et, St, Wt])}" fill="${top}" ${strokeAttr} />
</g>`;
}

export interface IsoRoundedBoxOptions extends IsoBoxOptions {
  /** Corner rounding radius along outer silhouette (default: 2.4) */
  r?: number;
  /** Optional subtle specular corner highlight color at the front-top vertex St */
  bevel?: string;
}

/**
 * Renders a rounded isometric quad/polygon path with quadratic Bezier corners.
 */
export function roundedPolygonPath(points: IsoPoint[], radius = 2): string {
  const n = points.length;
  const segs: string[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i + n - 1) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];
    const len1 = Math.hypot(prev.x - curr.x, prev.y - curr.y) || 1;
    const len2 = Math.hypot(next.x - curr.x, next.y - curr.y) || 1;
    const r1 = Math.min(radius, len1 * 0.45);
    const r2 = Math.min(radius, len2 * 0.45);
    const ax = round(curr.x + ((prev.x - curr.x) / len1) * r1);
    const ay = round(curr.y + ((prev.y - curr.y) / len1) * r1);
    const bx = round(curr.x + ((next.x - curr.x) / len2) * r2);
    const by = round(curr.y + ((next.y - curr.y) / len2) * r2);
    segs.push(i === 0 ? `M ${ax} ${ay}` : `L ${ax} ${ay}`);
    segs.push(`Q ${curr.x} ${curr.y} ${bx} ${by}`);
  }
  segs.push('Z');
  return segs.join(' ');
}

/**
 * Renders a cel-shaded 3-face rounded isometric box with a single outer silhouette stroke
 * and seam-free De Casteljau split corners (no clipPath IDs required).
 */
export function isoRoundedBox(opts: IsoRoundedBoxOptions): string {
  const {
    cx = 0,
    cy = 0,
    ux,
    uy,
    h,
    top = 'var(--iso-slab-top)',
    left = 'var(--iso-slab-left)',
    right = 'var(--iso-slab-right)',
    stroke = 'var(--iso-ink)',
    strokeWidth = 1.6,
    r = 2.4,
    bevel,
  } = opts;

  const v = isoBoxVertices(cx, cy, ux, uy, h);
  const outerPts: IsoPoint[] = [v.Wt, v.Nt, v.Et, v.E, v.S, v.W];

  const corners = outerPts.map((curr, i) => {
    const prev = outerPts[(i + outerPts.length - 1) % outerPts.length];
    const next = outerPts[(i + 1) % outerPts.length];
    const len1 = Math.hypot(prev.x - curr.x, prev.y - curr.y) || 1;
    const len2 = Math.hypot(next.x - curr.x, next.y - curr.y) || 1;
    const r1 = Math.min(r, len1 * 0.45);
    const r2 = Math.min(r, len2 * 0.45);
    const a: IsoPoint = {
      x: round(curr.x + ((prev.x - curr.x) / len1) * r1),
      y: round(curr.y + ((prev.y - curr.y) / len1) * r1),
    };
    const b: IsoPoint = {
      x: round(curr.x + ((next.x - curr.x) / len2) * r2),
      y: round(curr.y + ((next.y - curr.y) / len2) * r2),
    };
    const c1: IsoPoint = { x: round((a.x + curr.x) / 2), y: round((a.y + curr.y) / 2) };
    const c2: IsoPoint = { x: round((curr.x + b.x) / 2), y: round((curr.y + b.y) / 2) };
    const m: IsoPoint = {
      x: round(0.25 * a.x + 0.5 * curr.x + 0.25 * b.x),
      y: round(0.25 * a.y + 0.5 * curr.y + 0.25 * b.y),
    };
    return { curr, a, b, c1, c2, m };
  });

  const [cWt, cNt, cEt, cE, cS, cW] = corners;
  const { St } = v;

  const topPath = `M ${St.x} ${St.y} L ${cWt.m.x} ${cWt.m.y} Q ${cWt.c2.x} ${cWt.c2.y} ${cWt.b.x} ${cWt.b.y} L ${cNt.a.x} ${cNt.a.y} Q ${cNt.curr.x} ${cNt.curr.y} ${cNt.b.x} ${cNt.b.y} L ${cEt.a.x} ${cEt.a.y} Q ${cEt.c1.x} ${cEt.c1.y} ${cEt.m.x} ${cEt.m.y} Z`;
  const rightPath = `M ${St.x} ${St.y} L ${cEt.m.x} ${cEt.m.y} Q ${cEt.c2.x} ${cEt.c2.y} ${cEt.b.x} ${cEt.b.y} L ${cE.a.x} ${cE.a.y} Q ${cE.curr.x} ${cE.curr.y} ${cE.b.x} ${cE.b.y} L ${cS.a.x} ${cS.a.y} Q ${cS.c1.x} ${cS.c1.y} ${cS.m.x} ${cS.m.y} Z`;
  const leftPath = `M ${St.x} ${St.y} L ${cS.m.x} ${cS.m.y} Q ${cS.c2.x} ${cS.c2.y} ${cS.b.x} ${cS.b.y} L ${cW.a.x} ${cW.a.y} Q ${cW.curr.x} ${cW.curr.y} ${cW.b.x} ${cW.b.y} L ${cWt.a.x} ${cWt.a.y} Q ${cWt.c1.x} ${cWt.c1.y} ${cWt.m.x} ${cWt.m.y} Z`;
  const outlinePath = `M ${cWt.b.x} ${cWt.b.y} L ${cNt.a.x} ${cNt.a.y} Q ${cNt.curr.x} ${cNt.curr.y} ${cNt.b.x} ${cNt.b.y} L ${cEt.a.x} ${cEt.a.y} Q ${cEt.curr.x} ${cEt.curr.y} ${cEt.b.x} ${cEt.b.y} L ${cE.a.x} ${cE.a.y} Q ${cE.curr.x} ${cE.curr.y} ${cE.b.x} ${cE.b.y} L ${cS.a.x} ${cS.a.y} Q ${cS.curr.x} ${cS.curr.y} ${cS.b.x} ${cS.b.y} L ${cW.a.x} ${cW.a.y} Q ${cW.curr.x} ${cW.curr.y} ${cW.b.x} ${cW.b.y} L ${cWt.a.x} ${cWt.a.y} Q ${cWt.curr.x} ${cWt.curr.y} ${cWt.b.x} ${cWt.b.y} Z`;

  const bevelMarkup = bevel
    ? `<path d="M ${round(St.x - 2.2)} ${round(St.y - 1.1)} Q ${St.x} ${round(St.y + 0.15)} ${round(St.x + 2.2)} ${round(St.y - 1.1)} Q ${round(St.x + 0.18)} ${round(St.y + 0.6)} ${St.x} ${round(St.y + 2.5)} Q ${round(St.x - 0.18)} ${round(St.y + 0.6)} ${round(St.x - 2.2)} ${round(St.y - 1.1)} Z" fill="${bevel}" opacity="0.7" />`
    : '';

  return `<g class="iso-rounded-box">
  <path d="${leftPath}" fill="${left}" />
  <path d="${rightPath}" fill="${right}" />
  <path d="${topPath}" fill="${top}" />
  ${bevelMarkup}
  <path d="${outlinePath}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
</g>`;
}

export interface IsoCylinderOptions {
  cx?: number;
  cy?: number;
  rx: number;
  ry?: number;
  h: number;
  top?: string;
  side?: string;
  stroke?: string;
  strokeWidth?: number;
}

/**
 * Renders a vertical isometric cylinder anchored at ground center (cx, cy).
 */
export function isoCylinder(opts: IsoCylinderOptions): string {
  const {
    cx = 0,
    cy = 0,
    rx,
    ry = round(rx * 0.5),
    h,
    top = 'url(#iso-teal-top)',
    side = 'url(#iso-teal-side)',
    stroke = 'var(--iso-ink)',
    strokeWidth = 1.7,
  } = opts;

  const xL = round(cx - rx);
  const xR = round(cx + rx);
  const yTop = round(cy - h);
  const strokeAttr = `stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`;

  return `<g class="iso-cylinder">
  <path d="M ${xL} ${yTop} L ${xL} ${cy} A ${rx} ${ry} 0 0 0 ${xR} ${cy} L ${xR} ${yTop} Z" fill="${side}" ${strokeAttr} />
  <ellipse cx="${cx}" cy="${yTop}" rx="${rx}" ry="${ry}" fill="${top}" ${strokeAttr} />
</g>`;
}

export interface IsoSlabOptions {
  cx?: number;
  cy?: number;
  /** Half-width of the rounded diamond */
  rx?: number;
  /** Half-height of the rounded diamond (defaults to rx * 0.56) */
  ry?: number;
  /** Slab extrusion thickness */
  h?: number;
  top?: string;
  side?: string;
  stroke?: string;
  strokeWidth?: number;
}

/**
 * Renders a rounded isometric pillow/slab (like the Carrier node).
 */
export function isoSlab(opts: IsoSlabOptions = {}): string {
  const {
    cx = 0,
    cy = 0,
    rx = 42,
    ry = 24,
    h = 11,
    top = 'url(#iso-slab-top)',
    side = 'url(#iso-slab-side)',
    stroke = 'var(--iso-ink)',
    strokeWidth = 1.8,
  } = opts;

  const r = 0.32;
  const lerp = (a: IsoPoint, b: IsoPoint, t: number): IsoPoint => ({
    x: round(a.x + (b.x - a.x) * t),
    y: round(a.y + (b.y - a.y) * t),
  });

  const makeCorners = (yOff: number) => {
    const y0 = round(cy + yOff);
    const n = { x: cx, y: round(y0 - ry) };
    const e = { x: round(cx + rx), y: y0 };
    const s = { x: cx, y: round(y0 + ry) };
    const w = { x: round(cx - rx), y: y0 };
    return {
      n,
      e,
      s,
      w,
      n1: lerp(w, n, 1 - r),
      n2: lerp(n, e, r),
      e1: lerp(n, e, 1 - r),
      e2: lerp(e, s, r),
      s1: lerp(e, s, 1 - r),
      s2: lerp(s, w, r),
      w1: lerp(s, w, 1 - r),
      w2: lerp(w, n, r),
    };
  };

  const t = makeCorners(-h);
  const b = makeCorners(0);

  // Exact De Casteljau half-curve split of the west/east quadratic corners:
  // At t=0.5 the curve reaches its true horizontal extrema (cx ± rx*(1 - r/2)) with vertical tangent.
  const xWest = round(cx - rx * (1 - r / 2));
  const xEast = round(cx + rx * (1 - r / 2));
  const yCtrlBot = round(cy + (ry * r) / 2);

  const sidePath = [
    `M ${xWest} ${round(cy - h)}`,
    `L ${xWest} ${cy}`,
    `Q ${xWest} ${yCtrlBot} ${b.w1.x} ${b.w1.y}`,
    `L ${b.s2.x} ${b.s2.y}`,
    `Q ${b.s.x} ${b.s.y} ${b.s1.x} ${b.s1.y}`,
    `L ${b.e2.x} ${b.e2.y}`,
    `Q ${xEast} ${yCtrlBot} ${xEast} ${cy}`,
    `L ${xEast} ${round(cy - h)}`,
    'Z',
  ].join(' ');

  const topPath = [
    `M ${t.n1.x} ${t.n1.y}`,
    `Q ${t.n.x} ${t.n.y} ${t.n2.x} ${t.n2.y}`,
    `L ${t.e1.x} ${t.e1.y}`,
    `Q ${t.e.x} ${t.e.y} ${t.e2.x} ${t.e2.y}`,
    `L ${t.s1.x} ${t.s1.y}`,
    `Q ${t.s.x} ${t.s.y} ${t.s2.x} ${t.s2.y}`,
    `L ${t.w1.x} ${t.w1.y}`,
    `Q ${t.w.x} ${t.w.y} ${t.w2.x} ${t.w2.y}`,
    'Z',
  ].join(' ');

  const strokeAttr = `stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`;
  return `<g class="iso-slab">
  <path d="${sidePath}" fill="${side}" ${strokeAttr} />
  <path d="${topPath}" fill="${top}" ${strokeAttr} />
</g>`;
}

export interface IsoPrismOptions {
  /** Grid extents relative to local center (0, 0), in 14x7 iso units */
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  /** Extrusion height in SVG px */
  h: number;
  /** Corner rounding radius (default: 9) */
  radius?: number;
  /** Top gradient or fill */
  topFill: string;
  /** Side gradient or fill */
  sideFill: string;
  stroke?: string;
  strokeWidth?: number;
  shadowOpacity?: number;
  /** Operational state overlays */
  heat?: number;
  dead?: number;
  dim?: number;
}

function roundedPolyVar(points: IsoPoint[], radii: number[]): string {
  const n = points.length;
  const segs: string[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i + n - 1) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];
    const r = radii[i] ?? 4;
    const len1 = Math.hypot(prev.x - curr.x, prev.y - curr.y) || 1;
    const len2 = Math.hypot(next.x - curr.x, next.y - curr.y) || 1;
    const r1 = Math.min(r, len1 * 0.48);
    const r2 = Math.min(r, len2 * 0.48);
    const ax = round(curr.x + ((prev.x - curr.x) / len1) * r1);
    const ay = round(curr.y + ((prev.y - curr.y) / len1) * r1);
    const bx = round(curr.x + ((next.x - curr.x) / len2) * r2);
    const by = round(curr.y + ((next.y - curr.y) / len2) * r2);
    segs.push(i === 0 ? `M ${ax} ${ay}` : `L ${ax} ${ay}`);
    segs.push(`Q ${curr.x} ${curr.y} ${bx} ${by}`);
  }
  segs.push('Z');
  return segs.join(' ');
}

function roundedOpenPolyline(points: IsoPoint[], radius = 8): string {
  if (points.length < 3) {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  }
  const segs: string[] = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const len1 = Math.hypot(prev.x - curr.x, prev.y - curr.y) || 1;
    const len2 = Math.hypot(next.x - curr.x, next.y - curr.y) || 1;
    const r = Math.min(radius, len1 * 0.48, len2 * 0.48);
    const ax = round(curr.x + ((prev.x - curr.x) / len1) * r);
    const ay = round(curr.y + ((prev.y - curr.y) / len1) * r);
    const bx = round(curr.x + ((next.x - curr.x) / len2) * r);
    const by = round(curr.y + ((next.y - curr.y) / len2) * r);
    segs.push(`L ${ax} ${ay} Q ${curr.x} ${curr.y} ${bx} ${by}`);
  }
  const last = points[points.length - 1];
  segs.push(`L ${last.x} ${last.y}`);
  return segs.join(' ');
}

/**
 * Renders the 7-layer chamfered rounded isometric prism (used by load-balancer,
 * app-server, and user-crowd slab) with specular sheen, front rim bevel, and heat/dead/dim overlays.
 */
export function isoPrism(opts: IsoPrismOptions): {
  markup: string;
  silPath: string;
  topCenter: IsoPoint;
  T: IsoPoint;
  Bd: IsoPoint;
} {
  const {
    x0,
    x1,
    y0,
    y1,
    h,
    radius = 9,
    topFill,
    sideFill,
    stroke = 'var(--iso-ink)',
    strokeWidth = 1.9,
    shadowOpacity = 0.24,
    heat = 0,
    dead = 0,
    dim = 0,
  } = opts;

  const J = (x: number, y: number, z: number): IsoPoint => ({
    x: round(14 * (x + y)),
    y: round(7 * (x - y) - z),
  });

  const T = J(x0, y1, h);
  const R = J(x1, y1, h);
  const B = J(x1, y0, h);
  const L = J(x0, y0, h);
  const Rd = J(x1, y1, 0);
  const Bd = J(x1, y0, 0);
  const Ld = J(x0, y0, 0);
  const topCenter = J((x0 + x1) / 2, (y0 + y1) / 2, h);

  const p = Math.max(1, Math.min(radius, h / 2 - 0.5));
  const silPath = roundedPolyVar([T, R, Rd, Bd, Ld, L], [radius + 1, p, p, radius + 3, p, p]);
  const topPath = roundedPolyVar([T, R, B, L], [radius + 1, p, 6, p]);
  const sheenPts = [T, R, B, L].map((pt) => ({
    x: pt.x,
    y: round(pt.y - 3 + (pt.y - topCenter.y) * -0.25),
  }));
  const sheenPath = roundedPolyVar(sheenPts, [radius + 1, p, 6, p]);
  const rightPath = roundedPolyVar([B, R, Rd, Bd], [6, p, p, radius + 3]);

  const lerp = (a: IsoPoint, b: IsoPoint, t: number): IsoPoint => ({
    x: round(a.x + (b.x - a.x) * t),
    y: round(a.y + (b.y - a.y) * t),
  });
  const distLB = Math.hypot(B.x - L.x, B.y - L.y) || 1;
  const distRB = Math.hypot(B.x - R.x, B.y - R.y) || 1;
  const bevelPath = roundedOpenPolyline(
    [
      lerp(L, B, Math.min(0.4, (0.75 * p) / distLB)),
      B,
      lerp(R, B, Math.min(0.4, (0.75 * p) / distRB)),
    ],
    8
  );

  const shadowDy = round(Math.min(9, 3 + h * 0.15));
  const heatBehind =
    heat > 0
      ? `<g class="iso-heat-pulse"><path d="${silPath}" fill="#f0552f" opacity="${round(heat * 0.7)}" filter="url(#iso-soft-glow)" /></g>`
      : '';
  const heatOver =
    heat > 0 ? `<path d="${silPath}" fill="#f0552f" opacity="${round(heat * 0.28)}" />` : '';
  const dimOver =
    dim > 0 ? `<path d="${silPath}" fill="#f4ebe0" opacity="${round(dim * 0.45)}" />` : '';
  const deadOver =
    dead > 0 ? `<path d="${silPath}" fill="#b9b2a8" opacity="${round(dead * 0.62)}" />` : '';

  const markup = `<g class="iso-prism">
    <path d="${silPath}" transform="translate(0 ${shadowDy})" fill="#6b5236" opacity="${shadowOpacity}" filter="url(#iso-blur-lg)" />
    ${heatBehind}
    <path d="${silPath}" fill="${sideFill}" />
    <path d="${rightPath}" fill="#3a2a14" opacity="0.06" />
    <path d="${topPath}" fill="${topFill}" />
    <path d="${sheenPath}" fill="#ffffff" opacity="0.22" filter="url(#iso-blur-sm)" />
    <path d="${bevelPath}" transform="translate(0 1.4)" fill="none" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.6" stroke-linecap="round" />
    <path d="${bevelPath}" transform="translate(0 3.4)" fill="none" stroke="#5a4123" stroke-opacity="0.07" stroke-width="2.4" stroke-linecap="round" />
    ${heatOver}
    ${dimOver}
    ${deadOver}
    <path d="${silPath}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
  </g>`;

  return { markup, silPath, topCenter, T, Bd };
}

/**
 * Soft blurred ground shadow anchored at (cx, cy).
 */
export function groundShadow(
  rx: number,
  ry = round(rx * 0.5),
  blur: 'sm' | 'md' | 'lg' = 'md',
  cx = 0,
  cy = 2
): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="var(--iso-shadow)" filter="url(#iso-blur-${blur})" />`;
}

/**
 * Crisp 12x12 mini vector icon centered around (0, 0), scaled to fit inside pills/bubbles.
 */
export function miniIcon(
  name: NonNullable<AssetRenderOptions['icon']>,
  cx = 0,
  cy = 0,
  scale = 1
): string {
  const icons: Record<NonNullable<AssetRenderOptions['icon']>, string> = {
    phone: `<rect x="-3.5" y="-5.5" width="7" height="11" rx="1.4" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" />
      <circle cx="0" cy="3.2" r="0.8" fill="var(--iso-ink)" />`,
    user: `<circle cx="0" cy="-2.4" r="2.5" fill="var(--iso-ink)" />
      <path d="M-4.5 5 C-4.5 1.6 4.5 1.6 4.5 5 Z" fill="var(--iso-ink)" />`,
    signal: `<rect x="-5" y="2" width="1.8" height="3.5" rx="0.5" fill="var(--iso-ink)" />
      <rect x="-2" y="0" width="1.8" height="5.5" rx="0.5" fill="var(--iso-ink)" />
      <rect x="1" y="-2.2" width="1.8" height="7.7" rx="0.5" fill="var(--iso-ink)" />
      <rect x="4" y="-4.5" width="1.8" height="10" rx="0.5" fill="var(--iso-ink)" />`,
    globe: `<circle cx="0" cy="0" r="5" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" />
      <ellipse cx="0" cy="0" rx="2.3" ry="5" fill="none" stroke="var(--iso-ink)" stroke-width="1.1" />
      <line x1="-5" y1="0" x2="5" y2="0" stroke="var(--iso-ink)" stroke-width="1.1" />`,
    bank: `<polygon points="0,-5.2 5.2,-2 -5.2,-2" fill="var(--iso-ink)" />
      <rect x="-4" y="-1" width="1.5" height="4.5" fill="var(--iso-ink)" />
      <rect x="-0.75" y="-1" width="1.5" height="4.5" fill="var(--iso-ink)" />
      <rect x="2.5" y="-1" width="1.5" height="4.5" fill="var(--iso-ink)" />
      <rect x="-5.2" y="3.8" width="10.4" height="1.5" rx="0.4" fill="var(--iso-ink)" />`,
    lock: `<path d="M-2.6 -1 V-3.2 A2.6 2.6 0 0 1 2.6 -3.2 V-1" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" />
      <rect x="-4.2" y="-1" width="8.4" height="6.2" rx="1.2" fill="var(--iso-ink)" />`,
    shield: `<path d="M0 -5.5 L4.6 -3.5 V0.4 C4.6 3.2 2.4 4.8 0 5.8 C-2.4 4.8 -4.6 3.2 -4.6 0.4 V-3.5 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" />`,
    bolt: `<polygon points="1,-5.8 -4,0.8 0,0.8 -1.2,5.8 4,-0.8 0,-0.8" fill="var(--iso-ink)" />`,
    check: `<path d="M-4.5 0.2 L-1.4 3.4 L4.8 -3.4" fill="none" stroke="var(--iso-green-dark)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    alert: `<polygon points="0,-5.2 5.2,4.4 -5.2,4.4" fill="none" stroke="var(--iso-red)" stroke-width="1.5" stroke-linejoin="round" />
      <line x1="0" y1="-1.8" x2="0" y2="1.2" stroke="var(--iso-red)" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="0" cy="2.9" r="0.7" fill="var(--iso-red)" />`,
    card: `<rect x="-5.2" y="-3.8" width="10.4" height="7.6" rx="1.4" fill="none" stroke="var(--iso-ink)" stroke-width="1.45" />
      <line x1="-5.2" y1="-1" x2="5.2" y2="-1" stroke="var(--iso-ink)" stroke-width="1.4" />`,
    zap: `<polygon points="1,-5.8 -4.2,0.8 0,0.8 -1,5.8 4.2,-0.8 0,-0.8" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />`,
    atom: `<ellipse cx="0" cy="0" rx="5.2" ry="2.2" transform="rotate(30)" fill="none" stroke="var(--iso-ink)" stroke-width="1.25" />
      <ellipse cx="0" cy="0" rx="5.2" ry="2.2" transform="rotate(-30)" fill="none" stroke="var(--iso-ink)" stroke-width="1.25" />
      <circle cx="0" cy="0" r="1.25" fill="var(--iso-ink)" />`,
    bot: `<line x1="0" y1="-5.5" x2="0" y2="-3.4" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linecap="round" />
      <rect x="-4.8" y="-3.2" width="9.6" height="7.4" rx="2.2" fill="none" stroke="var(--iso-ink)" stroke-width="1.4" />
      <circle cx="-1.9" cy="0.4" r="0.9" fill="var(--iso-ink)" />
      <circle cx="1.9" cy="0.4" r="0.9" fill="var(--iso-ink)" />`,
    bitcoin: `<path d="M-2.2 -5 V5 M0.4 -5 V5 M-3.2 -3.4 H1 C2.6 -3.4 2.6 -0.2 1 -0.2 H-2.2 M-2.2 -0.2 H1.4 C3.1 -0.2 3.1 3.4 1.4 3.4 H-3.2" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />`,
    message: `<path d="M-4.8 -3.6 H4.8 A1.2 1.2 0 0 1 6 -2.4 V2.2 A1.2 1.2 0 0 1 4.8 3.4 H-1.4 L-4.8 5.6 V3.4 H-4.8 A1.2 1.2 0 0 1 -6 2.2 V-2.4 A1.2 1.2 0 0 1 -4.8 -3.6 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />`,
    skull: `<path d="M-3.8 -0.8 A3.8 3.8 0 1 1 3.8 -0.8 Q3.8 1.5 2.4 2.2 V4.2 H-2.4 V2.2 Q-3.8 1.5 -3.8 -0.8 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />
      <circle cx="-1.5" cy="-0.8" r="0.85" fill="var(--iso-ink)" />
      <circle cx="1.5" cy="-0.8" r="0.85" fill="var(--iso-ink)" />`,
    headphones: `<path d="M-4.6 1 V-0.5 A4.6 4.6 0 0 1 4.6 -0.5 V1" fill="none" stroke="var(--iso-ink)" stroke-width="1.4" stroke-linecap="round" />
      <rect x="-5.5" y="0.5" width="2.4" height="4.2" rx="1" fill="var(--iso-ink)" />
      <rect x="3.1" y="0.5" width="2.4" height="4.2" rx="1" fill="var(--iso-ink)" />`,
    inbox: `<path d="M-4.6 -3.8 H4.6 L5.6 0.6 V4 H-5.6 V0.6 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />
      <path d="M-5.4 0.6 H-2.2 L-1.2 2.2 H1.2 L2.2 0.6 H5.4" fill="none" stroke="var(--iso-ink)" stroke-width="1.25" stroke-linejoin="round" />`,
    users: `<circle cx="-1.8" cy="-2.2" r="2.1" fill="none" stroke="var(--iso-ink)" stroke-width="1.3" />
      <path d="M-5.4 4.8 C-5.4 1.8 1.8 1.8 1.8 4.8" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linecap="round" />
      <path d="M2.2 -3.8 A2 2 0 0 1 2.2 -0.4 M3.4 4.8 C3.4 2.4 5.4 1.8 5.4 4.8" fill="none" stroke="var(--iso-ink)" stroke-width="1.25" stroke-linecap="round" />`,
    gauge: `<path d="M-4.8 3.6 A5.2 5.2 0 1 1 4.8 3.6" fill="none" stroke="var(--iso-ink)" stroke-width="1.4" stroke-linecap="round" />
      <path d="M0 1.4 L2.6 -1.6" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" stroke-linecap="round" />`,
    split: `<path d="M0 5 V-0.5 L-4 -4.5 M0 -0.5 L4 -4.5 M-4.2 -1.8 V-4.5 H-1.5 M1.5 -4.5 H4.2 V-1.8" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />`,
    replay: `<path d="M-4.4 0 A4.4 4.4 0 1 0 -2.6 -4 L-4.6 -2.2 M-4.6 -4.8 V-2.2 H-2" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />`,
    hourglass: `<path d="M-3.6 -4.8 H3.6 M-3.6 4.8 H3.6 M-3 -4.8 V-2.6 L0 0 L-3 2.6 V4.8 M3 -4.8 V-2.6 L0 0 L3 2.6 V4.8" fill="none" stroke="var(--iso-ink)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />`,
  };

  return `<g transform="translate(${round(cx)} ${round(cy)}) scale(${scale})">${icons[name]}</g>`;
}

export type PillTone = 'paper' | 'green' | 'amber' | 'red' | 'violet' | 'gray';

export interface PillLabelOptions {
  text: string;
  icon?: AssetRenderOptions['icon'];
  tone?: PillTone;
  cx?: number;
  cy?: number;
}

/**
 * Renders a crisp pill label badge (like "Alice", "cell tower", "X25519MLKEM768").
 */
export function pillLabel(opts: PillLabelOptions): string {
  const { text, icon, tone = 'paper', cx = 0, cy = 0 } = opts;
  const charW = 6.7;
  const padX = 11;
  const iconSpace = icon ? 15 : 0;
  const width = Math.max(46, round(text.length * charW + padX * 2 + iconSpace));
  const height = 22;
  const x = round(cx - width / 2);
  const y = round(cy - height / 2);
  const textX = round(cx + (icon ? 7 : 0));

  const tones: Record<PillTone, { bg: string; fg?: string }> = {
    paper: { bg: 'var(--iso-pill-bg)' },
    green: { bg: '#dcefd2', fg: '#24521c' },
    amber: { bg: '#fbe5bd', fg: '#6d4a0c' },
    red: { bg: '#f8d5cf', fg: '#8f2a22' },
    violet: { bg: '#e7ddf5', fg: '#47306f' },
    gray: { bg: '#ebe5dc', fg: '#5f5850' },
  };
  const palette = tones[tone] ?? tones.paper;
  const innerStyle = palette.fg ? ` style="--iso-ink:${palette.fg}"` : '';
  const textStyle = palette.fg ? ` style="fill:${palette.fg}"` : '';

  return `<g class="iso-pill">
  <rect x="${x}" y="${round(y + 2.2)}" width="${width}" height="${height}" rx="11" fill="var(--iso-pill-shadow)" />
  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="11" fill="${palette.bg}" stroke="var(--iso-ink)" stroke-width="1.65" />
  <g${innerStyle}>
    ${icon ? miniIcon(icon, x + 13, cy, 0.85) : ''}
    <text x="${textX}" y="${round(cy + 3.8)}" text-anchor="middle" font-size="10.5" font-weight="600"${textStyle}>${escapeXml(text)}</text>
  </g>
</g>`;
}

/**
 * Renders a speech/thought callout bubble (like "balance?").
 */
export function speechBubble(opts: PillLabelOptions): string {
  const { text, icon, cx = 0, cy = 0 } = opts;
  const charW = 6.7;
  const padX = 12;
  const iconSpace = icon ? 15 : 0;
  const width = Math.max(54, round(text.length * charW + padX * 2 + iconSpace));
  const height = 24;
  const x = round(cx - width / 2);
  const y = round(cy - height / 2);
  const textX = round(cx + (icon ? 7 : 0));

  return `<g class="iso-callout">
  <rect x="${x}" y="${round(y + 2)}" width="${width}" height="${height}" rx="12" fill="var(--iso-pill-shadow)" />
  <path d="M ${round(cx - 5)} ${round(y + height - 1)} L ${cx} ${round(y + height + 5.5)} L ${round(cx + 5)} ${round(y + height - 1)} Z" fill="var(--iso-pill-bg)" stroke="var(--iso-ink)" stroke-width="1.6" stroke-linejoin="round" />
  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="var(--iso-pill-bg)" stroke="var(--iso-ink)" stroke-width="1.65" />
  <path d="M ${round(cx - 4.2)} ${round(y + height - 1.5)} L ${cx} ${round(y + height + 4)} L ${round(cx + 4.2)} ${round(y + height - 1.5)} Z" fill="var(--iso-pill-bg)" />
  ${icon ? miniIcon(icon, x + 14, cy, 0.85) : ''}
  <text x="${textX}" y="${round(cy + 3.8)}" text-anchor="middle" font-size="10.5" font-weight="600">${escapeXml(text)}</text>
</g>`;
}

/**
 * Wraps an asset's inner SVG markup with standard entity state classes and transforms.
 */
export function wrapEntity(
  assetId: string,
  inner: string,
  options: AssetRenderOptions = {}
): string {
  const state = options.state ?? 'idle';
  const animated = options.animated ?? true;
  const scale = options.scale ?? 1;
  const classes = [
    'iso-ent',
    `iso-ent--${state}`,
    animated ? '' : 'iso-ent--static',
    options.className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const transformAttr = scale !== 1 ? ` transform="scale(${scale})"` : '';
  const styleAttr = animated ? '' : ' style="animation:none"';

  return `<g class="${classes}" data-asset="${assetId}"${transformAttr}${styleAttr}>${inner}</g>`;
}
