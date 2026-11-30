import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiMenubar, MuiMenubarMenu, MuiMenubarItem } from 'ngx-mui-material/menubar';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menubar-hints-demo',
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarItem],
  template: `
    <mui-menubar>
      <mui-menubar-menu [label]="t({ en: 'File', ru: 'Файл' })">
        <mui-menubar-item hint="⌘N">{{ t({ en: 'New', ru: 'Создать' }) }}</mui-menubar-item>
        <mui-menubar-item hint="⌘S">{{ t({ en: 'Save', ru: 'Сохранить' }) }}</mui-menubar-item>
        <mui-menubar-item hint="⇧⌘S">{{
          t({ en: 'Save as…', ru: 'Сохранить как…' })
        }}</mui-menubar-item>
      </mui-menubar-menu>
    </mui-menubar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenubarHintsDemo {
  protected readonly t = t;
}
