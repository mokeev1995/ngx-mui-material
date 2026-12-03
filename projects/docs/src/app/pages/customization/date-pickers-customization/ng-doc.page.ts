import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DatePickersCustomizationSlotsDemo } from './demos/date-pickers-customization-slots-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Настройка пикеров' : 'Customizing pickers',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { DatePickersCustomizationSlotsDemo },
};

export default page;
