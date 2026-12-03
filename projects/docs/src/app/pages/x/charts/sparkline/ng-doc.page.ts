import type { NgDocPage } from '@ng-doc/core';
import { MuiSparkLineChart } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { SparklineBasicDemo } from './demos/sparkline-basic-demo';
import { SparklineLineDemo } from './demos/sparkline-line-demo';
import { SparklineInteractionDemo } from './demos/sparkline-interaction-demo';
import { SparklineAxisDemo } from './demos/sparkline-axis-demo';
import { SparklineColorDemo } from './demos/sparkline-color-demo';
import { SparklineWidthDemo } from './demos/sparkline-width-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Спарклайн' : 'Sparkline',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 6,
  demos: {
    SparklineBasicDemo,
    SparklineLineDemo,
    SparklineInteractionDemo,
    SparklineAxisDemo,
    SparklineColorDemo,
    SparklineWidthDemo,
  },
  playgrounds: {
    SparkLineChartPlayground: {
      target: MuiSparkLineChart,
      template: `<ng-doc-selector [data]="[1, 4, 2, 5, 7, 2, 4, 6]" [height]="80" />`,
    },
  },
};

export default page;
