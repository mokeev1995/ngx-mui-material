import type { NgDocPage } from '@ng-doc/core';
import { MuiDivider } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { DividerVariantsDemo } from './demos/divider-variants-demo';
import { DividerTextDemo } from './demos/divider-text-demo';
import { DividerSubheaderDemo } from './demos/divider-subheader-demo';
import { DividerVerticalDemo } from './demos/divider-vertical-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Divider' : 'Divider',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { DividerVariantsDemo, DividerTextDemo, DividerVerticalDemo, DividerSubheaderDemo },
  playgrounds: {
    DividerPlayground: {
      target: MuiDivider,
      template: `<ng-doc-selector />`,
    },
  },
};

export default page;
