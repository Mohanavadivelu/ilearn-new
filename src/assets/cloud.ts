import {
  groundShadow,
  isoBox,
  isoBoxVertices,
  isoCylinder,
  isoPrism,
  isoRoundedBox,
  wrapEntity,
} from '../core/primitives';
import { escapeXml, pts, round } from '../core/iso';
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

export const powerPlantAsset: AssetDefinition = {
  id: 'power-plant',
  name: 'Power Plant',
  category: 'cloud',
  description:
    'Isometric power station with cooling tower, rising steam puffs, exhaust stack, and generator hall (variants: running, off).',
  tags: ['power', 'plant', 'energy', 'grid', 'utility', 'infrastructure', 'scada', 'ics'],
  bounds: { x: -58, y: -96, width: 126, height: 128 },
  defaultOptions: { variant: 'running' },
  render(options = {}) {
    const isOff = options.variant === 'off';
    const ox = -0.5;
    const oy = -0.8;
    const P = (dx: number, dy: number, dz: number) => ({
      x: round(14 * (dx + ox + dy + oy)),
      y: round(4 + 7 * (dx + ox - (dy + oy)) - dz),
    });

    const hallCenter = P(0.9, 2.25, 0);
    const hallFace = P(2.2, 0.9, 26);
    const stackBase = P(0.8, 3.0, 26);
    const tower = P(0, -0.6, 0);
    const r = tower.x;
    const i = tower.y;

    const winFill = isOff ? '#3A4250' : '#FFD66B';
    const windows = [7, 18, 29]
      .map(
        (wx) =>
          `<rect x="${wx}" y="8" width="6" height="8" rx="1" fill="${winFill}" stroke="var(--iso-ink)" stroke-width="0.95" />`
      )
      .join('');

    const steam = isOff
      ? ''
      : [0, 1, 2]
          .map(
            (k) =>
              `<circle class="iso-steam" style="animation-delay:${(k * 0.9).toFixed(1)}s" cx="${round(r - 4 + k * 5)}" cy="${round(i - 84)}" r="${9 + k * 2}" fill="#FFFFFF" stroke="#C9D2DC" stroke-width="1.2" />`
          )
          .join('');

    const inner = `
      ${groundShadow(54, 27, 'lg', 2, 10)}
      <!-- Stucco generator hall -->
      ${isoRoundedBox({
        cx: hallCenter.x,
        cy: hallCenter.y,
        ux: 18.2,
        uy: 18.9,
        h: 26,
        top: '#F4EEE5',
        right: '#E3D9CB',
        left: '#D2C6B5',
        strokeWidth: 1.55,
        r: 2,
      })}
      <g transform="matrix(1 -0.5 0 1 ${hallFace.x} ${hallFace.y})">
        ${windows}
      </g>
      <!-- Tall exhaust smokestack -->
      ${isoCylinder({
        cx: stackBase.x,
        cy: stackBase.y,
        rx: 8.9,
        ry: 4.45,
        h: 36,
        side: '#C9C2B6',
        top: '#8D857A',
        strokeWidth: 1.4,
      })}
      <!-- Hyperboloid cooling tower -->
      <path d="M ${round(r - 26)} ${i} C ${round(r - 15)} ${round(i - 34)} ${round(r - 15)} ${round(i - 52)} ${round(r - 19)} ${round(i - 74)} L ${round(r + 19)} ${round(i - 74)} C ${round(r + 15)} ${round(i - 52)} ${round(r + 15)} ${round(i - 34)} ${round(r + 26)} ${i} A 26 13 0 0 1 ${round(r - 26)} ${i} Z"
        fill="#DCD6CC" />
      <path d="M ${round(r + 5)} ${round(i - 74)} L ${round(r + 19)} ${round(i - 74)} C ${round(r + 15)} ${round(i - 52)} ${round(r + 15)} ${round(i - 34)} ${round(r + 26)} ${i} A 26 13 0 0 1 ${round(r + 8)} ${round(i + 12.5)} C ${round(r + 9)} ${round(i - 30)} ${round(r + 8)} ${round(i - 55)} ${round(r + 5)} ${round(i - 74)} Z"
        fill="#BEB7AB" opacity="0.75" />
      <path d="M ${round(r - 22)} ${round(i - 14)} Q ${r} ${round(i - 4)} ${round(r + 22)} ${round(i - 14)}"
        fill="none" stroke="#C9C2B6" stroke-width="2" />
      <path d="M ${round(r - 26)} ${i} C ${round(r - 15)} ${round(i - 34)} ${round(r - 15)} ${round(i - 52)} ${round(r - 19)} ${round(i - 74)} M ${round(r + 19)} ${round(i - 74)} C ${round(r + 15)} ${round(i - 52)} ${round(r + 15)} ${round(i - 34)} ${round(r + 26)} ${i} A 26 13 0 0 1 ${round(r - 26)} ${i}"
        fill="none" stroke="var(--iso-ink)" stroke-width="1.65" stroke-linejoin="round" />
      <ellipse cx="${r}" cy="${round(i - 74)}" rx="19" ry="7" fill="#6E675D" stroke="var(--iso-ink)" stroke-width="1.65" />
      <!-- Animated steam puffs -->
      ${steam}
    `;
    return wrapEntity('power-plant', inner, options);
  },
};

