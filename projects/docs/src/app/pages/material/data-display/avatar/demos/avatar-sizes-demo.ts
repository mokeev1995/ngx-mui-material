import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAvatar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-sizes-demo',
  imports: [MuiAvatar],
  template: `
    <mui-avatar [sx]="{ width: 24, height: 24 }">S</mui-avatar>
    <mui-avatar>M</mui-avatar>
    <mui-avatar [sx]="{ width: 56, height: 56 }">L</mui-avatar>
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
export class AvatarSizesDemo {
  protected readonly t = t;
}
