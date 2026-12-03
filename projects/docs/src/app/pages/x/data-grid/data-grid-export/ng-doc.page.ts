import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DataGridExportBasicDemo } from './demos/data-grid-export-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid: экспорт и буфер обмена' : 'Data Grid Export and clipboard',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 20,
  demos: { DataGridExportBasicDemo },
};

export default page;
