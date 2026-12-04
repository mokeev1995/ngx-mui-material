import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControl, MuiInputLabel, MuiMenuItem, MuiSelect } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-customization-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiMenuItem, MuiSelect],
  template: `
    <mui-form-control [fullWidth]="true">
      <mui-input-label id="custom-label">{{ t({ en: 'Age', ru: 'Возраст' }) }}</mui-input-label>
      <mui-select
        labelId="custom-label"
        [label]="t({ en: 'Age', ru: 'Возраст' })"
        [(value)]="age"
        [sx]="{
          borderRadius: 4,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'teal', borderWidth: 2 },
          '& .MuiSelect-icon': { color: 'teal' },
        }"
      >
        <mui-menu-item [value]="10">{{ t({ en: 'Ten', ru: 'Десять' }) }}</mui-menu-item>
        <mui-menu-item [value]="20">{{ t({ en: 'Twenty', ru: 'Двадцать' }) }}</mui-menu-item>
      </mui-select>
    </mui-form-control>
  `,
  styles: `
    :host {
      display: block;
      max-width: 320px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectCustomizationDemo {
  protected readonly t = t;
  protected readonly age = signal<number | string>(10);
}
