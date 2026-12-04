import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiMenu, MuiMenuItem, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-context-menu-demo',
  imports: [MuiBox, MuiMenu, MuiMenuItem, MuiTypography],
  template: `
    <mui-box
      [sx]="{ p: 3, border: 1, borderColor: 'divider', borderRadius: 1, cursor: 'context-menu' }"
      (contextmenu)="show($event)"
    >
      <mui-typography>
        {{
          t({
            en: 'Right-click anywhere in this box.',
            ru: 'Щёлкните правой кнопкой в этой области.',
          })
        }}
      </mui-typography>
    </mui-box>
    <mui-menu
      [open]="position() !== null"
      anchorReference="anchorPosition"
      [anchorPosition]="position() ?? undefined"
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
export class MenuContextMenuDemo {
  protected readonly t = t;
  protected readonly position = signal<{ top: number; left: number } | null>(null);

  protected show(event: MouseEvent): void {
    event.preventDefault();
    this.position.set({ top: event.clientY - 6, left: event.clientX + 2 });
  }

  protected close(): void {
    this.position.set(null);
  }
}
