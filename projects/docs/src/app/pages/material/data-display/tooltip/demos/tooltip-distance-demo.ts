import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-distance-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip
      [title]="t({ en: 'Default distance', ru: 'Расстояние по умолчанию' })"
      placement="top"
    >
      <mui-button>{{ t({ en: 'Default', ru: 'По умолчанию' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'Moved 14 px away', ru: 'Отодвинута на 14 px' })"
      placement="top"
      [slotProps]="{ popper: { modifiers: [{ name: 'offset', options: { offset: [0, 14] } }] } }"
    >
      <mui-button>{{ t({ en: 'Distance 14', ru: 'Расстояние 14' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="t({ en: 'Shifted 20 px along the edge', ru: 'Сдвинута на 20 px вдоль края' })"
      placement="top"
      [slotProps]="{ popper: { modifiers: [{ name: 'offset', options: { offset: [20, 0] } }] } }"
    >
      <mui-button>{{ t({ en: 'Skidding 20', ru: 'Сдвиг 20' }) }}</mui-button>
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
export class TooltipDistanceDemo {
  protected readonly t = t;
}
