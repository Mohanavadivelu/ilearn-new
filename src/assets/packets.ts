import { round } from '../core/iso';
import { groundShadow, isoBoxVertices, wrapEntity } from '../core/primitives';
import type { AssetDefinition, IsoPoint } from '../core/types';

export const envelopePlainAsset: AssetDefinition = {
  id: 'envelope-plain',
  name: 'Plaintext Packet',
  category: 'packets',
  description: 'Open paper envelope with readable message lines peeking out (unencrypted traffic).',
  tags: ['envelope', 'packet', 'plaintext', 'http', 'message', 'readable'],
  bounds: { x: -16, y: -16, width: 32, height: 32 },
  render(options = {}) {
    const inner = `
      <!-- Letter peeking out -->
      <rect x="-7.5" y="-11" width="15" height="12" rx="1.2" fill="var(--iso-surface)" class="iso-ink-thin" />
      <line x1="-4.5" y1="-7.5" x2="4.5" y2="-7.5" stroke="var(--iso-ink-soft)" stroke-width="1.2" stroke-linecap="round" />
      <line x1="-4.5" y1="-4.5" x2="2.5" y2="-4.5" stroke="var(--iso-muted)" stroke-width="1.2" stroke-linecap="round" />
      <!-- Envelope pocket -->
      <rect x="-10.5" y="-4" width="21" height="13" rx="1.6" fill="var(--iso-slab-top)" class="iso-ink-thin" />
      <path d="M-10.2 -3.6 L0 3.5 L10.2 -3.6" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />
    `;
    return wrapEntity('envelope-plain', inner, options);
  },
};

export const envelopeEncryptedAsset: AssetDefinition = {
  id: 'envelope-encrypted',
  name: 'Encrypted Packet',
  category: 'packets',
  description: 'Sealed teal packet stamped with a golden padlock (TLS/HTTPS/E2EE traffic).',
  tags: ['envelope', 'encrypted', 'tls', 'https', 'e2ee', 'lock', 'packet', 'ciphertext'],
  bounds: { x: -16, y: -16, width: 32, height: 32 },
  render(options = {}) {
    const fill = options.accent ?? 'var(--iso-teal)';
    const inner = `
      <rect x="-11" y="-7.5" width="22" height="15" rx="2.2" fill="${fill}" class="iso-ink-thin" />
      <path d="M-10.5 -6.8 L0 1.2 L10.5 -6.8" fill="none" stroke="var(--iso-ink)" stroke-width="1.35" stroke-linejoin="round" />
      <!-- Golden padlock seal -->
      <g transform="translate(0, 1)">
        <path d="M-2.6 -1.5 V-3.6 A2.6 2.6 0 0 1 2.6 -3.6 V-1.5" fill="none" stroke="var(--iso-ink)" stroke-width="1.5" />
        <rect x="-4.4" y="-1.6" width="8.8" height="6.6" rx="1.2" fill="var(--iso-amber-light)" stroke="var(--iso-ink)" stroke-width="1.3" />
        <circle cx="0" cy="1.6" r="1" fill="var(--iso-ink)" />
      </g>
    `;
    return wrapEntity('envelope-encrypted', inner, options);
  },
};

export const cryptoKeyAsset: AssetDefinition = {
  id: 'crypto-key',
  name: 'Cryptographic Key',
  category: 'packets',
  description: 'Golden public/private/session key token for handshake & key-exchange diagrams.',
  tags: ['key', 'crypto', 'tls', 'ssh', 'dh', 'rsa', 'aes', 'secret'],
  bounds: { x: -18, y: -14, width: 36, height: 28 },
  render(options = {}) {
    const fill = options.accent ?? 'var(--iso-amber-light)';
    // Unified single-outline key silhouette: circular bow centered at (-7, 0) seamlessly joined to notched shaft
    const inner = `
      <g transform="rotate(-14)">
        <path d="M-1.5 -1.9 A5.8 5.8 0 1 0 -1.5 1.9 H3.2 V4.2 H5.6 V1.9 H8 V4.8 H10.6 V1.9 H13.2 V-1.9 Z"
          fill="${fill}" class="iso-ink-thin" />
        <circle cx="-7" cy="0" r="2.2" fill="var(--iso-bg)" stroke="var(--iso-ink)" stroke-width="1.25" />
      </g>
    `;
    return wrapEntity('crypto-key', inner, options);
  },
};

