import type { NgDocPage } from '@ng-doc/core';
import { MuiSnackbar } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { SnackbarAlertDemo } from './demos/snackbar-alert-demo';
import { SnackbarBasicDemo } from './demos/snackbar-basic-demo';
import { SnackbarContentDemo } from './demos/snackbar-content-demo';
import { SnackbarConsecutiveDemo } from './demos/snackbar-consecutive-demo';
import { SnackbarPositionedDemo } from './demos/snackbar-positioned-demo';
import { SnackbarTransitionsDemo } from './demos/snackbar-transitions-demo';
import { SnackbarFabDemo } from './demos/snackbar-fab-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Snackbar' : 'Snackbar',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    SnackbarTransitionsDemo,
    SnackbarFabDemo,
    SnackbarBasicDemo,
    SnackbarPositionedDemo,
    SnackbarConsecutiveDemo,
    SnackbarAlertDemo,
    SnackbarContentDemo,
  },
  playgrounds: {
    SnackbarPlayground: {
      target: MuiSnackbar,
      template: `<ng-doc-selector message="Note archived" />`,
    },
  },
};

export default page;
