import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-sizes-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field [label]="t({ en: 'Small', ru: 'Маленькое' })" size="small" value="Small" />
    <mui-text-field [label]="t({ en: 'Medium', ru: 'Среднее' })" value="Medium" />
    <mui-text-field
      [label]="t({ en: 'Small filled', ru: 'Маленькое залитое' })"
      variant="filled"
      size="small"
      value="Small"
    />
    <mui-text-field
      [label]="t({ en: 'Small standard', ru: 'Маленькое стандартное' })"
      variant="standard"
      size="small"
      value="Small"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldSizesDemo {
  protected readonly t = t;
}
