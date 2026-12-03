import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiClickAwayListener } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-click-away-listener-basic-demo',
  imports: [MuiBox, MuiButton, MuiClickAwayListener],
  template: `
    <mui-click-away-listener (clickAway)="open.set(false)">
      <mui-box [sx]="{ position: 'relative' }">
        <mui-button variant="outlined" (click)="open.update((value) => !value)">
          {{ t({ en: 'Open menu dropdown', ru: 'Открыть выпадающий блок' }) }}
        </mui-button>
        @if (open()) {
          <mui-box
            [sx]="{
              position: 'absolute',
              top: 40,
              right: 0,
              left: 0,
              zIndex: 1,
              border: 1,
              p: 1,
              bgcolor: 'background.paper',
            }"
          >
            {{
              t({
                en: 'Click anywhere outside to close this block.',
                ru: 'Нажмите в любом месте снаружи, чтобы закрыть блок.',
              })
            }}
          </mui-box>
        }
      </mui-box>
    </mui-click-away-listener>
  `,
  styles: `
    :host {
      display: block;
      min-height: 120px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClickAwayListenerBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
