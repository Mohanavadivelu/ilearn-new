import type { IsoPoint } from './types';

/** Standard 2:1 isometric tile dimensions (matches well-kept-secrets proportions) */
export const TILE_W = 28;
export const TILE_H = 14;

/**
 * Convert isometric grid coordinates (gx, gy, gz) to 2D SVG screen coordinates.
 * +gx goes down-right, +gy goes down-left, +gz goes straight up.
 */
export function iso(gx: number, gy: number, gz = 0): IsoPoint {
  return {
    x: round((gx - gy) * (TILE_W / 2)),
    y: round((gx + gy) * (TILE_H / 2) - gz),
  };
}

/**
 * Convert 2D screen coordinates back to isometric grid coordinates (assuming gz = 0).
 */
export function screenToIso(x: number, y: number): { gx: number; gy: number } {
  const halfW = TILE_W / 2;
  const halfH = TILE_H / 2;
  return {
    gx: round((x / halfW + y / halfH) / 2),
    gy: round((y / halfH - x / halfW) / 2),
  };
}

/** Depth key for painter's algorithm sorting (larger value renders in front) */
export function isoDepth(gx: number, gy: number): number {
  return gx + gy;
}

/** Format a list of points as an SVG polygon/polyline points string */
export function pts(points: IsoPoint[]): string {
  return points.map((p) => `${round(p.x)},${round(p.y)}`).join(' ');
}

/** Round to 2 decimal places for crisp, compact SVG attributes */
export function round(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Escape plain text for safe inclusion inside SVG `<text>` elements */
export function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
