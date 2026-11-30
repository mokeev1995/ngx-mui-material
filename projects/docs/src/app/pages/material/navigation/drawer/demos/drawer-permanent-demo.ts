import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDrawer, MuiList, MuiListItem, MuiListItemText } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-drawer-permanent-demo',
  imports: [MuiDrawer, MuiList, MuiListItem, MuiListItemText],
  template: `
    <div
      style="display: flex; height: 200px; border: 1px solid rgb(127 127 127 / 40%); overflow: hidden; transform: translateZ(0)"
    >
      <mui-drawer
        variant="permanent"
        [slotProps]="{ paper: { style: { position: 'absolute' } } }"
        [sx]="{ '& .MuiDrawer-paper': { width: 160 } }"
      >
        <mui-list>
          @for (item of items; track item) {
            <mui-list-item><mui-list-item-text [primary]="item" /></mui-list-item>
          }
        </mui-list>
      </mui-drawer>
      <div style="margin-left: 160px; padding: 1rem">
        {{
          t({
            en: 'Page content next to a permanent drawer.',
            ru: 'Содержимое страницы рядом с постоянной панелью.',
          })
        }}
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerPermanentDemo {
  protected readonly t = t;
  protected readonly items = ['Inbox', 'Starred', 'Drafts'];
}
