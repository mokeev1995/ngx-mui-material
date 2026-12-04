import type { NgDocPage } from '@ng-doc/core';
import { MuiList, MuiListItem, MuiListItemText } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ListBasicDemo } from './demos/list-basic-demo';
import { ListRouterDemo } from './demos/list-router-demo';
import { ListNestedDemo } from './demos/list-nested-demo';
import { ListFolderDemo } from './demos/list-folder-demo';
import { ListSelectedDemo } from './demos/list-selected-demo';
import { ListControlsDemo } from './demos/list-controls-demo';
import { ListStickyDemo } from './demos/list-sticky-demo';
import { ListDividersDemo } from './demos/list-dividers-demo';
import { ListSwitchDemo } from './demos/list-switch-demo';
import { ListAlignItemsDemo } from './demos/list-align-items-demo';
import { ListGuttersDemo } from './demos/list-gutters-demo';
import { ListCustomizationDemo } from './demos/list-customization-demo';
import { ListInteractiveDemo } from './demos/list-interactive-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'List' : 'List',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiListItem, MuiListItemText],
  demos: {
    ListInteractiveDemo,
    ListSwitchDemo,
    ListAlignItemsDemo,
    ListGuttersDemo,
    ListCustomizationDemo,
    ListRouterDemo,
    ListBasicDemo,
    ListNestedDemo,
    ListFolderDemo,
    ListSelectedDemo,
    ListControlsDemo,
    ListStickyDemo,
    ListDividersDemo,
  },
  playgrounds: {
    ListPlayground: {
      target: MuiList,
      template: `<ng-doc-selector>
  <mui-list-item><mui-list-item-text primary="One" /></mui-list-item>
  <mui-list-item><mui-list-item-text primary="Two" /></mui-list-item>
</ng-doc-selector>`,
    },
  },
};

export default page;
