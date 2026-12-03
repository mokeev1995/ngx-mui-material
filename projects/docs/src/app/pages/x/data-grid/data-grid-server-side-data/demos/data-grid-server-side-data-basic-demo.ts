import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridSortModel } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { manyPeople, personColumns, type Person } from '../../sample';

const server = manyPeople(95);

/** A fake endpoint: sorts and slices the rows after a delay. */
function fetchPage(page: number, pageSize: number, sort: GridSortModel): Promise<Person[]> {
  const rows = [...server];
  const [by] = sort;
  if (by) {
    const key = by.field as keyof Person;
    rows.sort(
      (a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (by.sort === 'desc' ? -1 : 1),
    );
  }
  return new Promise((resolve) =>
    setTimeout(() => resolve(rows.slice(page * pageSize, (page + 1) * pageSize)), 300),
  );
}

@Component({
  selector: 'docs-data-grid-server-side-data-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 340px; width: 100%">
      <mui-data-grid
        aria-label="Server"
        [rows]="rows()"
        [columns]="columns"
        [rowCount]="total"
        [loading]="loading()"
        paginationMode="server"
        sortingMode="server"
        [pageSizeOptions]="[5]"
        [paginationModel]="pagination()"
        (paginationModelChange)="onPage($event)"
        [sortModel]="sort()"
        (sortModelChange)="onSort($event)"
      />
    </div>
    <p>{{ t({ en: 'Requests', ru: 'Запросов' }) }}: {{ requests() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridServerSideDataBasicDemo implements OnInit {
  protected readonly t = t;
  protected readonly columns = personColumns();
  protected readonly total = server.length;
  protected readonly rows = signal<Person[]>([]);
  protected readonly loading = signal(false);
  protected readonly requests = signal(0);
  protected readonly pagination = signal({ page: 0, pageSize: 5 });
  protected readonly sort = signal<GridSortModel>([]);

  ngOnInit(): void {
    void this.load();
  }

  protected onPage(model: { page: number; pageSize: number } | undefined): void {
    if (model) this.pagination.set(model);
    void this.load();
  }

  protected onSort(model: GridSortModel | undefined): void {
    this.sort.set(model ?? []);
    void this.load();
  }

  protected async load(): Promise<void> {
    const { page, pageSize } = this.pagination() ?? { page: 0, pageSize: 5 };
    this.loading.set(true);
    this.requests.update((n) => n + 1);
    this.rows.set(await fetchPage(page, pageSize, this.sort() ?? []));
    this.loading.set(false);
  }
}
