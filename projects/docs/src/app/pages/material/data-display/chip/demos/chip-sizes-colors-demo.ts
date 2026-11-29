import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-sizes-colors-demo',
  imports: [MuiChip],
  template: `
    <mui-chip label="Small" size="small" />
    <mui-chip label="Primary" color="primary" />
    <mui-chip label="Success" color="success" variant="outlined" />
    <mui-chip label="Error" color="error" size="small" />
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
export class ChipSizesColorsDemo {
  protected readonly t = t;
}
