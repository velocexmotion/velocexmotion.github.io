import { routeForPageId } from '../lib/routes.js';

const links = [
  ['home', 'Home'],
  ['install', 'Learn'],
  ['api', 'API'],
  ['react', 'Integrations'],
  ['examples', 'Examples'],
  ['playground', 'Playground'],
  ['cli', 'CLI']
] as const;

export function createPrimaryNav(): HTMLElement {
  const nav = document.createElement('nav');
  nav.className = 'primary-nav';
  nav.setAttribute('aria-label', 'Main navigation');
  nav.innerHTML = links.map(([id, label]) => {
    const href = routeForPageId(id)?.path ?? '/';
    return `<a href="${href}">${label}</a>`;
  }).join('');
  return nav;
}
