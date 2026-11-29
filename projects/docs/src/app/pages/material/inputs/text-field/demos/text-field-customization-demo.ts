import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-customization-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field
      [label]="t({ en: 'Custom', ru: 'Своё' })"
      [sx]="{
        '& .MuiOutlinedInput-root': { borderRadius: '24px' },
        '& label.Mui-focused': { color: 'secondary.main' },
      }"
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
export class TextFieldCustomizationDemo {
  protected readonly t = t;
}
