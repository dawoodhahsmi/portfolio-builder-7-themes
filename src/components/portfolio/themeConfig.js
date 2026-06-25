export const PORTFOLIO_THEMES = [
  // ── Original 3 themes ──
  {
    id: 'neon-developer',
    label: 'Neon Developer',
    short: 'Code-first neon',
    colors: ['#050014', '#00F0FF', '#FF006E'],
  },
  {
    id: 'editorial-orange',
    label: 'Editorial Orange',
    short: 'Bold editorial',
    colors: ['#FAFAFA', '#FF6B35', '#004E89'],
  },
  {
    id: 'creative-visionary',
    label: 'Creative Visionary',
    short: 'Immersive creative',
    colors: ['#0A0E27', '#FF6B35', '#F7B801'],
  },
  // ── 4 new HTML-based themes ──
  {
    id: 'neon-signal',
    label: 'Neon Signal',
    short: 'Orange + cyan grid, editorial brutalism',
    colors: ['#050810', '#ff5a0a', '#52dcff'],
  },
  {
    id: 'cyber-ultimate',
    label: 'Cyber Ultimate',
    short: '3D hackathon, cyan + violet glitch',
    colors: ['#020510', '#00F5FF', '#B400FF'],
  },
  {
    id: 'aurora-mesh',
    label: 'Aurora Mesh',
    short: 'Soft mesh gradients, WebGL hero',
    colors: ['#0a0a0f', '#ff6b35', '#3b82f6'],
  },
  {
    id: 'ember-plasma',
    label: 'Ember Plasma',
    short: 'Ember + plasma aurora, motion-rich',
    colors: ['#0b0a13', '#ff7a3c', '#c83bff'],
  },
];

export const HTML_THEME_IDS = ['neon-signal', 'cyber-ultimate', 'aurora-mesh', 'ember-plasma'];

export const DEFAULT_THEME = PORTFOLIO_THEMES[0].id;

export function getPortfolioTheme(id) {
  return PORTFOLIO_THEMES.find((theme) => theme.id === id) || PORTFOLIO_THEMES[0];
}

export function isHtmlTheme(id) {
  return HTML_THEME_IDS.includes(id);
}
