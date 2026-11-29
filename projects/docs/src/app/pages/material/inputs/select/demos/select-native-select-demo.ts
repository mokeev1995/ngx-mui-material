import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControl, MuiInputLabel, MuiNativeSelect } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-native-select-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiNativeSelect],
  template: `
    <mui-form-control [style.min-width.px]="200">
      <mui-input-label htmlFor="native-age">{{ t({ en: 'Age', ru: 'Возраст' }) }}</mui-input-label>
      <mui-native-select id="native-age" [options]="options()" [(value)]="age" />
    </mui-form-control>
    <code>{{ age() }}</code>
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
export class SelectNativeSelectDemo {
  protected readonly t = t;
  protected readonly options = signal([
    { value: 10, label: t({ en: 'Ten', ru: 'Десять' }) },
    { value: 20, label: t({ en: 'Twenty', ru: 'Двадцать' }) },
    { value: 30, label: t({ en: 'Thirty', ru: 'Тридцать' }) },
  ]);
  protected readonly age = signal<number | string>(20);
}
