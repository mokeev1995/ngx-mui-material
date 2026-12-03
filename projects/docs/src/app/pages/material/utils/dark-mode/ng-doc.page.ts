import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DarkModeBasicDemo } from './demos/dark-mode-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Dark mode' : 'Dark mode',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { DarkModeBasicDemo },
};

export default page;
