import type { NgDocPage } from '@ng-doc/core';
import { MuiTable, MuiTableBody, MuiTableCell, MuiTableRow } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TableBasicDemo } from './demos/table-basic-demo';
import { TableDenseDemo } from './demos/table-dense-demo';
import { TableSortingDemo } from './demos/table-sorting-demo';
import { TablePaginationDemo } from './demos/table-pagination-demo';
import { TableStickyDemo } from './demos/table-sticky-demo';
import { TableSpanningDemo } from './demos/table-spanning-demo';
import { TableColumnGroupingDemo } from './demos/table-column-grouping-demo';
import { TableSelectingDemo } from './demos/table-selecting-demo';
import { TableCustomizationDemo } from './demos/table-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Table' : 'Table',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiTableBody, MuiTableRow, MuiTableCell],
  demos: {
    TableColumnGroupingDemo,
    TableSelectingDemo,
    TableCustomizationDemo,
    TableBasicDemo,
    TableDenseDemo,
    TableSortingDemo,
    TablePaginationDemo,
    TableStickyDemo,
    TableSpanningDemo,
  },
  playgrounds: {
    TablePlayground: {
      target: MuiTable,
      template: `<ng-doc-selector>
  <mui-table-body>
    <mui-table-row><mui-table-cell>A</mui-table-cell><mui-table-cell>1</mui-table-cell></mui-table-row>
    <mui-table-row><mui-table-cell>B</mui-table-cell><mui-table-cell>2</mui-table-cell></mui-table-row>
  </mui-table-body>
</ng-doc-selector>`,
    },
  },
};

export default page;
