import {
  groundShadow,
  isoBox,
  isoBoxVertices,
  isoCylinder,
  wrapEntity,
} from '../core/primitives';
import { pts, round } from '../core/iso';
import type { AssetDefinition } from '../core/types';

export const serverRackAsset: AssetDefinition = {
  id: 'server-rack',
  name: 'Server Cluster',
  category: 'cloud',
  description: 'Triple dark-slate isometric server racks with vent slots and staggered green status LEDs.',
  tags: ['server', 'rack', 'cloud', 'datacenter', 'internet', 'compute', 'backend'],
  bounds: { x: -54, y: -66, width: 108, height: 96 },
  render(options = {}) {
    const rack = (cx: number, cy: number, delayOffset: number) => {
      const ux = 13;
      const uy = 8;
      const h = 42;
      const v = isoBoxVertices(cx, cy, ux, uy, h);
      // Front face (facing down-right) spans horizontally from S to E (dx = +16, dy = -8)
      const row = (fracFromTop: number, ledDelay: number, hasLed: boolean) => {
        const yS = round(v.St.y + h * fracFromTop);
        const yE = round(v.Et.y + h * fracFromTop);
        // Vent slot from t=0.14 to t=0.66 along S->E
        const x1 = round(v.St.x + (v.Et.x - v.St.x) * 0.14);
        const y1 = round(yS + (yE - yS) * 0.14);
        const x2 = round(v.St.x + (v.Et.x - v.St.x) * 0.62);
        const y2 = round(yS + (yE - yS) * 0.62);
        const lx = round(v.St.x + (v.Et.x - v.St.x) * 0.8);
        const ly = round(yS + (yE - yS) * 0.8);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#12161f" stroke-width="1.6" stroke-linecap="round" />` +
          (hasLed
            ? `<circle cx="${lx}" cy="${ly}" r="1.4" fill="var(--iso-green)" class="iso-led" style="animation-delay:${ledDelay.toFixed(2)}s" />`
            : '');
      };

      return `
        ${isoBox({ cx, cy, ux, uy, h, top: 'var(--iso-dark-top)', left: 'var(--iso-dark-left)', right: 'var(--iso-dark-right)' })}
        ${row(0.22, delayOffset, true)}
        ${row(0.4, delayOffset + 0.45, true)}
        ${row(0.58, delayOffset + 0.9, false)}
        ${row(0.76, delayOffset + 1.2, true)}
      `;
    };

    const inner = `
      ${groundShadow(44, 22, 'lg', 0, 10)}
      ${rack(19, -9.5, 0.25)}
      ${rack(0, 0, 0.68)}
      ${rack(-19, 9.5, 0)}
    `;
    return wrapEntity('server-rack', inner, options);
  },
};

export const cloudClusterAsset: AssetDefinition = {
  id: 'cloud-cluster',
  name: 'Cloud',
  category: 'cloud',
  description: 'Floating isometric cloud platform with soft hover animation.',
  tags: ['cloud', 'aws', 'gcp', 'internet', 'saas', 'cdn'],
  bounds: { x: -44, y: -56, width: 88, height: 74 },
  render(options = {}) {
    const inner = `
      ${groundShadow(30, 14, 'lg', 0, 6)}
      <g class="iso-float">
        <path d="M-24 -10 C-32 -10 -36 -18 -31 -24 C-29 -27 -25 -28 -22 -28 C-20 -38 -10 -44 1 -43 C10 -42 17 -36 19 -28 C27 -28 33 -22 33 -15 C33 -8 27 -4 19 -4 L-19 -4 C-22 -4 -24 -6 -24 -10 Z"
          fill="var(--iso-metal-left)" class="iso-ink" />
        <path d="M-23 -15 C-31 -15 -34 -22 -30 -28 C-28 -31 -24 -32 -21 -32 C-19 -41 -9 -47 1 -46 C10 -45 17 -39 19 -31 C27 -31 32 -26 32 -19 C32 -13 26 -9 19 -9 L-19 -9 C-21 -9 -23 -11 -23 -15 Z"
          fill="var(--iso-surface)" class="iso-ink" />
        <path d="M-12 -35 C-7 -40 2 -41 8 -38" fill="none" stroke="var(--iso-blue-light)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
      </g>
    `;
    return wrapEntity('cloud-cluster', inner, options);
  },
};

