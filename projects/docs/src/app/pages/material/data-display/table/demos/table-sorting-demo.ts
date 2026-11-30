import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  MuiTable,
  MuiTableBody,
  MuiTableCell,
  MuiTableContainer,
  MuiTableHead,
  MuiTableRow,
  MuiTableSortLabel,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { DESSERTS, type Dessert } from './table-data';

type SortKey = 'name' | 'calories' | 'fat';

@Component({
  selector: 'docs-table-sorting-demo',
  imports: [
    MuiTable,
    MuiTableBody,
    MuiTableCell,
    MuiTableContainer,
    MuiTableHead,
    MuiTableRow,
    MuiTableSortLabel,
  ],
  template: `
    <mui-table-container [sx]="{ border: 1, borderColor: 'divider' }">
      <mui-table [aria-label]="t({ en: 'Sortable desserts', ru: 'Десерты с сортировкой' })">
        <mui-table-head>
          <mui-table-row>
            @for (column of columns; track column.key) {
              <mui-table-cell
                [align]="column.key === 'name' ? 'left' : 'right'"
                [sortDirection]="orderBy() === column.key ? direction() : false"
              >
                <mui-table-sort-label
                  [active]="orderBy() === column.key"
                  [direction]="orderBy() === column.key ? direction() : 'asc'"
                  (click)="sort(column.key)"
                  >{{ t(column.label) }}</mui-table-sort-label
                >
              </mui-table-cell>
            }
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          @for (row of sorted(); track row.name) {
            <mui-table-row>
              <mui-table-cell>{{ row.name }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.calories }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.fat }}</mui-table-cell>
            </mui-table-row>
          }
        </mui-table-body>
      </mui-table>
    </mui-table-container>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableSortingDemo {
  protected readonly t = t;
  protected readonly columns: readonly { key: SortKey; label: { en: string; ru: string } }[] = [
    { key: 'name', label: { en: 'Dessert', ru: 'Десерт' } },
    { key: 'calories', label: { en: 'Calories', ru: 'Калории' } },
    { key: 'fat', label: { en: 'Fat (g)', ru: 'Жиры (г)' } },
  ];
  protected readonly orderBy = signal<SortKey>('calories');
  protected readonly direction = signal<'asc' | 'desc'>('asc');
  protected readonly sorted = computed<readonly Dessert[]>(() => {
    const key = this.orderBy();
    const sign = this.direction() === 'asc' ? 1 : -1;
    return [...DESSERTS].sort((a, b) => (a[key] < b[key] ? -sign : a[key] > b[key] ? sign : 0));
  });

  protected sort(key: SortKey): void {
    if (this.orderBy() === key) this.direction.update((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      this.orderBy.set(key);
      this.direction.set('asc');
    }
  }
}