export const certShieldAsset: AssetDefinition = {
  id: 'cert-shield',
  name: 'Verified Certificate',
  category: 'packets',
  description: 'Verified security shield representing an X.509 certificate or signed attestation.',
  tags: ['certificate', 'x509', 'ca', 'trust', 'shield', 'verified', 'auth'],
  bounds: { x: -16, y: -18, width: 32, height: 36 },
  render(options = {}) {
    const fill = options.accent ?? 'var(--iso-green)';
    const inner = `
      <path d="M0 -13.5 L11 -8.8 V0.5 C11 7.6 5.6 11.8 0 14 C-5.6 11.8 -11 7.6 -11 0.5 V-8.8 Z"
        fill="${fill}" class="iso-ink" />
      <path d="M-4.6 0.4 L-1.4 3.8 L5.2 -3.4" fill="none" stroke="var(--iso-ink)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
    `;
    return wrapEntity('cert-shield', inner, options);
  },
};

export const pingSignalAsset: AssetDefinition = {
  id: 'ping-signal',
  name: 'Ping / Beacon Ripple',
  category: 'packets',
  description: 'Animated isometric concentric radar ripple for broadcasts, GPS pings, or heartbeats.',
  tags: ['ping', 'signal', 'broadcast', 'icmp', 'heartbeat', 'beacon', 'gps'],
  bounds: { x: -28, y: -18, width: 56, height: 36 },
  render(options = {}) {
    const color = options.accent ?? 'var(--iso-teal)';
    const inner = `
      <ellipse cx="0" cy="0" rx="14" ry="7" fill="none" stroke="${color}" stroke-width="1.8" class="iso-pulse-ring" style="animation-delay:0s" />
      <ellipse cx="0" cy="0" rx="14" ry="7" fill="none" stroke="${color}" stroke-width="1.5" class="iso-pulse-ring" style="animation-delay:1s" />
      <ellipse cx="0" cy="0" rx="4.2" ry="2.2" fill="${color}" stroke="var(--iso-ink)" stroke-width="1.2" />
    `;
    return wrapEntity('ping-signal', inner, options);
  },
};

interface ShackleLayerSpec {
  path: string;
  xBack: number;
  xFront: number;
  sideColor: string;
  frontColor: string;
  highlightColor: string;
  extraTransform?: string;
}

function renderExtrudedShackle(
  st: IsoPoint,
  spec: ShackleLayerSpec
): string {
  const { path, xBack, xFront, sideColor, frontColor, highlightColor, extraTransform = '' } = spec;
  const steps = 14;
  const outlineSlices: string[] = [];
  const sideSlices: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const x = xBack + ((xFront - xBack) * i) / steps;
    const dx = round(st.x + (x - 1.1) * 14);
    const dy = round(st.y + (x - 1.1) * 7);
    const xform = `matrix(1 -0.5 0 1 ${dx} ${dy})${extraTransform ? ` ${extraTransform}` : ''}`;
    outlineSlices.push(
      `<path d="${path}" transform="${xform}" fill="none" stroke="var(--iso-ink)" stroke-width="8.8" stroke-linejoin="round" />`
    );
    sideSlices.push(
      `<path d="${path}" transform="${xform}" fill="none" stroke="${sideColor}" stroke-width="6.2" stroke-linejoin="round" />`
    );
  }

  const frontDx = round(st.x + (xFront - 1.1) * 14);
  const frontDy = round(st.y + (xFront - 1.1) * 7);
  const frontXform = `matrix(1 -0.5 0 1 ${frontDx} ${frontDy})${extraTransform ? ` ${extraTransform}` : ''}`;
  const highlightXform = `matrix(1 -0.5 0 1 ${frontDx} ${frontDy}) translate(-1.4 0)${extraTransform ? ` ${extraTransform}` : ''}`;

  return `
    ${outlineSlices.join('\n')}
    ${sideSlices.join('\n')}
    <path d="${path}" transform="${frontXform}" fill="none" stroke="var(--iso-ink)" stroke-width="8.8" stroke-linejoin="round" />
    <path d="${path}" transform="${frontXform}" fill="none" stroke="${frontColor}" stroke-width="6.2" stroke-linejoin="round" />
    <path d="${path}" transform="${highlightXform}" fill="none" stroke="${highlightColor}" stroke-width="1.5" stroke-linejoin="round" opacity="0.85" />
  `;
}

