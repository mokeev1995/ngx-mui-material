import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiButton,
  MuiSpeedDial,
  MuiSpeedDialAction,
  MuiSpeedDialIcon,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-speed-dial-direction-demo',
  imports: [MuiButton, MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon],
  template: `
    <div style="display: flex; gap: 8px; margin-bottom: 8px">
      @for (d of directions; track d) {
        <mui-button
          size="small"
          [variant]="direction() === d ? 'contained' : 'outlined'"
          (click)="direction.set(d)"
          >{{ d }}</mui-button
        >
      }
    </div>
    <div style="position: relative; height: 260px; transform: translateZ(0)">
      <mui-speed-dial
        ariaLabel="SpeedDial direction example"
        [direction]="direction()"
        [sx]="{ position: 'absolute', top: 100, left: 150 }"
      >
        <mui-speed-dial-icon />
        <mui-speed-dial-action title="Copy" icon="C" />
        <mui-speed-dial-action title="Save" icon="S" />
      </mui-speed-dial>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedDialDirectionDemo {
  protected readonly t = t;
  protected readonly directions = ['up', 'down', 'left', 'right'] as const;
  protected readonly direction = signal<'up' | 'down' | 'left' | 'right'>('up');
}
