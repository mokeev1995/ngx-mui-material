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
  selector: 'docs-table-column-grouping-demo',
  imports: [MuiTable, MuiTableBody, MuiTableCell, MuiTableContainer, MuiTableHead, MuiTableRow],
  template: `
    <mui-table-container [sx]="{ border: 1, borderColor: 'divider' }">
      <mui-table
        [size]="'small'"
        [aria-label]="t({ en: 'Grouped columns', ru: 'Сгруппированные столбцы' })"
      >
        <mui-table-head>
          <mui-table-row>
            <mui-table-cell [rowSpan]="2">{{ t({ en: 'Dessert', ru: 'Десерт' }) }}</mui-table-cell>
            <mui-table-cell align="center" [colSpan]="3">{{
              t({ en: 'Nutrition', ru: 'Питательность' })
            }}</mui-table-cell>
          </mui-table-row>
          <mui-table-row>
            <mui-table-cell align="right">{{
              t({ en: 'Fat (g)', ru: 'Жиры (г)' })
            }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Carbs (g)', ru: 'Углеводы (г)' })
            }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Protein (g)', ru: 'Белки (г)' })
            }}</mui-table-cell>
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          @for (row of rows; track row.name) {
            <mui-table-row>
              <mui-table-cell [scope]="'row'" component="th">{{ row.name }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.fat }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.carbs }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.protein }}</mui-table-cell>
            </mui-table-row>
          }
        </mui-table-body>
      </mui-table>
    </mui-table-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableColumnGroupingDemo {
  protected readonly t = t;
  protected readonly rows = DESSERTS.slice(0, 4);
}
