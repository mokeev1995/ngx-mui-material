import type { NgDocPage } from '@ng-doc/core';
import { MuiDataGrid, MuiGridSlot, MuiGridToolbar } from 'ngx-mui-material/x-data-grid';
import Category from '../ng-doc.category';
import { DataGridToolbarBasicDemo } from './demos/data-grid-toolbar-basic-demo';
import { DataGridToolbarCustomDemo } from './demos/data-grid-toolbar-custom-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid Toolbar' : 'Data Grid Toolbar',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiDataGrid, MuiGridSlot, MuiGridToolbar],
  demos: { DataGridToolbarBasicDemo, DataGridToolbarCustomDemo },
};

export default page;
