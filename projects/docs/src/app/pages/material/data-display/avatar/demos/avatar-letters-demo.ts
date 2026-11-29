import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAvatar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-avatar-letters-demo',
  imports: [MuiAvatar],
  template: `
    <mui-avatar>H</mui-avatar>
    <mui-avatar [sx]="{ bgcolor: 'orange' }">N</mui-avatar>
    <mui-avatar [sx]="{ bgcolor: 'deepPurple.500' }">OP</mui-avatar>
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
export class AvatarLettersDemo {
  protected readonly t = t;
}
