import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-variants-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem],
  template: `
    @for (variant of variants; track variant) {
      <mui-form-control [variant]="variant" [style.min-width.px]="140">
        <mui-input-label [id]="'variant-' + variant">{{ variant }}</mui-input-label>
        <mui-select
          [labelId]="'variant-' + variant"
          [label]="variant"
          [variant]="variant"
          [(value)]="age"
        >
          <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
          <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
          <mui-menu-item [value]="30">{{ t({ en: 'Thirty', ru: 'Тридцать' }) }}</mui-menu-item>
        </mui-select>
      </mui-form-control>
    }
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
export class SelectVariantsDemo {
  protected readonly t = t;
  protected readonly variants = ['outlined', 'filled', 'standard'] as const;
  protected readonly age = signal<number | string>(20);
}
