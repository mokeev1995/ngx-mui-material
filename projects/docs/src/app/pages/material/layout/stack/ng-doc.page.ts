import type { NgDocPage } from '@ng-doc/core';
import { MuiStack } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { StackBasicDemo } from './demos/stack-basic-demo';
import { StackDirectionDemo } from './demos/stack-direction-demo';
import { StackDividersDemo } from './demos/stack-dividers-demo';
import { StackResponsiveDemo } from './demos/stack-responsive-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Stack' : 'Stack',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { StackBasicDemo, StackDirectionDemo, StackDividersDemo, StackResponsiveDemo },
  playgrounds: {
    StackPlayground: {
      target: MuiStack,
      template: `<ng-doc-selector [spacing]="2"><div>One</div><div>Two</div></ng-doc-selector>`,
    },
  },
};

export default page;
