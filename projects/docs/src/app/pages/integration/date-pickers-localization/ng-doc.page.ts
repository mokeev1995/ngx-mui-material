import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { DatePickersLocalizationLocaleDemo } from './demos/date-pickers-localization-locale-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Локализация дат и времени' : 'Date picker localization',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { DatePickersLocalizationLocaleDemo },
};

export default page;
