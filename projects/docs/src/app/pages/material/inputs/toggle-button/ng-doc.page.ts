import type { NgDocPage } from '@ng-doc/core';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ToggleButtonBasicDemo } from './demos/toggle-button-basic-demo';
import { ToggleButtonMultipleDemo } from './demos/toggle-button-multiple-demo';
import { ToggleButtonSizeDemo } from './demos/toggle-button-size-demo';
import { ToggleButtonColorDemo } from './demos/toggle-button-color-demo';
import { ToggleButtonVerticalDemo } from './demos/toggle-button-vertical-demo';
import { ToggleButtonEnforceValueSetDemo } from './demos/toggle-button-enforce-value-set-demo';
import { ToggleButtonStandaloneDemo } from './demos/toggle-button-standalone-demo';
import { ToggleButtonCustomizationDemo } from './demos/toggle-button-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Toggle Button' : 'Toggle Button',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 4,
  imports: [MuiToggleButton],
  demos: {
    ToggleButtonBasicDemo,
    ToggleButtonMultipleDemo,
    ToggleButtonSizeDemo,
    ToggleButtonColorDemo,
    ToggleButtonVerticalDemo,
    ToggleButtonEnforceValueSetDemo,
    ToggleButtonStandaloneDemo,
    ToggleButtonCustomizationDemo,
  },
  playgrounds: {
    ToggleButtonGroupPlayground: {
      target: MuiToggleButtonGroup,
      template: `<ng-doc-selector><mui-toggle-button value="left">Left</mui-toggle-button><mui-toggle-button value="right">Right</mui-toggle-button></ng-doc-selector>`,
    },
  },
};

export default page;
