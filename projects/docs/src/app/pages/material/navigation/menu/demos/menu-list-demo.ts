import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiDivider,
  MuiListItemIcon,
  MuiListItemText,
  MuiMenuItem,
  MuiMenuList,
  MuiPaper,
  MuiSvgIcon,
  MuiTypography,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-list-demo',
  imports: [
    MuiPaper,
    MuiMenuList,
    MuiMenuItem,
    MuiDivider,
    MuiListItemIcon,
    MuiListItemText,
    MuiSvgIcon,
    MuiTypography,
  ],
  template: `
    <mui-paper [sx]="{ width: 280, maxWidth: '100%' }">
      <mui-menu-list>
        <mui-menu-item>
          <mui-list-item-icon>
            <mui-svg-icon path="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" fontSize="small" />
          </mui-list-item-icon>
          <mui-list-item-text>{{
            t({ en: 'Align left', ru: 'По левому краю' })
          }}</mui-list-item-text>
          <mui-typography variant="body2" [sx]="{ color: 'text.secondary' }">⌘L</mui-typography>
        </mui-menu-item>
        <mui-menu-item>
          <mui-list-item-icon>
            <mui-svg-icon
              path="M7 15v2h10v-2H7zm-4 6h18v-2H3v2zm0-8h18v-2H3v2zm4-6v2h10V7H7zM3 3v2h18V3H3z"
              fontSize="small"
            />
          </mui-list-item-icon>
          <mui-list-item-text>{{ t({ en: 'Align center', ru: 'По центру' }) }}</mui-list-item-text>
          <mui-typography variant="body2" [sx]="{ color: 'text.secondary' }">⌘E</mui-typography>
        </mui-menu-item>
        <mui-divider />
        <mui-menu-item>
          <mui-list-item-text>{{
            t({ en: 'Clear formatting', ru: 'Очистить форматирование' })
          }}</mui-list-item-text>
        </mui-menu-item>
      </mui-menu-list>
    </mui-paper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuListDemo {
  protected readonly t = t;
}
