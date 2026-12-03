import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { people, personColumns, type Person } from '../../sample';

@Component({
  selector: 'docs-data-grid-rows-basic-demo',
  imports: [MuiDataGrid, MuiButton],
  template: `
    <div style="display: flex; gap: 8px; margin-bottom: 8px">
      <mui-button size="small" variant="outlined" (click)="add()">{{
        t({ en: 'Add a row', ru: 'Добавить строку' })
      }}</mui-button>
      <mui-button size="small" variant="outlined" (click)="older()">{{
        t({ en: 'Everyone gets older', ru: 'Все стали старше' })
      }}</mui-button>
    </div>
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        aria-label="Rows"
        [rows]="rows()"
        [columns]="columns"
        [getRowHeight]="rowHeight"
        [hideFooter]="true"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridRowsBasicDemo {
  protected readonly t = t;
  protected readonly columns = personColumns();
  protected readonly rows = signal<Person[]>(people.slice(0, 4));
  protected readonly rowHeight = (params: { model: unknown }) =>
    (params.model as Person).age > 80 ? 64 : 40;
  protected add(): void {
    this.rows.update((rows) => {
      const next = people.at(rows.length % people.length);
      return next ? [...rows, { ...next, id: rows.length + 1 }] : rows;
    });
  }
  protected older(): void {
    this.rows.update((rows) => rows.map((row) => ({ ...row, age: row.age + 1 })));
  }
}
