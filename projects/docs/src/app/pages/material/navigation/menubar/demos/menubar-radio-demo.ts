import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiMenubar,
  MuiMenubarMenu,
  MuiMenubarItem,
  MuiMenubarRadioGroup,
  MuiMenubarRadioItem,
} from 'ngx-mui-material/menubar';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menubar-radio-demo',
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarItem, MuiMenubarRadioGroup, MuiMenubarRadioItem],
  template: `
    <mui-menubar>
      <mui-menubar-menu [label]="t({ en: 'Theme', ru: 'Тема' })">
        <mui-menubar-radio-group [(value)]="theme">
          <mui-menubar-radio-item value="light">{{
            t({ en: 'Light', ru: 'Светлая' })
          }}</mui-menubar-radio-item>
          <mui-menubar-radio-item value="dark">{{
            t({ en: 'Dark', ru: 'Тёмная' })
          }}</mui-menubar-radio-item>
          <mui-menubar-radio-item value="system">{{
            t({ en: 'System', ru: 'Системная' })
          }}</mui-menubar-radio-item>
        </mui-menubar-radio-group>
      </mui-menubar-menu>
    </mui-menubar>
    <p>{{ t({ en: 'Chosen', ru: 'Выбрано' }) }}: {{ theme() }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenubarRadioDemo {
  protected readonly t = t;
  protected readonly theme = signal('light');
}
