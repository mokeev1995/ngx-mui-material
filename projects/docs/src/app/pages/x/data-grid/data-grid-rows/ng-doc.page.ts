import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridRowsBasicDemo } from './demos/data-grid-rows-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: строки' : 'Data Grid Rows',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 13,
  demos: { DataGridRowsBasicDemo },
};

export default page;
