import type { NgDocCategory } from '@ng-doc/core';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'Material UI' : 'Material UI',
  order: 4,
};

export default category;
