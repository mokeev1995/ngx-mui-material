import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLink } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-link-color-demo',
  imports: [MuiLink],
  template: `
    <div style="display: flex; gap: 1.5rem">
      <mui-link href="#" color="inherit">inherit</mui-link>
      <mui-link href="#" color="secondary">secondary</mui-link>
      <mui-link href="#" color="error">error</mui-link>
      <mui-link href="#" color="text.secondary">text.secondary</mui-link>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkColorDemo {
  protected readonly t = t;
}
