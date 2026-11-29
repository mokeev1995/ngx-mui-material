import { ChangeDetectionStrategy, Component } from '@angular/core';
import MailIcon from '@mui/icons-material/Mail';
import { MuiBadge } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-badge-dot-demo',
  imports: [MuiBadge, ReactComponentHost],
  template: `
    <mui-badge color="secondary" variant="dot"
      ><react-component [component]="MailIcon" color="action"
    /></mui-badge>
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
export class BadgeDotDemo {
  protected readonly t = t;
  protected readonly MailIcon = MailIcon;
}
