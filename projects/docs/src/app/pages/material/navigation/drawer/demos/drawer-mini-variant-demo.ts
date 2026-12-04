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
  selector: 'docs-drawer-mini-variant-demo',
  imports: [MuiButton, MuiDrawer, MuiList, MuiListItem, MuiListItemText],
  template: `
    <div
      style="position: relative; height: 200px; overflow: hidden; transform: translateZ(0); display: flex"
    >
      <mui-drawer
        variant="permanent"
        [sx]="{
          width: open() ? 180 : 56,
          '& .MuiDrawer-paper': {
            position: 'absolute',
            width: open() ? 180 : 56,
            overflowX: 'hidden',
            transition: 'width 0.2s',
          },
        }"
      >
        <mui-list>
          @for (item of items; track item) {
            <mui-list-item>
              <mui-list-item-text [primary]="open() ? item : item[0]" />
            </mui-list-item>
          }
        </mui-list>
      </mui-drawer>
      <div style="padding: 8px" [style.margin-left.px]="open() ? 180 : 56">
        <mui-button variant="outlined" (click)="open.set(!open())">
          {{
            open() ? t({ en: 'Collapse', ru: 'Свернуть' }) : t({ en: 'Expand', ru: 'Развернуть' })
          }}
        </mui-button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerMiniVariantDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly items = ['Inbox', 'Starred', 'Drafts'];
}
