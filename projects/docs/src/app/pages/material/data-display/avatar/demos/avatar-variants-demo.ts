import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAvatar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-variants-demo',
  imports: [MuiAvatar],
  template: `
    <mui-avatar>C</mui-avatar>
    <mui-avatar variant="rounded">R</mui-avatar>
    <mui-avatar variant="square">S</mui-avatar>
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
export class AvatarVariantsDemo {
  protected readonly t = t;
}
