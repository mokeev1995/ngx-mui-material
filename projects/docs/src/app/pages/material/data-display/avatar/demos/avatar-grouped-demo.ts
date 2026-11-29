import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAvatar, MuiAvatarGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-grouped-demo',
  imports: [MuiAvatar, MuiAvatarGroup],
  template: `
    <mui-avatar-group [slotProps]="surplus" [max]="4">
      <mui-avatar alt="Anna Sharp" [src]="image('R', '#1976d2')" />
      <mui-avatar alt="Travis Howard" [src]="image('T', '#9c27b0')" />
      <mui-avatar alt="Agnes Walker" [src]="image('A', '#2e7d32')" />
      <mui-avatar alt="Trevor Henderson" [src]="image('H', '#ed6c02')" />
      <mui-avatar alt="Another One" [src]="image('O', '#d32f2f')" />
    </mui-avatar-group>
    <mui-avatar-group [slotProps]="surplus" [total]="24">
      <mui-avatar alt="Anna Sharp" [src]="image('R', '#1976d2')" />
      <mui-avatar alt="Travis Howard" [src]="image('T', '#9c27b0')" />
      <mui-avatar alt="Agnes Walker" [src]="image('A', '#2e7d32')" />
    </mui-avatar-group>
    <mui-avatar-group [slotProps]="surplus" [max]="3" spacing="small">
      <mui-avatar [sx]="dark">A</mui-avatar>
      <mui-avatar [sx]="dark">B</mui-avatar>
      <mui-avatar [sx]="dark">C</mui-avatar>
      <mui-avatar [sx]="dark">D</mui-avatar>
    </mui-avatar-group>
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
export class AvatarGroupedDemo {
  protected readonly t = t;
  /** The default grey avatar has too little contrast for white letters. */
  protected readonly dark = { bgcolor: 'primary.main' };
  protected readonly surplus = { surplus: { sx: { bgcolor: 'primary.main', color: 'white' } } };

  /** A small SVG as a data URI: the demos need no network. */
  protected image(letter: string, color: string): string {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="${color}"/><text x="40" y="54" font-size="40" text-anchor="middle" fill="white" font-family="sans-serif">${letter}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }
}
