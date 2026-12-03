import type { NgDocPage } from '@ng-doc/core';
import { MuiGauge } from 'ngx-mui-material/x-charts';
import Category from '../ng-doc.category';
import { GaugeBasicDemo } from './demos/gauge-basic-demo';
import { GaugeArcDemo } from './demos/gauge-arc-demo';
import { GaugeTextDemo } from './demos/gauge-text-demo';
import { GaugeDesignDemo } from './demos/gauge-design-demo';
import { GaugeContainerDemo } from './demos/gauge-container-demo';
import { GaugeAccessibilityDemo } from './demos/gauge-accessibility-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Шкала' : 'Gauge',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 7,
  demos: {
    GaugeBasicDemo,
    GaugeArcDemo,
    GaugeTextDemo,
    GaugeDesignDemo,
    GaugeContainerDemo,
    GaugeAccessibilityDemo,
  },
  playgrounds: {
    GaugePlayground: {
      target: MuiGauge,
      template: `<ng-doc-selector [value]="60" [width]="200" [height]="200" />`,
    },
  },
};

export default page;
