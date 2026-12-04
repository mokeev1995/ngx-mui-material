import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiAppBar,
  MuiDrawer,
  MuiList,
  MuiListItem,
  MuiListItemText,
  MuiToolbar,
  MuiTypography,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-drawer-clipped-demo',
  imports: [MuiAppBar, MuiDrawer, MuiList, MuiListItem, MuiListItemText, MuiToolbar, MuiTypography],
  template: `
    <div style="position: relative; height: 220px; overflow: hidden; transform: translateZ(0)">
      <mui-app-bar position="absolute" [sx]="{ zIndex: 1300 }">
        <mui-toolbar variant="dense">
          <mui-typography variant="h6" component="div">{{
            t({ en: 'Clipped drawer', ru: 'Меню под панелью' })
          }}</mui-typography>
        </mui-toolbar>
      </mui-app-bar>
      <mui-drawer
        variant="permanent"
        [slotProps]="{
          paper: { sx: { position: 'absolute', width: 180, top: 48, height: 'calc(100% - 48px)' } },
        }"
        [sx]="{ width: 180 }"
      >
        <mui-list>
          @for (item of items; track item) {
            <mui-list-item><mui-list-item-text [primary]="item" /></mui-list-item>
          }
        </mui-list>
      </mui-drawer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerClippedDemo {
  protected readonly t = t;
  protected readonly items = ['Inbox', 'Starred', 'Drafts'];
}
