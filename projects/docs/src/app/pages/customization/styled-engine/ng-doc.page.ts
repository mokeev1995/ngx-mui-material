import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Движок стилей и CSP' : 'Styled engine and CSP',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 4,
};

export default page;
