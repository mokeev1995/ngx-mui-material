import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type {
  GridColDef,
  GridColumnGroupingModel,
  GridColumnVisibilityModel,
} from '@mui/x-data-grid';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { people } from '../../sample';

@Component({
  selector: 'docs-data-grid-columns-basic-demo',
  imports: [MuiDataGrid, MuiButton],
  template: `
    <mui-button size="small" variant="outlined" (click)="toggleRole()">{{
      visibility()['role'] === false
        ? t({ en: 'Show the role', ru: 'Показать роль' })
        : t({ en: 'Hide the role', ru: 'Скрыть роль' })
    }}</mui-button>
    <div style="height: 320px; width: 100%; margin-top: 8px">
      <mui-data-grid
        aria-label="Columns"
        [rows]="rows"
        [columns]="columns"
        [columnGroupingModel]="groups"
        [(columnVisibilityModel)]="visibility"
        [hideFooter]="true"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridColumnsBasicDemo {
  protected readonly t = t;
  protected readonly rows = people;
  protected readonly visibility = signal<GridColumnVisibilityModel>({});
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1, minWidth: 140 },
    { field: 'role', headerName: t({ en: 'Role', ru: 'Роль' }), flex: 1, minWidth: 120 },
    { field: 'age', headerName: t({ en: 'Age', ru: 'Возраст' }), type: 'number', width: 90 },
    {
      field: 'decade',
      headerName: t({ en: 'Decade', ru: 'Десятилетие' }),
      width: 130,
      sortable: false,
      valueGetter: (_value, row: { age: number }) => Math.floor(row.age / 10) * 10,
      valueFormatter: (value: number) => `${value}s`,
    },
  ];
  protected readonly groups: GridColumnGroupingModel = [
    {
      groupId: 'person',
      headerName: t({ en: 'Person', ru: 'Человек' }),
      children: [{ field: 'name' }, { field: 'role' }],
    },
    {
      groupId: 'years',
      headerName: t({ en: 'Years', ru: 'Годы' }),
      children: [{ field: 'age' }, { field: 'decade' }],
    },
  ];
  protected toggleRole(): void {
    this.visibility.update((model) => ({ ...model, role: model['role'] === false }));
  }
}
