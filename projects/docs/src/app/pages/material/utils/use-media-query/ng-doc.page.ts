import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { UseMediaQueryBasicDemo } from './demos/use-media-query-basic-demo';
import { UseMediaQueryThemeDemo } from './demos/use-media-query-theme-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Media queries' : 'Media queries',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { UseMediaQueryBasicDemo, UseMediaQueryThemeDemo },
};

export default page;
