import type { NgDocPage } from '@ng-doc/core';
import { MuiCard, MuiCardContent } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { CardBasicDemo } from './demos/card-basic-demo';
import { CardOutlinedDemo } from './demos/card-outlined-demo';
import { CardMediaDemo } from './demos/card-media-demo';
import { CardHeaderDemo } from './demos/card-header-demo';
import { CardActionAreaDemo } from './demos/card-action-area-demo';
import { CardUiControlsDemo } from './demos/card-ui-controls-demo';
import { CardComplexInteractionDemo } from './demos/card-complex-interaction-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Card' : 'Card',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiCardContent],
  demos: {
    CardComplexInteractionDemo,
    CardUiControlsDemo,
    CardBasicDemo,
    CardOutlinedDemo,
    CardMediaDemo,
    CardHeaderDemo,
    CardActionAreaDemo,
  },
  playgrounds: {
    CardPlayground: {
      target: MuiCard,
      template: `<ng-doc-selector><mui-card-content>Card content</mui-card-content></ng-doc-selector>`,
    },
  },
};

export default page;
