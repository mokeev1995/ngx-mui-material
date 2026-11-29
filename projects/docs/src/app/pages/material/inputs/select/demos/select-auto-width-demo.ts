import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-auto-width-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem],
  template: `
    <mui-form-control [style.min-width.px]="80">
      <mui-input-label id="auto-label">{{ t({ en: 'Age', ru: 'Возраст' }) }}</mui-input-label>
      <mui-select
        labelId="auto-label"
        [label]="t({ en: 'Age', ru: 'Возраст' })"
        [autoWidth]="true"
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
export class SelectAutoWidthDemo {
  protected readonly t = t;
  protected readonly age = signal<number | string>(10);
}
