import {
  groundShadow,
  isoBox,
  isoBoxVertices,
  isoCylinder,
  isoRoundedBox,
  wrapEntity,
} from '../core/primitives';
import { escapeXml, pts, round } from '../core/iso';
import type { AssetDefinition } from '../core/types';

export const personAsset: AssetDefinition = {
  id: 'person',
  name: 'User / Actor',
  category: 'actors',
  description: 'Isometric person on a pedestal holding a phone (customizable shirt accent for Alice, Bob, etc.).',
  tags: ['alice', 'bob', 'user', 'client', 'actor', 'human'],
  bounds: { x: -34, y: -76, width: 68, height: 94 },
  defaultOptions: { accent: 'var(--iso-teal)' },
  render(options = {}) {
    const shirt = options.accent ?? 'var(--iso-teal)';
    const inner = `
      ${groundShadow(22, 11, 'md', 0, 5)}
      ${isoCylinder({ cx: 0, cy: 2, rx: 19, ry: 9.5, h: 6, top: 'url(#iso-teal-top)', side: 'url(#iso-teal-side)' })}
      <!-- Legs & shoes -->
      <rect x="-6.5" y="-18" width="5.2" height="14" rx="2.4" fill="#3a3d45" class="iso-ink" />
      <rect x="1.3" y="-18" width="5.2" height="14" rx="2.4" fill="#3a3d45" class="iso-ink" />
      <!-- Torso / sweater -->
      <path d="M-12 -39 C-12 -45 -7 -47 0 -47 C7 -47 12 -45 12 -39 L13 -22 C13 -19 10 -17 0 -17 C-10 -17 -13 -19 -13 -22 Z"
        fill="${shirt}" class="iso-ink" />
      <!-- Left & right arms -->
      <path d="M-11 -40 C-16 -36 -16 -27 -13 -23" fill="none" stroke="var(--iso-ink)" stroke-width="5.6" stroke-linecap="round" />
      <path d="M-11 -40 C-16 -36 -16 -27 -13 -23" fill="none" stroke="${shirt}" stroke-width="2.4" stroke-linecap="round" />
      <path d="M11 -40 C16 -36 16 -28 14 -24" fill="none" stroke="var(--iso-ink)" stroke-width="5.6" stroke-linecap="round" />
      <path d="M11 -40 C16 -36 16 -28 14 -24" fill="none" stroke="${shirt}" stroke-width="2.4" stroke-linecap="round" />
      <!-- Handheld smartphone -->
      <rect x="11.5" y="-31" width="5.8" height="9.2" rx="1.4" fill="#8b6be8" class="iso-ink-thin" />
      <rect x="12.7" y="-29.5" width="3.4" height="5.4" rx="0.5" fill="#e0d6ff" />
      <!-- Hair (back) -->
      <path d="M-11 -56 C-12 -65 -6 -69 0 -69 C6 -69 12 -65 11 -56 C12 -50 10 -46 8 -46 L-8 -46 C-10 -46 -12 -50 -11 -56 Z"
        fill="#5a3b28" class="iso-ink" />
      <!-- Face -->
      <circle cx="0" cy="-54.5" r="8.6" fill="#f3c9a4" class="iso-ink" />
      <!-- Hair fringe -->
      <path d="M-8.8 -56.5 C-7 -63 4 -64 8.8 -56.5 C5 -59.5 -3 -59.5 -8.8 -56.5 Z" fill="#5a3b28" stroke="var(--iso-ink)" stroke-width="1.3" />
      <!-- Minimal eyes -->
      <circle cx="-3" cy="-54.2" r="1.1" fill="var(--iso-ink)" />
      <circle cx="3" cy="-54.2" r="1.1" fill="var(--iso-ink)" />
    `;
    return wrapEntity('person', inner, options);
  },
};

