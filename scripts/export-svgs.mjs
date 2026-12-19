import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_ASSETS, renderStandaloneSvg } from '../dist/lib/index.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outDir = resolve(rootDir, 'dist/svgs');

const tokensCss = readFileSync(resolve(rootDir, 'src/styles/tokens.css'), 'utf8');
const animCss = readFileSync(resolve(rootDir, 'src/styles/animations.css'), 'utf8');
const inlineStyles = `\n${tokensCss}\n${animCss}\n`;

const manifest = [];

for (const asset of ALL_ASSETS) {
  const categoryDir = resolve(outDir, asset.category);
  mkdirSync(categoryDir, { recursive: true });

  const svg = renderStandaloneSvg(asset.id, {
    inlineStyles,
    padding: 8,
  });

  const filePath = resolve(categoryDir, `${asset.id}.svg`);
  writeFileSync(filePath, svg, 'utf8');

  manifest.push({
    id: asset.id,
    name: asset.name,
    category: asset.category,
    tags: asset.tags,
    bounds: asset.bounds,
    file: `${asset.category}/${asset.id}.svg`,
  });
}

writeFileSync(
  resolve(outDir, 'manifest.json'),
  JSON.stringify({ count: manifest.length, assets: manifest }, null, 2),
  'utf8'
);

console.log(`Exported ${manifest.length} standalone SVG files to dist/svgs/`);
