import type { NgDocPage } from '@ng-doc/core';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { PieBasicDemo } from './demos/pie-basic-demo';
import { PieDonutDemo } from './demos/pie-donut-demo';
import { PieColorsDemo } from './demos/pie-colors-demo';
import { PieSizingDemo } from './demos/pie-sizing-demo';
import { PieLabelsDemo } from './demos/pie-labels-demo';
import { PieHighlightDemo } from './demos/pie-highlight-demo';
import { PieClickDemo } from './demos/pie-click-demo';
import { PieCssDemo } from './demos/pie-css-demo';
import { PieAnimationDemo } from './demos/pie-animation-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Круговая диаграмма' : 'Pie Chart',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 4,
  demos: {
    PieBasicDemo,
    PieDonutDemo,
    PieColorsDemo,
    PieSizingDemo,
    PieLabelsDemo,
    PieHighlightDemo,
    PieClickDemo,
    PieCssDemo,
    PieAnimationDemo,
  },
  playgrounds: {
    PieChartPlayground: {
      target: MuiPieChart,
      template: `<ng-doc-selector [series]="[{ data: [{ id: 0, value: 10, label: 'A' }, { id: 1, value: 15, label: 'B' }, { id: 2, value: 20, label: 'C' }] }]" [height]="220" />`,
    },
  },
};

export default page;
