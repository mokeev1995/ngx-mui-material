import type { NgDocCategory } from '@ng-doc/core';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'О проекте' : 'About',
  order: 6,
};

export default category;
