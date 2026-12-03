import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDataGrid, MuiGridCell } from 'ngx-mui-material/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { people } from '../../sample';

@Component({
  selector: 'docs-data-grid-cells-basic-demo',
  imports: [MuiDataGrid, MuiGridCell],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        aria-label="Cells"
        [rows]="rows"
        [columns]="columns"
        [hideFooter]="true"
        [disableRowSelectionOnClick]="true"
      >
        <ng-template muiGridCell="name" let-params>
          <span style="display: inline-flex; align-items: center; gap: 8px">
            <span
              aria-hidden="true"
              style="width: 24px; height: 24px; border-radius: 50%; background: currentColor; opacity: 0.2"
            ></span>
            {{ params.value }}
          </span>
        </ng-template>
      </mui-data-grid>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridCellsBasicDemo {
  protected readonly rows = people;
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1, minWidth: 180 },
    {
      field: 'age',
      headerName: t({ en: 'Age', ru: 'Возраст' }),
      type: 'number',
      width: 140,
      valueFormatter: (value: number) => `${value} ${t({ en: 'y.o.', ru: 'лет' })}`,
      cellClassName: (params) => (Number(params.value) > 80 ? 'docs-grid-old' : ''),
    },
  ];
}
