import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDivider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-divider-variants-demo',
  imports: [MuiDivider],
  template: `
    <p>{{ t({ en: 'Full width', ru: 'На всю ширину' }) }}</p>
    <mui-divider />
    <p>{{ t({ en: 'Inset', ru: 'С отступом' }) }}</p>
    <mui-divider variant="inset" />
    <p>{{ t({ en: 'Middle', ru: 'По центру' }) }}</p>
    <mui-divider variant="middle" />
    <p>{{ t({ en: 'The end', ru: 'Конец' }) }}</p>
  `,
  styles: `
    :host {
      display: block;
      max-width: 420px;
    }
    p {
      margin: 8px 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DividerVariantsDemo {
  protected readonly t = t;
}
