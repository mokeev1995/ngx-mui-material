import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { PortalBasicDemo } from './demos/portal-basic-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Portal' : 'Portal',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { PortalBasicDemo },
};

export default page;
