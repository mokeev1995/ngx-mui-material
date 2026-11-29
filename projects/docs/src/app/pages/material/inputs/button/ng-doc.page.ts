import type { NgDocPage } from '@ng-doc/core';
import { MuiButton, MuiIconButton } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ButtonBasicDemo } from './demos/button-basic-demo';
import { ButtonTextDemo } from './demos/button-text-demo';
import { ButtonContainedDemo } from './demos/button-contained-demo';
import { ButtonOutlinedDemo } from './demos/button-outlined-demo';
import { ButtonHandlingClicksDemo } from './demos/button-handling-clicks-demo';
import { ButtonColorDemo } from './demos/button-color-demo';
import { ButtonSizesDemo } from './demos/button-sizes-demo';
import { ButtonIconsDemo } from './demos/button-icons-demo';
import { ButtonIconButtonDemo } from './demos/button-icon-button-demo';
import { ButtonFileUploadDemo } from './demos/button-file-upload-demo';
import { ButtonLoadingDemo } from './demos/button-loading-demo';
import { ButtonCustomizationDemo } from './demos/button-customization-demo';
import { ButtonComplexDemo } from './demos/button-complex-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Button' : 'Button',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
  demos: {
    ButtonBasicDemo,
    ButtonTextDemo,
    ButtonContainedDemo,
    ButtonOutlinedDemo,
    ButtonHandlingClicksDemo,
    ButtonColorDemo,
    ButtonSizesDemo,
    ButtonIconsDemo,
    ButtonIconButtonDemo,
    ButtonFileUploadDemo,
    ButtonLoadingDemo,
    ButtonCustomizationDemo,
    ButtonComplexDemo,
  },
  playgrounds: {
    ButtonPlayground: {
      target: MuiButton,
      template: `<ng-doc-selector>Button</ng-doc-selector>`,
    },
    IconButtonPlayground: {
      target: MuiIconButton,
      template: `<ng-doc-selector>⋯</ng-doc-selector>`,
    },
  },
};

export default page;