export const databaseAsset: AssetDefinition = {
  id: 'database',
  name: 'Database',
  category: 'cloud',
  description: 'Stacked isometric cylindrical storage tiers with status LEDs.',
  tags: ['database', 'db', 'sql', 'storage', 'postgres', 'redis', 'vault'],
  bounds: { x: -32, y: -62, width: 64, height: 82 },
  render(options = {}) {
    const inner = `
      ${groundShadow(24, 12, 'md', 0, 5)}
      ${isoCylinder({ cx: 0, cy: 2, rx: 21, ry: 10.5, h: 13, top: 'url(#iso-metal-top)', side: 'url(#iso-metal-side)' })}
      ${isoCylinder({ cx: 0, cy: -13, rx: 21, ry: 10.5, h: 13, top: 'url(#iso-metal-top)', side: 'url(#iso-metal-side)' })}
      ${isoCylinder({ cx: 0, cy: -28, rx: 21, ry: 10.5, h: 13, top: 'url(#iso-teal-top)', side: 'url(#iso-metal-side)' })}
      <circle cx="-11" cy="-3" r="1.5" fill="var(--iso-green)" class="iso-led" style="animation-delay:0s" />
      <circle cx="-11" cy="-18" r="1.5" fill="var(--iso-green)" class="iso-led" style="animation-delay:0.5s" />
      <circle cx="-11" cy="-33" r="1.5" fill="var(--iso-teal-light)" class="iso-led" style="animation-delay:1s" />
    `;
    return wrapEntity('database', inner, options);
  },
};

export const bankBuildingAsset: AssetDefinition = {
  id: 'bank-building',
  name: 'Bank / Institution',
  category: 'cloud',
  description: 'Classical isometric marble building with pediment medallion, columns, and stepped base.',
  tags: ['bank', 'institution', 'enterprise', 'vault', 'hq', 'authority'],
  bounds: { x: -50, y: -74, width: 100, height: 100 },
  render(options = {}) {
    // Exact geometry derived from isoBoxVertices so roof, pediment, and columns lock seamlessly
    const body = isoBoxVertices(0, -2, 18, 14, 24);
    const cornice = isoBoxVertices(0, -26, 20, 16, 4);

    // Ridge runs parallel to the long side (W->S / N->E), centered across the front-right pediment (S->E)
    const frontPeak = {
      x: round((cornice.St.x + cornice.Et.x) / 2),
      y: round((cornice.St.y + cornice.Et.y) / 2 - 18),
    };
    const backPeak = {
      x: round((cornice.Wt.x + cornice.Nt.x) / 2),
      y: round((cornice.Wt.y + cornice.Nt.y) / 2 - 18),
    };

    // Helper for columns evenly spaced along an isometric wall edge
    const columnsAlong = (
      aTop: { x: number; y: number },
      bTop: { x: number; y: number },
      aBot: { x: number; y: number },
      bBot: { x: number; y: number },
      count: number
    ) => {
      const lines: string[] = [];
      for (let i = 1; i <= count; i++) {
        const t = i / (count + 1);
        const x1 = round(aTop.x + (bTop.x - aTop.x) * t);
        const y1 = round(aTop.y + (bTop.y - aTop.y) * t);
        const x2 = round(aBot.x + (bBot.x - aBot.x) * t);
        const y2 = round(aBot.y + (bBot.y - aBot.y) * t);
        lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--iso-ink)" stroke-width="1.4" />`);
      }
      return lines.join('\n');
    };

    const medallionX = round((cornice.St.x + cornice.Et.x + frontPeak.x) / 3);
    const medallionY = round((cornice.St.y + cornice.Et.y + frontPeak.y) / 3);

    const inner = `
      ${groundShadow(42, 21, 'lg', 0, 8)}
      <!-- Stepped marble foundation -->
      ${isoBox({ cx: 0, cy: 4, ux: 21, uy: 17, h: 5, top: 'var(--iso-marble-top)', left: 'var(--iso-marble-left)', right: 'var(--iso-marble-right)' })}
      <!-- Main building body -->
      ${isoBox({ cx: 0, cy: -2, ux: 18, uy: 14, h: 24, top: 'var(--iso-marble-top)', left: 'var(--iso-marble-left)', right: 'var(--iso-marble-right)' })}
      <!-- Classical columns along both visible facades -->
      ${columnsAlong(body.Wt, body.St, body.W, body.S, 4)}
      ${columnsAlong(body.St, body.Et, body.S, body.E, 3)}
      <!-- Cornice ledge -->
      ${isoBox({ cx: 0, cy: -26, ux: 20, uy: 16, h: 4, top: 'var(--iso-marble-top)', left: 'var(--iso-marble-left)', right: 'var(--iso-marble-right)' })}
      <!-- Pitched roof left slope (facing down-left) & back-right ridge -->
      <polygon points="${pts([cornice.Wt, cornice.St, frontPeak, backPeak])}" fill="var(--iso-marble-left)" class="iso-ink" />
      <polygon points="${pts([backPeak, frontPeak, cornice.Et, cornice.Nt])}" fill="var(--iso-marble-top)" class="iso-ink" />
      <!-- Triangular front pediment (facing down-right) -->
      <polygon points="${pts([cornice.St, cornice.Et, frontPeak])}" fill="var(--iso-marble-right)" class="iso-ink" />
      <!-- Gold pediment emblem -->
      <circle cx="${medallionX}" cy="${medallionY}" r="2.7" fill="var(--iso-amber)" stroke="var(--iso-ink)" stroke-width="1.2" />
    `;
    return wrapEntity('bank-building', inner, options);
  },
};

export const cloudAssets: AssetDefinition[] = [
  serverRackAsset,
  cloudClusterAsset,
  databaseAsset,
  bankBuildingAsset,
];
