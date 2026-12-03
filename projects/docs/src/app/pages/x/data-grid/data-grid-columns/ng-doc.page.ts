import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridColumnsBasicDemo } from './demos/data-grid-columns-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: столбцы' : 'Data Grid Columns',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 12,
  demos: { DataGridColumnsBasicDemo },
};

export default page;
