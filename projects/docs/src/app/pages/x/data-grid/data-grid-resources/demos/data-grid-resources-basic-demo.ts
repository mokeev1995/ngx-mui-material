import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid, injectGridApiRef } from 'ngx-mui-material/x-data-grid';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { people, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-resources-basic-demo',
  imports: [MuiDataGrid, MuiButton],
  template: `
    <mui-button size="small" variant="outlined" [disabled]="!ready()" (click)="count()">{{
      t({ en: 'Count the sorted rows', ru: 'Посчитать строки' })
    }}</mui-button>
    <div style="height: 300px; width: 100%; margin-top: 8px">
      <mui-data-grid
        aria-label="Resources"
        [apiRef]="apiRef"
        [rows]="rows"
        [columns]="columns"
        [hideFooter]="true"
        (cellClick)="last.set($event.field + ' / ' + $event.id)"
      />
    </div>
    <p>{{ t({ en: 'Last clicked cell', ru: 'Последняя ячейка' }) }}: {{ last() }}</p>
    <p>{{ t({ en: 'Rows in the API', ru: 'Строк в API' }) }}: {{ total() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridResourcesBasicDemo {
  protected readonly t = t;
  protected readonly rows = people;
  protected readonly columns = personColumns();
  private readonly grid = injectGridApiRef();
  protected readonly apiRef = this.grid.apiRef;
  protected readonly ready = this.grid.ready;
  protected readonly last = signal('—');
  protected readonly total = signal('—');
  protected count(): void {
    const api = this.apiRef.current;
    if (api) this.total.set(String(api.getSortedRowIds().length));
  }
}
