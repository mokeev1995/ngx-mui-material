import type { NgDocPage } from '@ng-doc/core';
import { MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { MenuBasicDemo } from './demos/menu-basic-demo';
import { MenuListDemo } from './demos/menu-list-demo';
import { MenuMaxHeightDemo } from './demos/menu-max-height-demo';
import { MenuSelectedDemo } from './demos/menu-selected-demo';
import { MenuPositionedDemo } from './demos/menu-positioned-demo';
import { MenuDenseDemo } from './demos/menu-dense-demo';
import { MenuTransitionDemo } from './demos/menu-transition-demo';
import { MenuContextMenuDemo } from './demos/menu-context-menu-demo';
import { MenuAccountDemo } from './demos/menu-account-demo';
import { MenuCustomizationDemo } from './demos/menu-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Menu' : 'Menu',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiMenuItem],
  demos: {
    MenuAccountDemo,
    MenuCustomizationDemo,
    MenuBasicDemo,
    MenuListDemo,
    MenuSelectedDemo,
    MenuMaxHeightDemo,
    MenuPositionedDemo,
    MenuDenseDemo,
    MenuTransitionDemo,
    MenuContextMenuDemo,
  },
  playgrounds: {
    MenuPlayground: {
      target: MuiMenu,
      template: `<ng-doc-selector [open]="true" [disablePortal]="true" [hideBackdrop]="true" [disableScrollLock]="true" [disableEnforceFocus]="true" [disableAutoFocus]="true" [anchorEl]="null" anchorReference="anchorPosition" [anchorPosition]="{ top: 40, left: 40 }"><mui-menu-item>One</mui-menu-item><mui-menu-item>Two</mui-menu-item></ng-doc-selector>`,
    },
  },
};

export default page;
