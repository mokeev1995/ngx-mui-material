import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiMenubar,
  MuiMenubarMenu,
  MuiMenubarItem,
  MuiMenubarSeparator,
  MuiMenubarSubmenu,
} from 'ngx-mui-material/menubar';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menubar-basic-demo',
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarItem, MuiMenubarSeparator, MuiMenubarSubmenu],
  template: `
    <mui-menubar [attr.aria-label]="t({ en: 'Application', ru: 'Приложение' })">
      <mui-menubar-menu [label]="t({ en: 'File', ru: 'Файл' })">
        <mui-menubar-item>{{ t({ en: 'New', ru: 'Создать' }) }}</mui-menubar-item>
        <mui-menubar-item>{{ t({ en: 'Open…', ru: 'Открыть…' }) }}</mui-menubar-item>
        <mui-menubar-separator />
        <mui-menubar-submenu [label]="t({ en: 'Share', ru: 'Поделиться' })">
          <mui-menubar-item>{{ t({ en: 'Email link', ru: 'Ссылка по почте' }) }}</mui-menubar-item>
          <mui-menubar-item>{{ t({ en: 'Copy link', ru: 'Копировать ссылку' }) }}</mui-menubar-item>
        </mui-menubar-submenu>
      </mui-menubar-menu>
      <mui-menubar-menu [label]="t({ en: 'Edit', ru: 'Правка' })">
        <mui-menubar-item>{{ t({ en: 'Undo', ru: 'Отменить' }) }}</mui-menubar-item>
        <mui-menubar-item>{{ t({ en: 'Redo', ru: 'Повторить' }) }}</mui-menubar-item>
      </mui-menubar-menu>
      <mui-menubar-menu [label]="t({ en: 'Help', ru: 'Справка' })" [disabled]="true" />
    </mui-menubar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenubarBasicDemo {
  protected readonly t = t;
}
