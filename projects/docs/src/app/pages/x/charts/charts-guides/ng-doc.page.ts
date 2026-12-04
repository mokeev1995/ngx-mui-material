import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { ChartsGuidesLegendDemo } from './demos/charts-guides-legend-demo';
import { ChartsGuidesTooltipDemo } from './demos/charts-guides-tooltip-demo';
import { ChartsGuidesAxesDemo } from './demos/charts-guides-axes-demo';
import { ChartsGuidesDatasetDemo } from './demos/charts-guides-dataset-demo';
import { ChartsGuidesHighlightDemo } from './demos/charts-guides-highlight-demo';
import { ChartsGuidesToolbarDemo } from './demos/charts-guides-toolbar-demo';
import { ChartsGuidesLocalizationDemo } from './demos/charts-guides-localization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Руководства по графикам' : 'Chart guides',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    ChartsGuidesLegendDemo,
    ChartsGuidesTooltipDemo,
    ChartsGuidesAxesDemo,
    ChartsGuidesDatasetDemo,
    ChartsGuidesHighlightDemo,
    ChartsGuidesToolbarDemo,
    ChartsGuidesLocalizationDemo,
  },
};

export default page;
