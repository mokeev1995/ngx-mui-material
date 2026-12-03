import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DateFieldsBasicDemo } from './demos/date-fields-basic-demo';
import { DateFieldsFormatDemo } from './demos/date-fields-format-demo';
import { DateFieldsFormsDemo } from './demos/date-fields-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Date Field' : 'Date Field',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 3,
  demos: { DateFieldsBasicDemo, DateFieldsFormatDemo, DateFieldsFormsDemo },
};

export default page;
