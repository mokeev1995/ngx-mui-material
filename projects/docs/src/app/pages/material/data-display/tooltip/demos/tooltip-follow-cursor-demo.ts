import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-follow-cursor-demo',
  imports: [MuiTooltip],
  template: `
    <mui-tooltip
      [title]="t({ en: 'You can follow the cursor', ru: 'Можно следовать за курсором' })"
      [followCursor]="true"
    >
      <div class="area">
        {{ t({ en: 'Move the cursor here', ru: 'Проведите курсором здесь' }) }}
      </div>
    </mui-tooltip>
  `,
  styles: `
    :host {
      display: block;
    }
    .area {
      padding: 32px;
      background: rgba(128, 128, 128, 0.15);
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipFollowCursorDemo {
  protected readonly t = t;
}
