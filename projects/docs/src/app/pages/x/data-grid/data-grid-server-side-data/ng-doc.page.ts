import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridServerSideDataBasicDemo } from './demos/data-grid-server-side-data-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: данные с сервера' : 'Data Grid Server-side data',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 22,
  demos: { DataGridServerSideDataBasicDemo },
};

export default page;
