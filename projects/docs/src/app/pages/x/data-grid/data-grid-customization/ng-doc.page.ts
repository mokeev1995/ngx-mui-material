import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridCustomizationBasicDemo } from './demos/data-grid-customization-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: настройка вида' : 'Data Grid Customization',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 24,
  demos: { DataGridCustomizationBasicDemo },
};

export default page;
