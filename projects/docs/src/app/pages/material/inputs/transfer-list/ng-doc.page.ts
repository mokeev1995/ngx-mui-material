import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { TransferListBasicDemo } from './demos/transfer-list-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Transfer List' : 'Transfer List',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { TransferListBasicDemo },
};

export default page;
