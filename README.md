# networkin / svg-lib

A reusable, zero-dependency **isometric inline-SVG component library** and lightweight diagram stage engine built for networking, security, and cloud architecture visualizations.

## Quick Start

```bash
# Launch the interactive component catalog & animated stage demo
npm run dev

# Type-check, build the ES library, and validate all 22 SVG assets
npm run typecheck
npm run validate

# Export all assets as self-contained standalone .svg files into dist/svgs/
npm run export:svgs
```

## Using Assets in Later Stages

### 1. Compose an Animated Interactive Diagram (`IsoStage`)

```ts
import 'networkin-svg-lib/styles/tokens.css';
import 'networkin-svg-lib/styles/animations.css';
import { ASSET_REGISTRY, IsoStage } from 'networkin-svg-lib';

const stage = new IsoStage(document.querySelector('#diagram')!, ASSET_REGISTRY);
stage.render({
  entities: [
    { id: 'alice', assetId: 'person', grid: [-6, 0], pill: { text: 'Alice', icon: 'user' } },
    { id: 'tower', assetId: 'cell-tower', grid: [-2, 0], pill: { text: 'Cell Tower', icon: 'signal' } },
    { id: 'bank', assetId: 'bank-building', grid: [3, 0], pill: { text: "Alice's Bank", icon: 'bank' } },
  ],
  links: [
    { id: 'hop1', from: 'alice', to: 'tower' },
    { id: 'hop2', from: 'tower', to: 'bank' },
  ],
  flows: [
    { route: ['hop1', 'hop2'], packetAsset: 'envelope-encrypted', bounce: true },
  ],
});
```

### 2. Render Individual SVG Fragments or Standalone SVGs

```ts
import { getSharedDefs, renderAsset, renderStandaloneSvg } from 'networkin-svg-lib';

// Drop a `<g>` fragment inside your own shared `<svg class="iso-stage">`
const groupMarkup = renderAsset('cell-tower', { state: 'active', accent: '#1d9a86' });

// Or generate a standalone `<svg viewBox="...">` string
const standaloneSvg = renderStandaloneSvg('server-rack', { padding: 8 });
```

### 3. Standalone `.svg` Files
Run `npm run export:svgs` to generate self-contained `.svg` files (with inlined theme tokens and CSS `@keyframes` animations) under `dist/svgs/<category>/<id>.svg` plus `dist/svgs/manifest.json`.
