import { escapeXml, round } from '../core/iso';
import {
  groundShadow,
  isoBox,
  isoBoxVertices,
  isoCylinder,
  isoPrism,
  isoRoundedBox,
  isoSlab,
  miniIcon,
  roundedPolygonPath,
  wrapEntity,
} from '../core/primitives';
import type { AssetDefinition, IsoPoint } from '../core/types';

export const cellTowerAsset: AssetDefinition = {
  id: 'cell-tower',
  name: 'Cell Tower',
  category: 'network',
  description: 'Isometric cellular radio mast with blinking red beacon and animated radio wave arcs.',
  tags: ['tower', 'cellular', '5g', 'lte', 'radio', 'antenna', 'wireless'],
  bounds: { x: -42, y: -116, width: 84, height: 138 },
  render(options = {}) {
    const waveColor = options.accent ?? 'var(--iso-teal)';
    const inner = `
      ${groundShadow(28, 14, 'md', 0, 6)}
      ${isoBox({ cx: 0, cy: 2, ux: 14, uy: 14, h: 6, top: 'var(--iso-slab-top)', left: 'var(--iso-slab-left)', right: 'var(--iso-slab-right)' })}
      <!-- Steel lattice legs -->
      <path d="M-11 -4 L-3 -88 M11 -4 L3 -88 M0 -10 L0 -88" fill="none" stroke="var(--iso-ink)" stroke-width="1.8" stroke-linecap="round" />
      <!-- Cross-bracing lattice -->
      <path d="M-10 -12 L9 -24 M10 -12 L-9 -24 M-8.5 -24 L7.5 -38 M8.5 -24 L-7.5 -38 M-7 -38 L6 -52 M7 -38 L-6 -52 M-5.5 -52 L4.5 -66 M5.5 -52 L-4.5 -66 M-4.2 -66 L3.4 -79 M4.2 -66 L-3.4 -79"
        fill="none" stroke="var(--iso-ink-soft)" stroke-width="1.25" stroke-linecap="round" />
      <!-- Horizontal struts -->
      <path d="M-9.5 -24 L9.5 -24 M-8 -38 L8 -38 M-6.5 -52 L6.5 -52 M-5 -66 L5 -66 M-3.8 -79 L3.8 -79"
        fill="none" stroke="var(--iso-ink)" stroke-width="1.2" />
      <!-- Sector antenna panels -->
      <rect x="-8.5" y="-96" width="4.4" height="12.5" rx="1.6" fill="var(--iso-metal-top)" class="iso-ink-thin" />
      <rect x="-2.2" y="-97.5" width="4.4" height="14" rx="1.6" fill="var(--iso-surface)" class="iso-ink-thin" />
      <rect x="4.1" y="-96" width="4.4" height="12.5" rx="1.6" fill="var(--iso-metal-left)" class="iso-ink-thin" />
      <!-- Blinking aviation beacon -->
      <line x1="0" y1="-97.5" x2="0" y2="-102" stroke="var(--iso-ink)" stroke-width="1.6" />
      <circle cx="0" cy="-104" r="3" fill="var(--iso-red)" stroke="var(--iso-ink)" stroke-width="1.3" class="iso-blink" />
      <!-- Animated radio signal wave arcs -->
      <g class="iso-radio-arc" style="animation-delay: 0s">
        <path d="M-13 -98 A11 14 0 0 0 -13 -82" fill="none" stroke="${waveColor}" stroke-width="1.9" stroke-linecap="round" />
        <path d="M13 -98 A11 14 0 0 1 13 -82" fill="none" stroke="${waveColor}" stroke-width="1.9" stroke-linecap="round" />
      </g>
      <g class="iso-radio-arc" style="animation-delay: 0.5s">
        <path d="M-18.5 -101.5 A16 19 0 0 0 -18.5 -78.5" fill="none" stroke="${waveColor}" stroke-width="1.75" stroke-linecap="round" />
        <path d="M18.5 -101.5 A16 19 0 0 1 18.5 -78.5" fill="none" stroke="${waveColor}" stroke-width="1.75" stroke-linecap="round" />
      </g>
      <g class="iso-radio-arc" style="animation-delay: 1s">
        <path d="M-24 -105 A21 24 0 0 0 -24 -75" fill="none" stroke="${waveColor}" stroke-width="1.6" stroke-linecap="round" />
        <path d="M24 -105 A21 24 0 0 1 24 -75" fill="none" stroke="${waveColor}" stroke-width="1.6" stroke-linecap="round" />
      </g>
    `;
    return wrapEntity('cell-tower', inner, options);
  },
};

