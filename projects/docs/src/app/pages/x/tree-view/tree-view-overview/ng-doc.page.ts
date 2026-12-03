import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { TreeViewOverviewBasicDemo } from './demos/tree-view-overview-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Обзор дерева' : 'Tree View overview',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
  demos: { TreeViewOverviewBasicDemo },
};

export default page;
