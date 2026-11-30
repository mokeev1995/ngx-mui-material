import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiMenubar, MuiMenubarMenu, MuiMenubarItem } from 'ngx-mui-material/menubar';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menubar-icons-demo',
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarItem],
  template: `
    <mui-menubar>
      <mui-menubar-menu [label]="t({ en: 'File', ru: 'Файл' })">
        <mui-menubar-item>
          <ng-template #icon><span aria-hidden="true">＋</span></ng-template>
          {{ t({ en: 'New', ru: 'Создать' }) }}
        </mui-menubar-item>
        <mui-menubar-item>
          <ng-template #icon><span aria-hidden="true">✎</span></ng-template>
          {{ t({ en: 'Rename', ru: 'Переименовать' }) }}
        </mui-menubar-item>
      </mui-menubar-menu>
    </mui-menubar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenubarIconsDemo {
  protected readonly t = t;
}
