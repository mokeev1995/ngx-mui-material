import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiSpeedDial,
  MuiSpeedDialAction,
  MuiSpeedDialIcon,
  MuiSvgIcon,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-speed-dial-basic-demo',
  imports: [MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon, MuiSvgIcon],
  template: `
    <div style="position: relative; height: 240px; transform: translateZ(0)">
      <mui-speed-dial
        ariaLabel="SpeedDial basic example"
        [sx]="{ position: 'absolute', bottom: 16, right: 16 }"
      >
        <mui-speed-dial-icon />
        @for (action of actions; track action.name.en) {
          <mui-speed-dial-action [title]="t(action.name)">
            <ng-template #icon><mui-svg-icon [path]="action.path" /></ng-template>
          </mui-speed-dial-action>
        }
      </mui-speed-dial>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedDialBasicDemo {
  protected readonly t = t;
  protected readonly actions = [
    {
      name: { en: 'Copy', ru: 'Копировать' },
      path: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
    },
    {
      name: { en: 'Print', ru: 'Печать' },
      path: 'M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z',
    },
    {
      name: { en: 'Share', ru: 'Поделиться' },
      path: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
    },
  ];
}
