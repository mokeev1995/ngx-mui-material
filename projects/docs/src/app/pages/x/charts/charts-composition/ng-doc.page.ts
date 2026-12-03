import type { NgDocPage } from '@ng-doc/core';
import { MuiChartsContainer } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { ChartsCompositionContainerDemo } from './demos/charts-composition-container-demo';
import { ChartsCompositionProviderDemo } from './demos/charts-composition-provider-demo';
import { ChartsCompositionLinesDemo } from './demos/charts-composition-lines-demo';
import { ChartsCompositionScatterDemo } from './demos/charts-composition-scatter-demo';
import { ChartsCompositionPieDemo } from './demos/charts-composition-pie-demo';
import { ChartsCompositionReferenceDemo } from './demos/charts-composition-reference-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Композиция графиков' : 'Chart composition',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 9,
  demos: {
    ChartsCompositionContainerDemo,
    ChartsCompositionProviderDemo,
    ChartsCompositionLinesDemo,
    ChartsCompositionScatterDemo,
    ChartsCompositionPieDemo,
    ChartsCompositionReferenceDemo,
  },
  playgrounds: {
    ChartsContainerPlayground: {
      target: MuiChartsContainer,
      template: `<ng-doc-selector [series]="[{ type: 'pie', data: [{ id: 'a', value: 3 }, { id: 'b', value: 5 }] }]" [height]="200" />`,
    },
  },
};

export default page;
