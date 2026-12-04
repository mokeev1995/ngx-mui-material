import type { NgDocPage } from '@ng-doc/core';
import { MuiChip } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ChipBasicDemo } from './demos/chip-basic-demo';
import { ChipActionsDemo } from './demos/chip-actions-demo';
import { ChipCustomDeleteIconDemo } from './demos/chip-custom-delete-icon-demo';
import { ChipLinkDemo } from './demos/chip-link-demo';
import { ChipAdornmentsDemo } from './demos/chip-adornments-demo';
import { ChipSizesColorsDemo } from './demos/chip-sizes-colors-demo';
import { ChipArrayDemo } from './demos/chip-array-demo';
import { ChipMultilineDemo } from './demos/chip-multiline-demo';
import { ChipCustomizationDemo } from './demos/chip-customization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Chip' : 'Chip',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    ChipMultilineDemo,
    ChipCustomizationDemo,
    ChipBasicDemo,
    ChipActionsDemo,
    ChipCustomDeleteIconDemo,
    ChipLinkDemo,
    ChipAdornmentsDemo,
    ChipSizesColorsDemo,
    ChipArrayDemo,
  },
  playgrounds: {
    ChipPlayground: {
      target: MuiChip,
      template: `<ng-doc-selector label="Chip" />`,
    },
  },
};

export default page;
