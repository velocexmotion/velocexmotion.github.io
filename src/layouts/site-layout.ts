import { createPrimaryNav } from '../components/primary-nav.js';

export function mountPrimaryNavigation(root: HTMLElement): void {
  const header = root.querySelector<HTMLElement>('.topbar');
  const actions = header?.querySelector<HTMLElement>('.top-actions');
  if (!header || !actions) throw new Error('The site header is missing its navigation mount point');
  header.insertBefore(createPrimaryNav(), actions);
}
