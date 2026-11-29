import { ChangeDetectionStrategy, Component } from '@angular/core';
import PersonIcon from '@mui/icons-material/Person';
import { MuiAvatar } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-fallbacks-demo',
  imports: [MuiAvatar, ReactComponentHost],
  template: `
    <mui-avatar [src]="broken" alt="Anna Sharp">R</mui-avatar>
    <mui-avatar [src]="broken" alt="Anna Sharp" />
    <mui-avatar [src]="broken">
      <react-component [component]="PersonIcon" />
    </mui-avatar>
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
export class AvatarFallbacksDemo {
  protected readonly t = t;
  /** A data URI that is not an image: it fails without a network request. */
  protected readonly broken = 'data:image/png;base64,AAAA';
  protected readonly PersonIcon = PersonIcon;
}