export const padlockAsset: AssetDefinition = {
  id: 'padlock',
  name: 'Isometric Padlock',
  category: 'packets',
  description:
    'Brass 3D isometric padlock with extruded steel shackle and keyhole (variants: closed, open, broken, pq).',
  tags: ['padlock', 'lock', 'crypto', 'encryption', 'security', 'public-key', 'secret', 'tls', 'pq'],
  bounds: { x: -38, y: -62, width: 76, height: 86 },
  defaultOptions: { variant: 'closed' },
  render(options = {}) {
    const variant = (options.variant ?? 'closed') as 'closed' | 'open' | 'broken' | 'pq';
    const isBroken = variant === 'broken';
    const isOpen = variant === 'open';
    const isPq = variant === 'pq';

    // Exact 2:1 isometric padlock body (x: 1.1u = 15.4px, y: 2.6u = 36.4px, h: 30px)
    const v = isoBoxVertices(0, 2, 7.7, 18.2, 30);
    const outerPts: IsoPoint[] = [v.Wt, v.Nt, v.Et, v.E, v.S, v.W];
    const r = 3.4;

    const corners = outerPts.map((curr, i) => {
      const prev = outerPts[(i + outerPts.length - 1) % outerPts.length];
      const next = outerPts[(i + 1) % outerPts.length];
      const len1 = Math.hypot(prev.x - curr.x, prev.y - curr.y);
      const len2 = Math.hypot(next.x - curr.x, next.y - curr.y);
      const r1 = Math.min(r, len1 * 0.45);
      const r2 = Math.min(r, len2 * 0.45);
      const a: IsoPoint = {
        x: round(curr.x + ((prev.x - curr.x) / len1) * r1),
        y: round(curr.y + ((prev.y - curr.y) / len1) * r1),
      };
      const b: IsoPoint = {
        x: round(curr.x + ((next.x - curr.x) / len2) * r2),
        y: round(curr.y + ((next.y - curr.y) / len2) * r2),
      };
      const c1: IsoPoint = { x: round((a.x + curr.x) / 2), y: round((a.y + curr.y) / 2) };
      const c2: IsoPoint = { x: round((curr.x + b.x) / 2), y: round((curr.y + b.y) / 2) };
      const m: IsoPoint = {
        x: round(0.25 * a.x + 0.5 * curr.x + 0.25 * b.x),
        y: round(0.25 * a.y + 0.5 * curr.y + 0.25 * b.y),
      };
      return { curr, a, b, c1, c2, m };
    });

    const [cWt, cNt, cEt, cE, cS, cW] = corners;
    const { St } = v;

    const topPath = `M ${St.x} ${St.y} L ${cWt.m.x} ${cWt.m.y} Q ${cWt.c2.x} ${cWt.c2.y} ${cWt.b.x} ${cWt.b.y} L ${cNt.a.x} ${cNt.a.y} Q ${cNt.curr.x} ${cNt.curr.y} ${cNt.b.x} ${cNt.b.y} L ${cEt.a.x} ${cEt.a.y} Q ${cEt.c1.x} ${cEt.c1.y} ${cEt.m.x} ${cEt.m.y} Z`;
    const rightPath = `M ${St.x} ${St.y} L ${cEt.m.x} ${cEt.m.y} Q ${cEt.c2.x} ${cEt.c2.y} ${cEt.b.x} ${cEt.b.y} L ${cE.a.x} ${cE.a.y} Q ${cE.curr.x} ${cE.curr.y} ${cE.b.x} ${cE.b.y} L ${cS.a.x} ${cS.a.y} Q ${cS.c1.x} ${cS.c1.y} ${cS.m.x} ${cS.m.y} Z`;
    const leftPath = `M ${St.x} ${St.y} L ${cS.m.x} ${cS.m.y} Q ${cS.c2.x} ${cS.c2.y} ${cS.b.x} ${cS.b.y} L ${cW.a.x} ${cW.a.y} Q ${cW.curr.x} ${cW.curr.y} ${cW.b.x} ${cW.b.y} L ${cWt.a.x} ${cWt.a.y} Q ${cWt.c1.x} ${cWt.c1.y} ${cWt.m.x} ${cWt.m.y} Z`;
    const outlinePath = `M ${cWt.b.x} ${cWt.b.y} L ${cNt.a.x} ${cNt.a.y} Q ${cNt.curr.x} ${cNt.curr.y} ${cNt.b.x} ${cNt.b.y} L ${cEt.a.x} ${cEt.a.y} Q ${cEt.curr.x} ${cEt.curr.y} ${cEt.b.x} ${cEt.b.y} L ${cE.a.x} ${cE.a.y} Q ${cE.curr.x} ${cE.curr.y} ${cE.b.x} ${cE.b.y} L ${cS.a.x} ${cS.a.y} Q ${cS.curr.x} ${cS.curr.y} ${cS.b.x} ${cS.b.y} L ${cW.a.x} ${cW.a.y} Q ${cW.curr.x} ${cW.curr.y} ${cW.b.x} ${cW.b.y} L ${cWt.a.x} ${cWt.a.y} Q ${cWt.curr.x} ${cWt.curr.y} ${cWt.b.x} ${cWt.b.y} Z`;

    const topFill = isBroken ? '#F2B8B2' : '#F6D27A';
    const rightFill = options.accent ?? (isBroken ? '#E5807A' : '#E2AE45');
    const leftFill = isBroken ? '#C8615C' : '#C8923A';
    const bevelFill = isBroken ? '#FFF0EE' : '#FFF7DF';

    const sockets =
      isOpen || isBroken
        ? `<g transform="matrix(1 -0.5 1 0.5 ${v.Wt.x} ${v.Wt.y})" fill="#7A5418" opacity="0.55">
            <rect x="3.4" y="3.1" width="9.2" height="9.2" rx="2.6" />
            <rect x="23.8" y="3.1" width="9.2" height="9.2" rx="2.6" />
          </g>`
        : '';

    let shackleMarkup = '';
    if (isBroken) {
      shackleMarkup =
        renderExtrudedShackle(St, {
          path: 'M8 0 V-11 A10.2 10.2 0 0 1 14.38 -20.46',
          xBack: 0.33,
          xFront: 0.77,
          sideColor: '#8E99A8',
          frontColor: '#D3DAE3',
          highlightColor: '#F4F7FA',
        }) +
        renderExtrudedShackle(St, {
          path: 'M22.02 -20.46 A10.2 10.2 0 0 1 28.4 -11 V0',
          xBack: 0.33,
          xFront: 0.77,
          sideColor: '#8E99A8',
          frontColor: '#D3DAE3',
          highlightColor: '#F4F7FA',
          extraTransform: 'translate(2.5 -3) rotate(16 28.4 0)',
        });
    } else if (isPq) {
      shackleMarkup =
        renderExtrudedShackle(St, {
          path: 'M8 0 V-11 A10.2 10.2 0 0 1 28.4 -11 V0',
          xBack: 0.1,
          xFront: 0.46,
          sideColor: '#6E45D8',
          frontColor: '#B79BF9',
          highlightColor: '#E4DAFD',
        }) +
        renderExtrudedShackle(St, {
          path: 'M8 0 V-11 A10.2 10.2 0 0 1 28.4 -11 V0',
          xBack: 0.54,
          xFront: 0.98,
          sideColor: '#8E99A8',
          frontColor: '#D3DAE3',
          highlightColor: '#F4F7FA',
        });
    } else {
      const archPath = isOpen
        ? 'M8 0 V-21 A10.2 10.2 0 0 1 28.4 -21 V-5'
        : 'M8 0 V-11 A10.2 10.2 0 0 1 28.4 -11 V0';
      shackleMarkup = renderExtrudedShackle(St, {
        path: archPath,
        xBack: 0.33,
        xFront: 0.77,
        sideColor: '#8E99A8',
        frontColor: '#D3DAE3',
        highlightColor: '#F4F7FA',
      });
    }

    const pqBar = isPq
      ? `<rect x="3" y="23" width="30.4" height="3.4" rx="1.7" fill="#8B5CF6" />`
      : '';

    const inner = `
      ${groundShadow(32, 16, 'md', 0, 5)}
      <!-- Rounded isometric brass body -->
      <path d="${leftPath}" fill="${leftFill}" />
      <path d="${rightPath}" fill="${rightFill}" />
      <path d="${topPath}" fill="${topFill}" />
      <!-- Subtle specular corner glint at front-top vertex -->
      <path d="M ${round(St.x - 2.3)} ${round(St.y - 1.15)} Q ${St.x} ${round(St.y + 0.15)} ${round(St.x + 2.3)} ${round(St.y - 1.15)} Q ${round(St.x + 0.18)} ${round(St.y + 0.6)} ${St.x} ${round(St.y + 2.6)} Q ${round(St.x - 0.18)} ${round(St.y + 0.6)} ${round(St.x - 2.3)} ${round(St.y - 1.15)} Z" fill="${bevelFill}" opacity="0.72" />
      <!-- Outer silhouette stroke -->
      <path d="${outlinePath}" fill="none" stroke="var(--iso-ink)" stroke-width="1.85" stroke-linejoin="round" />
      <!-- Recessed top-face shackle sockets (open / broken variants) -->
      ${sockets}
      <!-- Keyhole on front-right isometric face -->
      <g transform="matrix(1 -0.5 0 1 ${St.x} ${St.y})">
        <circle cx="18.2" cy="12" r="3.6" fill="#3D2B12" />
        <path d="M16.6 13 L15.6 21 H20.8 L19.8 13 Z" fill="#3D2B12" />
        ${pqBar}
      </g>
      <!-- 3D extruded metallic shackle -->
      ${shackleMarkup}
    `;

    return wrapEntity('padlock', inner, options);
  },
};

