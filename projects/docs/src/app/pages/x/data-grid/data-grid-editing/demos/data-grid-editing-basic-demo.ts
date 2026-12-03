import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridColDef, GridRowModesModel } from '@mui/x-data-grid';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { people, type Person } from '../../sample';

@Component({
  selector: 'docs-data-grid-editing-basic-demo',
  imports: [MuiDataGrid, MuiButton],
  template: `
    <mui-button size="small" variant="outlined" (click)="editFirst()">{{
      t({ en: 'Edit the first row', ru: 'Править первую строку' })
    }}</mui-button>
    <div style="height: 300px; width: 100%; margin-top: 8px">
      <mui-data-grid
        aria-label="Editing"
        editMode="row"
        [rows]="rows"
        [columns]="columns"
        [(rowModesModel)]="modes"
        [processRowUpdate]="save"
        [hideFooter]="true"
      />
    </div>
    <p>{{ t({ en: 'Last saved', ru: 'Последнее сохранение' }) }}: {{ saved() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridEditingBasicDemo {
  protected readonly t = t;
  protected readonly rows = people.slice(0, 5);
  protected readonly modes = signal<GridRowModesModel>({});
  protected readonly saved = signal('—');
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1, editable: true },
    {
      field: 'age',
      headerName: t({ en: 'Age', ru: 'Возраст' }),
      type: 'number',
      width: 100,
      editable: true,
    },
  ];
  protected readonly save = (row: Person): Person => {
    this.saved.set(`${row.name}, ${row.age}`);
    return row;
  };
  protected editFirst(): void {
    this.modes.set({ 1: { mode: 'edit' as never } });
  }
}
