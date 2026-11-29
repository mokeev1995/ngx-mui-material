import type { Routes } from '@angular/router';
import { CATALOG } from './catalog/catalog';
import { t } from './i18n/i18n';

const loadPreview = () => import('./preview/preview').then((m) => m.Preview);

/** The site's own pages; NG-DOC pages (`NG_DOC_ROUTING`) follow them. */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'ngx-mui-material',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'components',
    title: t({ en: 'All components · ngx-mui-material', ru: 'Все компоненты · ngx-mui-material' }),
    loadComponent: () => import('./gallery/gallery').then((m) => m.Gallery),
  },
  // One concrete route per preview, so that every preview is prerendered (tools/docs-previews.mjs).
  { path: 'preview/planned', loadComponent: loadPreview, data: { id: 'planned' } },
  ...CATALOG.map((entry) => ({
    path: `preview/${entry.id}`,
    loadComponent: loadPreview,
    data: { id: entry.id },
  })),
];
