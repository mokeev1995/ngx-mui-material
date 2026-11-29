import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { MaterialIconsSearchDemo } from './demos/material-icons-search-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Material Icons' : 'Material Icons',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { MaterialIconsSearchDemo },
};

export default page;
