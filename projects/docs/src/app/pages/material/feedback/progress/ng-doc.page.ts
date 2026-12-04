import type { NgDocPage } from '@ng-doc/core';
import { MuiCircularProgress } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ProgressBasicDemo } from './demos/progress-basic-demo';
import { ProgressDeterminateDemo } from './demos/progress-determinate-demo';
import { ProgressLabelDemo } from './demos/progress-label-demo';
import { ProgressLinearDemo } from './demos/progress-linear-demo';
import { ProgressDelayDemo } from './demos/progress-delay-demo';
import { ProgressInteractiveDemo } from './demos/progress-interactive-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Progress' : 'Progress',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    ProgressInteractiveDemo,
    ProgressDelayDemo,
    ProgressBasicDemo,
    ProgressDeterminateDemo,
    ProgressLabelDemo,
    ProgressLinearDemo,
  },
  playgrounds: {
    ProgressPlayground: {
      target: MuiCircularProgress,
      template: `<ng-doc-selector aria-label="Loading" />`,
    },
  },
};

export default page;
