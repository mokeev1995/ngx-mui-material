import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridFilterModel } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { people, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-filtering-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 300px; width: 100%">
      <mui-data-grid
        aria-label="Filtering"
        [rows]="rows"
        [columns]="columns"
        [(filterModel)]="filter"
        [hideFooter]="true"
      />
    </div>
    <p>{{ t({ en: 'Filter items', ru: 'Условий фильтра' }) }}: {{ filter().items.length }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridFilteringBasicDemo {
  protected readonly t = t;
  protected readonly rows = people;
  protected readonly columns = personColumns();
  protected readonly filter = signal<GridFilterModel>({
    items: [{ field: 'age', operator: '>', value: 60 }],
  });
}
