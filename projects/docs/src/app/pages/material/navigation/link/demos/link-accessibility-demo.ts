import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLink, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-link-accessibility-demo',
  imports: [MuiLink, MuiTypography],
  template: `
    <mui-typography>
      {{ t({ en: 'Read the', ru: 'Прочитайте' }) }}
      <mui-link
        href="https://mui.com/material-ui/react-link/"
        underline="always"
        target="_blank"
        rel="noopener"
        >{{
          t({
            en: 'MUI Link page (opens in a new tab)',
            ru: 'страницу MUI Link (откроется в новой вкладке)',
          })
        }}</mui-link
      >
      {{ t({ en: 'for more.', ru: 'для подробностей.' }) }}
    </mui-typography>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkAccessibilityDemo {
  protected readonly t = t;
}
