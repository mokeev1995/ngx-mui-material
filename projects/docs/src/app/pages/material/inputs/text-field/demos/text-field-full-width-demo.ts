import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-full-width-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field [label]="t({ en: 'Full width', ru: 'На всю ширину' })" [fullWidth]="true" />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldFullWidthDemo {
  protected readonly t = t;
}
