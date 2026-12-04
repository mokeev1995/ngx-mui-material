import type { NgDocPage } from '@ng-doc/core';
import { MuiTextField } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TextFieldBasicDemo } from './demos/text-field-basic-demo';
import { TextFieldFormPropsDemo } from './demos/text-field-form-props-demo';
import { TextFieldValidationDemo } from './demos/text-field-validation-demo';
import { TextFieldMultilineDemo } from './demos/text-field-multiline-demo';
import { TextFieldAdornmentsDemo } from './demos/text-field-adornments-demo';
import { TextFieldSizesDemo } from './demos/text-field-sizes-demo';
import { TextFieldMarginDemo } from './demos/text-field-margin-demo';
import { TextFieldFullWidthDemo } from './demos/text-field-full-width-demo';
import { TextFieldControlledDemo } from './demos/text-field-controlled-demo';
import { TextFieldComponentsDemo } from './demos/text-field-components-demo';
import { TextFieldColorDemo } from './demos/text-field-color-demo';
import { TextFieldCustomizationDemo } from './demos/text-field-customization-demo';
import { TextFieldSelectDemo } from './demos/text-field-select-demo';
import { TextFieldFormsDemo } from './demos/text-field-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Text Field' : 'Text Field',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 5,
  demos: {
    TextFieldBasicDemo,
    TextFieldFormPropsDemo,
    TextFieldValidationDemo,
    TextFieldMultilineDemo,
    TextFieldAdornmentsDemo,
    TextFieldSizesDemo,
    TextFieldMarginDemo,
    TextFieldFullWidthDemo,
    TextFieldControlledDemo,
    TextFieldComponentsDemo,
    TextFieldColorDemo,
    TextFieldCustomizationDemo,
    TextFieldSelectDemo,
    TextFieldFormsDemo,
  },
  playgrounds: {
    TextFieldPlayground: {
      target: MuiTextField,
      template: `<ng-doc-selector label="Label" />`,
    },
  },
};

export default page;
