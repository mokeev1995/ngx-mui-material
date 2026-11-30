import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLink } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-link-underline-demo',
  imports: [MuiLink],
  template: `
    <div style="display: flex; gap: 1.5rem">
      <mui-link href="#" underline="none">underline="none"</mui-link>
      <mui-link href="#" underline="hover">underline="hover"</mui-link>
      <mui-link href="#" underline="always">underline="always"</mui-link>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkUnderlineDemo {
  protected readonly t = t;
}
