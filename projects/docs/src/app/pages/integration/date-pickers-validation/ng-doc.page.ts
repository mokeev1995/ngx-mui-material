import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DatePickersValidationFormDemo } from './demos/date-pickers-validation-form-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Валидация дат и времени' : 'Date picker validation',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { DatePickersValidationFormDemo },
};

export default page;
