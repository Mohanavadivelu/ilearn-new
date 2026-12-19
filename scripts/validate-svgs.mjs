import { ALL_ASSETS, getSharedDefs, renderAsset, renderStandaloneSvg } from '../dist/lib/index.js';

const errors = [];
const seenIds = new Set();

// Check shared <defs> IDs for uniqueness
const defs = getSharedDefs();
const defIds = [...defs.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const defIdSet = new Set();
for (const id of defIds) {
  if (defIdSet.has(id)) errors.push(`Duplicate <defs> id: "${id}"`);
  defIdSet.add(id);
}

for (const asset of ALL_ASSETS) {
  if (seenIds.has(asset.id)) {
    errors.push(`Duplicate asset id: "${asset.id}"`);
  }
  seenIds.add(asset.id);

  if (asset.bounds.width <= 0 || asset.bounds.height <= 0) {
    errors.push(`Invalid bounds for "${asset.id}": ${JSON.stringify(asset.bounds)}`);
  }

  for (const state of ['idle', 'active', 'error', 'muted']) {
    const frag = renderAsset(asset.id, { state });
    if (!frag.startsWith('<g ') || !frag.endsWith('</g>')) {
      errors.push(`Asset "${asset.id}" (${state}) did not render a wrapped <g> fragment`);
    }
    if (/\bNaN\b|\bundefined\b/.test(frag)) {
      errors.push(`Asset "${asset.id}" (${state}) contains NaN or undefined in SVG output`);
    }
    const inlineIds = [...frag.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    if (inlineIds.length > 0) {
      errors.push(
        `Asset "${asset.id}" defines hard-coded id(s) (${inlineIds.join(', ')}) which could collide in a shared stage`
      );
    }
  }

  const standalone = renderStandaloneSvg(asset.id);
  if (!standalone.startsWith('<svg ') || !standalone.endsWith('</svg>')) {
    errors.push(`Standalone SVG for "${asset.id}" is malformed`);
  }
}

if (errors.length > 0) {
  console.error('SVG validation failed:');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Validated ${ALL_ASSETS.length} SVG assets and ${defIdSet.size} shared <defs> IDs — all checks passed.`
);