export const attackerAsset: AssetDefinition = {
  id: 'attacker',
  name: 'Attacker / Eve',
  category: 'actors',
  description: 'Adversary or passive eavesdropper on a dark crimson pedestal with sniffing antenna.',
  tags: ['eve', 'mallory', 'attacker', 'mitm', 'hacker', 'security'],
  bounds: { x: -34, y: -76, width: 68, height: 94 },
  render(options = {}) {
    const inner = `
      ${groundShadow(22, 11, 'md', 0, 5)}
      ${isoCylinder({ cx: 0, cy: 2, rx: 19, ry: 9.5, h: 6, top: 'url(#iso-red-top)', side: 'url(#iso-red-side)' })}
      <!-- Legs -->
      <rect x="-6.5" y="-18" width="5.2" height="14" rx="2.4" fill="#1e222b" class="iso-ink" />
      <rect x="1.3" y="-18" width="5.2" height="14" rx="2.4" fill="#1e222b" class="iso-ink" />
      <!-- Dark hoodie torso -->
      <path d="M-13 -39 C-13 -46 -7 -48 0 -48 C7 -48 13 -46 13 -39 L14 -21 C14 -18 10 -16 0 -16 C-10 -16 -14 -18 -14 -21 Z"
        fill="#2b3140" class="iso-ink" />
      <!-- Hood -->
      <path d="M-11 -52 C-12 -64 -6 -69 0 -69 C6 -69 12 -64 11 -52 C11 -46 7 -44 0 -44 C-7 -44 -11 -46 -11 -52 Z"
        fill="#232836" class="iso-ink" />
      <!-- Shaded face & glowing visor/eyes -->
      <ellipse cx="0" cy="-53.5" rx="7.2" ry="6.2" fill="#141720" />
      <circle cx="-2.8" cy="-53.5" r="1.3" fill="var(--iso-red)" class="iso-blink" />
      <circle cx="2.8" cy="-53.5" r="1.3" fill="var(--iso-red)" class="iso-blink" />
      <!-- Sniffing device in hand -->
      <rect x="10" y="-32" width="7.5" height="10" rx="1.6" fill="#3a4252" class="iso-ink-thin" />
      <line x1="15.5" y1="-32" x2="17.5" y2="-41" stroke="var(--iso-ink)" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="17.7" cy="-42" r="2" fill="var(--iso-red)" class="iso-blink" />
    `;
    return wrapEntity('attacker', inner, options);
  },
};

export const smartphoneAsset: AssetDefinition = {
  id: 'smartphone',
  name: 'Smartphone',
  category: 'actors',
  description: 'Isometric mobile device with active display and signal indicator.',
  tags: ['phone', 'mobile', 'endpoint', 'client', 'ios', 'android'],
  bounds: { x: -30, y: -56, width: 60, height: 70 },
  render(options = {}) {
    const accent = options.accent ?? 'var(--iso-teal)';
    const inner = `
      ${groundShadow(20, 10, 'md', 0, 5)}
      ${isoBox({ cx: 0, cy: 2, ux: 12, uy: 18, h: 4, top: 'var(--iso-dark-top)', left: 'var(--iso-dark-left)', right: 'var(--iso-dark-right)' })}
      <!-- Upright phone body -->
      <g transform="translate(0, -4)">
        <rect x="-12" y="-42" width="24" height="40" rx="4.2" fill="var(--iso-dark-top)" class="iso-ink" />
        <rect x="-9.5" y="-37" width="19" height="30" rx="1.6" fill="var(--iso-surface)" class="iso-ink-thin" />
        <!-- UI bars -->
        <rect x="-6.5" y="-33" width="13" height="5" rx="1.2" fill="${accent}" opacity="0.85" />
        <line x1="-6.5" y1="-24" x2="5.5" y2="-24" stroke="var(--iso-ink-soft)" stroke-width="1.6" stroke-linecap="round" />
        <line x1="-6.5" y1="-19.5" x2="3" y2="-19.5" stroke="var(--iso-muted)" stroke-width="1.6" stroke-linecap="round" />
        <line x1="-6.5" y1="-15" x2="6" y2="-15" stroke="var(--iso-muted)" stroke-width="1.6" stroke-linecap="round" />
        <!-- Speaker & home bar -->
        <line x1="-3.5" y1="-39.5" x2="3.5" y2="-39.5" stroke="var(--iso-muted)" stroke-width="1.3" stroke-linecap="round" />
        <circle cx="0" cy="-4.5" r="1.2" fill="var(--iso-muted)" />
      </g>
    `;
    return wrapEntity('smartphone', inner, options);
  },
};

