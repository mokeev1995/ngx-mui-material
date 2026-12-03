import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { people } from '../../sample';

@Component({
  selector: 'docs-data-grid-sorting-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        aria-label="Sorting"
        [rows]="rows"
        [columns]="columns"
        [initialState]="{ sorting: { sortModel: [{ field: 'age', sort: 'desc' }] } }"
        [hideFooter]="true"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridSortingBasicDemo {
  protected readonly rows = people;
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1, minWidth: 140 },
    {
      field: 'role',
      headerName: t({ en: 'Role (by length)', ru: 'Роль (по длине)' }),
      flex: 1,
      minWidth: 140,
      sortComparator: (a: string, b: string) => a.length - b.length,
    },
    {
      field: 'age',
      headerName: t({ en: 'Age', ru: 'Возраст' }),
      type: 'number',
      width: 100,
      sortingOrder: ['desc', 'asc'],
    },
  ];
}
