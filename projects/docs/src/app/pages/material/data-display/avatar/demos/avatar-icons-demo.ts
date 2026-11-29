import { ChangeDetectionStrategy, Component } from '@angular/core';
import PersonIcon from '@mui/icons-material/Person';
import FolderIcon from '@mui/icons-material/Folder';
import PageviewIcon from '@mui/icons-material/Pageview';
import { MuiAvatar } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-icons-demo',
  imports: [MuiAvatar, ReactComponentHost],
  template: `
    <mui-avatar><react-component [component]="PersonIcon" /></mui-avatar>
    <mui-avatar [sx]="{ bgcolor: 'green' }"
      ><react-component [component]="FolderIcon"
    /></mui-avatar>
    <mui-avatar [sx]="{ bgcolor: 'pink' }"
      ><react-component [component]="PageviewIcon"
    /></mui-avatar>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvatarIconsDemo {
  protected readonly t = t;
  protected readonly PersonIcon = PersonIcon;
  protected readonly FolderIcon = FolderIcon;
  protected readonly PageviewIcon = PageviewIcon;
}
