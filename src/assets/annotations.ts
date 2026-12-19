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
  description: 'Compact circular icon badge for link annotations (verified, encrypted, alert).',
  tags: ['badge', 'status', 'check', 'alert', 'lock', 'annotation'],
  bounds: { x: -16, y: -16, width: 32, height: 32 },
  defaultOptions: { icon: 'check' },
  render(options = {}) {
    const icon = options.icon ?? 'check';
    const inner = `
      <circle cx="0" cy="1.5" r="11" fill="var(--iso-pill-shadow)" />
      <circle cx="0" cy="0" r="11" fill="var(--iso-pill-bg)" stroke="var(--iso-ink)" stroke-width="1.65" />
      ${miniIcon(icon, 0, 0, 1)}
    `;
    return wrapEntity('status-badge', inner, options);
  },
};

export const annotationAssets: AssetDefinition[] = [
  pillLabelAsset,
  speechBubbleAsset,
  statusBadgeAsset,
];
