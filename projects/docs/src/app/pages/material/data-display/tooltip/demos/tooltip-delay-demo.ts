import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-delay-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip
      [title]="t({ en: 'Opens after 500 ms', ru: 'Открывается через 500 мс' })"
      [enterDelay]="500"
      [leaveDelay]="200"
    >
      <mui-button>{{ t({ en: 'Delayed', ru: 'С задержкой' }) }}</mui-button>
    </mui-tooltip>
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
export class TooltipDelayDemo {
  protected readonly t = t;
}
