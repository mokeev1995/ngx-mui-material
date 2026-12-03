import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridSelectionBasicDemo } from './demos/data-grid-selection-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: выделение' : 'Data Grid Selection',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 19,
  demos: { DataGridSelectionBasicDemo },
};

export default page;
