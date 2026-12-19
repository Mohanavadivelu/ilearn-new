import { wrapEntity } from '../core/primitives';
import type { AssetDefinition } from '../core/types';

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

export const packetAssets: AssetDefinition[] = [
  envelopePlainAsset,
  envelopeEncryptedAsset,
  cryptoKeyAsset,
  certShieldAsset,
  pingSignalAsset,
];
