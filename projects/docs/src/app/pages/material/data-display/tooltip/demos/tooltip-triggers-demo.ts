import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-triggers-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip
      [title]="t({ en: 'Opens on hover and focus', ru: 'Открывается по наведению и фокусу' })"
    >
      <mui-button>{{ t({ en: 'Hover or focus', ru: 'Наведение или фокус' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'Opens on focus only', ru: 'Открывается только по фокусу' })"
      [disableHoverListener]="true"
      [disableTouchListener]="true"
    >
      <mui-button>{{ t({ en: 'Focus only', ru: 'Только фокус' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'Opens on click', ru: 'Открывается по клику' })"
      [open]="open()"
      [disableFocusListener]="true"
      [disableHoverListener]="true"
      [disableTouchListener]="true"
    >
      <mui-button (click)="open.set(!open())">{{ t({ en: 'Click', ru: 'Клик' }) }}</mui-button>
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
export class TooltipTriggersDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
