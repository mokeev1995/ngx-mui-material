import type { NgDocPage } from '@ng-doc/core';
import { MuiFade } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TransitionsCollapseDemo } from './demos/transitions-collapse-demo';
import { TransitionsCollapseHorizontalDemo } from './demos/transitions-collapse-horizontal-demo';
import { TransitionsFadeDemo } from './demos/transitions-fade-demo';
import { TransitionsGrowDemo } from './demos/transitions-grow-demo';
import { TransitionsSlideDemo } from './demos/transitions-slide-demo';
import { TransitionsZoomDemo } from './demos/transitions-zoom-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Transitions' : 'Transitions',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    TransitionsCollapseDemo,
    TransitionsCollapseHorizontalDemo,
    TransitionsFadeDemo,
    TransitionsGrowDemo,
    TransitionsSlideDemo,
    TransitionsZoomDemo,
  },
  playgrounds: {
    TransitionsPlayground: {
      target: MuiFade,
      template: `<ng-doc-selector [in]="true"><div>Content</div></ng-doc-selector>`,
    },
  },
};

export default page;
