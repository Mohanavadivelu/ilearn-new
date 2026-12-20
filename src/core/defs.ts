import { TILE_H, TILE_W } from './iso';

/**
 * Returns the shared `<defs>` block that should be mounted once inside any
 * `<svg class="iso-stage">` (or standalone exported `<svg>`).
 *
 * All IDs are prefixed with `iso-` to avoid collisions with host pages.
 */
export function getSharedDefs(): string {
  const halfW = TILE_W / 2;
  const halfH = TILE_H / 2;

  return `<defs class="iso-defs">
  <!-- Material isometric gradients -->
  <linearGradient id="iso-slab-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-slab-top)" />
    <stop offset="100%" stop-color="var(--iso-slab-left)" />
  </linearGradient>
  <linearGradient id="iso-slab-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-slab-left)" />
    <stop offset="100%" stop-color="var(--iso-slab-right)" />
  </linearGradient>

  <linearGradient id="iso-dark-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-dark-top)" />
    <stop offset="100%" stop-color="var(--iso-dark-left)" />
  </linearGradient>
  <linearGradient id="iso-dark-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-dark-left)" />
    <stop offset="100%" stop-color="var(--iso-dark-right)" />
  </linearGradient>

  <linearGradient id="iso-teal-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-teal-light)" />
    <stop offset="100%" stop-color="var(--iso-teal)" />
  </linearGradient>
  <linearGradient id="iso-teal-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-teal)" />
    <stop offset="100%" stop-color="var(--iso-teal-dark)" />
  </linearGradient>

  <linearGradient id="iso-blue-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-blue-light)" />
    <stop offset="100%" stop-color="var(--iso-blue)" />
  </linearGradient>
  <linearGradient id="iso-blue-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-blue)" />
    <stop offset="100%" stop-color="var(--iso-blue-dark)" />
  </linearGradient>

  <linearGradient id="iso-red-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-red-light)" />
    <stop offset="100%" stop-color="var(--iso-red)" />
  </linearGradient>
  <linearGradient id="iso-red-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-red)" />
    <stop offset="100%" stop-color="var(--iso-red-dark)" />
  </linearGradient>

  <linearGradient id="iso-amber-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-amber-light)" />
    <stop offset="100%" stop-color="var(--iso-amber)" />
  </linearGradient>
  <linearGradient id="iso-amber-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-amber)" />
    <stop offset="100%" stop-color="var(--iso-amber-dark)" />
  </linearGradient>

  <linearGradient id="iso-metal-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-metal-top)" />
    <stop offset="100%" stop-color="var(--iso-metal-left)" />
  </linearGradient>
  <linearGradient id="iso-metal-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="var(--iso-metal-left)" />
    <stop offset="100%" stop-color="var(--iso-metal-right)" />
  </linearGradient>

  <!-- Soft pastel prism gradients (Load Balancer, App Server, Media, Crowd Slab) -->
  <linearGradient id="iso-pastel-orange-top" x1="0%" y1="0%" x2="35%" y2="100%">
    <stop offset="0%" stop-color="#fee6cc" />
    <stop offset="100%" stop-color="#fcd4ad" />
  </linearGradient>
  <linearGradient id="iso-pastel-orange-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#f9c697" />
    <stop offset="100%" stop-color="#f3b47f" />
  </linearGradient>

  <linearGradient id="iso-pastel-blue-top" x1="0%" y1="0%" x2="35%" y2="100%">
    <stop offset="0%" stop-color="#dfebf9" />
    <stop offset="100%" stop-color="#cde0f5" />
  </linearGradient>
  <linearGradient id="iso-pastel-blue-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#bcd3ef" />
    <stop offset="100%" stop-color="#a9c5e8" />
  </linearGradient>

  <linearGradient id="iso-pastel-yellow-top" x1="0%" y1="0%" x2="35%" y2="100%">
    <stop offset="0%" stop-color="#fff3d6" />
    <stop offset="100%" stop-color="#fee7b8" />
  </linearGradient>
  <linearGradient id="iso-pastel-yellow-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fcdb9c" />
    <stop offset="100%" stop-color="#f6cd82" />
  </linearGradient>

  <linearGradient id="iso-pastel-slab-top" x1="0%" y1="0%" x2="35%" y2="100%">
    <stop offset="0%" stop-color="#f7f0e7" />
    <stop offset="100%" stop-color="#f0e7dc" />
  </linearGradient>
  <linearGradient id="iso-pastel-slab-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#ece2d5" />
    <stop offset="100%" stop-color="#e3d7c8" />
  </linearGradient>

  <!-- Soft ground shadow & state filters -->
  <filter id="iso-blur-sm" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="2" />
  </filter>
  <filter id="iso-blur-md" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="4" />
  </filter>
  <filter id="iso-blur-lg" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="6.5" />
  </filter>
  <filter id="iso-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="8.5" />
  </filter>

  <filter id="iso-glow" x="-35%" y="-35%" width="170%" height="170%">
    <feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="#1d9a86" flood-opacity="0.55" />
  </filter>

  <filter id="iso-error-tint" x="-35%" y="-35%" width="170%" height="170%">
    <feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="#d9483b" flood-opacity="0.6" />
  </filter>

  <!-- Arrowhead markers -->
  <marker id="iso-arrow" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
    <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="var(--iso-ink)" />
  </marker>
  <marker id="iso-arrow-accent" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
    <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="var(--iso-teal)" />
  </marker>
  <marker id="iso-arrow-muted" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
    <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="var(--iso-muted)" />
  </marker>

  <!-- Isometric diamond background grid -->
  <pattern id="iso-grid" width="${TILE_W}" height="${TILE_H}" patternUnits="userSpaceOnUse">
    <path d="M0 ${halfH} L${halfW} 0 L${TILE_W} ${halfH} L${halfW} ${TILE_H} Z"
      fill="none" stroke="var(--iso-grid)" stroke-width="0.9" />
  </pattern>
  <radialGradient id="iso-grid-fade" cx="50%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
    <stop offset="78%" stop-color="#ffffff" stop-opacity="0.85" />
    <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
  </radialGradient>
  <mask id="iso-grid-mask">
    <rect x="-5000" y="-5000" width="10000" height="10000" fill="url(#iso-grid-fade)" />
  </mask>
</defs>`;
}
