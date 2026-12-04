import type { NgDocPage } from '@ng-doc/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TabsBasicDemo } from './demos/tabs-basic-demo';
import { TabsRouterDemo } from './demos/tabs-router-demo';
import { TabsColoredDemo } from './demos/tabs-colored-demo';
import { TabsLabDemo } from './demos/tabs-lab-demo';
import { TabsIconsDemo } from './demos/tabs-icons-demo';
import { TabsScrollableDemo } from './demos/tabs-scrollable-demo';
import { TabsVariantsDemo } from './demos/tabs-variants-demo';
import { TabsVerticalDemo } from './demos/tabs-vertical-demo';
import { TabsWrappedDemo } from './demos/tabs-wrapped-demo';
import { TabsAccessibleDemo } from './demos/tabs-accessible-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Tabs' : 'Tabs',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiTab],
  demos: {
    TabsWrappedDemo,
    TabsAccessibleDemo,
    TabsRouterDemo,
    TabsBasicDemo,
    TabsColoredDemo,
    TabsVariantsDemo,
    TabsScrollableDemo,
    TabsVerticalDemo,
    TabsIconsDemo,
    TabsLabDemo,
  },
  playgrounds: {
    TabsPlayground: {
      target: MuiTabs,
      template: `<ng-doc-selector value="one"><mui-tab label="One" value="one" /><mui-tab label="Two" value="two" /></ng-doc-selector>`,
    },
  },
};

export default page;
