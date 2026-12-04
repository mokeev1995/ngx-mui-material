import type { NgDocPage } from '@ng-doc/core';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ButtonGroupBasicDemo } from './demos/button-group-basic-demo';
import { ButtonGroupVariantsDemo } from './demos/button-group-variants-demo';
import { ButtonGroupSizesColorsDemo } from './demos/button-group-sizes-colors-demo';
import { ButtonGroupVerticalDemo } from './demos/button-group-vertical-demo';
import { ButtonGroupDisableElevationDemo } from './demos/button-group-disable-elevation-demo';
import { ButtonGroupLoadingDemo } from './demos/button-group-loading-demo';
import { ButtonGroupSplitDemo } from './demos/button-group-split-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Button Group' : 'Button Group',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 2,
  imports: [MuiButton],
  demos: {
    ButtonGroupSplitDemo,
    ButtonGroupBasicDemo,
    ButtonGroupVariantsDemo,
    ButtonGroupSizesColorsDemo,
    ButtonGroupVerticalDemo,
    ButtonGroupDisableElevationDemo,
    ButtonGroupLoadingDemo,
  },
  playgrounds: {
    ButtonGroupPlayground: {
      target: MuiButtonGroup,
      template: `<ng-doc-selector><mui-button>One</mui-button><mui-button>Two</mui-button><mui-button>Three</mui-button></ng-doc-selector>`,
    },
  },
};

export default page;
