import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-color-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field
      [label]="t({ en: 'Secondary', ru: 'Вторичный' })"
      color="secondary"
      [focused]="true"
    />
    <mui-text-field [label]="t({ en: 'Success', ru: 'Успех' })" color="success" [focused]="true" />
    <mui-text-field
      [label]="t({ en: 'Warning', ru: 'Предупреждение' })"
      variant="filled"
      color="warning"
      [focused]="true"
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
export class TextFieldColorDemo {
  protected readonly t = t;
}
