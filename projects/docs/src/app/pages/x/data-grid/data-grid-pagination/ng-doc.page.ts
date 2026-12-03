import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridPaginationBasicDemo } from './demos/data-grid-pagination-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: пагинация' : 'Data Grid Pagination',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 18,
  demos: { DataGridPaginationBasicDemo },
};

export default page;
