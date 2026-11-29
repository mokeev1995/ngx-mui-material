import type { NgDocPage } from '@ng-doc/core';
import { MuiIcon } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { IconsFontDemo } from './demos/icons-font-demo';
import { IconsSvgDemo } from './demos/icons-svg-demo';
import { IconsColorDemo } from './demos/icons-color-demo';
import { IconsSizeDemo } from './demos/icons-size-demo';
import { IconsSvgIconDemo } from './demos/icons-svg-icon-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Icons' : 'Icons',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { IconsFontDemo, IconsSvgDemo, IconsColorDemo, IconsSizeDemo, IconsSvgIconDemo },
  playgrounds: {
    IconPlayground: {
      target: MuiIcon,
      template: `<ng-doc-selector>star</ng-doc-selector>`,
    },
  },
};

export default page;