export const bitcoinMinerAsset: AssetDefinition = {
  id: 'bitcoin-miner',
  name: 'Bitcoin Miner',
  category: 'cloud',
  description:
    'Isometric ASIC cryptocurrency miner with pulsing thermal glow, dual spinning cooling fans, and LEDs (variants: running, off).',
  tags: ['bitcoin', 'miner', 'asic', 'crypto', 'blockchain', 'hash', 'compute', 'pow'],
  bounds: { x: -48, y: -52, width: 96, height: 82 },
  defaultOptions: { variant: 'running' },
  render(options = {}) {
    const isOff = options.variant === 'off';
    const v = isoBoxVertices(0, 2, 18.2, 25.2, 28);
    const spinCls = isOff ? '' : ' class="iso-spin"';
    const glow = isOff
      ? ''
      : `<ellipse class="iso-qglow" cx="0" cy="-10" rx="34" ry="18" fill="${options.accent ?? '#F2A93B'}" opacity="0.35" filter="url(#iso-soft-glow)" />`;

    const fan = (fx: number, fy: number) => `
      <g transform="translate(${fx} ${fy})">
        <circle r="9" fill="#1D222B" stroke="var(--iso-ink)" stroke-width="1.05" />
        <g${spinCls}>
          <path d="M0,0 L0,-7 A7,7 0 0 1 5,-5 Z M0,0 L6.5,2.5 A7,7 0 0 1 3,6.3 Z M0,0 L-6.5,3 A7,7 0 0 1 -6.2,-3.2 Z" fill="#8994A1" />
        </g>
        <circle r="2" fill="#A7B2BE" />
      </g>
    `;

    const inner = `
      ${groundShadow(40, 20, 'lg', 0, 8)}
      ${glow}
      ${isoRoundedBox({
        cx: 0,
        cy: 2,
        ux: 18.2,
        uy: 25.2,
        h: 28,
        top: '#3B4252',
        right: '#2E3440',
        left: '#252A33',
        strokeWidth: 1.65,
        r: 2,
      })}
      <!-- Dual cooling fans on front-right face -->
      <g transform="matrix(1 -0.5 0 1 ${v.St.x} ${v.St.y})">
        ${fan(15.12, 14)}
        ${fan(36.29, 14)}
      </g>
      <!-- Status LEDs on left face -->
      <g transform="matrix(1 0.5 0 1 ${v.Wt.x} ${v.Wt.y})">
        <circle class="${isOff ? '' : 'iso-led'}" cx="8" cy="7" r="1.6" fill="${isOff ? '#4A5262' : '#3FD07A'}" />
        <circle class="${isOff ? '' : 'iso-led'}" style="animation-delay:0.4s" cx="13" cy="7" r="1.6" fill="${isOff ? '#4A5262' : '#F2A93B'}" />
      </g>
    `;
    return wrapEntity('bitcoin-miner', inner, options);
  },
};

