import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createServer } from 'vite';

const root = resolve('.');
const outputRoot = resolve(root, 'dist');
const siteUrl = (process.env.SITE_URL ?? 'https://velocexmotion.github.io/').replace(/\/?$/u, '/');
const repositoryUrl = process.env.PACKAGE_REPOSITORY_URL ?? 'https://github.com/LoonCodeHunter/velocex';
const escapeHtml = value => String(value).replace(/[&<>"']/gu, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const escapeXml = value => escapeHtml(value);
const server = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true }
});

try {
  const { siteRoutes } = await server.ssrLoadModule('/src/lib/routes.ts');
  const packageInfo = JSON.parse(await readFile(resolve(root, 'node_modules/velocex/package.json'), 'utf8'));
  const indexHtml = (await readFile(resolve(outputRoot, 'index.html'), 'utf8'))
    .replaceAll('https://github.com/LoonCodeHunter/velocex', repositoryUrl);

  for (const route of siteRoutes) {
    if (route.path === '/') continue;
    const canonical = new URL(route.path, siteUrl).href;
    const routeHtml = indexHtml
      .replace(/<title>[^<]*<\/title>/u, `<title>${escapeHtml(route.title)} · Velocex</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/u, `<meta name="description" content="${escapeHtml(route.summary)}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/u, `<link rel="canonical" href="${escapeHtml(canonical)}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/u, `<meta property="og:title" content="${escapeHtml(route.title)} · Velocex" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/u, `<meta property="og:description" content="${escapeHtml(route.summary)}" />`);
    const destination = resolve(outputRoot, route.path.slice(1), 'index.html');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, routeHtml);
  }

  const urls = siteRoutes.map(route => `  <url><loc>${escapeXml(new URL(route.path, siteUrl).href)}</loc></url>`).join('\n');
  await writeFile(resolve(outputRoot, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  const robotsPath = resolve(outputRoot, 'robots.txt');
  const robots = await readFile(robotsPath, 'utf8');
  await writeFile(robotsPath, robots.replaceAll('${SITE_URL}', siteUrl));
  await writeFile(resolve(outputRoot, 'site-manifest.json'), `${JSON.stringify({
    name: 'Velocex Documentation',
    version: '0.1.0',
    packageVersion: packageInfo.version,
    siteUrl,
    repositoryUrl,
    routes: siteRoutes.map(({ path, pageId, title }) => ({ path, pageId, title }))
  }, null, 2)}\n`);

  console.log(`Generated ${siteRoutes.length - 1} static route documents, sitemap, robots.txt, and site manifest.`);
} finally {
  await server.close();
}
