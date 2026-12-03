import type { NgDocPage } from '@ng-doc/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import Category from '../ng-doc.category';
import { DataGridBasicDemo } from './demos/data-grid-basic-demo';
import { DataGridModelsDemo } from './demos/data-grid-models-demo';
import { DataGridTemplatesDemo } from './demos/data-grid-templates-demo';
import { DataGridEditingDemo } from './demos/data-grid-editing-demo';
import { DataGridOverlaysDemo } from './demos/data-grid-overlays-demo';
import { DataGridApiRefDemo } from './demos/data-grid-api-ref-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Data Grid' : 'Data Grid',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    DataGridBasicDemo,
    DataGridModelsDemo,
    DataGridTemplatesDemo,
    DataGridEditingDemo,
    DataGridOverlaysDemo,
    DataGridApiRefDemo,
  },
  playgrounds: {
    DataGridPlayground: {
      target: MuiDataGrid,
      template: `<div style="height: 200px"><ng-doc-selector [rows]="[{ id: 1, name: 'Ada' }, { id: 2, name: 'Grace' }]" [columns]="[{ field: 'name', headerName: 'Name', flex: 1 }]" [hideFooter]="true" /></div>`,
    },
  },
};

export default page;
