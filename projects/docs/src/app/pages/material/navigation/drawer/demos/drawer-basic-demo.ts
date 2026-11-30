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
  selector: 'docs-drawer-basic-demo',
  imports: [MuiButton, MuiDrawer, MuiList, MuiListItem, MuiListItemText],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open drawer', ru: 'Открыть панель' }) }}
    </mui-button>
    <mui-drawer [open]="open()" (closed)="open.set(false)">
      <div style="width: 250px" role="presentation" (click)="open.set(false)">
        <mui-list>
          @for (item of items; track item) {
            <mui-list-item><mui-list-item-text [primary]="item" /></mui-list-item>
          }
        </mui-list>
      </div>
    </mui-drawer>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly items = ['Inbox', 'Starred', 'Drafts'];
}