export const laptopAsset: AssetDefinition = {
  id: 'laptop',
  name: 'Laptop / Workstation',
  category: 'actors',
  description: 'Isometric laptop workstation with glowing terminal display.',
  tags: ['laptop', 'computer', 'workstation', 'client', 'browser', 'endpoint'],
  bounds: { x: -42, y: -50, width: 84, height: 68 },
  render(options = {}) {
    const accent = options.accent ?? 'var(--iso-teal)';
    const base = isoBoxVertices(2, 4, 14, 16, 3.2);
    // Upright screen rises along the back-left hinge (Wt -> Nt)
    const lidH = 26;
    const lidWt = { x: round(base.Wt.x - 3), y: round(base.Wt.y - lidH) };
    const lidNt = { x: round(base.Nt.x - 3), y: round(base.Nt.y - lidH) };

    const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({
      x: round(a.x + (b.x - a.x) * t),
      y: round(a.y + (b.y - a.y) * t),
    });

    // Inset screen bezel inside the lid polygon
    const sBL = lerp(base.Wt, lidWt, 0.14);
    const sTL = lerp(base.Wt, lidWt, 0.88);
    const sBR = lerp(base.Nt, lidNt, 0.14);
    const sTR = lerp(base.Nt, lidNt, 0.88);

    const inner = `
      ${groundShadow(30, 15, 'md', 0, 7)}
      ${isoBox({ cx: 2, cy: 4, ux: 14, uy: 16, h: 3.2, top: 'var(--iso-metal-top)', left: 'var(--iso-metal-left)', right: 'var(--iso-metal-right)' })}
      <!-- Recessed keyboard keys -->
      <polygon points="${pts([
        lerp(base.Wt, base.St, 0.25),
        lerp(base.Nt, base.Et, 0.25),
        lerp(base.Nt, base.Et, 0.72),
        lerp(base.Wt, base.St, 0.72),
      ])}" fill="var(--iso-dark-top)" opacity="0.65" />
      <!-- Open screen lid -->
      <polygon points="${pts([base.Wt, base.Nt, lidNt, lidWt])}" fill="var(--iso-dark-top)" class="iso-ink" />
      <polygon points="${pts([
        lerp(sBL, sBR, 0.08),
        lerp(sBL, sBR, 0.92),
        lerp(sTL, sTR, 0.92),
        lerp(sTL, sTR, 0.08),
      ])}" fill="#1b2434" stroke="var(--iso-ink)" stroke-width="1.1" />
      <!-- Terminal lines on display -->
      <line x1="${round(sTL.x + 5)}" y1="${round(sTL.y + 7)}" x2="${round(sTL.x + 17)}" y2="${round(sTL.y + 1)}" stroke="${accent}" stroke-width="1.7" stroke-linecap="round" />
      <line x1="${round(sTL.x + 5)}" y1="${round(sTL.y + 12)}" x2="${round(sTL.x + 21)}" y2="${round(sTL.y + 4)}" stroke="var(--iso-green)" stroke-width="1.5" stroke-linecap="round" />
      <line x1="${round(sTL.x + 5)}" y1="${round(sTL.y + 17)}" x2="${round(sTL.x + 14)}" y2="${round(sTL.y + 12.5)}" stroke="#93c5fd" stroke-width="1.5" stroke-linecap="round" />
    `;
    return wrapEntity('laptop', inner, options);
  },
};

