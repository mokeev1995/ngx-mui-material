import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Графики: Pro и Premium' : 'Charts Pro and Premium',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 20,
};

export default page;
