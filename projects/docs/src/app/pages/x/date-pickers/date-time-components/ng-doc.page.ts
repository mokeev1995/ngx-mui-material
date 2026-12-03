import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DateTimeComponentsBasicDemo } from './demos/date-time-components-basic-demo';
import { DateTimeComponentsResponsiveDemo } from './demos/date-time-components-responsive-demo';
import { DateTimeComponentsStaticDemo } from './demos/date-time-components-static-demo';
import { DateTimeComponentsValidationDemo } from './demos/date-time-components-validation-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Date Time Picker' : 'Date Time Picker',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 4,
  demos: {
    DateTimeComponentsBasicDemo,
    DateTimeComponentsResponsiveDemo,
    DateTimeComponentsStaticDemo,
    DateTimeComponentsValidationDemo,
  },
};

export default page;
