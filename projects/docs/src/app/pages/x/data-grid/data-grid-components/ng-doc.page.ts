import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridComponentsBasicDemo } from './demos/data-grid-components-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: компоненты' : 'Data Grid Components',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 23,
  demos: { DataGridComponentsBasicDemo },
};

export default page;
