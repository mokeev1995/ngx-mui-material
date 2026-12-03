import type { NgDocPage } from '@ng-doc/core';
import { MuiSimpleTreeView, MuiTreeItem } from 'ngx-mui-material/x-tree-view';
import Category from '../ng-doc.category';
import { SimpleTreeViewBasicDemo } from './demos/simple-tree-view-basic-demo';
import { SimpleTreeViewSelectionDemo } from './demos/simple-tree-view-selection-demo';
import { SimpleTreeViewExpansionDemo } from './demos/simple-tree-view-expansion-demo';
import { SimpleTreeViewCustomizationDemo } from './demos/simple-tree-view-customization-demo';
import { SimpleTreeViewFocusDemo } from './demos/simple-tree-view-focus-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Simple Tree View' : 'Simple Tree View',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 2,
  demos: {
    SimpleTreeViewBasicDemo,
    SimpleTreeViewSelectionDemo,
    SimpleTreeViewExpansionDemo,
    SimpleTreeViewCustomizationDemo,
    SimpleTreeViewFocusDemo,
  },
  imports: [MuiTreeItem],
  playgrounds: {
    SimpleTreeViewPlayground: {
      target: MuiSimpleTreeView,
      template: `<ng-doc-selector><mui-tree-item itemId="a" label="Documents"><mui-tree-item itemId="b" label="CV" /></mui-tree-item><mui-tree-item itemId="c" label="Pictures" /></ng-doc-selector>`,
    },
  },
};

export default page;
