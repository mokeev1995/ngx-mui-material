import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiDataGrid,
  MuiGridColumnsPanelTrigger,
  MuiGridExportCsv,
  MuiGridFilterPanelTrigger,
  MuiGridQuickFilter,
  MuiGridQuickFilterClear,
  MuiGridQuickFilterControl,
  MuiGridQuickFilterTrigger,
  MuiGridSlot,
  MuiGridToolbar,
} from 'ngx-mui-material/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';

const rows = [
  { id: 1, name: 'Ada Lovelace', role: 'Mathematician' },
  { id: 2, name: 'Grace Hopper', role: 'Admiral' },
  { id: 3, name: 'Alan Turing', role: 'Cryptanalyst' },
  { id: 4, name: 'Margaret Hamilton', role: 'Engineer' },
];

@Component({
  selector: 'docs-data-grid-toolbar-basic-demo',
  imports: [
    MuiDataGrid,
    MuiGridSlot,
    MuiGridToolbar,
    MuiGridColumnsPanelTrigger,
    MuiGridFilterPanelTrigger,
    MuiGridExportCsv,
    MuiGridQuickFilter,
    MuiGridQuickFilterTrigger,
    MuiGridQuickFilterControl,
    MuiGridQuickFilterClear,
  ],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid [rows]="rows" [columns]="columns" [hideFooter]="true">
        <ng-template muiGridSlot="toolbar">
          <mui-grid-toolbar>
            <mui-grid-columns-panel-trigger>{{
              t({ en: 'Columns', ru: 'Колонки' })
            }}</mui-grid-columns-panel-trigger>
            <mui-grid-filter-panel-trigger>{{
              t({ en: 'Filters', ru: 'Фильтры' })
            }}</mui-grid-filter-panel-trigger>
            <mui-grid-export-csv>CSV</mui-grid-export-csv>
            <mui-grid-quick-filter>
              <mui-grid-quick-filter-trigger [aria-label]="t({ en: 'Search', ru: 'Поиск' })" />
              <mui-grid-quick-filter-control [placeholder]="t({ en: 'Search…', ru: 'Поиск…' })" />
              <mui-grid-quick-filter-clear [aria-label]="t({ en: 'Clear', ru: 'Сбросить' })" />
            </mui-grid-quick-filter>
          </mui-grid-toolbar>
        </ng-template>
      </mui-data-grid>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridToolbarBasicDemo {
  protected readonly t = t;
  protected readonly rows = rows;
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1 },
    { field: 'role', headerName: t({ en: 'Role', ru: 'Роль' }), flex: 1 },
  ];
}
