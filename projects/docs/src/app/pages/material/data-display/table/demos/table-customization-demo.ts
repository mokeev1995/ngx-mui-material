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
  selector: 'docs-table-customization-demo',
  imports: [MuiTable, MuiTableBody, MuiTableCell, MuiTableContainer, MuiTableHead, MuiTableRow],
  template: `
    <mui-table-container
      [sx]="{
        borderRadius: 2,
        border: 1,
        borderColor: 'divider',
        '& .MuiTableHead-root .MuiTableCell-root': {
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        },
        '& .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)': { bgcolor: 'action.hover' },
      }"
    >
      <mui-table [aria-label]="t({ en: 'Customized table', ru: 'Оформленная таблица' })">
        <mui-table-head>
          <mui-table-row>
            <mui-table-cell>{{ t({ en: 'Dessert', ru: 'Десерт' }) }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Calories', ru: 'Калории' })
            }}</mui-table-cell>
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          @for (row of rows; track row.name) {
            <mui-table-row>
              <mui-table-cell [scope]="'row'" component="th">{{ row.name }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.calories }}</mui-table-cell>
            </mui-table-row>
          }
        </mui-table-body>
      </mui-table>
    </mui-table-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableCustomizationDemo {
  protected readonly t = t;
  protected readonly rows = DESSERTS.slice(0, 4);
}