export const cardTerminalAsset: AssetDefinition = {
  id: 'card-terminal',
  name: 'Card Terminal',
  category: 'actors',
  description:
    'Isometric POS payment terminal with EMV chip card, screen, and keypad (variants: approved, idle, declined, skimmer, tap).',
  tags: ['terminal', 'pos', 'payment', 'card', 'emv', 'nfc', 'skimmer', 'retail'],
  bounds: { x: -42, y: -74, width: 84, height: 100 },
  defaultOptions: { variant: 'approved' },
  render(options = {}) {
    const variant = (options.variant ?? 'approved') as
      | 'approved'
      | 'idle'
      | 'declined'
      | 'skimmer'
      | 'tap';
    const isSkimmer = variant === 'skimmer';
    const isTap = variant === 'tap';
    const skimmerOffset = isSkimmer ? 8 : 0;

    const screenColors: Record<typeof variant, { bg: string; fg: string }> = {
      approved: { bg: '#BDE8C9', fg: '#1F6B3A' },
      idle: { bg: '#E8EEF4', fg: '#2E3440' },
      tap: { bg: '#E8EEF4', fg: '#2E3440' },
      skimmer: { bg: '#E8EEF4', fg: '#2E3440' },
      declined: { bg: '#F6C4BE', fg: '#B3261E' },
    };
    const { bg: screenBg, fg: textFg } = screenColors[variant] ?? screenColors.approved;

    const W = (dx: number, dy: number, dz: number) => ({
      x: round(14 * (dx + dy)),
      y: round(2 + 7 * (dx - dy) - dz),
    });

    const slotPt = W(0, -0.05, 46 + skimmerOffset);
    const cardPt = W(0, -0.8, 62 + skimmerOffset);
    const facePt = W(0.8, -1.3, 46);
    const tapPt = W(0, 0, 66);

    const keypadRects: string[] = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const kx = round(5 + col * 8.8);
        const ky = round(21 + row * 5.4);
        const fill =
          row === 3 && col === 0 ? '#F19A92' : row === 3 && col === 2 ? '#7FD39A' : '#D5DCE3';
        keypadRects.push(
          `<rect x="${kx}" y="${ky}" width="6.8" height="3.6" rx="1" fill="${fill}" />`
        );
      }
    }

    const screenText = options.label
      ? `<text x="18.2" y="12.4" text-anchor="middle" font-size="${options.label.length > 8 ? '4.4' : '5.6'}" font-weight="800" fill="${textFg}">${escapeXml(options.label)}</text>`
      : '';

    const skimmerCapPt = W(0.92, -1.42, 54);
    const skimmerMarkup = isSkimmer
      ? `
        ${isoRoundedBox({
          cx: 0,
          cy: -42,
          ux: 12.88,
          uy: 19.88,
          h: 10,
          top: '#7A8294',
          right: '#5F6778',
          left: '#515868',
          strokeWidth: 1.4,
          r: 2,
        })}
        <g transform="matrix(1 -0.5 0 1 ${skimmerCapPt.x} ${skimmerCapPt.y})">
          <rect x="2" y="2" width="35.8" height="6" rx="1.6" fill="none" stroke="#E5484D" stroke-width="1.4" stroke-dasharray="3 2" />
        </g>
      `
      : '';

    const topCardMarkup = isTap
      ? `<g transform="translate(${tapPt.x} ${tapPt.y})">
          <circle cx="0" cy="0" r="11" fill="#FFFDF6" stroke="#2F6FB6" stroke-width="1.3" />
          <path d="M-3.2 -3.4 A4.6 4.6 0 0 1 -3.2 3.4 M0 -5.6 A7.2 7.2 0 0 1 0 5.6 M3.4 -7.2 A9.5 9.5 0 0 1 3.4 7.2"
            fill="none" stroke="#2F6FB6" stroke-width="1.4" stroke-linecap="round" />
        </g>`
      : `<g transform="matrix(1 -0.5 1 0.5 ${slotPt.x} ${slotPt.y})">
          <rect x="-13" y="-1.6" width="26" height="3.2" rx="1.2" fill="#1D222B" />
        </g>
        <g transform="matrix(1 -0.5 0 1 ${cardPt.x} ${cardPt.y})">
          <rect x="0" y="0" width="22" height="16" rx="2" fill="${options.accent ?? '#3B6FB6'}" stroke="var(--iso-ink)" stroke-width="1.2" />
          <rect x="3.4" y="3.4" width="6.4" height="5" rx="1.1" fill="#E2AE45" stroke="#8A6114" stroke-width="0.6" />
        </g>`;

    const inner = `
      ${groundShadow(32, 16, 'md', 0, 6)}
      <!-- Warm stone plinth -->
      ${isoRoundedBox({
        cx: 0,
        cy: 2,
        ux: 14.7,
        uy: 22.4,
        h: 5,
        top: '#E9E3D8',
        right: '#CFC7B9',
        left: '#B8AFA0',
        strokeWidth: 1.35,
        r: 2,
      })}
      <!-- Main slate body -->
      ${isoRoundedBox({
        cx: 0,
        cy: -3,
        ux: 11.2,
        uy: 18.2,
        h: 41,
        top: '#5A6272',
        right: '#434A57',
        left: '#363C47',
        strokeWidth: 1.55,
        r: 3,
      })}
      ${skimmerMarkup}
      ${topCardMarkup}
      <!-- Front screen & 4x3 keypad -->
      <g transform="matrix(1 -0.5 0 1 ${facePt.x} ${facePt.y})">
        <rect x="3.5" y="3.5" width="29.4" height="13" rx="2" fill="${screenBg}" stroke="var(--iso-ink)" stroke-width="0.95" />
        ${screenText}
        ${keypadRects.join('')}
      </g>
    `;
    return wrapEntity('card-terminal', inner, options);
  },
};

