import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-multiline-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field
      [label]="t({ en: 'Multiline', ru: 'Несколько строк' })"
      [multiline]="true"
      [maxRows]="4"
    />
    <mui-text-field
      [label]="t({ en: 'Fixed rows', ru: 'Фиксированные строки' })"
      [multiline]="true"
      [rows]="4"
      value="Default value"
    />
    <mui-text-field
      [label]="t({ en: 'Filled', ru: 'Залитое' })"
      variant="filled"
      [multiline]="true"
      [rows]="4"
    />
    <mui-text-field
      [label]="t({ en: 'Standard', ru: 'Стандартное' })"
      variant="standard"
      [multiline]="true"
      [rows]="4"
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
export class TextFieldMultilineDemo {
  protected readonly t = t;
}
