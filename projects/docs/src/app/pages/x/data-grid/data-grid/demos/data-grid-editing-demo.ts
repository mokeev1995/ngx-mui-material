import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { MuiDataGrid, MuiGridEditCell } from 'ngx-mui-material/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-data-grid-editing-demo',
  imports: [MuiDataGrid, MuiGridEditCell, MuiTextField],
  template: `
    <div style="height: 240px; width: 100%">
      <mui-data-grid
        [rows]="rows()"
        [columns]="columns"
        [processRowUpdate]="update"
        [hideFooter]="true"
      >
        <ng-template muiGridEditCell="name" let-params>
          <mui-text-field
            size="small"
            [value]="params.value"
            (valueChange)="
              params.api.setEditCellValue({ id: params.id, field: params.field, value: $event })
            "
          />
        </ng-template>
      </mui-data-grid>
    </div>
    <p>
      {{
        t({
          en: 'Double-click a name to edit it. Saved:',
          ru: 'Дважды щёлкните имя, чтобы изменить его. Сохранено:',
        })
      }}
      {{ saved() }}
    </p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridEditingDemo {
  protected readonly t = t;
  protected readonly rows = signal([
    { id: 1, name: 'Ada Lovelace', age: 36 },
    { id: 2, name: 'Grace Hopper', age: 85 },
  ]);
  protected readonly saved = signal('—');
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1, editable: true },
    { field: 'age', headerName: t({ en: 'Age', ru: 'Возраст' }), type: 'number', width: 100 },
  ];
  protected readonly update = (row: { id: number; name: string; age: number }) => {
    this.saved.set(row.name);
    return row;
  };
}
