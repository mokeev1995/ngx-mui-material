import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDivider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-divider-text-demo',
  imports: [MuiDivider],
  template: `
    <mui-divider>{{ t({ en: 'CENTER', ru: 'ЦЕНТР' }) }}</mui-divider>
    <mui-divider textAlign="left">{{ t({ en: 'LEFT', ru: 'СЛЕВА' }) }}</mui-divider>
    <mui-divider textAlign="right">{{ t({ en: 'RIGHT', ru: 'СПРАВА' }) }}</mui-divider>
  `,
  styles: `
    :host {
      display: block;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DividerTextDemo {
  protected readonly t = t;
}