export const aiBotAsset: AssetDefinition = {
  id: 'ai-bot',
  name: 'AI Bot / Agent',
  category: 'actors',
  description:
    'Hovering cyan-pedestal AI robot with animated visor eyes and hover glow (variants: normal, hijacked).',
  tags: ['bot', 'ai', 'agent', 'robot', 'automation', 'hijacked', 'autonomous'],
  bounds: { x: -32, y: -74, width: 64, height: 92 },
  defaultOptions: { variant: 'normal' },
  render(options = {}) {
    const isHijacked = options.variant === 'hijacked';
    const accent = options.accent ?? (isHijacked ? '#FF4D4D' : '#33E0F5');
    const floorGlow = isHijacked ? '#FF4D4D' : '#22D3EE';
    const eyeCls = isHijacked ? 'iso-bot-eyes iso-bot-eyes--bad' : 'iso-bot-eyes';
    const mouth = isHijacked
      ? `<path d="M-4 -31 L-2 -32.4 L0 -31 L2 -32.4 L4 -31" fill="none" stroke="${accent}" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" />`
      : `<path d="M-3 -31.6 Q0 -30 3 -31.6" fill="none" stroke="${accent}" stroke-width="1.15" stroke-linecap="round" />`;

    const inner = `
      ${groundShadow(22, 11, 'md', 0, 5)}
      <g transform="scale(1.15)">
        <!-- Cyan pedestal -->
        <path d="M-15 0 V4 A15 7.5 0 0 0 15 4 V0 Z" fill="#168A9C" stroke="var(--iso-ink)" stroke-width="1.3" stroke-linejoin="round" />
        <ellipse cx="0" cy="0" rx="15" ry="7.5" fill="#22B8CF" stroke="var(--iso-ink)" stroke-width="1.3" />
        <ellipse cx="0" cy="-0.6" rx="10.5" ry="5" fill="#FFFFFF" opacity="0.22" />
        <!-- Hover thruster glow -->
        <ellipse cx="0" cy="-4" rx="11" ry="4" fill="${floorGlow}" opacity="0.45" filter="url(#iso-blur-sm)" />
        <!-- Hovering robot body -->
        <g class="iso-float" transform="translate(0 -1)">
          <!-- Teardrop torso -->
          <path d="M-8 -9 Q-8 -24 0 -24 Q8 -24 8 -9 Q0 -6 -8 -9 Z" fill="#E6ECF2" stroke="var(--iso-ink)" stroke-width="1.3" />
          <path d="M3 -23.5 Q8 -22 8 -9 Q5 -7.5 3 -7.4 Z" fill="#C3CED9" opacity="0.8" />
          <!-- Chest core LED -->
          <circle cx="0" cy="-15" r="2.4" fill="${accent}" stroke="var(--iso-ink)" stroke-width="0.9" />
          <!-- Curved arms -->
          <path d="M-8 -18 Q-13 -16 -12.5 -11 M8 -18 Q13 -16 12.5 -11" fill="none" stroke="var(--iso-ink)" stroke-width="2.6" stroke-linecap="round" />
          <!-- Antenna -->
          <path d="M0 -44 V-50" fill="none" stroke="var(--iso-ink)" stroke-width="1.6" stroke-linecap="round" />
          <circle cx="0" cy="-51.5" r="2.4" fill="${accent}" stroke="var(--iso-ink)" stroke-width="1" />
          <!-- Head shell & dark visor -->
          <rect x="-11.5" y="-44.5" width="23" height="19" rx="6" fill="#E6ECF2" stroke="var(--iso-ink)" stroke-width="1.4" />
          <rect x="-8.6" y="-41.5" width="17.2" height="13" rx="3.6" fill="#10202A" />
          <!-- Animated visor eyes & expression -->
          <g class="${eyeCls}">
            <rect x="-5.4" y="-38" width="3.2" height="5" rx="1.4" fill="${accent}" />
            <rect x="2.2" y="-38" width="3.2" height="5" rx="1.4" fill="${accent}" />
          </g>
          ${mouth}
        </g>
      </g>
    `;
    return wrapEntity('ai-bot', inner, options);
  },
};

export const actorAssets: AssetDefinition[] = [
  personAsset,
  attackerAsset,
  smartphoneAsset,
  laptopAsset,
  cardTerminalAsset,
  aiBotAsset,
];
