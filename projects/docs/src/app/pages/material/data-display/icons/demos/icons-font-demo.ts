import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiIcon } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-icons-font-demo',
  imports: [MuiIcon],
  template: `
    <mui-icon>add_circle</mui-icon>
    <mui-icon color="primary">add_circle</mui-icon>
    <mui-icon color="secondary">add_circle</mui-icon>
    <mui-icon color="success" fontSize="large">add_circle</mui-icon>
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
export class IconsFontDemo {
  protected readonly t = t;
}
