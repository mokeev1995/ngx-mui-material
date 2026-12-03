import type { NgDocPage } from '@ng-doc/core';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import Category from '../ng-doc.category';
import { RichTreeViewItemsDemo } from './demos/rich-tree-view-items-demo';
import { RichTreeViewSelectionDemo } from './demos/rich-tree-view-selection-demo';
import { RichTreeViewExpansionDemo } from './demos/rich-tree-view-expansion-demo';
import { RichTreeViewCustomizationDemo } from './demos/rich-tree-view-customization-demo';
import { RichTreeViewFocusDemo } from './demos/rich-tree-view-focus-demo';
import { RichTreeViewLabelEditingDemo } from './demos/rich-tree-view-label-editing-demo';
import { RichTreeViewApiRefDemo } from './demos/rich-tree-view-api-ref-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Rich Tree View' : 'Rich Tree View',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 3,
  demos: {
    RichTreeViewItemsDemo,
    RichTreeViewSelectionDemo,
    RichTreeViewExpansionDemo,
    RichTreeViewCustomizationDemo,
    RichTreeViewFocusDemo,
    RichTreeViewLabelEditingDemo,
    RichTreeViewApiRefDemo,
  },
  playgrounds: {
    RichTreeViewPlayground: {
      target: MuiRichTreeView,
      template: `<ng-doc-selector [items]="[{ id: 'a', label: 'Documents', children: [{ id: 'b', label: 'CV' }] }, { id: 'c', label: 'Pictures' }]" />`,
    },
  },
};

export default page;