export const carrierSlabAsset: AssetDefinition = {
  id: 'carrier-slab',
  name: 'Carrier / ISP Node',
  category: 'network',
  description: 'Rounded isometric slab with embedded network hub glyph and customizable title.',
  tags: ['carrier', 'isp', 'telco', 'gateway', 'hub', 'slab'],
  bounds: { x: -50, y: -44, width: 100, height: 78 },
  defaultOptions: { label: 'Carrier' },
  render(options = {}) {
    const title = options.label ?? 'Carrier';
    const inner = `
      ${groundShadow(38, 21, 'lg', 0, 8)}
      ${isoSlab({ cx: 0, cy: 2, rx: 43, ry: 25, h: 11 })}
      <g transform="translate(0, -19)">
        <rect x="-3.2" y="-7.2" width="6.4" height="4.6" rx="1" fill="none" stroke="var(--iso-ink)" stroke-width="1.45" />
        <path d="M0 -2.6 V1 M-7.5 1 H7.5 M-7.5 1 V3.2 M0 1 V3.2 M7.5 1 V3.2" fill="none" stroke="var(--iso-ink)" stroke-width="1.45" stroke-linecap="round" />
        <rect x="-10.2" y="3.2" width="5.2" height="4" rx="0.9" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" />
        <rect x="-2.6" y="3.2" width="5.2" height="4" rx="0.9" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" />
        <rect x="5" y="3.2" width="5.2" height="4" rx="0.9" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" />
      </g>
      <text x="0" y="-1.5" text-anchor="middle" font-size="10.2" font-weight="700">${escapeXml(title)}</text>
    `;
    return wrapEntity('carrier-slab', inner, options);
  },
};

export const wifiRouterAsset: AssetDefinition = {
  id: 'wifi-router',
  name: 'Wi-Fi Router',
  category: 'network',
  description: 'Isometric wireless router with dual antennas, blinking LEDs, and Wi-Fi wave arcs.',
  tags: ['router', 'wifi', 'lan', 'home', 'access-point', 'wireless'],
  bounds: { x: -38, y: -64, width: 76, height: 84 },
  render(options = {}) {
    const waveColor = options.accent ?? 'var(--iso-teal)';
    const v = isoBoxVertices(0, 2, 14, 12, 9);
    const ledAt = (t: number, color: string, delay: string) => {
      const x = round(v.W.x + (v.S.x - v.W.x) * t);
      const y = round(v.W.y + (v.S.y - v.W.y) * t - 4.5);
      return `<circle cx="${x}" cy="${y}" r="1.4" fill="${color}" class="iso-led" style="animation-delay:${delay}" />`;
    };
    const inner = `
      ${groundShadow(26, 13, 'md', 0, 5)}
      <!-- Dual rear antennas -->
      <line x1="-10" y1="-15" x2="-12" y2="-38" stroke="var(--iso-ink)" stroke-width="2.5" stroke-linecap="round" />
      <line x1="9" y1="-16" x2="11" y2="-40" stroke="var(--iso-ink)" stroke-width="2.5" stroke-linecap="round" />
      ${isoBox({ cx: 0, cy: 2, ux: 14, uy: 12, h: 9, top: 'var(--iso-dark-top)', left: 'var(--iso-dark-left)', right: 'var(--iso-dark-right)' })}
      ${ledAt(0.28, 'var(--iso-green)', '0s')}
      ${ledAt(0.5, 'var(--iso-green)', '0.45s')}
      ${ledAt(0.72, 'var(--iso-teal-light)', '0.9s')}
      <g transform="translate(-0.5, -40)">
        <path d="M-6 2 A8 8 0 0 1 6 2" fill="none" stroke="${waveColor}" stroke-width="1.8" stroke-linecap="round" class="iso-radio-arc" style="animation-delay:0s" />
        <path d="M-10.5 -2.5 A14 14 0 0 1 10.5 -2.5" fill="none" stroke="${waveColor}" stroke-width="1.7" stroke-linecap="round" class="iso-radio-arc" style="animation-delay:0.5s" />
        <path d="M-15 -7 A20 20 0 0 1 15 -7" fill="none" stroke="${waveColor}" stroke-width="1.5" stroke-linecap="round" class="iso-radio-arc" style="animation-delay:1s" />
      </g>
    `;
    return wrapEntity('wifi-router', inner, options);
  },
};

