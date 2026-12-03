import type { NgDocPage } from '@ng-doc/core';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { RadarBasicDemo } from './demos/radar-basic-demo';
import { RadarMultiDemo } from './demos/radar-multi-demo';
import { RadarSeriesDemo } from './demos/radar-series-demo';
import { RadarMetricsDemo } from './demos/radar-metrics-demo';
import { RadarGridDemo } from './demos/radar-grid-demo';
import { RadarHighlightDemo } from './demos/radar-highlight-demo';
import { RadarTooltipDemo } from './demos/radar-tooltip-demo';
import { RadarClickDemo } from './demos/radar-click-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Лепестковая диаграмма' : 'Radar Chart',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 8,
  demos: {
    RadarBasicDemo,
    RadarMultiDemo,
    RadarSeriesDemo,
    RadarMetricsDemo,
    RadarGridDemo,
    RadarHighlightDemo,
    RadarTooltipDemo,
    RadarClickDemo,
  },
  playgrounds: {
    RadarChartPlayground: {
      target: MuiRadarChart,
      template: `<ng-doc-selector [radar]="{ max: 10, metrics: ['A', 'B', 'C', 'D'] }" [series]="[{ data: [8, 4, 6, 9] }]" [height]="280" />`,
    },
  },
};

export default page;
