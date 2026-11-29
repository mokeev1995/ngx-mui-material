import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiFormControl,
  MuiInputLabel,
  MuiSelect,
  MuiMenuItem,
  MuiButton,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-controlled-open-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem, MuiButton],
  template: `
    <mui-button (click)="open.set(true)">{{
      t({ en: 'Open the select', ru: 'Открыть список' })
    }}</mui-button>
    <mui-form-control [style.min-width.px]="160">
      <mui-input-label id="open-label">{{ t({ en: 'Age', ru: 'Возраст' }) }}</mui-input-label>
      <mui-select
        labelId="open-label"
        [label]="t({ en: 'Age', ru: 'Возраст' })"
        [open]="open()"
        (opened)="open.set(true)"
        (closed)="open.set(false)"
        [(value)]="age"
      >
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
        <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
      </mui-select>
    </mui-form-control>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectControlledOpenDemo {
  protected readonly t = t;
  protected readonly age = signal<number | string>('');
  protected readonly open = signal(false);
}
