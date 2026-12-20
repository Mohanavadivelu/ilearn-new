import { getSharedDefs } from './defs';
import { iso, isoDepth, round } from './iso';
import { pillLabel, speechBubble } from './primitives';
import type {
  AssetDefinition,
  PacketFlowConfig,
  StageEntityConfig,
  StageLinkConfig,
} from './types';

export interface StageConfig {
  viewBox?: string;
  showGrid?: boolean;
  entities: StageEntityConfig[];
  links?: StageLinkConfig[];
  flows?: PacketFlowConfig[];
}

interface ActivePacket {
  flow: PacketFlowConfig;
  el: SVGGElement;
  routeIndex: number;
  reverse: boolean;
  dist: number;
  dwellLeft: number;
  delayLeft: number;
  done: boolean;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Lightweight, framework-agnostic SVG stage renderer with depth-sorted
 * isometric entities, trimmed vector links, and smooth path-following packets.
 */
export class IsoStage {
  private container: HTMLElement;
  private registry: Map<string, AssetDefinition>;
  private svgEl: SVGSVGElement | null = null;
  private linkPaths = new Map<string, SVGPathElement>();
  private packets: ActivePacket[] = [];
  private rafId: number | null = null;
  private lastTs = 0;

  constructor(container: HTMLElement, registry: Map<string, AssetDefinition>) {
    this.container = container;
    this.registry = registry;
  }

