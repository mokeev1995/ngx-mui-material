import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { ChartsOverviewBasicDemo } from './demos/charts-overview-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Обзор графиков' : 'Charts overview',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
  demos: { ChartsOverviewBasicDemo },
};

export default page;
