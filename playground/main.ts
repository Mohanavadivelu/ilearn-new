import '../src/styles/tokens.css';
import '../src/styles/animations.css';
import './playground.css';

import {
  ALL_ASSETS,
  ASSET_REGISTRY,
  IsoStage,
  renderStandaloneSvg,
  type AssetCategory,
  type EntityState,
  type StageConfig,
} from '../src';

type ScenarioKey = 'morning' | 'tls' | 'mitm' | 'padlock' | 'world' | 'e2e' | 'pqtls' | 'lb';

const SCENARIOS: Record<ScenarioKey, { title: string; config: StageConfig }> = {
  morning: {
    title: 'Plaintext Cellular Flow',
    config: {
      viewBox: '-360 -155 720 315',
      entities: [
        {
          id: 'alice',
          assetId: 'person',
          pos: [-275, -22],
          pill: { text: 'Alice', icon: 'user', offset: [0, 28] },
          callout: { text: 'balance?', icon: 'phone', offset: [0, -90] },
        },
        {
          id: 'tower',
          assetId: 'cell-tower',
          pos: [-145, 22],
          pill: { text: 'cell tower', icon: 'signal', offset: [0, 34] },
        },
        {
          id: 'carrier',
          assetId: 'carrier-slab',
          pos: [-10, 56],
          options: { label: 'Carrier' },
        },
        {
          id: 'cloud',
          assetId: 'server-rack',
          pos: [122, 82],
          pill: { text: 'internet & cloud', icon: 'globe', offset: [0, 42] },
        },
        {
          id: 'bank',
          assetId: 'bank-building',
          pos: [262, 16],
          pill: { text: "Alice's bank", icon: 'bank', offset: [0, 38] },
        },
      ],
      links: [
        { id: 'l1', from: 'alice', to: 'tower', trimStart: 30, trimEnd: 30 },
        { id: 'l2', from: 'tower', to: 'carrier', trimStart: 30, trimEnd: 46 },
        { id: 'l3', from: 'carrier', to: 'cloud', trimStart: 42, trimEnd: 46 },
        { id: 'l4', from: 'cloud', to: 'bank', trimStart: 48, trimEnd: 52 },
      ],
      flows: [
        {
          route: ['l1', 'l2', 'l3', 'l4'],
          packetAsset: 'envelope-plain',
          returnAsset: 'envelope-plain',
          speed: 108,
          dwell: 0.16,
          bounce: true,
          scale: 1.15,
        },
      ],
    },
  },
  tls: {
    title: 'Encrypted TLS + Firewall',
    config: {
      viewBox: '-360 -150 720 295',
      entities: [
        {
          id: 'laptop',
          assetId: 'laptop',
          pos: [-265, 24],
          pill: { text: 'Client', icon: 'user', offset: [0, 34] },
          callout: { text: 'TLS 1.3', icon: 'lock', offset: [0, -68] },
        },
        {
          id: 'router',
          assetId: 'wifi-router',
          pos: [-130, 52],
          pill: { text: 'Wi-Fi Router', icon: 'signal', offset: [0, 34] },
        },
        {
          id: 'fw',
          assetId: 'firewall',
          pos: [8, 22],
          options: { state: 'active' },
          pill: { text: 'Firewall', icon: 'shield', offset: [0, 34] },
        },
        {
          id: 'dns',
          assetId: 'dns-server',
          pos: [8, -82],
          pill: { text: 'DNS', icon: 'globe', offset: [56, -16] },
        },
        {
          id: 'cloud',
          assetId: 'cloud-cluster',
          pos: [148, 42],
          pill: { text: 'API Gateway', icon: 'globe', offset: [0, 34] },
        },
        {
          id: 'db',
          assetId: 'database',
          pos: [272, 4],
          pill: { text: 'Primary DB', icon: 'lock', offset: [0, 34] },
        },
      ],
      links: [
        { id: 't1', from: 'laptop', to: 'router', trimStart: 38, trimEnd: 34, style: 'accent' },
        { id: 't2', from: 'router', to: 'fw', trimStart: 36, trimEnd: 34, style: 'accent' },
        { id: 't-dns', from: 'fw', to: 'dns', trimStart: 36, trimEnd: 28, style: 'dashed' },
        { id: 't3', from: 'fw', to: 'cloud', trimStart: 36, trimEnd: 42, style: 'accent' },
        { id: 't4', from: 'cloud', to: 'db', trimStart: 42, trimEnd: 34, style: 'accent' },
      ],
      flows: [
        {
          route: ['t1', 't2', 't3', 't4'],
          packetAsset: 'envelope-encrypted',
          returnAsset: 'envelope-encrypted',
          speed: 118,
          dwell: 0.14,
          bounce: true,
          scale: 1.15,
        },
        {
          route: ['t1', 't2', 't-dns'],
          packetAsset: 'crypto-key',
          speed: 130,
          dwell: 0.12,
          bounce: true,
          delay: 0.8,
          scale: 0.95,
        },
      ],
    },
  },
  mitm: {
    title: 'On-Path Eavesdropper',
    config: {
      viewBox: '-360 -150 720 295',
      entities: [
        {
          id: 'alice',
          assetId: 'person',
          pos: [-255, 22],
          pill: { text: 'Alice', icon: 'user', offset: [0, 28] },
        },
        {
          id: 'sw',
          assetId: 'wifi-router',
          pos: [-110, 48],
          pill: { text: 'Public Wi-Fi', icon: 'signal', offset: [0, 34] },
        },
        {
          id: 'eve',
          assetId: 'attacker',
          pos: [24, -22],
          options: { state: 'error' },
          pill: { text: 'Eve (MITM)', icon: 'alert', offset: [74, -44] },
          callout: { text: 'sniffing...', icon: 'alert', offset: [0, -90] },
        },
        {
          id: 'srv',
          assetId: 'server-rack',
          pos: [195, 36],
          pill: { text: 'Web Server', icon: 'globe', offset: [0, 42] },
        },
      ],
      links: [
        { id: 'm1', from: 'alice', to: 'sw', trimStart: 30, trimEnd: 36 },
        { id: 'm2', from: 'sw', to: 'eve', trimStart: 36, trimEnd: 32, style: 'dashed', animated: true },
        { id: 'm3', from: 'eve', to: 'srv', trimStart: 32, trimEnd: 46, style: 'dashed', animated: true },
      ],
      flows: [
        {
          route: ['m1', 'm2', 'm3'],
          packetAsset: 'envelope-plain',
          speed: 105,
          dwell: 0.25,
          bounce: true,
          scale: 1.18,
        },
      ],
    },
  },
  padlock: {
    title: 'One-Way Padlock',
    config: {
      viewBox: '-360 -150 720 295',
      entities: [
        {
          id: 'alice',
          assetId: 'person',
          pos: [-235, 16],
          pill: { text: 'Alice', icon: 'user', offset: [0, 28] },
          callout: { text: 'snaps it shut: easy', icon: 'lock', offset: [0, -90] },
        },
        {
          id: 'lock',
          assetId: 'padlock',
          pos: [-72, 42],
          pill: { text: 'her padlock', icon: 'lock', offset: [0, 34] },
        },
        {
          id: 'rig',
          assetId: 'server-rack',
          pos: [108, 42],
          pill: { text: "Eve's computers", icon: 'bolt', offset: [0, 44] },
        },
        {
          id: 'eve',
          assetId: 'attacker',
          pos: [248, 8],
          pill: { text: 'Eve', icon: 'alert', offset: [0, 28] },
          callout: { text: 'knows how it works', icon: 'globe', offset: [0, -90] },
        },
      ],
      links: [
        { id: 'p1', from: 'alice', to: 'lock', trimStart: 30, trimEnd: 38, style: 'accent' },
        { id: 'p2', from: 'eve', to: 'rig', trimStart: 32, trimEnd: 46, style: 'dashed' },
      ],
      flows: [
        {
          route: ['p1'],
          packetAsset: 'crypto-key',
          speed: 95,
          dwell: 0.4,
          bounce: true,
          scale: 0.95,
        },
      ],
    },
  },
  world: {
    title: 'What Breaks the World',
    config: {
      viewBox: '-395 -195 790 385',
      entities: [
        {
          id: 'sat',
          assetId: 'gps-satellite',
          pos: [-285, -72],
          pill: { text: 'GPS', icon: 'globe', offset: [0, 26] },
        },
        {
          id: 'bot',
          assetId: 'ai-bot',
          pos: [-295, 96],
          pill: { text: 'the Bot', icon: 'bot', offset: [0, 28] },
        },
        {
          id: 'plant',
          assetId: 'power-plant',
          pos: [-125, 118],
          pill: { text: 'power plant', icon: 'zap', offset: [0, 38] },
        },
        {
          id: 'cloud',
          assetId: 'server-rack',
          pos: [-15, -44],
          pill: { text: 'internet & cloud', icon: 'globe', offset: [0, 42] },
        },
        {
          id: 'miner',
          assetId: 'bitcoin-miner',
          pos: [122, 92],
          pill: { text: 'Bitcoin miner', icon: 'bitcoin', offset: [0, 38] },
        },
        {
          id: 'term',
          assetId: 'card-terminal',
          pos: [162, -78],
          pill: { text: 'card terminal', icon: 'card', offset: [0, -82] },
        },
        {
          id: 'qc',
          assetId: 'quantum-computer',
          pos: [305, 36],
          pill: { text: 'quantum computer', icon: 'atom', offset: [0, 44] },
        },
      ],
      links: [
        { id: 'w-sat', from: 'sat', to: 'cloud', trimStart: 46, trimEnd: 48, style: 'cut' },
        { id: 'w-bot', from: 'bot', to: 'cloud', trimStart: 34, trimEnd: 52, style: 'dashed' },
        { id: 'w-plant', from: 'plant', to: 'cloud', trimStart: 62, trimEnd: 56 },
        { id: 'w-miner', from: 'cloud', to: 'miner', trimStart: 50, trimEnd: 48 },
        { id: 'w-term', from: 'cloud', to: 'term', trimStart: 48, trimEnd: 42, style: 'accent' },
        { id: 'w-qc', from: 'qc', to: 'term', trimStart: 54, trimEnd: 44, style: 'dashed' },
      ],
      flows: [
        {
          route: ['w-plant'],
          packetAsset: 'packet-faulty-update',
          speed: 90,
          dwell: 0.25,
          bounce: true,
          scale: 1.05,
        },
        {
          route: ['w-bot'],
          packetAsset: 'packet-malware',
          speed: 110,
          dwell: 0.25,
          bounce: false,
          delay: 0.4,
          scale: 1.05,
        },
        {
          route: ['w-term'],
          packetAsset: 'envelope-encrypted',
          speed: 105,
          dwell: 0.2,
          bounce: true,
          scale: 1.1,
        },
      ],
    },
  },
  e2e: {
    title: 'E2E Encryption',
    config: {
      viewBox: '-360 -168 720 336',
      entities: [
        {
          id: 'aph',
          assetId: 'smartphone',
          pos: [-235, 62],
          options: { variant: 'chat', label: 'See you at 8?' },
          pill: { text: "Alice's phone", icon: 'phone', offset: [0, 36] },
        },
        {
          id: 'srv',
          assetId: 'service-block',
          pos: [0, 56],
          options: { variant: 'blue', label: 'Chat\nserver', icon: 'message' },
          pill: { text: 'sees sealed envelopes', icon: 'lock', offset: [0, 48] },
        },
        {
          id: 'bph',
          assetId: 'smartphone',
          pos: [235, 62],
          options: { variant: 'chat', label: 'Yes, at 8' },
          pill: { text: "Bob's phone", icon: 'phone', offset: [0, 36] },
        },
        {
          id: 'eve',
          assetId: 'attacker',
          pos: [0, -82],
          pill: { text: 'metadata only', icon: 'alert', offset: [88, -36] },
        },
      ],
      links: [
        { id: 'e-up', from: 'aph', to: 'srv', trimStart: 42, trimEnd: 62, style: 'accent' },
        { id: 'e-down', from: 'srv', to: 'bph', trimStart: 62, trimEnd: 42, style: 'accent' },
        { id: 'e-peek', from: 'srv', to: 'eve', trimStart: 38, trimEnd: 24, style: 'dashed' },
      ],
      flows: [
        {
          route: ['e-up', 'e-down'],
          packetAsset: 'envelope-encrypted',
          returnAsset: 'envelope-encrypted',
          speed: 112,
          dwell: 0.16,
          bounce: true,
          scale: 1.15,
        },
        {
          route: ['e-peek'],
          packetAsset: 'packet-document',
          speed: 75,
          dwell: 0.45,
          bounce: false,
          delay: 0.5,
          scale: 1.05,
        },
      ],
    },
  },
  pqtls: {
    title: 'Post-Quantum TLS',
    config: {
      viewBox: '-380 -175 760 355',
      entities: [
        {
          id: 'page',
          assetId: 'browser-window',
          pos: [-245, -18],
          options: { label: 'shop.example' },
          pill: { text: 'X25519MLKEM768', icon: 'shield', tone: 'violet', offset: [0, 40] },
        },
        {
          id: 'lock',
          assetId: 'padlock',
          pos: [-245, 112],
          options: { variant: 'pq' },
          pill: { text: 'Two locks, one key', icon: 'lock', offset: [0, 34] },
        },
        {
          id: 'srv',
          assetId: 'service-block',
          pos: [22, 68],
          options: { variant: 'green', label: 'Website', icon: 'globe' },
        },
        {
          id: 'eve',
          assetId: 'eavesdropper',
          pos: [85, -72],
          pill: { text: 'Eve · records', icon: 'headphones', offset: [0, 28] },
        },
        {
          id: 'arch',
          assetId: 'archive-box',
          pos: [265, -48],
          options: { variant: 'full' },
          pill: { text: 'stays sealed', icon: 'check', tone: 'green', offset: [0, 36] },
        },
      ],
      links: [
        { id: 'pq-1', from: 'page', to: 'srv', trimStart: 58, trimEnd: 62, style: 'accent' },
        { id: 'pq-tap', from: 'srv', to: 'eve', trimStart: 42, trimEnd: 34, style: 'dashed' },
        { id: 'pq-arch', from: 'eve', to: 'arch', trimStart: 32, trimEnd: 46, style: 'dashed' },
      ],
      flows: [
        {
          route: ['pq-1'],
          packetAsset: 'packet-pq-sealed',
          returnAsset: 'packet-pq-sealed',
          speed: 112,
          dwell: 0.2,
          bounce: true,
          scale: 1.15,
        },
        {
          route: ['pq-tap', 'pq-arch'],
          packetAsset: 'packet-pq-sealed',
          speed: 98,
          dwell: 0.2,
          bounce: false,
          delay: 0.55,
          scale: 1.05,
        },
      ],
    },
  },
  lb: {
    title: 'Load Balancing',
    config: {
      viewBox: '-390 -208 780 404',
      entities: [
        {
          id: 'users',
          assetId: 'user-crowd',
          pos: [-285, -36],
          pill: { text: '200,000 users', icon: 'users', offset: [0, 48] },
        },
        {
          id: 'lb2',
          assetId: 'load-balancer',
          pos: [-86, -98],
          options: { variant: 'standby', label: 'Standby\nLB' },
          pill: { text: 'STANDBY', tone: 'gray', offset: [0, -86] },
        },
        {
          id: 'lb',
          assetId: 'load-balancer',
          pos: [-48, 66],
          options: { variant: 'active', label: 'Load\nBalancer' },
          pill: { text: 'ACTIVE · VIP', icon: 'globe', tone: 'green', offset: [0, 48] },
        },
        {
          id: 'srv-a',
          assetId: 'app-server',
          pos: [165, -72],
          options: { variant: 'healthy', label: 'API A' },
        },
        {
          id: 'cpu-a',
          assetId: 'cpu-meter-pill',
          pos: [165, -162],
          options: { label: '34%' },
        },
        {
          id: 'srv-b',
          assetId: 'app-server',
          pos: [275, 42],
          options: { variant: 'overloaded', label: 'API B' },
        },
        {
          id: 'cpu-b',
          assetId: 'cpu-meter-pill',
          pos: [275, -48],
          options: { label: '96%' },
        },
        {
          id: 'srv-img',
          assetId: 'app-server',
          pos: [148, 128],
          options: { variant: 'images', label: 'Images' },
        },
        {
          id: 'cpu-img',
          assetId: 'cpu-meter-pill',
          pos: [148, 174],
          options: { label: '28%' },
        },
      ],
      links: [
        { id: 'lb-in', from: 'users', to: 'lb', trimStart: 62, trimEnd: 62 },
        { id: 'lb-beat', from: 'lb2', to: 'lb', trimStart: 42, trimEnd: 62, style: 'beat' },
        { id: 'lb-a', from: 'lb', to: 'srv-a', trimStart: 58, trimEnd: 58 },
        { id: 'lb-b', from: 'lb', to: 'srv-b', trimStart: 60, trimEnd: 60 },
        { id: 'lb-img', from: 'lb', to: 'srv-img', trimStart: 56, trimEnd: 56 },
      ],
      flows: [
        {
          route: ['lb-in', 'lb-a'],
          packetAsset: 'packet-request',
          speed: 135,
          dwell: 0.12,
          bounce: false,
          scale: 1.05,
        },
        {
          route: ['lb-in', 'lb-b'],
          packetAsset: 'packet-request',
          speed: 120,
          dwell: 0.14,
          bounce: false,
          delay: 0.45,
          scale: 1.15,
        },
        {
          route: ['lb-in', 'lb-img'],
          packetAsset: 'packet-request',
          speed: 130,
          dwell: 0.12,
          bounce: false,
          delay: 0.9,
          scale: 1.05,
        },
      ],
    },
  },
};

