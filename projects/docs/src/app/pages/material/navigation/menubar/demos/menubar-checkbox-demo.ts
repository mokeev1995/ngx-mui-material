import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiMenubar,
  MuiMenubarMenu,
  MuiMenubarItem,
  MuiMenubarCheckboxItem,
} from 'ngx-mui-material/menubar';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menubar-checkbox-demo',
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarItem, MuiMenubarCheckboxItem],
  template: `
    <mui-menubar>
      <mui-menubar-menu [label]="t({ en: 'View', ru: 'Вид' })">
        <mui-menubar-checkbox-item [(checked)]="sidebar">{{
          t({ en: 'Show sidebar', ru: 'Показать боковую панель' })
        }}</mui-menubar-checkbox-item>
        <mui-menubar-checkbox-item [(checked)]="statusBar">{{
          t({ en: 'Show status bar', ru: 'Показать строку состояния' })
        }}</mui-menubar-checkbox-item>
      </mui-menubar-menu>
    </mui-menubar>
    <p>
      {{ t({ en: 'Sidebar', ru: 'Боковая панель' }) }}: {{ sidebar() }},
      {{ t({ en: 'status bar', ru: 'строка состояния' }) }}: {{ statusBar() }}
    </p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenubarCheckboxDemo {
  protected readonly t = t;
  protected readonly sidebar = signal(true);
  protected readonly statusBar = signal(false);
}
