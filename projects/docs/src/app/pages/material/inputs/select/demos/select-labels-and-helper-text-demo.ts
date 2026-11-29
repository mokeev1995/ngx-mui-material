import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiFormControl,
  MuiInputLabel,
  MuiSelect,
  MuiMenuItem,
  MuiFormHelperText,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-labels-and-helper-text-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem, MuiFormHelperText],
  template: `
    <mui-form-control [style.min-width.px]="200">
      <mui-input-label id="helper-label">{{ t({ en: 'Age', ru: 'Возраст' }) }}</mui-input-label>
      <mui-select labelId="helper-label" [label]="t({ en: 'Age', ru: 'Возраст' })" [(value)]="age">
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
        <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
      </mui-select>
      <mui-form-helper-text>{{
        t({ en: 'With a label and helper text', ru: 'С меткой и подсказкой' })
      }}</mui-form-helper-text>
    </mui-form-control>
    <mui-form-control [style.min-width.px]="200">
      <mui-select [displayEmpty]="true" [(value)]="placeholder" aria-label="placeholder">
        <mui-menu-item value=""
          ><em>{{ t({ en: 'Without a label', ru: 'Без метки' }) }}</em></mui-menu-item
        >
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
        <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
      </mui-select>
      <mui-form-helper-text>{{
        t({ en: 'Without a label', ru: 'Без метки' })
      }}</mui-form-helper-text>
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
export class SelectLabelsAndHelperTextDemo {
  protected readonly t = t;
  protected readonly age = signal<number | string>('');
  protected readonly placeholder = signal<number | string>('');
}
