import type { NgDocPage } from '@ng-doc/core';
import { MuiDialog, MuiDialogContent, MuiDialogTitle } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { DialogAnatomyDemo } from './demos/dialog-anatomy-demo';
import { DialogBasicDemo } from './demos/dialog-basic-demo';
import { DialogFormDemo } from './demos/dialog-form-demo';
import { DialogFullscreenDemo } from './demos/dialog-fullscreen-demo';
import { DialogResponsiveDemo } from './demos/dialog-responsive-demo';
import { DialogScrollDemo } from './demos/dialog-scroll-demo';
import { DialogSizesDemo } from './demos/dialog-sizes-demo';
import { DialogTransitionsDemo } from './demos/dialog-transitions-demo';
import { DialogCustomizationDemo } from './demos/dialog-customization-demo';
import { DialogChoicesDemo } from './demos/dialog-choices-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Dialog' : 'Dialog',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiDialogContent, MuiDialogTitle],
  demos: {
    DialogTransitionsDemo,
    DialogCustomizationDemo,
    DialogChoicesDemo,
    DialogAnatomyDemo,
    DialogBasicDemo,
    DialogFormDemo,
    DialogSizesDemo,
    DialogFullscreenDemo,
    DialogResponsiveDemo,
    DialogScrollDemo,
  },
  playgrounds: {
    DialogPlayground: {
      target: MuiDialog,
      template: `<ng-doc-selector>
  <mui-dialog-title>Title</mui-dialog-title>
  <mui-dialog-content>Content</mui-dialog-content>
</ng-doc-selector>`,
    },
  },
};

export default page;
