import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  MuiCheckbox,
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
  selector: 'docs-table-selecting-demo',
  imports: [
    MuiCheckbox,
    MuiTable,
    MuiTableBody,
    MuiTableCell,
    MuiTableContainer,
    MuiTableHead,
    MuiTableRow,
  ],
  template: `
    <mui-table-container [sx]="{ border: 1, borderColor: 'divider' }">
      <mui-table
        [size]="'small'"
        [aria-label]="t({ en: 'Selectable rows', ru: 'Выбираемые строки' })"
      >
        <mui-table-head>
          <mui-table-row>
            <mui-table-cell padding="checkbox">
              <mui-checkbox
                [aria-label]="t({ en: 'Select all', ru: 'Выбрать все' })"
                [checked]="all()"
                [indeterminate]="selected().length > 0 && !all()"
                (checkedChange)="toggleAll($event)"
              />
            </mui-table-cell>
            <mui-table-cell>{{ t({ en: 'Dessert', ru: 'Десерт' }) }}</mui-table-cell>
            <mui-table-cell align="right">{{
              t({ en: 'Calories', ru: 'Калории' })
            }}</mui-table-cell>
          </mui-table-row>
        </mui-table-head>
        <mui-table-body>
          @for (row of rows; track row.name) {
            <mui-table-row [hover]="true" [selected]="selected().includes(row.name)">
              <mui-table-cell padding="checkbox">
                <mui-checkbox
                  [aria-label]="row.name"
                  [checked]="selected().includes(row.name)"
                  (checkedChange)="toggle(row.name)"
                />
              </mui-table-cell>
              <mui-table-cell>{{ row.name }}</mui-table-cell>
              <mui-table-cell align="right">{{ row.calories }}</mui-table-cell>
            </mui-table-row>
          }
        </mui-table-body>
      </mui-table>
    </mui-table-container>
    <p>{{ t({ en: 'Selected', ru: 'Выбрано' }) }}: {{ selected().length }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableSelectingDemo {
  protected readonly t = t;
  protected readonly rows = DESSERTS.slice(0, 4);
  protected readonly selected = signal<string[]>([]);
  protected readonly all = computed(() => this.selected().length === this.rows.length);

  protected toggle(name: string): void {
    this.selected.update((s) => (s.includes(name) ? s.filter((n) => n !== name) : [...s, name]));
  }

  protected toggleAll(checked: boolean): void {
    this.selected.set(checked ? this.rows.map((r) => r.name) : []);
  }
}
