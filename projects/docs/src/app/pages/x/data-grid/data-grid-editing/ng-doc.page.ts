import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridEditingBasicDemo } from './demos/data-grid-editing-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: редактирование' : 'Data Grid Editing',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 15,
  demos: { DataGridEditingBasicDemo },
};

export default page;
