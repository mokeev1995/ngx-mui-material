import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBadge } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-badge-overlap-demo',
  imports: [MuiBadge],
  template: `
    <mui-badge color="secondary" [badgeContent]="5">
      <span class="shape rect"></span>
    </mui-badge>
    <mui-badge color="secondary" [badgeContent]="5" overlap="circular">
      <span class="shape circle"></span>
    </mui-badge>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 24px;
    }
    .shape {
      display: block;
      width: 40px;
      height: 40px;
      background: #1976d2;
    }
    .circle {
      border-radius: 50%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeOverlapDemo {
  protected readonly t = t;
}
