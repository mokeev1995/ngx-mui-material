import type { NgDocPage } from '@ng-doc/core';
import { MuiAppBar, MuiToolbar } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { AppBarBasicDemo } from './demos/app-bar-basic-demo';
import { AppBarColorsDemo } from './demos/app-bar-colors-demo';
import { AppBarDenseDemo } from './demos/app-bar-dense-demo';
import { AppBarFixedDemo } from './demos/app-bar-fixed-demo';
import { AppBarHideOnScrollDemo } from './demos/app-bar-hide-on-scroll-demo';
import { AppBarBackToTopDemo } from './demos/app-bar-back-to-top-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'App Bar' : 'App Bar',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiToolbar],
  demos: {
    AppBarHideOnScrollDemo,
    AppBarBackToTopDemo,
    AppBarFixedDemo,
    AppBarBasicDemo,
    AppBarColorsDemo,
    AppBarDenseDemo,
  },
  playgrounds: {
    AppBarPlayground: {
      target: MuiAppBar,
      template: `<ng-doc-selector position="static"><mui-toolbar>Title</mui-toolbar></ng-doc-selector>`,
    },
  },
};

export default page;
