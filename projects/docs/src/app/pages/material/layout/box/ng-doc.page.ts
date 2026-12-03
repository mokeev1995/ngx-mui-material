import type { NgDocPage } from '@ng-doc/core';
import { MuiBox } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { BoxBasicDemo } from './demos/box-basic-demo';
import { BoxComponentDemo } from './demos/box-component-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Box' : 'Box',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { BoxBasicDemo, BoxComponentDemo },
  playgrounds: {
    BoxPlayground: {
      target: MuiBox,
      template: `<ng-doc-selector>Box content</ng-doc-selector>`,
    },
  },
};

export default page;
