import type { NgDocPage } from '@ng-doc/core';
import { MuiAccordion, MuiAccordionSummary, MuiAccordionDetails } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { AccordionBasicDemo } from './demos/accordion-basic-demo';
import { AccordionExpandIconDemo } from './demos/accordion-expand-icon-demo';
import { AccordionControlledDemo } from './demos/accordion-controlled-demo';
import { AccordionActionsDemo } from './demos/accordion-actions-demo';
import { AccordionVariantsDemo } from './demos/accordion-variants-demo';
import { AccordionCustomizationDemo } from './demos/accordion-customization-demo';
import { AccordionTransitionDemo } from './demos/accordion-transition-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Accordion' : 'Accordion',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiAccordionSummary, MuiAccordionDetails],
  demos: {
    AccordionCustomizationDemo,
    AccordionTransitionDemo,
    AccordionBasicDemo,
    AccordionExpandIconDemo,
    AccordionControlledDemo,
    AccordionActionsDemo,
    AccordionVariantsDemo,
  },
  playgrounds: {
    AccordionPlayground: {
      target: MuiAccordion,
      template: `<ng-doc-selector><mui-accordion-summary>Summary</mui-accordion-summary><mui-accordion-details>Details</mui-accordion-details></ng-doc-selector>`,
    },
  },
};

export default page;
