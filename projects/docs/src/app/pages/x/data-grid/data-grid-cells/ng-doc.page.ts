import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridCellsBasicDemo } from './demos/data-grid-cells-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: ячейки' : 'Data Grid Cells',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 14,
  demos: { DataGridCellsBasicDemo },
};

export default page;
