import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import {
  MuiList,
  MuiListItemButton,
  MuiListItemIcon,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-selected-demo',
  imports: [MuiList, MuiListItemButton, MuiListItemIcon, MuiListItemText, ReactComponentHost],
  template: `
    <mui-list component="nav">
      <mui-list-item-button [selected]="selected() === 0" (click)="selected.set(0)">
        <mui-list-item-icon><react-component [component]="InboxIcon" /></mui-list-item-icon>
        <mui-list-item-text [primary]="t({ en: 'Inbox', ru: 'Входящие' })" />
      </mui-list-item-button>
      <mui-list-item-button [selected]="selected() === 1" (click)="selected.set(1)">
        <mui-list-item-icon><react-component [component]="DraftsIcon" /></mui-list-item-icon>
        <mui-list-item-text [primary]="t({ en: 'Drafts', ru: 'Черновики' })" />
      </mui-list-item-button>
    </mui-list>
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListSelectedDemo {
  protected readonly t = t;
  protected readonly selected = signal(1);
  protected readonly InboxIcon = InboxIcon;
  protected readonly DraftsIcon = DraftsIcon;
}