export const quantumComputerAsset: AssetDefinition = {
  id: 'quantum-computer',
  name: 'Quantum Computer',
  category: 'cloud',
  description:
    'Isometric dilution refrigerator chandelier with tiered gold cooling plates, coax lines, glowing QPU core, and glass cryostat (variants: active, idle).',
  tags: ['quantum', 'qpu', 'chandelier', 'qubit', 'shor', 'grover', 'post-quantum', 'cryostat'],
  bounds: { x: -52, y: -134, width: 104, height: 162 },
  defaultOptions: { variant: 'active' },
  render(options = {}) {
    const isIdle = options.variant === 'idle';
    const Vk = Math.SQRT2 * 14;
    const o = 2; // base ground Y
    const u = round(Vk * 2.6);
    const d = round(u / 2);
    const f = o - 6;
    const p = o - 140;
    const glowColor = options.accent ?? '#8B5CF6';

    const tiers: Array<[number, number, number]> = [
      [0.8, 34, 41],
      [1.15, 55, 63],
      [1.5, 78, 87],
      [1.9, 102, 111],
    ];
    const nextZ = [55, 78, 102, 124];
    const angles = [35, 62, 90, 118, 145];

    const tierMarkup = tiers
      .map(([rUnits, z0, z1], idx) => {
        const rx = round(Vk * rUnits);
        const ry = round(rx / 2);
        const rods = angles
          .map((deg, ai) => {
            const rad = (deg * Math.PI) / 180;
            const x = round(rx * 0.78 * Math.cos(rad));
            const yOff = round(ry * 0.78 * Math.sin(rad));
            const y1 = round(o - z1 + yOff);
            const y2 = round(o - nextZ[idx] + yOff);
            const isPost = ai === 0 || ai === 2 || ai === 4;
            return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${isPost ? '#B98322' : '#8E8A84'}" stroke-width="${isPost ? '2' : '1.2'}" stroke-linecap="round" />`;
          })
          .join('');
        return `
          ${isoCylinder({
            cx: 0,
            cy: round(o - z0),
            rx,
            ry,
            h: z1 - z0,
            side: '#E2AE45',
            top: '#F6D27A',
            strokeWidth: 1.4,
          })}
          ${rods}
        `;
      })
      .join('');

    const qpuGlow = isIdle
      ? ''
      : `<ellipse class="iso-qglow" cx="0" cy="${o - 26}" rx="20" ry="12" fill="${glowColor}" opacity="0.55" filter="url(#iso-soft-glow)" />`;

    const inner = `
      <g transform="scale(0.78)">
        ${groundShadow(60, 30, 'lg', 0, 8)}
        <!-- Dark base platform -->
        ${isoCylinder({
          cx: 0,
          cy: o,
          rx: round(Vk * 2.9),
          ry: round(Vk * 1.45),
          h: 6,
          side: '#3B4252',
          top: '#4C5568',
          strokeWidth: 1.4,
        })}
        <!-- Translucent glass cryostat back half -->
        <path d="M ${-u} ${p} V ${f} A ${u} ${d} 0 0 0 ${u} ${f} V ${p} A ${u} ${d} 0 0 0 ${-u} ${p} Z"
          fill="#C9D9F2" fill-opacity="0.16" />
        <path d="M ${-u} ${f} A ${u} ${d} 0 0 1 ${u} ${f}"
          fill="none" stroke="#7FA6D8" stroke-opacity="0.45" stroke-width="1" />
        <!-- Quantum core glow -->
        ${qpuGlow}
        <!-- QPU chip canister & qubit dot -->
        ${isoCylinder({
          cx: 0,
          cy: o - 20,
          rx: round(Vk * 0.4),
          ry: round(Vk * 0.2),
          h: 14,
          side: '#C8923A',
          top: '#F2C14E',
          strokeWidth: 1.4,
        })}
        <circle cx="0" cy="${o - 20}" r="3.6" fill="${isIdle ? '#6E675D' : '#C4B5FD'}" stroke="var(--iso-ink)" stroke-width="1" />
        <!-- 4 Tiered gold cooling plates & vertical coax rods -->
        ${tierMarkup}
        <!-- Top flange plate -->
        ${isoCylinder({
          cx: 0,
          cy: o - 124,
          rx: round(Vk * 2.2),
          ry: round(Vk * 1.1),
          h: 8,
          side: '#C8923A',
          top: '#F2C14E',
          strokeWidth: 1.4,
        })}
        <!-- Translucent glass cryostat front half & specular streaks -->
        <path d="M ${-u} ${p} A ${u} ${d} 0 0 0 ${u} ${p} V ${f} A ${u} ${d} 0 0 1 ${-u} ${f} Z"
          fill="#E6EEFA" fill-opacity="0.14" />
        <path d="M ${-u} ${p} V ${f} A ${u} ${d} 0 0 0 ${u} ${f} V ${p}"
          fill="none" stroke="#7FA6D8" stroke-opacity="0.7" stroke-width="1.35" />
        <line x1="${round(-0.72 * u)}" y1="${p + 16}" x2="${round(-0.72 * u)}" y2="${f - 4}" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="3.2" stroke-linecap="round" />
        <line x1="${round(-0.55 * u)}" y1="${p + 22}" x2="${round(-0.55 * u)}" y2="${f - 30}" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round" />
        <line x1="${round(0.8 * u)}" y1="${p + 20}" x2="${round(0.8 * u)}" y2="${f - 12}" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.6" stroke-linecap="round" />
        <!-- Glass top lid -->
        <ellipse cx="0" cy="${p}" rx="${u}" ry="${d}" fill="#E6EEFA" fill-opacity="0.16" stroke="#7FA6D8" stroke-opacity="0.8" stroke-width="1.5" />
        <path d="M ${round(-0.5 * u)} ${round(p - 0.45 * d)} Q ${round(-0.1 * u)} ${round(p - 0.8 * d)} ${round(0.35 * u)} ${round(p - 0.62 * d)}"
          fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round" />
      </g>
    `;
    return wrapEntity('quantum-computer', inner, options);
  },
};

