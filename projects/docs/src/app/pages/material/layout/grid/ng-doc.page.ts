import type { NgDocPage } from '@ng-doc/core';
import { MuiGrid } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { GridBasicDemo } from './demos/grid-basic-demo';
import { GridBreakpointsDemo } from './demos/grid-breakpoints-demo';
import { GridSpacingDemo } from './demos/grid-spacing-demo';
import { GridNestedDemo } from './demos/grid-nested-demo';
import { GridOffsetDemo } from './demos/grid-offset-demo';
import { GridColumnsDemo } from './demos/grid-columns-demo';
import { GridAutoDemo } from './demos/grid-auto-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Grid' : 'Grid',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiGrid],
  demos: {
    GridBasicDemo,
    GridBreakpointsDemo,
    GridSpacingDemo,
    GridAutoDemo,
    GridNestedDemo,
    GridOffsetDemo,
    GridColumnsDemo,
  },
  playgrounds: {
    GridPlayground: {
      target: MuiGrid,
      template: `<ng-doc-selector [container]="true" [spacing]="2"><mui-grid [size]="6">One</mui-grid><mui-grid [size]="6">Two</mui-grid></ng-doc-selector>`,
    },
  },
};

export default page;
