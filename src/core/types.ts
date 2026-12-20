export type AssetCategory =
  | 'actors'
  | 'network'
  | 'cloud'
  | 'packets'
  | 'annotations';

export type EntityState = 'idle' | 'active' | 'error' | 'muted';

export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AssetRenderOptions {
  /** Visual state applied via `.iso-ent--<state>` */
  state?: EntityState;
  /** Optional primary accent color override (CSS color or var) */
  accent?: string;
  /** Optional label text embedded in the asset (e.g., Carrier slab or Pill label) */
  label?: string;
  /** Optional small icon name for labels/bubbles */
  icon?:
    | 'phone'
    | 'user'
    | 'signal'
    | 'globe'
    | 'bank'
    | 'lock'
    | 'shield'
    | 'bolt'
    | 'check'
    | 'alert'
    | 'card'
    | 'zap'
    | 'atom'
    | 'bot'
    | 'bitcoin'
    | 'message'
    | 'skull'
    | 'headphones'
    | 'inbox'
    | 'users'
    | 'gauge'
    | 'split'
    | 'replay'
    | 'hourglass';
  /** Toggle CSS animations (default: true) */
  animated?: boolean;
  /** Optional asset-specific visual variant (e.g. padlock: 'closed' | 'open' | 'broken' | 'pq') */
  variant?: string;
  /** Additional SVG class names */
  className?: string;
  /** Uniform scale multiplier (default: 1) */
  scale?: number;
}

export interface AssetDefinition {
  /** Unique kebab-case identifier (e.g. "cell-tower") */
  id: string;
  /** Human-readable display name */
  name: string;
  /** Library category */
  category: AssetCategory;
  /** Short description for gallery and docs */
  description: string;
  /** Search tags */
  tags: string[];
  /** Recommended bounding box around local anchor (0, 0) for standalone export & thumbnails */
  bounds: Bounds;
  /** Default options shown in gallery previews */
  defaultOptions?: AssetRenderOptions;
  /** Render the SVG inner markup anchored at (0, 0) */
  render: (options?: AssetRenderOptions) => string;
}

export interface IsoPoint {
  x: number;
  y: number;
}

export interface StageEntityConfig {
  id: string;
  assetId: string;
  /** Isometric grid coordinates (gx, gy) or direct screen (x, y) */
  grid?: [number, number];
  pos?: [number, number];
  options?: AssetRenderOptions;
  /** Optional pill label positioned below or above the entity */
  pill?: {
    text: string;
    icon?: AssetRenderOptions['icon'];
    tone?: 'paper' | 'green' | 'amber' | 'red' | 'violet' | 'gray';
    offset?: [number, number];
  };
  /** Optional speech callout positioned above the entity */
  callout?: {
    text: string;
    icon?: AssetRenderOptions['icon'];
    offset?: [number, number];
  };
}

export interface StageLinkConfig {
  id: string;
  from: string;
  to: string;
  /** Pixel shortening from each endpoint so arrows stop cleanly outside entities */
  trimStart?: number;
  trimEnd?: number;
  /** Optional vertical/curve offset in pixels */
  curve?: number;
  style?: 'solid' | 'dashed' | 'accent' | 'muted' | 'cut' | 'beat';
  animated?: boolean;
  arrow?: boolean;
}

export interface PacketFlowConfig {
  /** Ordered list of link IDs the packet traverses */
  route: string[];
  /** Asset ID from the packets category (e.g. 'envelope-plain', 'envelope-encrypted') */
  packetAsset?: string;
  /** Return asset ID if bounce=true */
  returnAsset?: string;
  /** Travel speed in SVG units per second (default: 120) */
  speed?: number;
  /** Pause in seconds at intermediate hops (default: 0.16) */
  dwell?: number;
  /** Reverse direction back to origin on completion (default: false) */
  bounce?: boolean;
  /** Loop continuously (default: true) */
  loop?: boolean;
  /** Initial delay in seconds */
  delay?: number;
  /** Scale of the packet graphic (default: 1.15) */
  scale?: number;
}
