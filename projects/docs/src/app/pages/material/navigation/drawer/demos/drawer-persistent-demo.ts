import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiButton,
  MuiDrawer,
  MuiList,
  MuiListItem,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-drawer-persistent-demo',
  imports: [MuiButton, MuiDrawer, MuiList, MuiListItem, MuiListItemText],
  template: `
    <div style="position: relative; height: 200px; overflow: hidden; transform: translateZ(0)">
      <mui-drawer
        variant="persistent"
        [open]="open()"
        [slotProps]="{ paper: { sx: { position: 'absolute', width: 180 } } }"
        [sx]="{ width: 180 }"
      >
        <mui-list>
          @for (item of items; track item) {
            <mui-list-item><mui-list-item-text [primary]="item" /></mui-list-item>
          }
        </mui-list>
      </mui-drawer>
      <div [style.margin-left.px]="open() ? 180 : 0" style="padding: 8px; transition: margin 0.2s">
        <mui-button variant="outlined" (click)="open.set(!open())">
          {{ open() ? t({ en: 'Close', ru: 'Закрыть' }) : t({ en: 'Open', ru: 'Открыть' }) }}
        </mui-button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerPersistentDemo {
  protected readonly t = t;
  protected readonly open = signal(true);
  protected readonly items = ['Inbox', 'Starred', 'Drafts'];
}
