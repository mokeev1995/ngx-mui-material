import type { NgDocPage } from '@ng-doc/core';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { LinesBasicDemo } from './demos/lines-basic-demo';
import { LinesAreaDemo } from './demos/lines-area-demo';
import { LinesPartialDemo } from './demos/lines-partial-demo';
import { LinesClickDemo } from './demos/lines-click-demo';
import { LinesStylingDemo } from './demos/lines-styling-demo';
import { LinesAnimationDemo } from './demos/lines-animation-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Линейный график' : 'Line Chart',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 3,
  demos: {
    LinesBasicDemo,
    LinesAreaDemo,
    LinesPartialDemo,
    LinesClickDemo,
    LinesStylingDemo,
    LinesAnimationDemo,
  },
  playgrounds: {
    LineChartPlayground: {
      target: MuiLineChart,
      template: `<ng-doc-selector [series]="[{ data: [2, 5.5, 2, 8.5, 1.5, 5] }]" [xAxis]="[{ data: [1, 2, 3, 5, 8, 10] }]" [height]="260" />`,
    },
  },
};

export default page;