export const archiveBoxAsset: AssetDefinition = {
  id: 'archive-box',
  name: 'Archive Box',
  category: 'cloud',
  description:
    'Isometric cardboard filing archive box with paper stack and front index label (variants: full, open).',
  tags: ['archive', 'box', 'storage', 'hndl', 'harvest', 'logs', 'backup', 'files', 'pq-tls'],
  bounds: { x: -50, y: -52, width: 100, height: 82 },
  defaultOptions: { variant: 'full' },
  render(options = {}) {
    const isFull = (options.variant ?? 'full') !== 'open';
    const paperTransform = isFull ? ' transform="translate(0 -15.4)"' : '';
    const inner = `
      ${groundShadow(44, 22, 'md', 0, 5)}
      <g transform="translate(-294 77)">
        <!-- Dark interior box cavity -->
        <path d="M253.79,-98.71 Q252,-99.6 253.79,-100.49 L295.01,-121.11 Q296.8,-122 298.59,-121.11 L334.21,-103.29 Q336,-102.4 334.21,-101.51 L292.99,-80.89 Q291.2,-80 289.41,-80.89 Z" fill="#8A6A44" />
        <!-- Paper stack (full sits flush at rim, open sits deep in cavity) -->
        <g${paperTransform}>
          <path d="M259.39,-83.31 Q257.6,-84.2 259.39,-85.09 L295.01,-102.91 Q296.8,-103.8 298.59,-102.91 L328.61,-87.89 Q330.4,-87 328.61,-86.11 L292.99,-68.29 Q291.2,-67.4 289.41,-68.29 Z" fill="#FFF8EC" stroke="#211e1b" stroke-width="1" />
          <path d="M266,-84.2 L296.8,-99.6" stroke="#D6CEC0" stroke-width="1.2" />
          <path d="M275.8,-79.3 L306.6,-94.7" stroke="#D6CEC0" stroke-width="1.2" />
          <path d="M285.6,-74.4 L316.4,-89.8" stroke="#D6CEC0" stroke-width="1.2" />
        </g>
        <!-- Cardboard outer walls -->
        <path d="M252,-97.6 Q252,-99.6 253.79,-98.71 L289.41,-80.89 Q291.2,-80 291.2,-78 L291.2,-58 Q291.2,-56 289.41,-56.89 L253.79,-74.71 Q252,-75.6 252,-77.6 Z" fill="#B8854C" />
        <path d="M291.2,-78 Q291.2,-80 292.99,-80.89 L334.21,-101.51 Q336,-102.4 336,-100.4 L336,-80.4 Q336,-78.4 334.21,-77.51 L292.99,-56.89 Q291.2,-56 291.2,-58 Z" fill="${options.accent ?? '#CF9F63'}" />
        <!-- Outer silhouette stroke -->
        <path d="M252,-97.6 Q252,-99.6 253.79,-100.49 L295.01,-121.11 Q296.8,-122 298.59,-121.11 L334.21,-103.29 Q336,-102.4 336,-100.4 L336,-80.4 Q336,-78.4 334.21,-77.51 L292.99,-56.89 Q291.2,-56 289.41,-56.89 L253.79,-74.71 Q252,-75.6 252,-77.6 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.55" stroke-linejoin="round" />
        <!-- Front index label plate -->
        <g transform="matrix(1 -0.5 0 1 291.2 -80)">
          <rect x="10" y="6" width="24.8" height="7" rx="1.5" fill="#FFF8EC" stroke="#211e1b" stroke-width="0.95" />
        </g>
      </g>
    `;
    return wrapEntity('archive-box', inner, options);
  },
};

