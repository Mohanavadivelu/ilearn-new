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
  };

  return `<g transform="translate(${round(cx)} ${round(cy)}) scale(${scale})">${icons[name]}</g>`;
}

export interface PillLabelOptions {
  text: string;
  icon?: AssetRenderOptions['icon'];
  cx?: number;
  cy?: number;
}

/**
 * Renders a crisp pill label badge (like "Alice", "cell tower", "internet & cloud").
 */
export function pillLabel(opts: PillLabelOptions): string {
  const { text, icon, cx = 0, cy = 0 } = opts;
  const charW = 6.7;
  const padX = 11;
  const iconSpace = icon ? 15 : 0;
  const width = Math.max(46, round(text.length * charW + padX * 2 + iconSpace));
  const height = 22;
  const x = round(cx - width / 2);
  const y = round(cy - height / 2);
  const textX = round(cx + (icon ? 7 : 0));

  return `<g class="iso-pill">
  <rect x="${x}" y="${round(y + 2.2)}" width="${width}" height="${height}" rx="11" fill="var(--iso-pill-shadow)" />
  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="11" fill="var(--iso-pill-bg)" stroke="var(--iso-ink)" stroke-width="1.65" />
  ${icon ? miniIcon(icon, x + 13, cy, 0.85) : ''}
  <text x="${textX}" y="${round(cy + 3.8)}" text-anchor="middle" font-size="10.5" font-weight="600">${escapeXml(text)}</text>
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
