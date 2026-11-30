import type { NgDocPage } from '@ng-doc/core';
import { MuiDrawer } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { DrawerBasicDemo } from './demos/drawer-basic-demo';
import { DrawerAnchorDemo } from './demos/drawer-anchor-demo';
import { DrawerPermanentDemo } from './demos/drawer-permanent-demo';
import { DrawerSwipeableDemo } from './demos/drawer-swipeable-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Drawer' : 'Drawer',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    DrawerBasicDemo,
    DrawerAnchorDemo,
    DrawerPermanentDemo,
    DrawerSwipeableDemo,
  },
  playgrounds: {
    DrawerPlayground: {
      target: MuiDrawer,
      template: `<ng-doc-selector variant="permanent" [slotProps]="{ paper: { style: { position: 'static' } } }">Drawer content</ng-doc-selector>`,
    },
  },
};

export default page;
