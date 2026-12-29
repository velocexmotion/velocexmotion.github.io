export interface SiteRoute {
  path: string;
  pageId: string;
  title: string;
  summary: string;
  view?: 'modules' | 'functions' | 'classes' | 'interfaces' | 'types';
}
