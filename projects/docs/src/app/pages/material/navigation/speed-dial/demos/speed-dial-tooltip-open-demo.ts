import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-speed-dial-tooltip-open-demo',
  imports: [MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon],
  template: `
    <div style="position: relative; height: 280px; transform: translateZ(0)">
      <mui-speed-dial
        ariaLabel="SpeedDial tooltip example"
        [sx]="{ position: 'absolute', bottom: 16, right: 16 }"
      >
        <mui-speed-dial-icon />
        @for (action of actions; track action.en) {
          <mui-speed-dial-action
            [title]="t(action)"
            icon="•"
            [slotProps]="{ tooltip: { open: true } }"
          />
        }
      </mui-speed-dial>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedDialTooltipOpenDemo {
  protected readonly t = t;
  protected readonly actions = [
    { en: 'Copy', ru: 'Копировать' },
    { en: 'Print', ru: 'Печать' },
    { en: 'Share', ru: 'Поделиться' },
  ];
}
