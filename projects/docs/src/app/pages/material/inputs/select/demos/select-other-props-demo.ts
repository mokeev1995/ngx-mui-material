import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-other-props-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem],
  template: `
    <mui-form-control [disabled]="true" [style.min-width.px]="140">
      <mui-input-label id="disabled-label">{{
        t({ en: 'Disabled', ru: 'Недоступно' })
      }}</mui-input-label>
      <mui-select
        labelId="disabled-label"
        [label]="t({ en: 'Disabled', ru: 'Недоступно' })"
        [(value)]="age"
      >
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
        <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
      </mui-select>
    </mui-form-control>
    <mui-form-control [error]="true" [style.min-width.px]="140">
      <mui-input-label id="error-label">{{ t({ en: 'Error', ru: 'Ошибка' }) }}</mui-input-label>
      <mui-select labelId="error-label" [label]="t({ en: 'Error', ru: 'Ошибка' })" [(value)]="age">
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
        <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
      </mui-select>
    </mui-form-control>
    <mui-form-control [required]="true" [style.min-width.px]="140">
      <mui-input-label id="required-label">{{
        t({ en: 'Required', ru: 'Обязательно' })
      }}</mui-input-label>
      <mui-select
        labelId="required-label"
        [label]="t({ en: 'Required', ru: 'Обязательно' })"
        [(value)]="age"
      >
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
        <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
      </mui-select>
    </mui-form-control>
    <mui-form-control [style.min-width.px]="140">
      <mui-input-label id="readonly-label">{{
        t({ en: 'Read only', ru: 'Только чтение' })
      }}</mui-input-label>
      <mui-select
        labelId="readonly-label"
        [label]="t({ en: 'Read only', ru: 'Только чтение' })"
        [readOnly]="true"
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
export class SelectOtherPropsDemo {
  protected readonly t = t;
  protected readonly age = signal<number | string>(10);
}
