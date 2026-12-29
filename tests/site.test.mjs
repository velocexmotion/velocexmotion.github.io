import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve('.');
const read = path => readFile(resolve(root, path), 'utf8');
const manifest = JSON.parse(await read('dist/site-manifest.json'));
const routePaths = manifest.routes.map(route => route.path);

test('website is built against the real package without a checked-in vendor copy', async () => {
  const packageManifest = JSON.parse(await read('node_modules/velocex/package.json'));
  assert.equal(manifest.packageVersion, packageManifest.version);
  assert.equal(manifest.packageVersion, '0.1.0');
  assert.equal(manifest.repositoryUrl, 'https://github.com/LoonCodeHunter/velocex');
  assert.equal(manifest.siteUrl, 'https://velocexmotion.github.io/');
  await assert.rejects(access(resolve(root, 'dist/vendor')));
  await access(resolve(root, 'node_modules/velocex/dist/types/index.d.ts'));
});

test('all user-facing routes have crawlable static documents and canonical metadata', async () => {
  for (const path of [
    '/', '/learn/installation/', '/learn/quick-start/', '/versions/',
    '/api/modules/', '/api/functions/', '/api/classes/', '/api/interfaces/', '/api/types/',
    '/integrations/react/', '/integrations/react-dom/', '/integrations/react-aria/',
    '/apis/modules/', '/apis/react/', '/apis/react-dom/', '/apis/react-aria/',
    '/examples/', '/playground/', '/cli/', '/about/', '/roadmap/'
  ]) assert.ok(routePaths.includes(path), `Missing route ${path}`);

  assert.equal(new Set(routePaths).size, routePaths.length, 'Route paths must be unique');
  const homeHtml = await read('dist/index.html');
  assert.match(homeHtml, /rel="canonical" href="https:\/\/velocexmotion\.github\.io\/"/u);
  for (const route of manifest.routes.filter(item => item.path !== '/')) {
    const html = await read(`dist/${route.path.slice(1)}index.html`);
    assert.match(html, new RegExp(`<title>${route.title.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')} · Velocex</title>`));
    assert.match(html, /rel="canonical"/u);
    assert.equal((html.match(/rel="canonical"/gu) ?? []).length, 1, `Duplicate canonical URL on ${route.path}`);
  }
  const sitemap = await read('dist/sitemap.xml');
  assert.match(sitemap, /https:\/\/velocexmotion\.github\.io\/api\/modules\//u);
});

test('package-derived API index covers every public package export', async () => {
  const packageManifest = JSON.parse(await read('node_modules/velocex/package.json'));
  const generated = await read('src/api-index.ts');
  const rawModules = generated.match(/export const apiModules = ([\s\S]*?) as const;/u)?.[1];
  const rawSymbols = generated.match(/export const apiSymbols = ([\s\S]*?) as const;/u)?.[1];
  assert.ok(rawModules && rawSymbols);
  const modules = JSON.parse(rawModules);
  const symbols = JSON.parse(rawSymbols);
  assert.equal(modules.length, Object.keys(packageManifest.exports).length);
  assert.ok(symbols.length >= 550);
  assert.ok(modules.some(module => module.path === 'velocex/react-dom'));
  assert.ok(modules.some(module => module.path === 'velocex/react-aria'));
  const apiDocs = await read('docs/API-SYMBOLS.md');
  assert.match(apiDocs, new RegExp(`\\*\\*${symbols.length} declaration records\\*\\*`, 'u'));
  assert.match(apiDocs, /DOMAdapter/u);
  assert.match(apiDocs, /ReactAdapter/u);
  assert.match(apiDocs, /sparseVector/u);
});

test('generated site includes the working app, route navigation, playground and discoverability files', async () => {
  const html = await read('dist/index.html');
  assert.match(html, /Skip to content/u);
  assert.match(html, /\/assets\/[^"]+\.js/u);
  assert.doesNotMatch(html, /importmap|vendor\/velocex/u);
  const assetNames = await readdir(resolve(root, 'dist/assets'));
  const appJs = await readFile(resolve(root, 'dist/assets', assetNames.find(name => name.endsWith('.js'))), 'utf8');
  assert.equal((appJs.match(/Try it today:/gu) ?? []).length, 1);
  for (const feature of ['doc-search', 'theme-toggle', 'api-filter', 'motion-demo-button', 'observe-demo', 'velocity-track', 'prefers-reduced-motion', 'animateKeyframes', 'addKeyframes', 'Try it today']) {
    assert.ok(appJs.includes(feature), `Missing app feature ${feature}`);
  }
  for (const name of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'favicon.svg', 'site-manifest.json', 'docs/API-SYMBOLS.md']) {
    await access(resolve(root, 'dist', name));
  }
  const llms = await read('dist/llms-full.txt');
  assert.match(llms, /React Aria/u);
  assert.match(llms, /sparseVector/u);
  assert.match(llms, /DOMAdapter/u);
});

test('homepage explains the live package flow without stale registry warnings', async () => {
  const source = await read('src/main.ts');
  const styles = await read('src/styles/main.css');
  const assetNames = await readdir(resolve(root, 'dist/assets'));
  const appJs = await readFile(resolve(root, 'dist/assets', assetNames.find(name => name.endsWith('.js'))), 'utf8');
  assert.match(source, /class="hero-visual"/u);
  assert.match(source, /count\.value \* 2/u);
  assert.match(source, /count \* 2/u);
  assert.doesNotMatch(`${source}\n${appJs}`, /The npm registry does not yet have a published velocex package/u);
  assert.match(styles, /\.home-hero\{[^}]*grid-template-columns/u);
  assert.match(styles, /@media\(max-width:900px\)\{[\s\S]*?\.home-hero\{grid-template-columns:minmax\(0,1fr\)/u);
  assert.match(styles, /@media\(max-width:720px\)\{[\s\S]*?\.home-hero/u);
});

test('website favicon preserves the supplied PNG bytes', async () => {
  const svg = await read('public/favicon.svg');
  const payload = svg.match(/data:image\/png;base64,([^"]+)/u)?.[1];
  assert.ok(payload, 'Embedded PNG payload is missing');
  assert.equal(createHash('sha256').update(Buffer.from(payload, 'base64')).digest('hex'), '4016926ea87ed2a785d2097029e7e8f6445a73cc50b18afed6d7916224e6b054');
  assert.equal(await read('public/favicon.svg'), await read('../velocex/favicon.svg'));
});

test('GitHub Pages deployment remains manual and checks out the package sibling', async () => {
  const workflow = await read('.github/workflows/deploy.yml');
  assert.match(workflow, /workflow_dispatch:/u);
  assert.doesNotMatch(workflow, /^\s+push:/mu);
  assert.match(workflow, /repository: LoonCodeHunter\/velocex/u);
  assert.match(workflow, /path: velocex-website/u);
  assert.match(workflow, /path: velocex/u);
});

test('website CI checks out and builds the sibling package before site tests', async () => {
  const workflow = await read('.github/workflows/ci.yml');
  assert.match(workflow, /repository: LoonCodeHunter\/velocex/u);
  assert.match(workflow, /path: velocex-website/u);
  assert.match(workflow, /path: velocex/u);
  assert.match(workflow, /working-directory: velocex[\s\S]*?run: npm run build/u);
  assert.match(workflow, /working-directory: velocex-website[\s\S]*?run: npm test/u);
});

test('application source does not evaluate arbitrary code', async () => {
  const source = await read('src/main.ts');
  assert.doesNotMatch(source, /(?:\beval\s*\(|new\s+Function\s*\()/u);
});

test('mobile navigation exposes an accessible dismissible drawer at narrow breakpoints', async () => {
  const source = await read('src/main.ts');
  const styles = await read('src/styles/main.css');
  assert.match(source, /aria-label','Close documentation navigation'/u);
  assert.match(source, /mobileMenu\?\.setAttribute\('aria-expanded'/u);
  assert.match(source, /navigationBackdrop\.addEventListener\('click'/u);
  assert.match(source, /if\(event\.key==='Escape'\)closeMobileNavigation/u);
  assert.match(styles, /@media\(max-width:720px\)/u);
  assert.match(styles, /@media\(max-width:900px\) and \(min-width:721px\)/u);
  assert.match(styles, /\.sidebar-backdrop:not\(\[hidden\]\)/u);
  assert.match(styles, /\.navigation-open\{overflow:hidden\}/u);
  assert.match(styles, /\.search-trigger\{width:38px;flex:0 0 38px\}/u);
  assert.match(styles, /\.search-trigger::before\{content:"";width:11px;height:11px;border:2px solid currentColor;border-radius:50%\}/u);
  assert.match(styles, /\.search-trigger::after\{content:"";position:absolute;left:21px;top:22px;width:6px;height:2px/u);
  assert.match(styles, /\.sidebar-bottom\{position:static;bottom:auto\}/u);
});
