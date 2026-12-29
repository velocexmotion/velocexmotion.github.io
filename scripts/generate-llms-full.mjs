import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = resolve('.');
const server = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true }
});

try {
  const [{ pages }, { apiModules }] = await Promise.all([
    server.ssrLoadModule('/src/content/pages.ts'),
    server.ssrLoadModule('/src/api-index.ts')
  ]);
  const decode = text => text.replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/&quot;/gu, '"').replace(/&#39;/gu, "'").replace(/&amp;/gu, '&');
  const plain = html => decode(html.replace(/<pre><code>/gu, '\n```\n').replace(/<\/code><\/pre>/gu, '\n```\n').replace(/<\/(?:p|h[1-6]|li|tr|section|div)>/gu, '\n').replace(/<li>/gu, '- ').replace(/<th>/gu, '| ').replace(/<td>/gu, '| ').replace(/<[^>]+>/gu, ' ').replace(/[ \t]+\n/gu, '\n').replace(/\n{3,}/gu, '\n\n').trim());
  let output = await readFile(resolve(root, 'public/llms.txt'), 'utf8');
  output += '\n\n# Complete documentation pages\n\n';
  for (const page of pages) output += `## ${page.title}\n\n${page.summary}\n\n${plain(page.html)}\n\n`;
  output += '\n\n# API entry points\n\n';
  for (const module of apiModules) output += `- \`${module.path}\` — ${module.description}\n`;
  output += `\n\n# Full API declaration index\n\n${await readFile(resolve(root, 'docs/API-SYMBOLS.md'), 'utf8')}`;
  await writeFile(resolve(root, 'public/llms-full.txt'), output);
  console.log(`Generated llms-full.txt with ${pages.length} documentation pages and ${apiModules.length} package entry points.`);
} finally {
  await server.close();
}
