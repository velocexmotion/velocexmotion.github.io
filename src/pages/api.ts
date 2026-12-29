import type { apiModules, apiSymbols } from '../api-index.js';

type ApiModule = (typeof apiModules)[number];
type ApiSymbol = (typeof apiSymbols)[number];
type ApiView = 'modules' | 'functions' | 'classes' | 'interfaces' | 'types';

const escapeHtml = (value: string): string => value.replace(/[&<>"']/gu, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[char] ?? char));

export function renderApiReference(
  view: ApiView,
  modules: readonly ApiModule[],
  symbols: readonly ApiSymbol[]
): string {
  if (view === 'modules') {
    const rows = modules.map(module =>
      `<tr><td><code>${escapeHtml(module.path)}</code></td><td>${escapeHtml(module.description)}</td></tr>`
    ).join('');
    return `<p>Choose a focused import; the root package remains curated and conflict-free.</p>
      <label class="api-filter-label" for="api-filter">Filter modules</label>
      <input id="api-filter" class="api-filter" type="search" placeholder="Search imports…" autocomplete="off">
      <table class="api-table"><thead><tr><th>Import</th><th>Purpose</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  const kinds: Record<Exclude<ApiView, 'modules'>, readonly string[]> = {
    functions: ['function'],
    classes: ['class'],
    interfaces: ['interface'],
    types: ['type', 'enum', 'namespace', 're-export', 'const']
  };
  const visible = symbols.filter(symbol => kinds[view].includes(symbol.kind));
  const rows = visible.map(symbol =>
    `<tr><td><code>${escapeHtml(symbol.name)}</code></td><td>${escapeHtml(symbol.kind)}</td><td><code>${escapeHtml(symbol.path)}</code></td></tr>`
  ).join('');
  return `<p>${visible.length} declarations from the package's built TypeScript declaration files. Search by symbol or declaration module.</p>
    <label class="api-filter-label" for="api-filter">Filter declarations</label>
    <input id="api-filter" class="api-filter" type="search" placeholder="Search ${view}…" autocomplete="off">
    <table class="api-table"><thead><tr><th>Name</th><th>Kind</th><th>Declaration module</th></tr></thead><tbody>${rows}</tbody></table>`;
}
