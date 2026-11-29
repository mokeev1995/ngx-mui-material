import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-basic-demo',
  imports: [MuiChip],
  template: `
    <mui-chip label="Filled" />
    <mui-chip label="Outlined" variant="outlined" />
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
export class ChipBasicDemo {
  protected readonly t = t;
}
