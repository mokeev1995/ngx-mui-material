import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-margin-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field [label]="t({ en: 'None', ru: 'Без отступа' })" margin="none" />
    <mui-text-field [label]="t({ en: 'Dense', ru: 'Плотный' })" margin="dense" />
    <mui-text-field [label]="t({ en: 'Normal', ru: 'Обычный' })" margin="normal" />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: 320px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldMarginDemo {
  protected readonly t = t;
}
