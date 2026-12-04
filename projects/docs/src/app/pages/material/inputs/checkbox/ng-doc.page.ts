import type { NgDocPage } from '@ng-doc/core';
import { MuiCheckbox } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { CheckboxBasicDemo } from './demos/checkbox-basic-demo';
import { CheckboxLabelDemo } from './demos/checkbox-label-demo';
import { CheckboxSizeDemo } from './demos/checkbox-size-demo';
import { CheckboxColorDemo } from './demos/checkbox-color-demo';
import { CheckboxControlledDemo } from './demos/checkbox-controlled-demo';
import { CheckboxIndeterminateDemo } from './demos/checkbox-indeterminate-demo';
import { CheckboxFormGroupDemo } from './demos/checkbox-form-group-demo';
import { CheckboxLabelPlacementDemo } from './demos/checkbox-label-placement-demo';
import { CheckboxFormsDemo } from './demos/checkbox-forms-demo';
import { CheckboxIconDemo } from './demos/checkbox-icon-demo';
import { CheckboxCustomizationDemo } from './demos/checkbox-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Checkbox' : 'Checkbox',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 7,
  demos: {
    CheckboxBasicDemo,
    CheckboxLabelDemo,
    CheckboxSizeDemo,
    CheckboxColorDemo,
    CheckboxControlledDemo,
    CheckboxIndeterminateDemo,
    CheckboxFormGroupDemo,
    CheckboxLabelPlacementDemo,
    CheckboxFormsDemo,
    CheckboxIconDemo,
    CheckboxCustomizationDemo,
  },
  playgrounds: {
    CheckboxPlayground: {
      target: MuiCheckbox,
      template: `<ng-doc-selector aria-label="Checkbox" [checked]="true" />`,
    },
  },
};

export default page;
