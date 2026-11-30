import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  MuiTable,
  MuiTableBody,
  MuiTableCell,
  MuiTableContainer,
  MuiTableFooter,
  MuiTableHead,
  MuiTablePagination,
  MuiTableRow,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { DESSERTS } from './table-data';

@Component({
  selector: 'docs-table-pagination-demo',
  imports: [
    MuiTable,
    MuiTableBody,
    MuiTableCell,
    MuiTableContainer,
    MuiTableFooter,
    MuiTableHead,
    MuiTablePagination,
    MuiTableRow,
  ],
  template: `
    <mui-table-container [sx]="{ border: 1, borderColor: 'divider' }">
      <mui-table [aria-label]="t({ en: 'Paged desserts', ru: 'Десерты по страницам' })">
        <mui-table-head>
          <mui-table-row>
            <mui-table-cell>{{ t({ en: 'Dessert', ru: 'Десерт' }) }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Calories', ru: 'Калории' })
            }}</mui-table-cell>
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          @for (row of visible(); track row.name) {
            <mui-table-row>
              <mui-table-cell>{{ row.name }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.calories }}</mui-table-cell>
            </mui-table-row>
          }
        </mui-table-body>
        <mui-table-footer>
          <mui-table-row>
            <mui-table-pagination
              [count]="rows.length"
              [(page)]="page"
              [(rowsPerPage)]="rowsPerPage"
              [rowsPerPageOptions]="[3, 5, 10]"
              [labelRowsPerPage]="t({ en: 'Rows per page:', ru: 'Строк на странице:' })"
              (rowsPerPageChange)="page.set(0)"
            />
          </mui-table-row>
        </mui-table-footer>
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
export class TablePaginationDemo {
  protected readonly t = t;
  protected readonly rows = DESSERTS;
  protected readonly page = signal(0);
  protected readonly rowsPerPage = signal(3);
  protected readonly visible = computed(() =>
    this.rows.slice(this.page() * this.rowsPerPage(), (this.page() + 1) * this.rowsPerPage()),
  );
}
