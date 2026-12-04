import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { ModalBasicDemo } from './demos/modal-basic-demo';
import { ModalNestedDemo } from './demos/modal-nested-demo';
import { ModalKeepMountedDemo } from './demos/modal-keep-mounted-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Modal' : 'Modal',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { ModalBasicDemo, ModalNestedDemo, ModalKeepMountedDemo },
};

export default page;