export const networkSwitchAsset: AssetDefinition = {
  id: 'network-switch',
  name: 'Network Switch',
  category: 'network',
  description: 'Isometric L2/L3 Ethernet switch with port bank, activity LEDs, and routing arrows.',
  tags: ['switch', 'ethernet', 'lan', 'routing', 'l2', 'l3', 'ports'],
  bounds: { x: -42, y: -38, width: 84, height: 64 },
  render(options = {}) {
    const v = isoBoxVertices(0, 2, 18, 12, 10);
    const ports = [0.22, 0.44, 0.66, 0.84]
      .map((t, idx) => {
        const x = round(v.W.x + (v.S.x - v.W.x) * t);
        const y = round(v.W.y + (v.S.y - v.W.y) * t - 3);
        const color = idx % 2 === 0 ? 'var(--iso-green)' : 'var(--iso-amber)';
        return `
          <polygon points="${x - 2},${y - 2} ${x + 2},${y} ${x + 2},${y + 3.2} ${x - 2},${y + 1.2}" fill="#1b2029" />
          <circle cx="${x}" cy="${round(y - 3.6)}" r="1.15" fill="${color}" class="iso-led" style="animation-delay:${(idx * 0.35).toFixed(2)}s" />
        `;
      })
      .join('');

    const inner = `
      ${groundShadow(30, 15, 'md', 0, 6)}
      ${isoBox({ cx: 0, cy: 2, ux: 18, uy: 12, h: 10, top: 'var(--iso-metal-top)', left: 'var(--iso-metal-left)', right: 'var(--iso-metal-right)' })}
      <!-- Top bidirectional switch arrows -->
      <g stroke="var(--iso-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M-11 -9 L3 -16 M-1 -16 L3 -16 L2 -12.5" />
        <path d="M11 -10 L-3 -3 M1 -3 L-3 -3 L-2 -6.5" />
      </g>
      ${ports}
    `;
    return wrapEntity('network-switch', inner, options);
  },
};

export const firewallAsset: AssetDefinition = {
  id: 'firewall',
  name: 'Firewall',
  category: 'network',
  description: 'Isometric brick security barrier with golden shield badge.',
  tags: ['firewall', 'security', 'waf', 'filter', 'acl', 'nat', 'gateway'],
  bounds: { x: -38, y: -56, width: 76, height: 78 },
  render(options = {}) {
    const ux = 6;
    const uy = 18;
    const h = 34;
    const v = isoBoxVertices(0, 2, ux, uy, h);

    // Exact brick mortar lines mapped onto the wide front-right face (S -> E)
    const rows = [0.25, 0.5, 0.75];
    const horiz = rows
      .map((f) => {
        const yS = round(v.St.y + h * f);
        const yE = round(v.Et.y + h * f);
        return `<line x1="${v.St.x}" y1="${yS}" x2="${v.Et.x}" y2="${yE}" />`;
      })
      .join('');

    const verts: string[] = [];
    for (let r = 0; r < 4; r++) {
      const fTop = r * 0.25;
      const fBot = (r + 1) * 0.25;
      const cols = r % 2 === 0 ? [0.33, 0.66] : [0.2, 0.5, 0.8];
      for (const t of cols) {
        const x = round(v.St.x + (v.Et.x - v.St.x) * t);
        const yTop = round(v.St.y + (v.Et.y - v.St.y) * t + h * fTop);
        const yBot = round(v.St.y + (v.Et.y - v.St.y) * t + h * fBot);
        verts.push(`<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" />`);
      }
    }

    const shieldX = round((v.St.x + v.Et.x) / 2);
    const shieldY = round((v.St.y + v.Et.y) / 2 + h * 0.5);

    const inner = `
      ${groundShadow(26, 13, 'md', 0, 5)}
      ${isoBox({ cx: 0, cy: 2, ux, uy, h, top: 'url(#iso-red-top)', left: 'var(--iso-red)', right: 'var(--iso-red-dark)' })}
      <g stroke="var(--iso-surface)" stroke-width="1.15" opacity="0.62">
        ${horiz}
        ${verts.join('')}
      </g>
      <g transform="translate(${shieldX}, ${shieldY})">
        <path d="M0 -10.5 L9 -6.8 V0.8 C9 6.4 4.5 9.8 0 11.6 C-4.5 9.8 -9 6.4 -9 0.8 V-6.8 Z"
          fill="url(#iso-amber-top)" class="iso-ink" />
        <path d="M-3.3 0.5 L-0.9 3 L3.8 -2.6" fill="none" stroke="var(--iso-ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </g>
    `;
    return wrapEntity('firewall', inner, options);
  },
};

