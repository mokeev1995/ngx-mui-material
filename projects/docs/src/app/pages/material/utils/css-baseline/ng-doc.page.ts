import type { NgDocPage } from '@ng-doc/core';
import { MuiScopedCssBaseline } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { CssBaselineScopedDemo } from './demos/css-baseline-scoped-demo';
import { CssBaselineGlobalStylesDemo } from './demos/css-baseline-global-styles-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'CSS Baseline' : 'CSS Baseline',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { CssBaselineScopedDemo, CssBaselineGlobalStylesDemo },
  playgrounds: {
    CssBaselinePlayground: {
      target: MuiScopedCssBaseline,
      template: `<ng-doc-selector>Content</ng-doc-selector>`,
    },
  },
};

export default page;