  render(config: StageConfig): SVGSVGElement {
    this.stop();
    this.linkPaths.clear();
    this.packets = [];

    const viewBox = config.viewBox ?? '-380 -180 760 360';
    const showGrid = config.showGrid ?? true;

    // Resolve entity coordinates & sort back-to-front
    const resolved = config.entities.map((ent) => {
      const pt = ent.pos
        ? { x: ent.pos[0], y: ent.pos[1] }
        : ent.grid
          ? iso(ent.grid[0], ent.grid[1])
          : { x: 0, y: 0 };
      const depth = ent.grid ? isoDepth(ent.grid[0], ent.grid[1]) : pt.y;
      return { ent, pt, depth };
    });

    const entityPos = new Map(resolved.map((r) => [r.ent.id, r.pt]));
    const sorted = [...resolved].sort((a, b) => a.depth - b.depth);

    // Build link SVG paths
    const linksMarkup = (config.links ?? [])
      .map((link) => {
        const a = entityPos.get(link.from);
        const b = entityPos.get(link.to);
        if (!a || !b) return '';

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;

        const trimS = link.trimStart ?? 34;
        const trimE = link.trimEnd ?? 38;
        const sx = round(a.x + ux * trimS);
        const sy = round(a.y + uy * trimS);
        const ex = round(b.x - ux * trimE);
        const ey = round(b.y - uy * trimE);

        let d = `M ${sx} ${sy} L ${ex} ${ey}`;
        if (link.curve) {
          const mx = round((sx + ex) / 2 - uy * link.curve);
          const my = round((sy + ey) / 2 + ux * link.curve);
          d = `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
        }

        const style = link.style ?? 'solid';
        const cls = [
          'iso-link',
          style === 'dashed' ? 'iso-link--dashed' : '',
          style === 'accent' ? 'iso-link--accent' : '',
          style === 'muted' ? 'iso-link--muted' : '',
          style === 'cut' ? 'iso-link--cut' : '',
          style === 'beat' ? 'iso-link--beat' : '',
          link.animated ? 'iso-link--animated' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const marker =
          link.arrow === false || style === 'cut' || style === 'beat'
            ? ''
            : style === 'accent'
              ? ' marker-end="url(#iso-arrow-accent)"'
              : style === 'muted'
                ? ' marker-end="url(#iso-arrow-muted)"'
                : ' marker-end="url(#iso-arrow)"';

        return `<path data-link="${link.id}" class="${cls}" d="${d}"${marker} />`;
      })
      .join('\n');

    // Build entity markup
    const entitiesMarkup = sorted
      .map(({ ent, pt }) => {
        const def = this.registry.get(ent.assetId);
        if (!def) return '';
        const rendered = def.render(ent.options);
        return `<g data-id="${ent.id}" transform="translate(${round(pt.x)} ${round(pt.y)})">${rendered}</g>`;
      })
      .join('\n');

    // Build overlay pills & callouts
    const overlaysMarkup = sorted
      .map(({ ent, pt }) => {
        const parts: string[] = [];
        if (ent.pill) {
          const [ox, oy] = ent.pill.offset ?? [0, 34];
          parts.push(
            pillLabel({
              text: ent.pill.text,
              icon: ent.pill.icon,
              tone: ent.pill.tone,
              cx: round(pt.x + ox),
              cy: round(pt.y + oy),
            })
          );
        }
        if (ent.callout) {
          const [ox, oy] = ent.callout.offset ?? [0, -78];
          parts.push(
            speechBubble({
              text: ent.callout.text,
              icon: ent.callout.icon,
              cx: round(pt.x + ox),
              cy: round(pt.y + oy),
            })
          );
        }
        return parts.join('\n');
      })
      .filter(Boolean)
      .join('\n');

    this.container.innerHTML = `<svg class="iso-stage" viewBox="${viewBox}" role="img" aria-label="Isometric network diagram">
  ${getSharedDefs()}
  ${showGrid ? '<rect class="iso-stage-grid" x="-5000" y="-5000" width="10000" height="10000" fill="url(#iso-grid)" mask="url(#iso-grid-mask)" />' : ''}
  <g class="layer-links">${linksMarkup}</g>
  <g class="layer-ents">${entitiesMarkup}</g>
  <g class="layer-packets"></g>
  <g class="layer-over">${overlaysMarkup}</g>
</svg>`;

    const svg = this.container.querySelector('svg');
    if (!svg) throw new Error('Failed to create IsoStage SVG element');
    this.svgEl = svg;

    svg.querySelectorAll<SVGPathElement>('.layer-links path[data-link]').forEach((p) => {
      const id = p.getAttribute('data-link');
      if (id) this.linkPaths.set(id, p);
    });

    const packetLayer = svg.querySelector('.layer-packets');
    if (packetLayer && config.flows?.length) {
      for (const flow of config.flows) {
        if (!flow.route.length) continue;
        const el = document.createElementNS(SVG_NS, 'g');
        el.setAttribute('class', 'iso-pkt');
        el.style.opacity = '0';
        this.setPacketArt(el, flow.packetAsset ?? 'envelope-plain', flow.scale ?? 1.15);
        packetLayer.appendChild(el);
        this.packets.push({
          flow,
          el,
          routeIndex: 0,
          reverse: false,
          dist: 0,
          dwellLeft: 0,
          delayLeft: flow.delay ?? 0,
          done: false,
        });
      }
      this.start();
    }

    return svg;
  }

  private setPacketArt(el: SVGGElement, assetId: string, scale: number) {
    const def = this.registry.get(assetId);
    const inner = def ? def.render({ scale }) : '';
    el.innerHTML = inner;
  }

  start() {
    if (this.rafId !== null || !this.packets.length) return;
    this.lastTs = performance.now();
    const loop = (ts: number) => {
      const dt = Math.min(0.08, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      this.stepPackets(dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  destroy() {
    this.stop();
    this.container.innerHTML = '';
    this.svgEl = null;
  }

  getSvgElement(): SVGSVGElement | null {
    return this.svgEl;
  }

  private stepPackets(dt: number) {
    for (const pkt of this.packets) {
      if (pkt.done) continue;

      if (pkt.delayLeft > 0) {
        pkt.delayLeft -= dt;
        continue;
      }

      if (pkt.dwellLeft > 0) {
        pkt.dwellLeft -= dt;
        pkt.el.style.opacity = '0';
        continue;
      }

      const route = pkt.flow.route;
      const linkId = route[pkt.routeIndex];
      const pathEl = this.linkPaths.get(linkId);
      if (!pathEl) continue;

      const totalLen = pathEl.getTotalLength();
      const speed = pkt.flow.speed ?? 115;
      pkt.dist += speed * dt;

      if (pkt.dist >= totalLen) {
        // Reached end of current segment
        pkt.dist = 0;
        pkt.dwellLeft = pkt.flow.dwell ?? 0.16;

        if (!pkt.reverse) {
          if (pkt.routeIndex < route.length - 1) {
            pkt.routeIndex += 1;
          } else if (pkt.flow.bounce) {
            pkt.reverse = true;
            pkt.dwellLeft = (pkt.flow.dwell ?? 0.16) * 2.2;
            const retAsset = pkt.flow.returnAsset ?? pkt.flow.packetAsset ?? 'envelope-plain';
            this.setPacketArt(pkt.el, retAsset, pkt.flow.scale ?? 1.15);
          } else if (pkt.flow.loop !== false) {
            pkt.routeIndex = 0;
            pkt.dwellLeft = 0.45;
          } else {
            pkt.el.style.opacity = '0';
            pkt.done = true;
          }
        } else {
          if (pkt.routeIndex > 0) {
            pkt.routeIndex -= 1;
          } else if (pkt.flow.loop !== false) {
            pkt.reverse = false;
            pkt.dwellLeft = 0.55;
            this.setPacketArt(
              pkt.el,
              pkt.flow.packetAsset ?? 'envelope-plain',
              pkt.flow.scale ?? 1.15
            );
          } else {
            pkt.el.style.opacity = '0';
            pkt.done = true;
          }
        }
        continue;
      }

      const sampleAt = pkt.reverse ? Math.max(0, totalLen - pkt.dist) : pkt.dist;
      const pt = pathEl.getPointAtLength(sampleAt);
      pkt.el.setAttribute('transform', `translate(${round(pt.x)} ${round(pt.y)})`);
      pkt.el.style.opacity = '1';
    }
  }
}
