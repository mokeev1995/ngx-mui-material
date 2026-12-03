import type { NgDocCategory } from '@ng-doc/core';
import ParentCategory from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'Выбор даты и времени' : 'Date and Time Pickers',
  order: 10,
  category: ParentCategory,
};

export default category;
