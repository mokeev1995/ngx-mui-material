import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-multiple-demo',
  imports: [MuiFormControl, MuiInputLabel, MuiSelect, MuiMenuItem],
  template: `
    <mui-form-control [style.width.px]="300">
      <mui-input-label id="multiple-label">{{ t({ en: 'Name', ru: 'Имя' }) }}</mui-input-label>
      <mui-select
        labelId="multiple-label"
        [label]="t({ en: 'Name', ru: 'Имя' })"
        [multiple]="true"
        [(value)]="names"
      >
        @for (name of all; track name) {
          <mui-menu-item [value]="name">{{ name }}</mui-menu-item>
        }
      </mui-select>
    </mui-form-control>
    <code>{{ names() }}</code>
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
export class SelectMultipleDemo {
  protected readonly t = t;
  protected readonly all = ['Oliver Hansen', 'Van Henry', 'April Tucker', 'Ralph Hubbard'];
  protected readonly names = signal<string[]>(['Van Henry']);
}
