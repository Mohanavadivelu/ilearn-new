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
  description:
    'True 3D isometric smartphone on a stone stand with skewed screen UI (variants: chat, code, sms, push, match, wallet, passkey, alert, call, attach).',
  tags: ['phone', 'smartphone', 'mobile', 'chat', 'e2ee', 'mfa', 'passkey', 'endpoint', 'client'],
  bounds: { x: -38, y: -84, width: 76, height: 108 },
  defaultOptions: { variant: 'chat', label: 'See you at 8?' },
  render(options = {}) {
    const variant = (options.variant ?? 'chat') as
      | 'chat'
      | 'code'
      | 'sms'
      | 'push'
      | 'match'
      | 'wallet'
      | 'passkey'
      | 'alert'
      | 'call'
      | 'attach';
    const text = options.label ?? (variant === 'chat' ? 'See you at 8?' : variant === 'code' ? '482 910' : variant === 'sms' ? '739 204' : variant === 'match' ? '42' : variant === 'push' ? 'New login' : variant === 'wallet' ? '•••• 4242' : variant === 'passkey' ? 'Verified' : variant === 'call' ? 'Bank support' : variant === 'attach' ? 'invite.pdf' : 'Alert');
    const accent = options.accent ?? '#3B6FB6';

    let screenContent = '';
    if (variant === 'chat') {
      screenContent = `
        <text x="6.5" y="16.5" font-size="4" font-weight="700" style="fill:#8A8278">Chat</text>
        <rect x="4.8" y="20.5" width="28.2" height="9.2" rx="3" fill="#E9E3D8" />
        <text x="7.2" y="26.4" font-size="3.2" font-weight="600" style="fill:#3D3935">${escapeXml(text)}</text>
        <rect x="11.8" y="33" width="21.2" height="9" rx="3" fill="#CBBAE6" />
        <circle cx="23.8" cy="37.5" r="1.05" fill="#6E45D8" />
        <circle cx="27.2" cy="37.5" r="1.05" fill="#6E45D8" />
        <circle cx="30.6" cy="37.5" r="1.05" fill="#6E45D8" />
      `;
    } else if (variant === 'code') {
      screenContent = `
        <text x="19" y="20" text-anchor="middle" font-size="3.9" font-weight="700" style="fill:#8A8278">Authenticator</text>
        <text x="19" y="33" text-anchor="middle" font-size="7.2" font-weight="800" style="fill:#2F6FB6">${escapeXml(text)}</text>
        <rect x="7" y="39" width="24" height="2.4" rx="1.2" fill="#E3DCCF" />
        <rect x="7" y="39" width="14.4" height="2.4" rx="1.2" fill="#2F6FB6" />
      `;
    } else if (variant === 'sms') {
      screenContent = `
        <text x="7" y="17" font-size="4" font-weight="700" style="fill:#8A8278">Messages</text>
        <rect x="6" y="21" width="26" height="18" rx="4" fill="#E9E3D8" />
        <text x="9" y="28" font-size="3.6" font-weight="600" style="fill:#3D3935">Your code is</text>
        <text x="9" y="35.6" font-size="5.6" font-weight="800" style="fill:#3D3935">${escapeXml(text)}</text>
      `;
    } else if (variant === 'push') {
      screenContent = `
        <text x="19" y="20" text-anchor="middle" font-size="5" font-weight="800" style="fill:#3D3935">Sign in?</text>
        <text x="19" y="28" text-anchor="middle" font-size="3.6" font-weight="600" style="fill:#6E675D">${escapeXml(text)}</text>
        <rect x="5" y="40" width="12.5" height="9" rx="2.4" fill="#F6C4BE" stroke="#C9372C" stroke-width="0.7" />
        <text x="11.25" y="45.8" text-anchor="middle" font-size="3.4" font-weight="700" style="fill:#B3261E">Deny</text>
        <rect x="20.5" y="40" width="12.5" height="9" rx="2.4" fill="#BDE8C9" stroke="#2F7D4F" stroke-width="0.7" />
        <text x="26.75" y="45.8" text-anchor="middle" font-size="3.2" font-weight="700" style="fill:#2F7D4F">Approve</text>
      `;
    } else if (variant === 'match') {
      screenContent = `
        <text x="19" y="20" text-anchor="middle" font-size="5" font-weight="800" style="fill:#3D3935">Sign in?</text>
        <text x="19" y="27.5" text-anchor="middle" font-size="3.1" font-weight="600" style="fill:#6E675D">enter number</text>
        <rect x="10" y="32" width="18" height="11" rx="2" fill="#FFFFFF" stroke="#2F6FB6" stroke-width="0.9" />
        <text x="19" y="40" text-anchor="middle" font-size="6.4" font-weight="800" style="fill:#2F6FB6">${escapeXml(text)}</text>
      `;
    } else if (variant === 'wallet') {
      screenContent = `
        <text x="7" y="16.5" font-size="4" font-weight="700" style="fill:#8A8278">Wallet</text>
        <rect x="5" y="20" width="28" height="17" rx="2.4" fill="${accent}" />
        <rect x="8" y="24" width="5" height="4" rx="0.8" fill="#E2AE45" />
        <text x="8" y="34" font-size="3.4" font-weight="800" style="fill:#FFFFFF">${escapeXml(text)}</text>
        <path d="M16.5 43.2 A3.6 3.6 0 0 1 16.5 48.8 M19 41.5 A5.6 5.6 0 0 1 19 50.5 M21.6 40 A7.5 7.5 0 0 1 21.6 52" fill="none" stroke="#2F6FB6" stroke-width="1.3" stroke-linecap="round" />
      `;
    } else if (variant === 'passkey') {
      screenContent = `
        <circle cx="19" cy="27" r="10" fill="#DDF3E4" stroke="#2F7D4F" stroke-width="0.9" />
        <path d="M15 27.5 L17.8 30.3 L23.5 24" fill="none" stroke="#2F7D4F" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        <text x="19" y="45" text-anchor="middle" font-size="3.8" font-weight="700" style="fill:#3D3935">${escapeXml(text)}</text>
      `;
    } else if (variant === 'alert') {
      screenContent = `
        <circle cx="19" cy="27" r="10" fill="#FDE3DF" stroke="#B3261E" stroke-width="0.9" />
        <line x1="19" y1="22.5" x2="19" y2="28" stroke="#B3261E" stroke-width="1.9" stroke-linecap="round" />
        <circle cx="19" cy="31.2" r="1.2" fill="#B3261E" />
        <text x="19" y="45" text-anchor="middle" font-size="3.8" font-weight="700" style="fill:#3D3935">${escapeXml(text)}</text>
      `;
    } else if (variant === 'call') {
      screenContent = `
        <circle cx="19" cy="21" r="7.5" fill="#DCE8F7" stroke="#2F6FB6" stroke-width="0.9" />
        <circle cx="19" cy="19.3" r="2.2" fill="#2F6FB6" />
        <path d="M15.2 25.2 C15.2 22.5 22.8 22.5 22.8 25.2" fill="#2F6FB6" />
        <text x="19" y="34" text-anchor="middle" font-size="3.8" font-weight="800" style="fill:#3D3935">${escapeXml(text)}</text>
        <text x="19" y="39.5" text-anchor="middle" font-size="3.2" font-weight="600" style="fill:#8A8278">calling...</text>
        <circle cx="11" cy="49" r="3.8" fill="#E5484D" />
        <circle cx="27" cy="49" r="3.8" fill="#2FBF71" />
      `;
    } else {
      // attach
      screenContent = `
        <text x="7" y="17" font-size="4" font-weight="700" style="fill:#8A8278">Messages</text>
        <rect x="6" y="21" width="26" height="21" rx="4" fill="#E9E3D8" />
        <path d="M15.5 24 H20.2 L22.5 26.3 V33 H15.5 Z" fill="#FFFFFF" stroke="#3D3935" stroke-width="1" stroke-linejoin="round" />
        <text x="19" y="39" text-anchor="middle" font-size="3.4" font-weight="800" style="fill:#3D3935">${escapeXml(text)}</text>
        <text x="19" y="49" text-anchor="middle" font-size="3.4" font-weight="600" style="fill:#8A8278">unopened</text>
      `;
    }

    const inner = `
      ${groundShadow(34, 17, 'md', 0, 5)}
      <!-- Rounded warm stone dock stand -->
      ${isoRoundedBox({
        cx: 0,
        cy: 0,
        ux: 8.4,
        uy: 14.8,
        h: 4,
        top: '#E9E3D8',
        right: '#CFC7B9',
        left: '#B8AFA0',
        strokeWidth: 1.35,
        r: 2,
      })}
      <!-- Dark rounded isometric phone chassis -->
      <path d="M-21.38,-54.69 Q-21.38,-59.69 -16.91,-61.93 L12.15,-76.45 Q16.62,-78.69 19,-77.5 L19,-77.5 Q21.38,-76.31 21.38,-71.31 L21.38,-17.31 Q21.38,-12.31 16.91,-10.07 L-12.15,4.45 Q-16.62,6.69 -19,5.5 L-19,5.5 Q-21.38,4.31 -21.38,-0.69 Z" fill="#1D222B" />
      <path d="M-19,-58.5 Q-21.38,-59.69 -16.91,-61.93 L12.15,-76.45 Q16.62,-78.69 19,-77.5 L19,-77.5 Q21.38,-76.31 16.91,-74.07 L-12.15,-59.55 Q-16.62,-57.31 -19,-58.5 Z" fill="#4A5263" />
      <path d="M-16.62,-52.31 Q-16.62,-57.31 -12.15,-59.55 L16.91,-74.07 Q21.38,-76.31 21.38,-71.31 L21.38,-17.31 Q21.38,-12.31 16.91,-10.07 L-12.15,4.45 Q-16.62,6.69 -16.62,1.69 Z" fill="#2E3440" stroke="var(--iso-ink)" stroke-width="1.05" stroke-linejoin="round" />
      <path d="M-21.38,-54.69 Q-21.38,-59.69 -16.91,-61.93 L12.15,-76.45 Q16.62,-78.69 19,-77.5 L19,-77.5 Q21.38,-76.31 21.38,-71.31 L21.38,-17.31 Q21.38,-12.31 16.91,-10.07 L-12.15,4.45 Q-16.62,6.69 -19,5.5 L-19,5.5 Q-21.38,4.31 -21.38,-0.69 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" stroke-linejoin="round" />
      <!-- Skewed isometric display screen & speaker notch -->
      <g transform="matrix(1 -0.5 0 1 -16.62 -57.31)">
        <rect x="2.6" y="5" width="32.8" height="54" rx="3" fill="#FFFDF6" />
        <rect x="14" y="2" width="10" height="1.6" rx="0.8" fill="#4A5263" />
        ${screenContent}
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
      ? `<text x="18.2" y="12.4" text-anchor="middle" font-size="${options.label.length > 8 ? '4.4' : '5.6'}" font-weight="800" style="fill:${textFg}">${escapeXml(options.label)}</text>`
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

export const browserWindowAsset: AssetDefinition = {
  id: 'browser-window',
  name: 'Browser Window',
  category: 'actors',
  description:
    'Isometric 3D browser panel on a warm stone stand with traffic lights, HTTPS URL bar, and page skeleton.',
  tags: ['browser', 'web', 'https', 'tls', 'pq-tls', 'client', 'window', 'page'],
  bounds: { x: -60, y: -92, width: 120, height: 124 },
  defaultOptions: { label: 'shop.example' },
  render(options = {}) {
    const domain = options.label ?? 'shop.example';
    const ctaFill = options.accent ?? '#7FB98F';
    const inner = `
      ${groundShadow(56, 26, 'lg', 0, 5)}
      <g transform="scale(0.84) translate(266 91)">
        <!-- Warm stone pedestal -->
        <path d="M-327.4,-72.1 Q-327.4,-74.1 -325.61,-73.21 L-309.59,-65.19 Q-307.8,-64.3 -307.8,-62.3 L-307.8,-62.3 Q-307.8,-60.3 -309.59,-61.19 L-325.61,-69.21 Q-327.4,-70.1 -327.4,-72.1 Z" fill="#B8AFA0" />
        <path d="M-307.8,-62.3 Q-307.8,-64.3 -306.01,-65.19 L-206.39,-115.01 Q-204.6,-115.9 -204.6,-113.9 L-204.6,-113.9 Q-204.6,-111.9 -206.39,-111.01 L-306.01,-61.19 Q-307.8,-60.3 -307.8,-62.3 Z" fill="#CFC7B9" />
        <path d="M-325.61,-73.21 Q-327.4,-74.1 -325.61,-74.99 L-225.99,-124.81 Q-224.2,-125.7 -222.41,-124.81 L-206.39,-116.79 Q-204.6,-115.9 -206.39,-115.01 L-306.01,-65.19 Q-307.8,-64.3 -309.59,-65.19 Z" fill="#E9E3D8" />
        <path d="M-327.4,-72.1 Q-327.4,-74.1 -325.61,-74.99 L-225.99,-124.81 Q-224.2,-125.7 -222.41,-124.81 L-206.39,-116.79 Q-204.6,-115.9 -204.6,-113.9 L-204.6,-113.9 Q-204.6,-111.9 -206.39,-111.01 L-306.01,-61.19 Q-307.8,-60.3 -309.59,-61.19 L-325.61,-69.21 Q-327.4,-70.1 -327.4,-72.1 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.4" stroke-linejoin="round" />
        <!-- Upright isometric browser slab -->
        <path d="M-328.8,-128.9 Q-328.8,-132.4 -325.67,-133.97 L-211.93,-190.83 Q-208.8,-192.4 -206,-191 L-206,-191 Q-203.2,-189.6 -203.2,-186.1 L-203.2,-127.1 Q-203.2,-123.6 -206.33,-122.03 L-320.07,-65.17 Q-323.2,-63.6 -326,-65 L-326,-65 Q-328.8,-66.4 -328.8,-69.9 Z" fill="#D9CFBF" />
        <path d="M-326,-131 Q-328.8,-132.4 -325.67,-133.97 L-211.93,-190.83 Q-208.8,-192.4 -206,-191 L-206,-191 Q-203.2,-189.6 -206.33,-188.03 L-320.07,-131.17 Q-323.2,-129.6 -326,-131 Z" fill="#F4EEE5" />
        <path d="M-323.2,-126.1 Q-323.2,-129.6 -320.07,-131.17 L-206.33,-188.03 Q-203.2,-189.6 -203.2,-186.1 L-203.2,-127.1 Q-203.2,-123.6 -206.33,-122.03 L-320.07,-65.17 Q-323.2,-63.6 -323.2,-67.1 Z" fill="#FFFDF6" stroke="#211e1b" stroke-width="1.05" stroke-linejoin="round" />
        <path d="M-328.8,-128.9 Q-328.8,-132.4 -325.67,-133.97 L-211.93,-190.83 Q-208.8,-192.4 -206,-191 L-206,-191 Q-203.2,-189.6 -203.2,-186.1 L-203.2,-127.1 Q-203.2,-123.6 -206.33,-122.03 L-320.07,-65.17 Q-323.2,-63.6 -326,-65 L-326,-65 Q-328.8,-66.4 -328.8,-69.9 Z" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" stroke-linejoin="round" />
        <!-- Skewed browser chrome UI -->
        <g transform="matrix(1 -0.5 0 1 -323.2 -129.6)">
          <path d="M0,9 H120" stroke="#211e1b" stroke-width="0.95" />
          <circle cx="6" cy="4.6" r="1.6" fill="#E5534B" />
          <circle cx="11" cy="4.6" r="1.6" fill="#EFB041" />
          <circle cx="16" cy="4.6" r="1.6" fill="#7FB98F" />
          <rect x="4" y="12" width="112" height="10" rx="5" fill="#F1ECE2" stroke="#CFC7B9" stroke-width="0.9" />
          <path d="M8.6,16.6 v-1.6 a2,2 0 0 1 4,0 v1.6" fill="none" stroke="#2F7D4F" stroke-width="1.15" />
          <rect x="7.6" y="16.4" width="6" height="4.4" rx="1" fill="#2F7D4F" />
          <text x="17" y="19.6" font-size="6.6" font-weight="700" style="fill:#3D3935">${escapeXml(domain)}</text>
          <rect x="8" y="28" width="34" height="5" rx="2.5" fill="#C9BFAF" />
          <rect x="8" y="37" width="104" height="6.5" rx="1.6" fill="#FFFFFF" stroke="#CFC7B9" stroke-width="0.85" />
          <rect x="8" y="46" width="104" height="6.5" rx="1.6" fill="#FFFFFF" stroke="#CFC7B9" stroke-width="0.85" />
          <rect x="86" y="59" width="26" height="5" rx="2" fill="${ctaFill}" />
        </g>
      </g>
    `;
    return wrapEntity('browser-window', inner, options);
  },
};

export const eavesdropperAsset: AssetDefinition = {
  id: 'eavesdropper',
  name: 'Eavesdropper (Eve)',
  category: 'actors',
  description:
    'Passive wiretapper figure on a purple pedestal wearing over-ear headphones (Eve / recorder).',
  tags: ['eve', 'eavesdropper', 'wiretap', 'headphones', 'hndl', 'recorder', 'observer', 'actor'],
  bounds: { x: -34, y: -74, width: 68, height: 92 },
  render(options = {}) {
    const topColor = options.accent ?? '#7C63D0';
    const shadeColor = '#5A43A6';
    const inner = `
      ${groundShadow(22, 11, 'md', 0, 5)}
      <g transform="scale(1.15)">
        <!-- 3D Cylindrical Purple Pedestal -->
        <path d="M-15,0 V4 A15,7.5 0 0 0 15,4 V0 Z" fill="${shadeColor}" stroke="var(--iso-ink)" stroke-width="1.3" stroke-linejoin="round" />
        <ellipse cx="0" cy="0" rx="15" ry="7.5" fill="${topColor}" stroke="var(--iso-ink)" stroke-width="1.3" />
        <ellipse cx="0" cy="-0.6" rx="10.5" ry="5" fill="#FFFFFF" opacity="0.22" />
        <g transform="translate(0 -1)">
          <!-- Legs -->
          <rect x="-7" y="-15" width="5.6" height="14" rx="2.4" fill="#3B3550" stroke="var(--iso-ink)" stroke-width="1.2" />
          <rect x="1.4" y="-15" width="5.6" height="14" rx="2.4" fill="#3B3550" stroke="var(--iso-ink)" stroke-width="1.2" />
          <!-- Left arm -->
          <path d="M-9.5,-32 Q-13.5,-25 -11.5,-17" fill="none" stroke="var(--iso-ink)" stroke-width="6.6" stroke-linecap="round" />
          <path d="M-9.5,-32 Q-13.5,-25 -11.5,-17" fill="none" stroke="${shadeColor}" stroke-width="4.2" stroke-linecap="round" />
          <!-- Torso -->
          <path d="M-10,-13 L-11,-30 Q-11,-36 -5,-36.5 L5,-36.5 Q11,-36 11,-30 L10,-13 Q0,-11 -10,-13 Z" fill="${topColor}" stroke="var(--iso-ink)" stroke-width="1.4" stroke-linejoin="round" />
          <path d="M4,-12 Q8,-12.4 10,-13 L11,-30 Q11,-36 5,-36.5 L4,-36.5 Z" fill="${shadeColor}" opacity="0.55" />
          <!-- Right arm & hands -->
          <path d="M9.5,-32 Q13.5,-25 11.5,-17" fill="none" stroke="var(--iso-ink)" stroke-width="6.6" stroke-linecap="round" />
          <path d="M9.5,-32 Q13.5,-25 11.5,-17" fill="none" stroke="${topColor}" stroke-width="4.2" stroke-linecap="round" />
          <circle cx="-11.5" cy="-17" r="2.5" fill="#EAC3A0" stroke="var(--iso-ink)" stroke-width="1" />
          <circle cx="11.5" cy="-17" r="2.5" fill="#EAC3A0" stroke="var(--iso-ink)" stroke-width="1" />
          <!-- Head, eyes & bob hair -->
          <circle cx="0" cy="-44" r="8.6" fill="#EAC3A0" stroke="var(--iso-ink)" stroke-width="1.3" />
          <circle cx="-3" cy="-43.4" r="1" fill="#2B2620" />
          <circle cx="3" cy="-43.4" r="1" fill="#2B2620" />
          <path d="M-9.6,-37.5 V-45 A9.6,9.6 0 0 1 9.6,-45 V-37.5 Q7.4,-36.5 6.4,-39.5 V-44 Q0,-48.5 -6.4,-44 V-39.5 Q-7.4,-36.5 -9.6,-37.5 Z" fill="#2E2A3A" stroke="var(--iso-ink)" stroke-width="1.2" stroke-linejoin="round" />
          <!-- Over-ear headphones -->
          <path d="M-9.6,-44 A9.6,10.6 0 0 1 9.6,-44" fill="none" stroke="#2B2B33" stroke-width="2.6" />
          <rect x="-12.4" y="-47.5" width="4.6" height="8" rx="2" fill="#2B2B33" stroke="var(--iso-ink)" stroke-width="1" />
          <rect x="7.8" y="-47.5" width="4.6" height="8" rx="2" fill="#2B2B33" stroke="var(--iso-ink)" stroke-width="1" />
          <rect x="8.9" y="-45.6" width="2.4" height="4.2" rx="1" fill="#B79CE6" />
        </g>
      </g>
    `;
    return wrapEntity('eavesdropper', inner, options);
  },
};

export const userCrowdAsset: AssetDefinition = {
  id: 'user-crowd',
  name: 'User Crowd',
  category: 'actors',
  description:
    'Isometric crowd slab holding 15 colorful user pawns for high-traffic and load-balancing diagrams.',
  tags: ['users', 'crowd', 'traffic', 'clients', 'scale', 'load-balancing', 'pawns', 'actor'],
  bounds: { x: -72, y: -56, width: 144, height: 100 },
  render(options = {}) {
    const prism = isoPrism({
      x0: -4.2,
      x1: 4.2,
      y0: -2.8,
      y1: 2.8,
      h: 10,
      radius: 8,
      topFill: 'url(#iso-pastel-slab-top)',
      sideFill: 'url(#iso-pastel-slab-side)',
      strokeWidth: 1.6,
      shadowOpacity: 0.2,
    });

    const palette = ['#F3B47F', '#A9C5E8', '#B3D79F', '#CBBAE6', '#F6CD82'];
    const pawns: Array<{ x: number; y: number; depth: number; color: string }> = [];
    for (let i = -2; i <= 2; i++) {
      for (let j = -1; j <= 1; j++) {
        const gx = i * 1.65;
        const gy = j * 1.65;
        pawns.push({
          x: round(14 * (gx + gy)),
          y: round(7 * (gx - gy) - 10),
          depth: gx - gy,
          color: palette[Math.abs(i * 3 + j * 7) % palette.length],
        });
      }
    }
    pawns.sort((a, b) => a.depth - b.depth);

    const pawnsMarkup = pawns
      .map(
        (p) => `
        <g transform="translate(${p.x} ${p.y}) scale(1.22)">
          <ellipse cx="0" cy="0" rx="5.6" ry="2.8" fill="#6b5236" opacity="0.18" />
          <path d="M-5.2,0 V-9 A5.2,5.2 0 0 1 5.2,-9 V0 A5.2,2.4 0 0 1 -5.2,0 Z" fill="${p.color}" stroke="#211e1b" stroke-width="1.25" />
          <circle cx="0" cy="-17.6" r="4.3" fill="#fdf6ec" stroke="#211e1b" stroke-width="1.25" />
        </g>`
      )
      .join('');

    const inner = `
      <g transform="scale(0.68)">
        ${prism.markup}
        ${pawnsMarkup}
      </g>
    `;
    return wrapEntity('user-crowd', inner, options);
  },
};

export const actorAssets: AssetDefinition[] = [
  personAsset,
  userCrowdAsset,
  attackerAsset,
  eavesdropperAsset,
  smartphoneAsset,
  laptopAsset,
  browserWindowAsset,
  cardTerminalAsset,
  aiBotAsset,
];
