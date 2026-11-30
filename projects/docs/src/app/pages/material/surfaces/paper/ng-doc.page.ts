import type { NgDocPage } from '@ng-doc/core';
import { MuiPaper } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { PaperBasicDemo } from './demos/paper-basic-demo';
import { PaperElevationDemo } from './demos/paper-elevation-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Paper' : 'Paper',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    PaperBasicDemo,
    PaperElevationDemo,
  },
  playgrounds: {
    PaperPlayground: {
      target: MuiPaper,
      template: `<ng-doc-selector>Paper</ng-doc-selector>`,
    },
  },
};

export default page;