export const dnsServerAsset: AssetDefinition = {
  id: 'dns-server',
  name: 'DNS Resolver',
  category: 'network',
  description: 'Isometric directory/DNS server tower with globe badge and lookup LEDs.',
  tags: ['dns', 'resolver', 'domain', 'nameserver', 'directory', 'internet'],
  bounds: { x: -36, y: -66, width: 72, height: 88 },
  render(options = {}) {
    const ux = 13;
    const uy = 13;
    const h = 40;
    const v = isoBoxVertices(0, 2, ux, uy, h);
    const topCenterY = round((v.Nt.y + v.St.y) / 2);
    const plateCx = round((v.Wt.x + v.St.x) / 2);
    const plateCy = round((v.Wt.y + v.St.y) / 2 + 17);
    const inner = `
      ${groundShadow(24, 12, 'md', 0, 6)}
      ${isoBox({ cx: 0, cy: 2, ux, uy, h, top: 'url(#iso-blue-top)', left: 'var(--iso-blue)', right: 'var(--iso-blue-dark)' })}
      <!-- White label plate on front-left face -->
      <polygon points="${round(v.Wt.x + 2.5)},${round(v.Wt.y + 11.5)} ${round(v.St.x - 2.5)},${round(v.St.y + 11.5)} ${round(v.St.x - 2.5)},${round(v.St.y + 22.5)} ${round(v.Wt.x + 2.5)},${round(v.Wt.y + 22.5)}"
        fill="var(--iso-surface)" stroke="var(--iso-ink)" stroke-width="1.1" />
      <g transform="translate(${plateCx} ${plateCy}) skewY(26.565)">
        <text x="0" y="2.8" text-anchor="middle" font-size="7.6" font-weight="800" fill="var(--iso-ink)">DNS</text>
      </g>
      <!-- Isometric globe glyph on top face -->
      <g transform="translate(0, ${topCenterY}) scale(1, 0.54)">
        <circle cx="0" cy="0" r="8.5" fill="none" stroke="var(--iso-ink)" stroke-width="1.8" />
        <ellipse cx="0" cy="0" rx="4" ry="8.5" fill="none" stroke="var(--iso-ink)" stroke-width="1.4" />
        <line x1="-8.5" y1="0" x2="8.5" y2="0" stroke="var(--iso-ink)" stroke-width="1.4" />
      </g>
      <!-- Status LEDs on front-right face -->
      <circle cx="${round((v.St.x + v.Et.x) * 0.4)}" cy="${round((v.S.y + v.E.y) * 0.4 - 6)}" r="1.5" fill="var(--iso-green)" class="iso-led" style="animation-delay:0s" />
      <circle cx="${round((v.St.x + v.Et.x) * 0.65)}" cy="${round((v.S.y + v.E.y) * 0.65 - 6)}" r="1.5" fill="var(--iso-amber-light)" class="iso-led" style="animation-delay:0.55s" />
    `;
    return wrapEntity('dns-server', inner, options);
  },
};

