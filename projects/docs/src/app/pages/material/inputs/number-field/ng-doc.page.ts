import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { NumberFieldBasicDemo } from './demos/number-field-basic-demo';
import { NumberFieldFormatDemo } from './demos/number-field-format-demo';
import { NumberFieldFormDemo } from './demos/number-field-form-demo';
import { NumberFieldLimitsDemo } from './demos/number-field-limits-demo';
import { NumberFieldSizesDemo } from './demos/number-field-sizes-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Number Field' : 'Number Field',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    NumberFieldBasicDemo,
    NumberFieldSizesDemo,
    NumberFieldLimitsDemo,
    NumberFieldFormatDemo,
    NumberFieldFormDemo,
  },
};

export default page;
