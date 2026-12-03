import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridRowSelectionModel } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { people, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-selection-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        aria-label="Selection"
        [rows]="rows"
        [columns]="columns"
        [checkboxSelection]="true"
        [disableRowSelectionOnClick]="true"
        [(rowSelectionModel)]="selection"
        [hideFooter]="true"
      />
    </div>
    <p>{{ t({ en: 'Selected', ru: 'Выбрано' }) }}: {{ selected() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridSelectionBasicDemo {
  protected readonly t = t;
  protected readonly rows = people;
  protected readonly columns = personColumns();
  protected readonly selection = signal<GridRowSelectionModel>({
    type: 'include',
    ids: new Set([2, 4]),
  });
  protected selected(): string {
    return [...this.selection().ids].join(', ') || '—';
  }
}
