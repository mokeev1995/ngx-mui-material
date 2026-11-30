import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCircularProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-progress-basic-demo',
  imports: [MuiCircularProgress],
  template: `
    <mui-circular-progress [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    <mui-circular-progress color="secondary" [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    <mui-circular-progress color="success" [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    <mui-circular-progress color="inherit" [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
  `,
  styles: `
    :host {
      display: flex;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressBasicDemo {
  protected readonly t = t;
}
