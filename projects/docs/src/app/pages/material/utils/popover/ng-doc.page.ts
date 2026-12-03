import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { PopoverBasicDemo } from './demos/popover-basic-demo';
import { PopoverAnchorPlaygroundDemo } from './demos/popover-anchor-playground-demo';
import { PopoverHoverDemo } from './demos/popover-hover-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Popover' : 'Popover',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { PopoverBasicDemo, PopoverAnchorPlaygroundDemo, PopoverHoverDemo },
};

export default page;
