import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiDataGrid,
  MuiGridExportPrint,
  MuiGridSlot,
  MuiGridToolbar,
  MuiGridToolbarButton,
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
  selector: 'docs-data-grid-toolbar-custom-demo',
  imports: [MuiDataGrid, MuiGridSlot, MuiGridToolbar, MuiGridToolbarButton, MuiGridExportPrint],
  template: `
    <div style="height: 280px; width: 100%">
      <mui-data-grid [rows]="rows" [columns]="columns" [hideFooter]="true">
        <ng-template muiGridSlot="toolbar">
          <mui-grid-toolbar>
            <span style="flex: 1">{{ t({ en: 'Team', ru: 'Команда' }) }}</span>
            <mui-grid-toolbar-button (click)="clicks.set(clicks() + 1)">
              {{ t({ en: 'Clicked', ru: 'Нажато' }) }}: {{ clicks() }}
            </mui-grid-toolbar-button>
            <mui-grid-export-print>{{ t({ en: 'Print', ru: 'Печать' }) }}</mui-grid-export-print>
          </mui-grid-toolbar>
        </ng-template>
      </mui-data-grid>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridToolbarCustomDemo {
  protected readonly t = t;
  protected readonly rows = rows;
  protected readonly clicks = signal(0);
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1 },
    { field: 'role', headerName: t({ en: 'Role', ru: 'Роль' }), flex: 1 },
  ];
}
