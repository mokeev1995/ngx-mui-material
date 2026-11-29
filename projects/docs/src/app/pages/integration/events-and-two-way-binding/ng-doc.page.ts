import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'События и двустороннее связывание' : 'Events and two-way binding',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
};

export default page;
