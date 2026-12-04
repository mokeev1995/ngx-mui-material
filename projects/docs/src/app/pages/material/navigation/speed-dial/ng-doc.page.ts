import type { NgDocPage } from '@ng-doc/core';
import { MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { SpeedDialBasicDemo } from './demos/speed-dial-basic-demo';
import { SpeedDialControlledDemo } from './demos/speed-dial-controlled-demo';
import { SpeedDialTooltipOpenDemo } from './demos/speed-dial-tooltip-open-demo';
import { SpeedDialOpenIconDemo } from './demos/speed-dial-open-icon-demo';
import { SpeedDialDirectionDemo } from './demos/speed-dial-direction-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Speed Dial' : 'Speed Dial',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiSpeedDialAction, MuiSpeedDialIcon],
  demos: {
    SpeedDialDirectionDemo,
    SpeedDialBasicDemo,
    SpeedDialControlledDemo,
    SpeedDialTooltipOpenDemo,
    SpeedDialOpenIconDemo,
  },
  playgrounds: {
    SpeedDialPlayground: {
      target: MuiSpeedDial,
      template: `<ng-doc-selector ariaLabel="Actions" [sx]="{ position: 'relative' }"><mui-speed-dial-icon /><mui-speed-dial-action title="Copy" icon="C" /><mui-speed-dial-action title="Print" icon="P" /></ng-doc-selector>`,
    },
  },
};

export default page;
