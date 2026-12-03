import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridFilteringBasicDemo } from './demos/data-grid-filtering-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: фильтрация' : 'Data Grid Filtering',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 17,
  demos: { DataGridFilteringBasicDemo },
};

export default page;
