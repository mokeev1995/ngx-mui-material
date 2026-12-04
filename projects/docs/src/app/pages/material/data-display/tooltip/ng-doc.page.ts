import type { NgDocPage } from '@ng-doc/core';
import { MuiTooltip } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TooltipBasicDemo } from './demos/tooltip-basic-demo';
import { TooltipPositionedDemo } from './demos/tooltip-positioned-demo';
import { TooltipArrowDemo } from './demos/tooltip-arrow-demo';
import { TooltipControlledDemo } from './demos/tooltip-controlled-demo';
import { TooltipVariableWidthDemo } from './demos/tooltip-variable-width-demo';
import { TooltipFollowCursorDemo } from './demos/tooltip-follow-cursor-demo';
import { TooltipDelayDemo } from './demos/tooltip-delay-demo';
import { TooltipDisabledDemo } from './demos/tooltip-disabled-demo';
import { TooltipTransitionsDemo } from './demos/tooltip-transitions-demo';
import { TooltipTriggersDemo } from './demos/tooltip-triggers-demo';
import { TooltipDistanceDemo } from './demos/tooltip-distance-demo';
import { TooltipCustomizationDemo } from './demos/tooltip-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Tooltip' : 'Tooltip',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    TooltipBasicDemo,
    TooltipPositionedDemo,
    TooltipArrowDemo,
    TooltipControlledDemo,
    TooltipVariableWidthDemo,
    TooltipFollowCursorDemo,
    TooltipDelayDemo,
    TooltipDisabledDemo,
    TooltipTransitionsDemo,
    TooltipTriggersDemo,
    TooltipDistanceDemo,
    TooltipCustomizationDemo,
  },
  playgrounds: {
    TooltipPlayground: {
      target: MuiTooltip,
      template: `<ng-doc-selector title="Tooltip"><button>Hover me</button></ng-doc-selector>`,
    },
  },
};

export default page;
