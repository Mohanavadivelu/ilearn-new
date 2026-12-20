import { miniIcon, pillLabel, speechBubble, wrapEntity } from '../core/primitives';
import type { AssetDefinition } from '../core/types';

export const pillLabelAsset: AssetDefinition = {
  id: 'pill-label',
  name: 'Pill Label',
  category: 'annotations',
  description: 'Rounded entity caption pill with optional micro-icon.',
  tags: ['label', 'pill', 'caption', 'tag', 'annotation'],
  bounds: { x: -64, y: -18, width: 128, height: 38 },
  defaultOptions: { label: 'cell tower', icon: 'signal' },
  render(options = {}) {
    const inner = pillLabel({
      text: options.label ?? 'cell tower',
      icon: options.icon ?? 'signal',
    });
    return wrapEntity('pill-label', inner, options);
  },
};

export const speechBubbleAsset: AssetDefinition = {
  id: 'speech-bubble',
  name: 'Speech Callout',
  category: 'annotations',
  description: 'Floating speech bubble callout for requests, queries, and prompts.',
  tags: ['callout', 'speech', 'bubble', 'query', 'annotation'],
  bounds: { x: -64, y: -20, width: 128, height: 44 },
  defaultOptions: { label: 'balance?', icon: 'phone' },
  render(options = {}) {
    const inner = speechBubble({
      text: options.label ?? 'balance?',
      icon: options.icon ?? 'phone',
    });
    return wrapEntity('speech-bubble', inner, options);
  },
};

export const statusBadgeAsset: AssetDefinition = {
  id: 'status-badge',
  name: 'Status Badge',
  category: 'annotations',
  description:
    'Compact circular link/entity badge (variants: default icon, closed, open, pq, broken, pwned).',
  tags: ['badge', 'status', 'check', 'alert', 'lock', 'pq', 'broken', 'pwned', 'skull', 'annotation'],
  bounds: { x: -16, y: -16, width: 32, height: 32 },
  defaultOptions: { icon: 'check', variant: 'default' },
  render(options = {}) {
    const variant = (options.variant ?? 'default') as
      | 'default'
      | 'closed'
      | 'open'
      | 'pq'
      | 'broken'
      | 'pwned';
    let bg = 'var(--iso-pill-bg)';
    let glyph = miniIcon(options.icon ?? 'check', 0, 0, 1);

    if (variant === 'closed') {
      bg = '#dcefd2';
      glyph = `<g stroke="#24521c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M-2.6 -0.8 V-3.2 A2.6 2.6 0 0 1 2.6 -3.2 V-0.8" />
        <rect x="-4.4" y="-0.8" width="8.8" height="6.2" rx="1.3" />
      </g>`;
    } else if (variant === 'open') {
      bg = '#fbe5bd';
      glyph = `<g stroke="#6d4a0c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M-2.6 -0.8 V-3.4 A2.6 2.6 0 0 1 2.4 -4.5" />
        <rect x="-4.4" y="-0.8" width="8.8" height="6.2" rx="1.3" />
      </g>`;
    } else if (variant === 'pq') {
      bg = '#e7ddf5';
      glyph = `<g stroke="#47306f" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M0 -5.6 L4.8 -3.6 V0.6 C4.8 3.6 2.5 5.2 0 6.1 C-2.5 5.2 -4.8 3.6 -4.8 0.6 V-3.6 Z" />
        <path d="M-2.1 0.4 L-0.5 2 L2.4 -1.3" />
      </g>`;
    } else if (variant === 'broken') {
      bg = '#f8d5cf';
      glyph = `<g stroke="#8f2a22" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M-2.6 -0.8 V-3.2 A2.6 2.6 0 0 1 2.2 -4.4" />
        <rect x="-4.4" y="-0.8" width="8.8" height="6.2" rx="1.3" />
        <path d="M-5.8 6.4 L5.8 -6.4" stroke-width="1.95" />
      </g>`;
    } else if (variant === 'pwned') {
      bg = '#E5484D';
      glyph = `<g>
        <path d="M-5.2 -1 A5.2 5.2 0 1 1 5.2 -1 Q5.2 1.8 3.2 2.9 V5 H-3.2 V2.9 Q-5.2 1.8 -5.2 -1 Z" fill="#FFFFFF" />
        <circle cx="-2.1" cy="-1.2" r="1.45" fill="#E5484D" />
        <circle cx="2.1" cy="-1.2" r="1.45" fill="#E5484D" />
        <path d="M-1.4 3.7 V5 M0 3.7 V5 M1.4 3.7 V5" stroke="#E5484D" stroke-width="0.75" />
      </g>`;
    }

    const inner = `
      <circle cx="0" cy="1.8" r="11" fill="var(--iso-pill-shadow)" />
      <circle cx="0" cy="0" r="11" fill="${bg}" stroke="var(--iso-ink)" stroke-width="1.6" />
      ${glyph}
    `;
    return wrapEntity('status-badge', inner, options);
  },
};

export const annotationAssets: AssetDefinition[] = [
  pillLabelAsset,
  speechBubbleAsset,
  statusBadgeAsset,
];
