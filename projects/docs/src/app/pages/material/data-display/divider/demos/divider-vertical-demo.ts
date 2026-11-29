import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDivider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-divider-vertical-demo',
  imports: [MuiDivider],
  template: `
    <span>{{ t({ en: 'One', ru: 'Раз' }) }}</span>
    <mui-divider orientation="vertical" [flexItem]="true" />
    <span>{{ t({ en: 'Two', ru: 'Два' }) }}</span>
    <mui-divider orientation="vertical" [flexItem]="true" />
    <span>{{ t({ en: 'Three', ru: 'Три' }) }}</span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: stretch;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DividerVerticalDemo {
  protected readonly t = t;
}
