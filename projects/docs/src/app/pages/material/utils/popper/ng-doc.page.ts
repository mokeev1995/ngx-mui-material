import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { PopperBasicDemo } from './demos/popper-basic-demo';
import { PopperPlacementDemo } from './demos/popper-placement-demo';
import { PopperTransitionDemo } from './demos/popper-transition-demo';
import { PopperVirtualElementDemo } from './demos/popper-virtual-element-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Popper' : 'Popper',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { PopperBasicDemo, PopperPlacementDemo, PopperTransitionDemo, PopperVirtualElementDemo },
};

export default page;
