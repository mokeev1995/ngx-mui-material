import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-speed-dial-controlled-demo',
  imports: [MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon],
  template: `
    <div style="position: relative; height: 240px; transform: translateZ(0)">
      <mui-speed-dial
        ariaLabel="SpeedDial controlled example"
        direction="left"
        [open]="open()"
        [sx]="{ position: 'absolute', bottom: 16, right: 16 }"
        (opened)="open.set(true)"
        (closed)="open.set(false)"
      >
        <mui-speed-dial-icon />
        @for (action of actions; track action.en) {
          <mui-speed-dial-action [title]="t(action)" icon="•" (click)="open.set(false)" />
        }
      </mui-speed-dial>
    </div>
    <p>{{ open() ? t({ en: 'Open', ru: 'Открыт' }) : t({ en: 'Closed', ru: 'Закрыт' }) }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedDialControlledDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly actions = [
    { en: 'Save', ru: 'Сохранить' },
    { en: 'Delete', ru: 'Удалить' },
  ];
}
