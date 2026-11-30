import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-basic-demo',
  imports: [MuiButton, MuiMenu, MuiMenuItem],
  template: `
    <mui-button variant="outlined" aria-haspopup="true" (click)="show($event)">
      {{ t({ en: 'Dashboard', ru: 'Панель' }) }}
    </mui-button>
    <mui-menu [open]="anchor() !== null" [anchorEl]="anchor()" (closed)="anchor.set(null)">
      <mui-menu-item (click)="anchor.set(null)">{{
        t({ en: 'Profile', ru: 'Профиль' })
      }}</mui-menu-item>
      <mui-menu-item (click)="anchor.set(null)">{{
        t({ en: 'My account', ru: 'Мой аккаунт' })
      }}</mui-menu-item>
      <mui-menu-item (click)="anchor.set(null)">{{
        t({ en: 'Logout', ru: 'Выйти' })
      }}</mui-menu-item>
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuBasicDemo {
  protected readonly t = t;
  /** The element the menu is anchored to; the menu is open while it is set. */
  protected readonly anchor = signal<HTMLElement | null>(null);

  protected show(event: Event): void {
    // The click comes from inside `mui-button`: its host has no box, the real button does.
    this.anchor.set((event.target as Element).closest('button'));
  }
}
