import type { NgDocPage } from '@ng-doc/core';
import { MuiBackdrop } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { BackdropContainerDemo } from './demos/backdrop-container-demo';
import { BackdropBasicDemo } from './demos/backdrop-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Backdrop' : 'Backdrop',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { BackdropBasicDemo, BackdropContainerDemo },
  playgrounds: {
    BackdropPlayground: {
      target: MuiBackdrop,
      template: `<ng-doc-selector />`,
    },
  },
};

export default page;
