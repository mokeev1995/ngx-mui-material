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

@Component({
  selector: 'docs-table-spanning-demo',
  imports: [MuiTable, MuiTableBody, MuiTableCell, MuiTableContainer, MuiTableHead, MuiTableRow],
  template: `
    <mui-table-container [sx]="{ border: 1, borderColor: 'divider' }">
      <mui-table
        [size]="'small'"
        [aria-label]="t({ en: 'Spanning table', ru: 'Таблица с объединением' })"
      >
        <mui-table-head>
          <mui-table-row>
            <mui-table-cell align="center" [colSpan]="3">{{
              t({ en: 'Details', ru: 'Детали' })
            }}</mui-table-cell>
            <mui-table-cell align="right">{{ t({ en: 'Price', ru: 'Цена' }) }}</mui-table-cell>
          </mui-table-row>
          <mui-table-row>
            <mui-table-cell>{{ t({ en: 'Item', ru: 'Позиция' }) }}</mui-table-cell>
            <mui-table-cell align="right">{{ t({ en: 'Qty.', ru: 'Кол-во' }) }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Unit', ru: 'Цена за шт.' })
            }}</mui-table-cell>
            <mui-table-cell align="right">{{ t({ en: 'Sum', ru: 'Сумма' }) }}</mui-table-cell>
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          <mui-table-row>
            <mui-table-cell>{{
              t({ en: 'Paperclips (Box)', ru: 'Скрепки (коробка)' })
            }}</mui-table-cell>
            <mui-table-cell align="right">100</mui-table-cell>
            <mui-table-cell align="right">1.15</mui-table-cell>
            <mui-table-cell align="right">115.00</mui-table-cell>
          </mui-table-row>
          <mui-table-row>
            <mui-table-cell>{{
              t({ en: 'Paper (Case)', ru: 'Бумага (упаковка)' })
            }}</mui-table-cell>
            <mui-table-cell align="right">10</mui-table-cell>
            <mui-table-cell align="right">45.99</mui-table-cell>
            <mui-table-cell align="right">459.90</mui-table-cell>
          </mui-table-row>
          <mui-table-row>
            <mui-table-cell [rowSpan]="2" />
            <mui-table-cell [colSpan]="2">{{
              t({ en: 'Subtotal', ru: 'Итого без налога' })
            }}</mui-table-cell>
            <mui-table-cell align="right">574.90</mui-table-cell>
          </mui-table-row>
          <mui-table-row>
            <mui-table-cell>{{ t({ en: 'Tax', ru: 'Налог' }) }}</mui-table-cell>
            <mui-table-cell align="right">7 %</mui-table-cell>
            <mui-table-cell align="right">40.24</mui-table-cell>
          </mui-table-row>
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
export class TableSpanningDemo {
  protected readonly t = t;
}
