import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Ссылки роутера' : 'Router links',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 5,
};

export default page;
