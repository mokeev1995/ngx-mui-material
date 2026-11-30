import type { NgDocPage } from '@ng-doc/core';
import { MuiPagination } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { PaginationBasicDemo } from './demos/pagination-basic-demo';
import { PaginationControlledDemo } from './demos/pagination-controlled-demo';
import { PaginationVariantsDemo } from './demos/pagination-variants-demo';
import { PaginationSizesDemo } from './demos/pagination-sizes-demo';
import { PaginationRangeDemo } from './demos/pagination-range-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Pagination' : 'Pagination',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    PaginationBasicDemo,
    PaginationControlledDemo,
    PaginationVariantsDemo,
    PaginationSizesDemo,
    PaginationRangeDemo,
  },
  playgrounds: {
    PaginationPlayground: {
      target: MuiPagination,
      template: `<ng-doc-selector [count]="10" />`,
    },
  },
};

export default page;
