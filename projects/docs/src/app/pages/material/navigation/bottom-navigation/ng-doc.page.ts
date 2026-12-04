import type { NgDocPage } from '@ng-doc/core';
import { MuiBottomNavigation, MuiBottomNavigationAction } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { BottomNavigationBasicDemo } from './demos/bottom-navigation-basic-demo';
import { BottomNavigationRouterDemo } from './demos/bottom-navigation-router-demo';
import { BottomNavigationNoLabelsDemo } from './demos/bottom-navigation-no-labels-demo';
import { BottomNavigationFixedDemo } from './demos/bottom-navigation-fixed-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Bottom Navigation' : 'Bottom Navigation',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiBottomNavigationAction],
  demos: {
    BottomNavigationFixedDemo,
    BottomNavigationRouterDemo,
    BottomNavigationBasicDemo,
    BottomNavigationNoLabelsDemo,
  },
  playgrounds: {
    BottomNavigationPlayground: {
      target: MuiBottomNavigation,
      template: `<ng-doc-selector [showLabels]="true"><mui-bottom-navigation-action label="One" value="1" /><mui-bottom-navigation-action label="Two" value="2" /></ng-doc-selector>`,
    },
  },
};

export default page;
