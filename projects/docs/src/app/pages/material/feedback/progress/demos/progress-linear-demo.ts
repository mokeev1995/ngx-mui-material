import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLinearProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-progress-linear-demo',
  imports: [MuiLinearProgress],
  template: `
    <mui-linear-progress [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    <mui-linear-progress color="secondary" [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    <mui-linear-progress color="success" [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    <mui-linear-progress
      variant="buffer"
      [value]="40"
      [valueBuffer]="65"
      [aria-label]="t({ en: 'Buffering', ru: 'Буферизация' })"
    />
    <mui-linear-progress variant="query" [aria-label]="t({ en: 'Waiting', ru: 'Ожидание' })" />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressLinearDemo {
  protected readonly t = t;
}