export const malwarePacketAsset: AssetDefinition = {
  id: 'packet-malware',
  name: 'Malware / Lure Packet',
  category: 'packets',
  description: 'Dark crimson-bordered threat packet stamped with a skull glyph for phishing or malware flows.',
  tags: ['malware', 'phishing', 'lure', 'skull', 'threat', 'exploit', 'packet'],
  bounds: { x: -16, y: -14, width: 32, height: 28 },
  render(options = {}) {
    const border = options.accent ?? '#E5484D';
    const inner = `
      <g transform="scale(1.3)">
        <rect x="-7.5" y="-5.5" width="15" height="11" rx="1.6" fill="#2B2620" stroke="${border}" stroke-width="1.4" />
        <path d="M-3.2 -0.6 A3.2 3.2 0 1 1 3.2 -0.6 Q3.2 1.2 2 1.8 V3.2 H-2 V1.8 Q-3.2 1.2 -3.2 -0.6 Z" fill="#FFFFFF" />
        <circle cx="-1.3" cy="-0.8" r="0.95" fill="#2B2620" />
        <circle cx="1.3" cy="-0.8" r="0.95" fill="#2B2620" />
      </g>
    `;
    return wrapEntity('packet-malware', inner, options);
  },
};

export const faultyUpdatePacketAsset: AssetDefinition = {
  id: 'packet-faulty-update',
  name: 'Faulty Update Packet',
  category: 'packets',
  description: 'Cardboard software-update package stamped with a red X for bad patches or supply-chain outages.',
  tags: ['update', 'patch', 'faulty', 'outage', 'bug', 'supply-chain', 'packet'],
  bounds: { x: -16, y: -14, width: 32, height: 28 },
  render(options = {}) {
    const inner = `
      <g transform="scale(1.3)">
        <rect x="-7" y="-6" width="14" height="12" rx="1.6" fill="#E6BD84" stroke="#7A1F18" stroke-width="1.3" />
        <path d="M-7 -2 H7" stroke="#B8854C" stroke-width="1" />
        <path d="M-3 -3 L3 3 M3 -3 L-3 3" stroke="${options.accent ?? '#E5484D'}" stroke-width="2.2" stroke-linecap="round" />
      </g>
    `;
    return wrapEntity('packet-faulty-update', inner, options);
  },
};

