import { siteRoutes } from '../lib/routes.js';

const pagesIn = (prefix: string) => siteRoutes
  .filter(route => route.path.startsWith(prefix))
  .map(route => route.pageId);

export const navigation = [
  { title: 'Learn', items: pagesIn('/learn/') },
  { title: 'API', items: ['api'] },
  { title: 'Integrations', items: ['react', 'react-dom', 'react-aria', 'motion-engines'] },
  { title: 'Examples', items: ['examples', 'playground'] },
  { title: 'CLI and project', items: ['cli', 'about', 'roadmap', 'versions'] }
] as const;
