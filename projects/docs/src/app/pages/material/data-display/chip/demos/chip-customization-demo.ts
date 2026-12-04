import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-customization-demo',
  imports: [MuiChip],
  template: `
    <mui-chip
      [label]="t({ en: 'Custom colors', ru: 'Свои цвета' })"
      [sx]="{ bgcolor: 'teal', color: 'white', fontWeight: 600 }"
    />
    <mui-chip
      variant="outlined"
      [label]="t({ en: 'Square outline', ru: 'Квадратный контур' })"
      [sx]="{ borderRadius: 1, borderColor: 'deeppink', color: 'deeppink' }"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipCustomizationDemo {
  protected readonly t = t;
}
