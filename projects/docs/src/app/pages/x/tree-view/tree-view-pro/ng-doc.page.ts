import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Дерево: возможности Pro' : 'Tree View: Pro features',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 4,
  demos: {},
};

export default page;
