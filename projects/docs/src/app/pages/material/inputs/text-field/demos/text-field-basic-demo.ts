import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-basic-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field [label]="t({ en: 'Outlined', ru: 'Контурное' })" variant="outlined" />
    <mui-text-field [label]="t({ en: 'Filled', ru: 'Залитое' })" variant="filled" />
    <mui-text-field [label]="t({ en: 'Standard', ru: 'Стандартное' })" variant="standard" />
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
export class TextFieldBasicDemo {
  protected readonly t = t;
}
