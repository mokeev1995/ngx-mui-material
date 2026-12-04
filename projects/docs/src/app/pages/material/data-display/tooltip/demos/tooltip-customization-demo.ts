import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-customization-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip
      [title]="t({ en: 'A custom look', ru: 'Свой вид' })"
      [arrow]="true"
      [slotProps]="{
        tooltip: { sx: { bgcolor: 'primary.main', fontSize: 14, px: 2, py: 1 } },
        arrow: { sx: { color: 'primary.main' } },
      }"
    >
      <mui-button>{{ t({ en: 'Primary tooltip', ru: 'Основной цвет' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'Light tooltip with a border', ru: 'Светлая подсказка с рамкой' })"
      [slotProps]="{
        tooltip: {
          sx: {
            bgcolor: 'background.paper',
            color: 'text.primary',
            border: 1,
            borderColor: 'divider',
          },
        },
      }"
    >
      <mui-button>{{ t({ en: 'Light', ru: 'Светлая' }) }}</mui-button>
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
export class TooltipCustomizationDemo {
  protected readonly t = t;
}