const CATEGORIES: Array<{ id: AssetCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'actors', label: 'Actors' },
  { id: 'network', label: 'Network' },
  { id: 'cloud', label: 'Cloud & Infra' },
  { id: 'packets', label: 'Packets & Signals' },
  { id: 'annotations', label: 'Annotations' },
];

const STATES: EntityState[] = ['idle', 'active', 'error', 'muted'];

const state = {
  theme: 'light' as 'light' | 'dark',
  scenario: 'morning' as ScenarioKey,
  playing: true,
  showGrid: true,
  category: 'all' as AssetCategory | 'all',
  query: '',
  previewState: 'idle' as EntityState,
  showAnchor: false,
  animated: true,
};

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <div class="shell">
    <header class="topbar">
      <div class="brand">
        <h1>networkin / svg-lib</h1>
        <p>${ALL_ASSETS.length} composable isometric inline-SVG assets with CSS micro-animations &amp; path-following packet stage</p>
      </div>
      <div class="toolbar-group">
        <button class="btn" id="btn-theme">Theme: Light</button>
        <button class="btn" id="btn-grid">Grid: On</button>
      </div>
    </header>

    <section class="stage-card">
      <div class="stage-card__bar">
        <span class="stage-card__title">Live Stage Demo</span>
        <div class="toolbar-group" id="scenario-buttons"></div>
        <div class="toolbar-group">
          <button class="btn btn--sm" id="btn-play">Pause Packets</button>
        </div>
      </div>
      <div class="stage-viewport" id="stage-mount"></div>
    </section>

    <section>
      <div class="catalog-header">
        <h2 id="catalog-count">Component Catalog (${ALL_ASSETS.length})</h2>
        <input type="search" class="search-input" id="search-input" name="asset-search" aria-label="Search SVG assets" placeholder="Search assets or tags..." />
      </div>

      <div class="filter-bar">
        <div class="toolbar-group" id="category-buttons"></div>
        <div class="toolbar-group">
          <div class="toolbar-group" id="state-buttons"></div>
          <button class="btn btn--sm" id="btn-anchor">Anchor: Off</button>
          <button class="btn btn--sm is-active" id="btn-anim">Animate: On</button>
        </div>
      </div>

      <div class="grid" id="catalog-grid"></div>
    </section>
  </div>
  <div class="toast" id="toast">Copied!</div>
