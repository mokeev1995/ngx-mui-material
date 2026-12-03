import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridSortingBasicDemo } from './demos/data-grid-sorting-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: сортировка' : 'Data Grid Sorting',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 16,
  demos: { DataGridSortingBasicDemo },
};

export default page;
