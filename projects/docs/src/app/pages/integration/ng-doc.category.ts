import type { NgDocCategory } from '@ng-doc/core';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'Интеграция' : 'Integration',
  order: 3,
};

export default category;
