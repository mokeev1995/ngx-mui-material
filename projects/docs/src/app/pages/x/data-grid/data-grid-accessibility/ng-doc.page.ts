import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridAccessibilityBasicDemo } from './demos/data-grid-accessibility-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: доступность и локализация' : 'Data Grid Accessibility and localization',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 21,
  demos: { DataGridAccessibilityBasicDemo },
};

export default page;
