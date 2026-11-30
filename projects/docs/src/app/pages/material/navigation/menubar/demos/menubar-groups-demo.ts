import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiMenubar,
  MuiMenubarMenu,
  MuiMenubarItem,
  MuiMenubarGroup,
  MuiMenubarSeparator,
} from 'ngx-mui-material/menubar';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menubar-groups-demo',
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarItem, MuiMenubarGroup, MuiMenubarSeparator],
  template: `
    <mui-menubar>
      <mui-menubar-menu [label]="t({ en: 'Help', ru: 'Справка' })">
        <mui-menubar-group [label]="t({ en: 'General', ru: 'Общее' })">
          <mui-menubar-item>{{ t({ en: 'About', ru: 'О программе' }) }}</mui-menubar-item>
          <mui-menubar-item>{{ t({ en: 'Release notes', ru: 'Что нового' }) }}</mui-menubar-item>
        </mui-menubar-group>
        <mui-menubar-separator />
        <mui-menubar-group [label]="t({ en: 'Support', ru: 'Поддержка' })">
          <mui-menubar-item>{{ t({ en: 'Documentation', ru: 'Документация' }) }}</mui-menubar-item>
        </mui-menubar-group>
      </mui-menubar-menu>
    </mui-menubar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenubarGroupsDemo {
  protected readonly t = t;
}
