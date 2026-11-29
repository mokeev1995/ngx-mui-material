import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSvgIcon } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-icons-svg-icon-demo',
  imports: [MuiSvgIcon],
  template: `
    <mui-svg-icon path="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" color="primary" />
    <mui-svg-icon
      [path]="['M12 2 2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5-10-5-10 5z']"
      color="secondary"
      fontSize="large"
    />
    <mui-svg-icon
      path="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3z"
      titleAccess="Shield"
      htmlColor="#2e7d32"
    />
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
export class IconsSvgIconDemo {
  protected readonly t = t;
}
