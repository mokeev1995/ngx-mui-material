import type { NgDocPage } from '@ng-doc/core';
import { MuiMenubar, MuiMenubarItem, MuiMenubarMenu } from 'ngx-mui-material/menubar';
import Category from '../ng-doc.category';
import { MenubarBasicDemo } from './demos/menubar-basic-demo';
import { MenubarCheckboxDemo } from './demos/menubar-checkbox-demo';
import { MenubarGroupsDemo } from './demos/menubar-groups-demo';
import { MenubarHintsDemo } from './demos/menubar-hints-demo';
import { MenubarIconsDemo } from './demos/menubar-icons-demo';
import { MenubarRadioDemo } from './demos/menubar-radio-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Menubar' : 'Menubar',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiMenubarMenu, MuiMenubarItem],
  demos: {
    MenubarBasicDemo,
    MenubarHintsDemo,
    MenubarCheckboxDemo,
    MenubarRadioDemo,
    MenubarIconsDemo,
    MenubarGroupsDemo,
  },
  playgrounds: {
    MenubarPlayground: {
      target: MuiMenubar,
      template: `<ng-doc-selector><mui-menubar-menu label="File"><mui-menubar-item>New</mui-menubar-item><mui-menubar-item>Open</mui-menubar-item></mui-menubar-menu><mui-menubar-menu label="Edit"><mui-menubar-item>Undo</mui-menubar-item></mui-menubar-menu></ng-doc-selector>`,
    },
  },
};

export default page;
