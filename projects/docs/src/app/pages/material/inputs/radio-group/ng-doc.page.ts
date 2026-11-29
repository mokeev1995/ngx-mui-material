import type { NgDocPage } from '@ng-doc/core';
import { MuiRadioGroup } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { RadioGroupBasicDemo } from './demos/radio-group-basic-demo';
import { RadioGroupDirectionDemo } from './demos/radio-group-direction-demo';
import { RadioGroupControlledDemo } from './demos/radio-group-controlled-demo';
import { RadioGroupSizeDemo } from './demos/radio-group-size-demo';
import { RadioGroupColorDemo } from './demos/radio-group-color-demo';
import { RadioGroupLabelPlacementDemo } from './demos/radio-group-label-placement-demo';
import { RadioGroupErrorDemo } from './demos/radio-group-error-demo';
import { RadioGroupFormsDemo } from './demos/radio-group-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Radio Group' : 'Radio Group',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 8,
  demos: {
    RadioGroupBasicDemo,
    RadioGroupDirectionDemo,
    RadioGroupControlledDemo,
    RadioGroupSizeDemo,
    RadioGroupColorDemo,
    RadioGroupLabelPlacementDemo,
    RadioGroupErrorDemo,
    RadioGroupFormsDemo,
  },
  playgrounds: {
    RadioGroupPlayground: {
      target: MuiRadioGroup,
      template: `<ng-doc-selector aria-label="Radio group" [row]="true" />`,
    },
  },
};

export default page;
