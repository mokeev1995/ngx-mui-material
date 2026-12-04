import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiAvatar,
  MuiDivider,
  MuiIconButton,
  MuiMenu,
  MuiMenuItem,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-account-demo',
  imports: [MuiAvatar, MuiDivider, MuiIconButton, MuiMenu, MuiMenuItem],
  template: `
    <mui-icon-button
      [aria-label]="t({ en: 'Account settings', ru: 'Настройки аккаунта' })"
      aria-haspopup="true"
      (click)="show($event)"
    >
      <mui-avatar [sx]="{ width: 32, height: 32 }" alt="Ann" />
    </mui-icon-button>
    <mui-menu [open]="anchor() !== null" [anchorEl]="anchor()" (closed)="close()">
      <mui-menu-item (click)="close()">{{ t({ en: 'Profile', ru: 'Профиль' }) }}</mui-menu-item>
      <mui-menu-item (click)="close()">{{
        t({ en: 'My account', ru: 'Мой аккаунт' })
      }}</mui-menu-item>
      <mui-divider />
      <mui-menu-item (click)="close()">{{ t({ en: 'Settings', ru: 'Настройки' }) }}</mui-menu-item>
      <mui-menu-item (click)="close()">{{ t({ en: 'Logout', ru: 'Выйти' }) }}</mui-menu-item>
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuAccountDemo {
  protected readonly t = t;
  protected readonly anchor = signal<HTMLElement | null>(null);

  protected show(event: Event): void {
    this.anchor.set((event.target as Element).closest('button'));
  }

  protected close(): void {
    this.anchor.set(null);
  }
}