`;

const stageMount = document.querySelector<HTMLDivElement>('#stage-mount')!;
const stage = new IsoStage(stageMount, ASSET_REGISTRY);
const toastEl = document.querySelector<HTMLDivElement>('#toast')!;
let toastTimer: number | undefined;

function showToast(msg: string) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 1700);
}

function renderStage() {
  const sc = SCENARIOS[state.scenario];
  stage.render({
    ...sc.config,
    showGrid: state.showGrid,
  });
  if (!state.playing) stage.stop();
}

function renderScenarioButtons() {
  const host = document.querySelector<HTMLDivElement>('#scenario-buttons')!;
  host.innerHTML = (Object.keys(SCENARIOS) as ScenarioKey[])
    .map(
      (key) =>
        `<button class="btn btn--sm ${state.scenario === key ? 'is-active' : ''}" data-scenario="${key}">${SCENARIOS[key].title}</button>`
    )
    .join('');
  host.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scenario = btn.dataset.scenario as ScenarioKey;
      renderScenarioButtons();
      renderStage();
    });
  });
}

function renderFilterButtons() {
  const catHost = document.querySelector<HTMLDivElement>('#category-buttons')!;
  catHost.innerHTML = CATEGORIES.map(
    (c) =>
      `<button class="btn btn--sm ${state.category === c.id ? 'is-active' : ''}" data-cat="${c.id}">${c.label}</button>`
  ).join('');
  catHost.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat as AssetCategory | 'all';
      renderFilterButtons();
      renderCatalog();
    });
  });

  const stHost = document.querySelector<HTMLDivElement>('#state-buttons')!;
  stHost.innerHTML = STATES.map(
    (s) =>
      `<button class="btn btn--sm ${state.previewState === s ? 'is-active' : ''}" data-state="${s}">${s}</button>`
  ).join('');
  stHost.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.previewState = btn.dataset.state as EntityState;
      renderFilterButtons();
      renderCatalog();
    });
  });
}

function renderCatalog() {
  const q = state.query.trim().toLowerCase();
  const filtered = ALL_ASSETS.filter((a) => {
    if (state.category !== 'all' && a.category !== state.category) return false;
    if (!q) return true;
    return (
      a.id.includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.tags.some((t) => t.includes(q))
    );
  });

  document.querySelector<HTMLHeadingElement>('#catalog-count')!.textContent =
    `Component Catalog (${filtered.length} / ${ALL_ASSETS.length})`;

  const grid = document.querySelector<HTMLDivElement>('#catalog-grid')!;
  grid.innerHTML = filtered
    .map((asset) => {
      const svg = renderStandaloneSvg(asset.id, {
        state: state.previewState,
        animated: state.animated,
        showGrid: state.showGrid,
        showAnchor: state.showAnchor,
        padding: 10,
      });

      return `
        <article class="asset-card" data-asset-card="${asset.id}">
          <div class="asset-card__preview">${svg}</div>
          <div class="asset-card__body">
            <div class="asset-card__meta">
              <span class="asset-card__name">${asset.name}</span>
              <span class="asset-card__cat">${asset.category}</span>
            </div>
            <div class="asset-card__id">${asset.id}</div>
            <p class="asset-card__desc">${asset.description}</p>
            <div class="asset-card__actions">
              <button class="btn btn--sm" data-copy-svg="${asset.id}">Copy SVG</button>
              <button class="btn btn--sm" data-copy-code="${asset.id}">Copy Import</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll<HTMLButtonElement>('[data-copy-svg]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.copySvg!;
      const markup = renderStandaloneSvg(id, { state: state.previewState, padding: 8 });
      await navigator.clipboard.writeText(markup);
      showToast(`Copied standalone <svg> for "${id}"`);
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-copy-code]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.copyCode!;
      const snippet = `import { renderAsset } from 'networkin-svg-lib';\nconst svgGroup = renderAsset('${id}', { state: '${state.previewState}' });`;
      await navigator.clipboard.writeText(snippet);
      showToast(`Copied TS snippet for "${id}"`);
    });
  });
}

