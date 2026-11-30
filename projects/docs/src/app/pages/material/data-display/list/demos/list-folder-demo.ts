import { ChangeDetectionStrategy, Component } from '@angular/core';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import ImageIcon from '@mui/icons-material/Image';
import WorkIcon from '@mui/icons-material/Work';
import {
  MuiAvatar,
  MuiList,
  MuiListItem,
  MuiListItemAvatar,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-folder-demo',
  imports: [
    MuiAvatar,
    MuiList,
    MuiListItem,
    MuiListItemAvatar,
    MuiListItemText,
    ReactComponentHost,
  ],
  template: `
    <mui-list [sx]="{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }">
      <mui-list-item>
        <mui-list-item-avatar>
          <mui-avatar><react-component [component]="ImageIcon" /></mui-avatar>
        </mui-list-item-avatar>
        <mui-list-item-text
          [primary]="t({ en: 'Photos', ru: 'Фотографии' })"
          [secondary]="t({ en: 'Jan 9, 2026', ru: '9 января 2026' })"
        />
      </mui-list-item>
      <mui-list-item>
        <mui-list-item-avatar>
          <mui-avatar><react-component [component]="WorkIcon" /></mui-avatar>
        </mui-list-item-avatar>
        <mui-list-item-text
          [primary]="t({ en: 'Work', ru: 'Работа' })"
          [secondary]="t({ en: 'Jan 7, 2026', ru: '7 января 2026' })"
        />
      </mui-list-item>
      <mui-list-item>
        <mui-list-item-avatar>
          <mui-avatar><react-component [component]="BeachAccessIcon" /></mui-avatar>
        </mui-list-item-avatar>
        <mui-list-item-text
          [primary]="t({ en: 'Vacation', ru: 'Отпуск' })"
          [secondary]="t({ en: 'July 20, 2026', ru: '20 июля 2026' })"
        />
      </mui-list-item>
    </mui-list>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListFolderDemo {
  protected readonly t = t;
  protected readonly ImageIcon = ImageIcon;
  protected readonly WorkIcon = WorkIcon;
  protected readonly BeachAccessIcon = BeachAccessIcon;
}
