import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-transitions-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip [title]="t({ en: 'Default (Grow)', ru: 'По умолчанию' })">
      <mui-button>{{ t({ en: 'Default', ru: 'По умолчанию' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'Slow transition', ru: 'Медленный переход' })"
      [slotProps]="{ transition: { timeout: 900 } }"
    >
      <mui-button>{{ t({ en: 'Slow (900 ms)', ru: 'Медленный (900 мс)' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'No transition', ru: 'Без перехода' })"
      [slotProps]="{ transition: { timeout: 0 } }"
    >
      <mui-button>{{ t({ en: 'None', ru: 'Без перехода' }) }}</mui-button>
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
export class TooltipTransitionsDemo {
  protected readonly t = t;
}