export const gpsSatelliteAsset: AssetDefinition = {
  id: 'gps-satellite',
  name: 'GPS Satellite',
  category: 'network',
  description: 'Floating golden isometric GPS satellite with dual blue solar wings, mast, and dish.',
  tags: ['gps', 'satellite', 'timing', 'space', 'signal', 'orbit', 'wireless'],
  bounds: { x: -58, y: -72, width: 116, height: 94 },
  render(options = {}) {
    const W = (dx: number, dy: number, dz: number): IsoPoint => ({
      x: round(14 * (dx + dy)),
      y: round(7 * (dx - dy) - dz),
    });

    const renderWing = (yStart: number, yEnd: number) => {
      const z = 46;
      const quad = [
        W(-0.55, yStart, z),
        W(-0.55, yEnd, z),
        W(0.55, yEnd, z),
        W(0.55, yStart, z),
      ];
      const crossLines = [0.25, 0.5, 0.75]
        .map((t) => {
          const yy = yStart + (yEnd - yStart) * t;
          const a = W(-0.55, yy, z);
          const b = W(0.55, yy, z);
          return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#9CC3F0" stroke-width="0.85" />`;
        })
        .join('');
      const midA = W(0, yStart, z);
      const midB = W(0, yEnd, z);
      return `
        <path d="${roundedPolygonPath(quad, 1.5)}" fill="#3B6FB6" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />
        ${crossLines}
        <line x1="${midA.x}" y1="${midA.y}" x2="${midB.x}" y2="${midB.y}" stroke="#9CC3F0" stroke-width="0.85" />
      `;
    };

    const inner = `
      ${groundShadow(34, 15, 'lg', 0, 4)}
      <g class="iso-float">
        ${renderWing(-3.3, -0.75)}
        ${isoRoundedBox({
          cx: 0,
          cy: -40,
          ux: 9.1,
          uy: 9.1,
          h: 14,
          top: '#F6D27A',
          right: options.accent ?? '#E2AE45',
          left: '#C8923A',
          strokeWidth: 1.45,
          r: 2,
          bevel: '#FFF7DF',
        })}
        ${renderWing(0.75, 3.3)}
        ${isoCylinder({
          cx: 0,
          cy: -54,
          rx: 3.6,
          ry: 1.8,
          h: 6,
          top: '#D5DCE3',
          side: '#A7B2BE',
          strokeWidth: 1.1,
        })}
        <ellipse cx="0" cy="-64" rx="7" ry="3" fill="#E9EEF3" stroke="var(--iso-ink)" stroke-width="1.25" />
      </g>
    `;
    return wrapEntity('gps-satellite', inner, options);
  },
};

export const serviceBlockAsset: AssetDefinition = {
  id: 'service-block',
  name: 'Service Block',
  category: 'network',
  description:
    'Themed rounded isometric service slab with top glyph and 1-2 line label (variants: blue, red, green, orange, purple, yellow, slab).',
  tags: ['service', 'server', 'chat', 'block', 'slab', 'relay', 'api', 'backend', 'e2ee'],
  bounds: { x: -64, y: -56, width: 128, height: 98 },
  defaultOptions: { variant: 'blue', label: 'Chat\nserver', icon: 'message' },
  render(options = {}) {
    const variant = (options.variant ?? 'blue') as
      | 'blue'
      | 'red'
      | 'green'
      | 'orange'
      | 'purple'
      | 'yellow'
      | 'slab';

    const themes: Record<typeof variant, { top: string; side: string }> = {
      blue: { top: '#d6e6f7', side: '#b2cbe9' },
      red: { top: '#fcdfd9', side: '#f3b7ae' },
      green: { top: '#d9eecc', side: '#badca8' },
      orange: { top: '#fdddb9', side: '#f6bd8b' },
      purple: { top: '#e7ddf5', side: '#ccb9ea' },
      yellow: { top: '#fbf0c8', side: '#edd998' },
      slab: { top: 'var(--iso-slab-top)', side: 'var(--iso-slab-right)' },
    };
    const palette = themes[variant] ?? themes.blue;
    const topFill = options.accent ?? palette.top;
    const lines = (options.label ?? 'Chat\nserver').split('\n').slice(0, 2);
    const iconName = options.icon ?? 'message';

    const inkStyle = variant === 'slab' ? '' : ' style="--iso-ink:#211e1b"';
    const textFillStyle = variant === 'slab' ? '' : ' style="fill:#211e1b"';
    const textMarkup =
      lines.length === 1
        ? `<text x="0" y="-4" text-anchor="middle" font-size="11.5" font-weight="800"${textFillStyle}>${escapeXml(lines[0])}</text>`
        : `<text x="0" y="-8" text-anchor="middle" font-size="11" font-weight="800"${textFillStyle}>${escapeXml(lines[0])}</text>
           <text x="0" y="4.5" text-anchor="middle" font-size="11" font-weight="800"${textFillStyle}>${escapeXml(lines[1])}</text>`;

    const inner = `
      ${groundShadow(52, 26, 'lg', 0, 12)}
      ${isoSlab({
        cx: 0,
        cy: 6,
        rx: 56,
        ry: 29,
        h: 20,
        top: topFill,
        side: palette.side,
        strokeWidth: 1.9,
      })}
      <!-- Subtle top specular sheen & front bevel -->
      <ellipse cx="0" cy="-19" rx="34" ry="13" fill="#FFFFFF" opacity="0.22" filter="url(#iso-blur-sm)" />
      <g${inkStyle}>
        ${miniIcon(iconName, 0, -25, 1.15)}
        ${textMarkup}
      </g>
    `;
    return wrapEntity('service-block', inner, options);
  },
};

