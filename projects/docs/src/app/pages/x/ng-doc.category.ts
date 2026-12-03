import type { NgDocCategory } from '@ng-doc/core';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'MUI X' : 'MUI X',
  order: 5,
};

export default category;
