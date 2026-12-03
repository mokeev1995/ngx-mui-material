import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DateFieldsBasicDemo } from './demos/date-fields-basic-demo';
import { DateFieldsFormatDemo } from './demos/date-fields-format-demo';
import { DateFieldsTimeDemo } from './demos/date-fields-time-demo';
import { DateFieldsFormsDemo } from './demos/date-fields-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Поля даты и времени' : 'Date and time fields',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 5,
  demos: { DateFieldsBasicDemo, DateFieldsFormatDemo, DateFieldsTimeDemo, DateFieldsFormsDemo },
};

export default page;
