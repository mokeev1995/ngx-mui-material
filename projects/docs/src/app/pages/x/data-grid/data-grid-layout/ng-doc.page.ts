import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridLayoutBasicDemo } from './demos/data-grid-layout-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru
    ? 'Data Grid: макет, прокрутка и виртуализация'
    : 'Data Grid Layout, scrolling and virtualization',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 11,
  demos: { DataGridLayoutBasicDemo },
};

export default page;
