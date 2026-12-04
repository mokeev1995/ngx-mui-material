import type { NgDocPage } from '@ng-doc/core';
import { MuiContainer } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ContainerBasicDemo } from './demos/container-basic-demo';
import { ContainerBreakpointsDemo } from './demos/container-breakpoints-demo';
import { ContainerFixedDemo } from './demos/container-fixed-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Container' : 'Container',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { ContainerBasicDemo, ContainerFixedDemo, ContainerBreakpointsDemo },
  playgrounds: {
    ContainerPlayground: {
      target: MuiContainer,
      template: `<ng-doc-selector>Container content</ng-doc-selector>`,
    },
  },
};

export default page;
