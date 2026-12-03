import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiDataGrid, injectGridApiRef } from 'ngx-mui-material/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';

const rows = [
  { id: 1, name: 'Ada Lovelace', role: 'Mathematician', age: 36 },
  { id: 2, name: 'Grace Hopper', role: 'Admiral', age: 85 },
  { id: 3, name: 'Alan Turing', role: 'Cryptanalyst', age: 41 },
  { id: 4, name: 'Margaret Hamilton', role: 'Engineer', age: 88 },
  { id: 5, name: 'Linus Torvalds', role: 'Maintainer', age: 55 },
  { id: 6, name: 'Barbara Jones', role: 'Professor', age: 86 },
  { id: 7, name: 'Dennis Thomas', role: 'Designer', age: 70 },
];

@Component({
  selector: 'docs-data-grid-api-ref-demo',
  imports: [MuiDataGrid, MuiButton],
  template: `
    <mui-button variant="outlined" [disabled]="!grid.ready()" (click)="nextPage()">
      {{ t({ en: 'Go to the next page', ru: 'К следующей странице' }) }}
    </mui-button>
    <div style="height: 300px; width: 100%; margin-top: 8px">
      <mui-data-grid
        [rows]="rows"
        [columns]="columns"
        [apiRef]="grid.apiRef"
        [pageSizeOptions]="[3]"
        [initialState]="{ pagination: { paginationModel: { pageSize: 3 } } }"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridApiRefDemo {
  protected readonly t = t;
  protected readonly rows = rows;
  protected readonly grid = injectGridApiRef();
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1 },
  ];
  protected nextPage(): void {
    const api = this.grid.apiRef.current;
    api?.setPage(api.state.pagination.paginationModel.page + 1);
  }
}
