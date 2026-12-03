import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { TimeComponentsBasicDemo } from './demos/time-components-basic-demo';
import { TimeComponentsResponsiveDemo } from './demos/time-components-responsive-demo';
import { TimeComponentsStaticDemo } from './demos/time-components-static-demo';
import { TimeComponentsClocksDemo } from './demos/time-components-clocks-demo';
import { TimeComponentsViewsDemo } from './demos/time-components-views-demo';
import { TimeComponentsValidationDemo } from './demos/time-components-validation-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Time Picker' : 'Time Picker',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 3,
  demos: {
    TimeComponentsBasicDemo,
    TimeComponentsResponsiveDemo,
    TimeComponentsStaticDemo,
    TimeComponentsClocksDemo,
    TimeComponentsViewsDemo,
    TimeComponentsValidationDemo,
  },
};

export default page;
