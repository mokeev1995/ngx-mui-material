import type { NgDocPage } from '@ng-doc/core';
import { MuiSwitch } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { SwitchBasicDemo } from './demos/switch-basic-demo';
import { SwitchLabelDemo } from './demos/switch-label-demo';
import { SwitchSizeDemo } from './demos/switch-size-demo';
import { SwitchColorDemo } from './demos/switch-color-demo';
import { SwitchControlledDemo } from './demos/switch-controlled-demo';
import { SwitchFormGroupDemo } from './demos/switch-form-group-demo';
import { SwitchLabelPlacementDemo } from './demos/switch-label-placement-demo';
import { SwitchFormsDemo } from './demos/switch-forms-demo';
import { SwitchCustomizationDemo } from './demos/switch-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Switch' : 'Switch',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 11,
  demos: {
    SwitchBasicDemo,
    SwitchLabelDemo,
    SwitchSizeDemo,
    SwitchColorDemo,
    SwitchControlledDemo,
    SwitchFormGroupDemo,
    SwitchLabelPlacementDemo,
    SwitchFormsDemo,
    SwitchCustomizationDemo,
  },
  playgrounds: {
    SwitchPlayground: {
      target: MuiSwitch,
      template: `<ng-doc-selector aria-label="Switch" [checked]="true" />`,
    },
  },
};

export default page;
