import type { NgDocPage } from '@ng-doc/core';
import { MuiBadge } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { BadgeBasicDemo } from './demos/badge-basic-demo';
import { BadgeColorDemo } from './demos/badge-color-demo';
import { BadgeVisibilityDemo } from './demos/badge-visibility-demo';
import { BadgeMaxDemo } from './demos/badge-max-demo';
import { BadgeDotDemo } from './demos/badge-dot-demo';
import { BadgeOverlapDemo } from './demos/badge-overlap-demo';
import { BadgeAlignmentDemo } from './demos/badge-alignment-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Badge' : 'Badge',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    BadgeBasicDemo,
    BadgeColorDemo,
    BadgeVisibilityDemo,
    BadgeMaxDemo,
    BadgeDotDemo,
    BadgeOverlapDemo,
    BadgeAlignmentDemo,
  },
  playgrounds: {
    BadgePlayground: {
      target: MuiBadge,
      template: `<ng-doc-selector [badgeContent]="4">Badge</ng-doc-selector>`,
    },
  },
};

export default page;
