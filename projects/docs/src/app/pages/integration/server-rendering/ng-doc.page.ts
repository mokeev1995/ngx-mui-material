import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Серверный рендеринг' : 'Server rendering',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 6,
};

export default page;
