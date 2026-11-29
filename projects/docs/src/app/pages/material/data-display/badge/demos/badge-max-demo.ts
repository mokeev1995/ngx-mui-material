import { ChangeDetectionStrategy, Component } from '@angular/core';
import MailIcon from '@mui/icons-material/Mail';
import { MuiBadge } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-badge-max-demo',
  imports: [MuiBadge, ReactComponentHost],
  template: `
    <mui-badge [badgeContent]="99" color="secondary"
      ><react-component [component]="MailIcon" color="action"
    /></mui-badge>
    <mui-badge [badgeContent]="100" color="secondary"
      ><react-component [component]="MailIcon" color="action"
    /></mui-badge>
    <mui-badge [badgeContent]="1000" [max]="999" color="secondary"
      ><react-component [component]="MailIcon" color="action"
    /></mui-badge>
    <mui-badge [badgeContent]="0" [showZero]="true" color="secondary"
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
export class BadgeMaxDemo {
  protected readonly t = t;
  protected readonly MailIcon = MailIcon;
}
