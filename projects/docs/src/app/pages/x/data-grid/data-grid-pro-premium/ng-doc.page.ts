import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: Pro и Premium' : 'Data Grid Pro and Premium',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 26,
};

export default page;
