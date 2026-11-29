import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTextField, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-text-field-select-demo',
  imports: [MuiTextField, MuiMenuItem],
  template: `
    <mui-text-field
      [select]="true"
      [label]="t({ en: 'Currency', ru: 'Валюта' })"
      [helperText]="t({ en: 'Pick your currency', ru: 'Выберите валюту' })"
      [style.min-width.px]="220"
      [(value)]="currency"
    >
      @for (item of currencies; track item.value) {
        <mui-menu-item [value]="item.value">{{ item.label }}</mui-menu-item>
      }
    </mui-text-field>
    <mui-text-field
      [select]="true"
      variant="filled"
      [label]="t({ en: 'Currency', ru: 'Валюта' })"
      [style.min-width.px]="220"
      [(value)]="currency"
    >
      @for (item of currencies; track item.value) {
        <mui-menu-item [value]="item.value">{{ item.label }}</mui-menu-item>
      }
    </mui-text-field>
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
export class SelectTextFieldSelectDemo {
  protected readonly t = t;
  protected readonly currencies = [
    { value: 'usd', label: '$ USD' },
    { value: 'eur', label: '€ EUR' },
    { value: 'jpy', label: '¥ JPY' },
  ];
  protected readonly currency = signal('eur');
}