export const documentPacketAsset: AssetDefinition = {
  id: 'packet-document',
  name: 'Document / Metadata Packet',
  category: 'packets',
  description:
    'Folded-corner document sheet representing metadata, logs, or file payloads (variants: normal, corrupt).',
  tags: ['document', 'metadata', 'file', 'log', 'payload', 'packet', 'e2ee'],
  bounds: { x: -14, y: -16, width: 28, height: 32 },
  defaultOptions: { variant: 'normal' },
  render(options = {}) {
    const isCorrupt = options.variant === 'corrupt';
    const fill = isCorrupt ? '#FDE3DF' : '#FFFFFF';
    const stroke = isCorrupt ? '#B3261E' : '#2B2620';
    const lineColor = isCorrupt ? '#E5484D' : '#7A7268';
    const dot = isCorrupt ? '<circle cx="1.6" cy="4" r="1.8" fill="#B3261E" />' : '';
    const inner = `
      <g transform="scale(1.3)">
        <path d="M-5.5 -7.5 H2.5 L5.5 -4.5 V7.5 H-5.5 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.25" stroke-linejoin="round" />
        <path d="M2.5 -7.5 V-4.5 H5.5" fill="none" stroke="${stroke}" stroke-width="1" stroke-linejoin="round" />
        <path d="M-3.4 -2.8 H3.4 M-3.4 0.2 H3.4 M-3.4 3.2 H1.4" stroke="${lineColor}" stroke-width="1" stroke-linecap="round" />
        ${dot}
      </g>
    `;
    return wrapEntity('packet-document', inner, options);
  },
};

