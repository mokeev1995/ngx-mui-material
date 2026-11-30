import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLink } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-link-basic-demo',
  imports: [MuiLink],
  template: ` <mui-link href="#">{{ t({ en: 'A link', ru: 'Ссылка' }) }}</mui-link> `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkBasicDemo {
  protected readonly t = t;
}
