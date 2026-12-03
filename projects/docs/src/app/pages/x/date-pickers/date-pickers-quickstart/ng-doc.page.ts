import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DatePickersQuickstartBasicDemo } from './demos/date-pickers-quickstart-basic-demo';
import { DatePickersQuickstartScopeDemo } from './demos/date-pickers-quickstart-scope-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Выбор даты и времени: быстрый старт' : 'Date and Time Pickers: quickstart',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
  demos: { DatePickersQuickstartBasicDemo, DatePickersQuickstartScopeDemo },
};

export default page;
