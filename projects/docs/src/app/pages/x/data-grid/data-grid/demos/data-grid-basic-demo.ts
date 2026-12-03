import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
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
  selector: 'docs-data-grid-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        [rows]="rows"
        [columns]="columns"
        [pageSizeOptions]="[5, 10]"
        [initialState]="{ pagination: { paginationModel: { pageSize: 5 } } }"
        [checkboxSelection]="true"
        [disableRowSelectionOnClick]="true"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridBasicDemo {
  protected readonly rows = rows;
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1 },
    { field: 'role', headerName: t({ en: 'Role', ru: 'Роль' }), flex: 1 },
    { field: 'age', headerName: t({ en: 'Age', ru: 'Возраст' }), type: 'number', width: 100 },
  ];
}
