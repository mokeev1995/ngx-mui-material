import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-controlled-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip
      [title]="t({ en: 'Controlled', ru: 'Управляемая' })"
      [open]="open()"
      (opened)="open.set(true)"
      (closed)="open.set(false)"
    >
      <mui-button>{{ t({ en: 'Hover or toggle', ru: 'Наведите или переключите' }) }}</mui-button>
    </mui-tooltip>
    <mui-button variant="outlined" (click)="open.set(!open())">{{
      open() ? 'Hide' : 'Show'
    }}</mui-button>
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
export class TooltipControlledDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
