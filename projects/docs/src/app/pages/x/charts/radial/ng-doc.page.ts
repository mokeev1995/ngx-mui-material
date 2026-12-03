import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { RadialBasicDemo } from './demos/radial-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Радиальные оси' : 'Radial Axes',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 10,
  demos: { RadialBasicDemo },
};

export default page;
