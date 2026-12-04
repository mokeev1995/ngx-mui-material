import type { NgDocCategory } from '@ng-doc/core';
import ParentCategory from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'Планировщик' : 'Scheduler',
  order: 13,
  category: ParentCategory,
};

export default category;
