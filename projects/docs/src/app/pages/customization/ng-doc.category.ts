import type { NgDocCategory } from '@ng-doc/core';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const category: NgDocCategory = {
  title: ru ? 'Настройка' : 'Customization',
  order: 2,
};

export default category;
