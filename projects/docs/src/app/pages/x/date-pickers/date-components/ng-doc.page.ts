import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DateComponentsBasicDemo } from './demos/date-components-basic-demo';
import { DateComponentsResponsiveDemo } from './demos/date-components-responsive-demo';
import { DateComponentsStaticDemo } from './demos/date-components-static-demo';
import { DateComponentsCalendarsDemo } from './demos/date-components-calendars-demo';
import { DateComponentsValidationDemo } from './demos/date-components-validation-demo';
import { DateComponentsViewsDemo } from './demos/date-components-views-demo';
import { DateComponentsFormsDemo } from './demos/date-components-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Date Picker и календари' : 'Date Picker and calendars',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 2,
  demos: {
    DateComponentsBasicDemo,
    DateComponentsResponsiveDemo,
    DateComponentsStaticDemo,
    DateComponentsCalendarsDemo,
    DateComponentsValidationDemo,
    DateComponentsViewsDemo,
    DateComponentsFormsDemo,
  },
};

export default page;