export const appServerAsset: AssetDefinition = {
  id: 'app-server',
  name: 'App / API Server',
  category: 'cloud',
  description:
    'Chamfered pastel isometric server prism with 2U/file glyph and operational states (variants: healthy, overloaded, draining, dead, images).',
  tags: ['server', 'app', 'api', 'backend', 'node', 'instance', 'scale', 'load-balancing', 'images'],
  bounds: { x: -64, y: -82, width: 128, height: 120 },
  defaultOptions: { variant: 'healthy', label: 'Server A' },
  render(options = {}) {
    const variant = (options.variant ?? 'healthy') as
      | 'healthy'
      | 'overloaded'
      | 'draining'
      | 'dead'
      | 'images';
    const isImages = variant === 'images';
    const isDead = variant === 'dead';
    const isDraining = variant === 'draining';
    const isHot = variant === 'overloaded';

    const prism = isoPrism({
      x0: -2,
      x1: 2,
      y0: -2,
      y1: 2,
      h: 46,
      radius: 9,
      topFill:
        options.accent ?? (isImages ? 'url(#iso-pastel-yellow-top)' : 'url(#iso-pastel-blue-top)'),
      sideFill: isImages ? 'url(#iso-pastel-yellow-side)' : 'url(#iso-pastel-blue-side)',
      heat: isHot ? 1 : 0,
      dead: isDead ? 1 : 0,
      dim: isDraining ? 1 : 0,
    });

    const lines = (options.label ?? (isImages ? 'Images' : 'Server A')).split('\n').slice(0, 2);
    const contentOpacity = isDead ? 0.5 : isDraining ? 0.65 : 1;
    const labelMarkup =
      lines.length === 1
        ? `<text x="0" y="-11.5" text-anchor="middle" font-size="13" font-weight="800" style="fill:#211e1b">${escapeXml(lines[0])}</text>`
        : `<text x="0" y="-19.5" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:#211e1b">${escapeXml(lines[0])}</text>
           <text x="0" y="-4" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:#211e1b">${escapeXml(lines[1])}</text>`;

    const glyph = isDead
      ? `<g stroke="#c0392b" stroke-width="3.2" stroke-linecap="round">
          <path d="M-9 -56 L9 -38 M9 -56 L-9 -38" />
        </g>`
      : isImages
        ? `<g transform="translate(-12 -59)" fill="none" stroke="#211e1b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.7.7l3.6 3.6A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
          </g>`
        : `<g transform="translate(0 -47)" fill="none" stroke="#211e1b" stroke-width="1.9" stroke-linecap="round">
            <rect x="-11" y="-10" width="22" height="8.5" rx="2.2" />
            <rect x="-11" y="1.5" width="22" height="8.5" rx="2.2" />
            <path d="M-6.5 -5.75h.01M-6.5 5.75h.01" stroke-width="2.6" />
            <path d="M1 -5.75h5.5M1 5.75h5.5" />
          </g>`;

    const inner = `
      ${prism.markup}
      <g opacity="${contentOpacity}">
        ${glyph}
        ${labelMarkup}
      </g>
    `;
    return wrapEntity('app-server', inner, options);
  },
};

export const cloudAssets: AssetDefinition[] = [
  serverRackAsset,
  appServerAsset,
  cloudClusterAsset,
  databaseAsset,
  bankBuildingAsset,
  powerPlantAsset,
  bitcoinMinerAsset,
  quantumComputerAsset,
  archiveBoxAsset,
];
