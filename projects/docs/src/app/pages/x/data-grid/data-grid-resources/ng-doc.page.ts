import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridResourcesBasicDemo } from './demos/data-grid-resources-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: API, события, состояние' : 'Data Grid Resources',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 25,
  demos: { DataGridResourcesBasicDemo },
};

export default page;
