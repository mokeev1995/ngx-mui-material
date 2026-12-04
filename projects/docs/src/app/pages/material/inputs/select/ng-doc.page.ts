import type { NgDocPage } from '@ng-doc/core';
import { MuiSelect } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { SelectBasicDemo } from './demos/select-basic-demo';
import { SelectVariantsDemo } from './demos/select-variants-demo';
import { SelectLabelsAndHelperTextDemo } from './demos/select-labels-and-helper-text-demo';
import { SelectAutoWidthDemo } from './demos/select-auto-width-demo';
import { SelectOtherPropsDemo } from './demos/select-other-props-demo';
import { SelectControlledOpenDemo } from './demos/select-controlled-open-demo';
import { SelectMultipleDemo } from './demos/select-multiple-demo';
import { SelectNativeSelectDemo } from './demos/select-native-select-demo';
import { SelectTextFieldSelectDemo } from './demos/select-text-field-select-demo';
import { SelectFormsDemo } from './demos/select-forms-demo';
import { SelectCustomizationDemo } from './demos/select-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Select' : 'Select',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 12,
  demos: {
    SelectCustomizationDemo,
    SelectBasicDemo,
    SelectVariantsDemo,
    SelectLabelsAndHelperTextDemo,
    SelectAutoWidthDemo,
    SelectOtherPropsDemo,
    SelectControlledOpenDemo,
    SelectMultipleDemo,
    SelectNativeSelectDemo,
    SelectTextFieldSelectDemo,
    SelectFormsDemo,
  },
  playgrounds: {
    SelectPlayground: {
      target: MuiSelect,
      template: `<ng-doc-selector aria-label="Select" [value]="''" />`,
    },
  },
};

export default page;
