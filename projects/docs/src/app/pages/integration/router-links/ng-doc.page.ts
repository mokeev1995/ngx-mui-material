import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { RouterLinksActiveDemo } from './demos/router-links-active-demo';
import { RouterLinksButtonsDemo } from './demos/router-links-buttons-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Ссылки роутера' : 'Router links',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 5,
  demos: { RouterLinksButtonsDemo, RouterLinksActiveDemo },
};

export default page;
