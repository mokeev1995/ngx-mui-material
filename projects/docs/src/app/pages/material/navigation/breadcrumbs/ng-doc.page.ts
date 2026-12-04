import type { NgDocPage } from '@ng-doc/core';
import { MuiBreadcrumbs, MuiLink, MuiTypography } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { BreadcrumbsBasicDemo } from './demos/breadcrumbs-basic-demo';
import { BreadcrumbsRouterDemo } from './demos/breadcrumbs-router-demo';
import { BreadcrumbsSeparatorDemo } from './demos/breadcrumbs-separator-demo';
import { BreadcrumbsCollapsedDemo } from './demos/breadcrumbs-collapsed-demo';
import { BreadcrumbsItemsDemo } from './demos/breadcrumbs-items-demo';
import { BreadcrumbsCustomizationDemo } from './demos/breadcrumbs-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Breadcrumbs' : 'Breadcrumbs',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiLink, MuiTypography],
  demos: {
    BreadcrumbsCustomizationDemo,
    BreadcrumbsRouterDemo,
    BreadcrumbsBasicDemo,
    BreadcrumbsSeparatorDemo,
    BreadcrumbsCollapsedDemo,
    BreadcrumbsItemsDemo,
  },
  playgrounds: {
    BreadcrumbsPlayground: {
      target: MuiBreadcrumbs,
      template: `<ng-doc-selector><mui-link href="#">One</mui-link><mui-link href="#">Two</mui-link><mui-typography>Three</mui-typography></ng-doc-selector>`,
    },
  },
};

export default page;
