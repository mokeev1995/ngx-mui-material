import type { NgDocCategory } from '@ng-doc/core';
import ParentCategory from '../ng-doc.category';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'Утилиты' : 'Utils',
  order: 7,
  category: ParentCategory,
};

export default category;
