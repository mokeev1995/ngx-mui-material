import type { NgDocPage } from '@ng-doc/core';
import { MuiAlert } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { AlertActionsDemo } from './demos/alert-actions-demo';
import { AlertBasicDemo } from './demos/alert-basic-demo';
import { AlertDescriptionDemo } from './demos/alert-description-demo';
import { AlertDismissDemo } from './demos/alert-dismiss-demo';
import { AlertIconsDemo } from './demos/alert-icons-demo';
import { AlertVariantsDemo } from './demos/alert-variants-demo';
import { AlertTransitionDemo } from './demos/alert-transition-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Alert' : 'Alert',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    AlertTransitionDemo,
    AlertBasicDemo,
    AlertDescriptionDemo,
    AlertActionsDemo,
    AlertIconsDemo,
    AlertVariantsDemo,
    AlertDismissDemo,
  },
  playgrounds: {
    AlertPlayground: {
      target: MuiAlert,
      template: `<ng-doc-selector>Alert text</ng-doc-selector>`,
    },
  },
};

export default page;
