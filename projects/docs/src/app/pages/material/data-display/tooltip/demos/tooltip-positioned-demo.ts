import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-positioned-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    @for (placement of placements; track placement) {
      <mui-tooltip [title]="placement" [placement]="placement">
        <mui-button variant="outlined" size="small">{{ placement }}</mui-button>
      </mui-tooltip>
    }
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
export class TooltipPositionedDemo {
  protected readonly t = t;
  protected readonly placements = [
    'top-start',
    'top',
    'top-end',
    'left',
    'right',
    'bottom-start',
    'bottom',
    'bottom-end',
  ] as const;
}
