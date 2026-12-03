import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { manyPeople, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-pagination-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 340px; width: 100%">
      <mui-data-grid
        aria-label="Pagination"
        [rows]="rows"
        [columns]="columns"
        [(paginationModel)]="pagination"
        [pageSizeOptions]="[5, 10, 25]"
      />
    </div>
    <p>
      {{ t({ en: 'Page', ru: 'Страница' }) }}: {{ pagination().page + 1 }},
      {{ t({ en: 'size', ru: 'размер' }) }}: {{ pagination().pageSize }}
    </p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridPaginationBasicDemo {
  protected readonly t = t;
  protected readonly rows = manyPeople(60);
  protected readonly columns = personColumns();
  protected readonly pagination = signal({ page: 0, pageSize: 5 });
}
