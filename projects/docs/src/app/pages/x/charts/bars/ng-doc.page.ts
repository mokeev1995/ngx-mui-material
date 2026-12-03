import type { NgDocPage } from '@ng-doc/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { BarsBasicDemo } from './demos/bars-basic-demo';
import { BarsSizeDemo } from './demos/bars-size-demo';
import { BarsStackingDemo } from './demos/bars-stacking-demo';
import { BarsLayoutDemo } from './demos/bars-layout-demo';
import { BarsCustomizationDemo } from './demos/bars-customization-demo';
import { BarsLabelsDemo } from './demos/bars-labels-demo';
import { BarsClickDemo } from './demos/bars-click-demo';
import { BarsAnimationDemo } from './demos/bars-animation-demo';
import { BarsPerformanceDemo } from './demos/bars-performance-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Столбчатая диаграмма' : 'Bar Chart',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 2,
  demos: {
    BarsBasicDemo,
    BarsSizeDemo,
    BarsStackingDemo,
    BarsLayoutDemo,
    BarsCustomizationDemo,
    BarsLabelsDemo,
    BarsClickDemo,
    BarsAnimationDemo,
    BarsPerformanceDemo,
  },
  playgrounds: {
    BarChartPlayground: {
      target: MuiBarChart,
      template: `<ng-doc-selector [series]="[{ data: [3, 5, 2, 7] }]" [xAxis]="[{ scaleType: 'band', data: ['A', 'B', 'C', 'D'] }]" [height]="260" />`,
    },
  },
};

export default page;