export const pqSealedPacketAsset: AssetDefinition = {
  id: 'packet-pq-sealed',
  name: 'Post-Quantum Sealed Packet',
  category: 'packets',
  description:
    'Hybrid post-quantum sealed envelope stamped with twin green (X25519) and violet (ML-KEM) security seals.',
  tags: ['pq', 'post-quantum', 'ml-kem', 'x25519', 'hybrid', 'tls', 'envelope', 'encrypted', 'packet'],
  bounds: { x: -16, y: -14, width: 32, height: 28 },
  render(options = {}) {
    const pqSeal = options.accent ?? '#8B5CF6';
    const inner = `
      <g transform="scale(1.3)">
        <rect x="-7.5" y="-5.5" width="15" height="11" rx="1.6" fill="#FFF8EC" stroke="#2B2620" stroke-width="1.3" />
        <path d="M-7 -5 L0 1.2 L7 -5" fill="none" stroke="#2B2620" stroke-width="1.1" stroke-linejoin="round" />
        <circle cx="-2.6" cy="1.6" r="3" fill="#2FBF71" stroke="#17663B" stroke-width="1" />
        <circle cx="2.6" cy="1.6" r="3" fill="${pqSeal}" stroke="#4C1D95" stroke-width="1" />
      </g>
    `;
    return wrapEntity('packet-pq-sealed', inner, options);
  },
};

export const requestPacketAsset: AssetDefinition = {
  id: 'packet-request',
  name: 'Traffic Request Token',
  category: 'packets',
  description:
    'Minimal system-design traffic token for load balancing and scale diagrams (variants: req, return, heavy, health, fail).',
  tags: ['request', 'traffic', 'heavy', 'health-check', 'probe', 'fail', 'load-balancing', 'packet'],
  bounds: { x: -12, y: -12, width: 24, height: 24 },
  defaultOptions: { variant: 'req' },
  render(options = {}) {
    const variant = (options.variant ?? 'req') as 'req' | 'return' | 'heavy' | 'health' | 'fail';
    let art = '';
    if (variant === 'heavy') {
      art = `<rect x="-6.5" y="-6.5" width="13" height="13" rx="3.6" fill="${options.accent ?? '#e8834d'}" stroke="var(--iso-ink)" stroke-width="1.7" />`;
    } else if (variant === 'health') {
      art = `<circle cx="0" cy="0" r="4.6" fill="#f4fbef" stroke="#2f8a43" stroke-width="2.2" />`;
    } else if (variant === 'return') {
      art = `<circle cx="0" cy="0" r="5" fill="${options.accent ?? '#9fd28f'}" stroke="var(--iso-ink)" stroke-width="1.6" />`;
    } else if (variant === 'fail') {
      art = `
        <circle cx="0" cy="0" r="6.5" fill="#e5534b" stroke="#8f2a22" stroke-width="1.5" />
        <path d="M-3.2 -3.2 L3.2 3.2 M3.2 -3.2 L-3.2 3.2" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" />
      `;
    } else {
      art = `<circle cx="0" cy="0" r="5" fill="${options.accent ?? '#f3b47f'}" stroke="var(--iso-ink)" stroke-width="1.6" />`;
    }
    return wrapEntity('packet-request', art, options);
  },
};

export const packetAssets: AssetDefinition[] = [
  envelopePlainAsset,
  envelopeEncryptedAsset,
  pqSealedPacketAsset,
  requestPacketAsset,
  cryptoKeyAsset,
  certShieldAsset,
  pingSignalAsset,
  padlockAsset,
  malwarePacketAsset,
  faultyUpdatePacketAsset,
  documentPacketAsset,
];
