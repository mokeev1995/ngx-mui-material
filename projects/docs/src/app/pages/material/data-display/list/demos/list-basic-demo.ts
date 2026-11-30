import { ChangeDetectionStrategy, Component } from '@angular/core';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import {
  MuiDivider,
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemIcon,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-basic-demo',
  imports: [
    MuiDivider,
    MuiList,
    MuiListItem,
    MuiListItemButton,
    MuiListItemIcon,
    MuiListItemText,
    ReactComponentHost,
  ],
  template: `
    <mui-list [aria-label]="t({ en: 'Main folders', ru: 'Основные папки' })">
      <mui-list-item [disablePadding]="true">
        <mui-list-item-button>
          <mui-list-item-icon><react-component [component]="InboxIcon" /></mui-list-item-icon>
          <mui-list-item-text [primary]="t({ en: 'Inbox', ru: 'Входящие' })" />
        </mui-list-item-button>
      </mui-list-item>
      <mui-list-item [disablePadding]="true">
        <mui-list-item-button>
          <mui-list-item-icon><react-component [component]="DraftsIcon" /></mui-list-item-icon>
          <mui-list-item-text [primary]="t({ en: 'Drafts', ru: 'Черновики' })" />
        </mui-list-item-button>
      </mui-list-item>
    </mui-list>
    <mui-divider />
    <mui-list component="nav" [aria-label]="t({ en: 'Other folders', ru: 'Другие папки' })">
      <mui-list-item-button>
        <mui-list-item-text [primary]="t({ en: 'Trash', ru: 'Корзина' })" />
      </mui-list-item-button>
      <mui-list-item-button>
        <mui-list-item-text [primary]="t({ en: 'Spam', ru: 'Спам' })" />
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
export class ListBasicDemo {
  protected readonly t = t;
  protected readonly InboxIcon = InboxIcon;
  protected readonly DraftsIcon = DraftsIcon;
}
