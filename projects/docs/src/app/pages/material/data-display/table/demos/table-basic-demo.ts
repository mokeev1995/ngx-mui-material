import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiTable,
  MuiTableBody,
  MuiTableCell,
  MuiTableContainer,
  MuiTableHead,
  MuiTableRow,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { DESSERTS } from './table-data';

@Component({
  selector: 'docs-table-basic-demo',
  imports: [MuiTable, MuiTableBody, MuiTableCell, MuiTableContainer, MuiTableHead, MuiTableRow],
  template: `
    <mui-table-container [sx]="{ border: 1, borderColor: 'divider' }">
      <mui-table
        [size]="'medium'"
        [stickyHeader]="false"
        [aria-label]="t({ en: 'Desserts', ru: 'Десерты' })"
      >
        <mui-table-head>
          <mui-table-row>
            <mui-table-cell>{{ t({ en: 'Dessert', ru: 'Десерт' }) }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Calories', ru: 'Калории' })
            }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Fat (g)', ru: 'Жиры (г)' })
            }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Carbs (g)', ru: 'Углеводы (г)' })
            }}</mui-table-cell>
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          @for (row of rows; track row.name) {
            <mui-table-row [hover]="true">
              <mui-table-cell [scope]="'row'" component="th">{{ row.name }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.calories }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.fat }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.carbs }}</mui-table-cell>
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
export class TableBasicDemo {
  protected readonly t = t;
  protected readonly rows = DESSERTS;
}
