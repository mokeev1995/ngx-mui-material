import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiClickAwayListener } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-click-away-listener-leading-edge-demo',
  imports: [MuiBox, MuiClickAwayListener],
  template: `
    <mui-click-away-listener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      (clickAway)="count.update((value) => value + 1)"
    >
      <mui-box [sx]="{ p: 2, border: 1, borderColor: 'divider' }">
        {{
          t({
            en: 'Press a mouse button outside this box.',
            ru: 'Нажмите кнопку мыши вне этой рамки.',
          })
        }}
      </mui-box>
    </mui-click-away-listener>
    <p>{{ t({ en: 'Presses outside', ru: 'Нажатий снаружи' }) }}: {{ count() }}</p>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClickAwayListenerLeadingEdgeDemo {
  protected readonly t = t;
  protected readonly count = signal(0);
}