export const loadBalancerAsset: AssetDefinition = {
  id: 'load-balancer',
  name: 'Load Balancer',
  category: 'network',
  description:
    'Pastel-orange isometric prism with 3-way routing glyph and bevel sheen (variants: active, standby, down, overloaded).',
  tags: ['load-balancer', 'lb', 'nginx', 'haproxy', 'proxy', 'routing', 'l4', 'l7', 'vip', 'scale'],
  bounds: { x: -64, y: -82, width: 128, height: 120 },
  defaultOptions: { variant: 'active', label: 'Load\nBalancer' },
  render(options = {}) {
    const variant = (options.variant ?? 'active') as 'active' | 'standby' | 'down' | 'overloaded';
    const isDead = variant === 'down';
    const isStandby = variant === 'standby';
    const isHot = variant === 'overloaded';

    const prism = isoPrism({
      x0: -2,
      x1: 2,
      y0: -2,
      y1: 2,
      h: 46,
      radius: 9,
      topFill: options.accent ?? 'url(#iso-pastel-orange-top)',
      sideFill: 'url(#iso-pastel-orange-side)',
      heat: isHot ? 1 : 0,
      dead: isDead ? 1 : 0,
      dim: isStandby ? 1 : 0,
    });

    const lines = (options.label ?? (isStandby ? 'Standby\nLB' : 'Load\nBalancer'))
      .split('\n')
      .slice(0, 2);
    const contentOpacity = isDead ? 0.5 : isStandby ? 0.65 : 1;
    const labelMarkup =
      lines.length === 1
        ? `<text x="0" y="-11.5" text-anchor="middle" font-size="13" font-weight="800" style="fill:#211e1b">${escapeXml(lines[0])}</text>`
        : `<text x="0" y="-19.5" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:#211e1b">${escapeXml(lines[0])}</text>
           <text x="0" y="-4" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:#211e1b">${escapeXml(lines[1])}</text>`;

    const glyph = isDead
      ? `<g stroke="#c0392b" stroke-width="3.2" stroke-linecap="round">
          <path d="M-9 -56 L9 -38 M9 -56 L-9 -38" />
        </g>`
      : `<g transform="translate(0 -47)" fill="none" stroke="#211e1b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="-8" cy="0" r="3" fill="#211e1b" />
          <path d="M-5 0 h4 M-1 0 C3 0 3 -8 8 -8 M-1 0 C3 0 3 8 8 8 M-1 0 h9" />
          <path d="M5.5 -10.5 l3 2.5 -3 2.5 M5.5 -2.5 l3 2.5 -3 2.5 M5.5 5.5 l3 2.5 -3 2.5" />
        </g>`;

    const inner = `
      ${prism.markup}
      <g opacity="${contentOpacity}">
        ${glyph}
        ${labelMarkup}
      </g>
    `;
    return wrapEntity('load-balancer', inner, options);
  },
};

export const networkAssets: AssetDefinition[] = [
  cellTowerAsset,
  carrierSlabAsset,
  serviceBlockAsset,
  loadBalancerAsset,
  wifiRouterAsset,
  networkSwitchAsset,
  firewallAsset,
  dnsServerAsset,
  gpsSatelliteAsset,
];
