import type { NgDocPage } from '@ng-doc/core';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { ScatterBasicDemo } from './demos/scatter-basic-demo';
import { ScatterInteractionDemo } from './demos/scatter-interaction-demo';
import { ScatterClickDemo } from './demos/scatter-click-demo';
import { ScatterBubbleDemo } from './demos/scatter-bubble-demo';
import { ScatterStylingDemo } from './demos/scatter-styling-demo';
import { ScatterPerformanceDemo } from './demos/scatter-performance-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Точечная диаграмма' : 'Scatter Chart',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 5,
  demos: {
    ScatterBasicDemo,
    ScatterInteractionDemo,
    ScatterClickDemo,
    ScatterBubbleDemo,
    ScatterStylingDemo,
    ScatterPerformanceDemo,
  },
  playgrounds: {
    ScatterChartPlayground: {
      target: MuiScatterChart,
      template: `<ng-doc-selector [series]="[{ data: [{ id: 1, x: 1, y: 2 }, { id: 2, x: 3, y: 5 }, { id: 3, x: 4, y: 1 }] }]" [height]="260" />`,
    },
  },
};

export default page;