// Wire top-level controls
document.querySelector<HTMLButtonElement>('#btn-theme')!.addEventListener('click', (e) => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  (e.currentTarget as HTMLButtonElement).textContent =
    `Theme: ${state.theme === 'light' ? 'Light' : 'Dark'}`;
});

document.querySelector<HTMLButtonElement>('#btn-grid')!.addEventListener('click', (e) => {
  state.showGrid = !state.showGrid;
  (e.currentTarget as HTMLButtonElement).textContent = `Grid: ${state.showGrid ? 'On' : 'Off'}`;
  renderStage();
  renderCatalog();
});

document.querySelector<HTMLButtonElement>('#btn-play')!.addEventListener('click', (e) => {
  state.playing = !state.playing;
  const btn = e.currentTarget as HTMLButtonElement;
  btn.textContent = state.playing ? 'Pause Packets' : 'Play Packets';
  if (state.playing) stage.start();
  else stage.stop();
});

document.querySelector<HTMLButtonElement>('#btn-anchor')!.addEventListener('click', (e) => {
  state.showAnchor = !state.showAnchor;
  const btn = e.currentTarget as HTMLButtonElement;
  btn.textContent = `Anchor: ${state.showAnchor ? 'On' : 'Off'}`;
  btn.classList.toggle('is-active', state.showAnchor);
  renderCatalog();
});

document.querySelector<HTMLButtonElement>('#btn-anim')!.addEventListener('click', (e) => {
  state.animated = !state.animated;
  const btn = e.currentTarget as HTMLButtonElement;
  btn.textContent = `Animate: ${state.animated ? 'On' : 'Off'}`;
  btn.classList.toggle('is-active', state.animated);
  renderCatalog();
});

document.querySelector<HTMLInputElement>('#search-input')!.addEventListener('input', (e) => {
  state.query = (e.currentTarget as HTMLInputElement).value;
  renderCatalog();
});

renderScenarioButtons();
renderFilterButtons();
renderStage();
renderCatalog();
