import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { LabTabsBasicDemo } from './demos/lab-tabs-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Tabs (Lab)' : 'Tabs (Lab)',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { LabTabsBasicDemo },
};

export default page;
