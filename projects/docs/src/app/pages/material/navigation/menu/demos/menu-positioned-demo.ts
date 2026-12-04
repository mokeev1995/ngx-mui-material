import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-positioned-demo',
  imports: [MuiButton, MuiMenu, MuiMenuItem],
  template: `
    <mui-button variant="outlined" aria-haspopup="true" (click)="show($event)">
      {{ t({ en: 'Open: menu above the button', ru: 'Открыть: меню над кнопкой' }) }}
    </mui-button>
    <mui-menu
      [open]="anchor() !== null"
      [anchorEl]="anchor()"
      [anchorOrigin]="{ vertical: 'top', horizontal: 'left' }"
      [transformOrigin]="{ vertical: 'bottom', horizontal: 'left' }"
      (closed)="close()"
    >
      <mui-menu-item (click)="close()">{{ t({ en: 'Profile', ru: 'Профиль' }) }}</mui-menu-item>
      <mui-menu-item (click)="close()">{{
        t({ en: 'My account', ru: 'Мой аккаунт' })
      }}</mui-menu-item>
      <mui-menu-item (click)="close()">{{ t({ en: 'Logout', ru: 'Выйти' }) }}</mui-menu-item>
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuPositionedDemo {
  protected readonly t = t;
  /** The element the menu is anchored to; the menu is open while it is set. */
  protected readonly anchor = signal<HTMLElement | null>(null);

  protected show(event: Event): void {
    this.anchor.set((event.target as Element).closest('button'));
  }

  protected close(): void {
    this.anchor.set(null);
  }
}
