import { apiRoutes } from '../content/api/index.js';
import { cliRoutes } from '../content/cli/index.js';
import { exampleRoutes } from '../content/examples/index.js';
import { integrationRoutes } from '../content/integrations/index.js';
import { learnRoutes } from '../content/learn/index.js';
import type { SiteRoute } from './route-types.js';

export const siteRoutes: readonly SiteRoute[] = [
  { path: '/', pageId: 'home', title: 'Velocex', summary: 'Keep your stack. Connect the moving parts.' },
  ...learnRoutes,
  ...apiRoutes,
  ...integrationRoutes,
  ...exampleRoutes,
  ...cliRoutes
];

export function routeForPageId(pageId: string): SiteRoute | undefined {
  return siteRoutes.find(route => route.pageId === pageId);
}

export function routeAtPath(path: string): SiteRoute | undefined {
  const normalized = path.endsWith('/') ? path : `${path}/`;
  return siteRoutes.find(route => route.path === normalized);
}
