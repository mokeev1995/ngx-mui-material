import type { NgDocPage } from '@ng-doc/core';
import { MuiNoSsr } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { NoSsrBasicDemo } from './demos/no-ssr-basic-demo';
import { NoSsrFallbackDemo } from './demos/no-ssr-fallback-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'No SSR' : 'No SSR',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { NoSsrBasicDemo, NoSsrFallbackDemo },
  playgrounds: {
    NoSsrPlayground: {
      target: MuiNoSsr,
      template: `<ng-doc-selector><span>Client only</span></ng-doc-selector>`,
    },
  },
};

export default page;
