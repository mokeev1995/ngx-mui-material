import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiSwipeableDrawer } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-drawer-swipeable-demo',
  imports: [MuiButton, MuiSwipeableDrawer],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open swipeable drawer', ru: 'Открыть выдвижную панель' }) }}
    </mui-button>
    <mui-swipeable-drawer
      anchor="bottom"
      [open]="open()"
      [swipeAreaWidth]="20"
      (opened)="open.set(true)"
      (closed)="open.set(false)"
    >
      <div style="padding: 1.5rem">
        {{
          t({
            en: 'On a touch screen drag this panel down, or the screen edge up, to close and open it.',
            ru: 'На сенсорном экране потяните панель вниз, а край экрана вверх, чтобы закрыть и открыть её.',
          })
        }}
      </div>
    </mui-swipeable-drawer>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerSwipeableDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
