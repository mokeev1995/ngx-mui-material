import type { NgDocPage } from '@ng-doc/core';
import { MuiFab } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { FloatingActionButtonBasicDemo } from './demos/floating-action-button-basic-demo';
import { FloatingActionButtonSizeDemo } from './demos/floating-action-button-size-demo';
import { FloatingActionButtonAnimationDemo } from './demos/floating-action-button-animation-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Floating Action Button' : 'Floating Action Button',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 3,
  demos: {
    FloatingActionButtonAnimationDemo,
    FloatingActionButtonBasicDemo,
    FloatingActionButtonSizeDemo,
  },
  playgrounds: {
    FabPlayground: {
      target: MuiFab,
      template: `<ng-doc-selector>+</ng-doc-selector>`,
    },
  },
};

export default page;
