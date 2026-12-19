import { actorAssets } from './actors';
import { annotationAssets } from './annotations';
import { cloudAssets } from './cloud';
import { networkAssets } from './network';
import { packetAssets } from './packets';
import { getSharedDefs } from '../core/defs';
import type { AssetCategory, AssetDefinition, AssetRenderOptions } from '../core/types';

export const ALL_ASSETS: AssetDefinition[] = [
  ...actorAssets,
  ...networkAssets,
  ...cloudAssets,
  ...packetAssets,
  ...annotationAssets,
];

export const ASSET_REGISTRY = new Map<string, AssetDefinition>(
  ALL_ASSETS.map((asset) => [asset.id, asset])
);

export function getAsset(id: string): AssetDefinition | undefined {
  return ASSET_REGISTRY.get(id);
}

export function listAssets(category?: AssetCategory): AssetDefinition[] {
  if (!category) return ALL_ASSETS;
  return ALL_ASSETS.filter((a) => a.category === category);
}

/**
 * Renders an asset as an SVG `<g>` fragment ready to drop inside a shared `<svg class="iso-stage">`.
 */
export function renderAsset(id: string, options?: AssetRenderOptions): string {
  const def = ASSET_REGISTRY.get(id);
  if (!def) {
    throw new Error(`Unknown SVG library asset: "${id}"`);
  }
  return def.render({ ...def.defaultOptions, ...options });
}

/**
 * Wraps a single asset in a complete standalone `<svg>` document (with viewBox & shared `<defs>`),
 * suitable for thumbnails, drag-and-drop exports, or direct `<img>` / Markdown embedding.
 */
export function renderStandaloneSvg(
  id: string,
  options?: AssetRenderOptions & {
    padding?: number;
    inlineStyles?: string;
    showGrid?: boolean;
    showAnchor?: boolean;
  }
): string {
  const def = ASSET_REGISTRY.get(id);
  if (!def) {
    throw new Error(`Unknown SVG library asset: "${id}"`);
  }

  const pad = options?.padding ?? 6;
  const { x, y, width, height } = def.bounds;
  const vb = `${x - pad} ${y - pad} ${width + pad * 2} ${height + pad * 2}`;
  const content = def.render({ ...def.defaultOptions, ...options });

  const styleBlock = options?.inlineStyles
    ? `<style>${options.inlineStyles}</style>`
    : '';
  const gridRect = options?.showGrid
    ? `<rect x="-500" y="-500" width="1000" height="1000" fill="url(#iso-grid)" />`
    : '';
  const anchorMarker = options?.showAnchor
    ? `<g class="iso-anchor-guide" opacity="0.85">
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#e11d48" stroke-width="1" stroke-dasharray="2 2" />
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#e11d48" stroke-width="1" stroke-dasharray="2 2" />
        <circle cx="0" cy="0" r="2.2" fill="#e11d48" />
        <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="none" stroke="#3b82f6" stroke-width="0.9" stroke-dasharray="3 2" />
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" class="iso-stage" viewBox="${vb}" role="img" aria-label="${def.name}">
  ${styleBlock}
  ${getSharedDefs()}
  ${gridRect}
  ${content}
  ${anchorMarker}
</svg>`;
}

export * from './actors';
export * from './network';
export * from './cloud';
export * from './packets';
export * from './annotations';
