import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAvatar, MuiBadge } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-badge-demo',
  imports: [MuiAvatar, MuiBadge],
  template: `
    <mui-badge
      overlap="circular"
      [anchorOrigin]="{ vertical: 'bottom', horizontal: 'right' }"
      variant="dot"
      color="success"
    >
      <mui-avatar alt="Anna Sharp" [src]="image('R', '#1976d2')" />
    </mui-badge>
    <mui-badge
      overlap="circular"
      [anchorOrigin]="{ vertical: 'bottom', horizontal: 'right' }"
      [badgeContent]="'+'"
    >
      <mui-avatar alt="Travis Howard" [src]="image('T', '#9c27b0')" />
    </mui-badge>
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
export class AvatarBadgeDemo {
  protected readonly t = t;

  /** A small SVG as a data URI: the demos need no network. */
  protected image(letter: string, color: string): string {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="${color}"/><text x="40" y="54" font-size="40" text-anchor="middle" fill="white" font-family="sans-serif">${letter}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }
}
