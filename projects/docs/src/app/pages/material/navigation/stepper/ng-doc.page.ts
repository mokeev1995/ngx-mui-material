import type { NgDocPage } from '@ng-doc/core';
import { MuiStep, MuiStepLabel, MuiStepper } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { StepperBasicDemo } from './demos/stepper-basic-demo';
import { StepperMobileDemo } from './demos/stepper-mobile-demo';
import { StepperNonLinearDemo } from './demos/stepper-non-linear-demo';
import { StepperVerticalDemo } from './demos/stepper-vertical-demo';
import { StepperLinearDemo } from './demos/stepper-linear-demo';
import { StepperAlternativeLabelDemo } from './demos/stepper-alternative-label-demo';
import { StepperErrorDemo } from './demos/stepper-error-demo';
import { StepperCustomizedDemo } from './demos/stepper-customized-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Stepper' : 'Stepper',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiStep, MuiStepLabel],
  demos: {
    StepperCustomizedDemo,
    StepperLinearDemo,
    StepperAlternativeLabelDemo,
    StepperErrorDemo,
    StepperBasicDemo,
    StepperNonLinearDemo,
    StepperVerticalDemo,
    StepperMobileDemo,
  },
  playgrounds: {
    StepperPlayground: {
      target: MuiStepper,
      template: `<ng-doc-selector [activeStep]="1"><mui-step><mui-step-label>One</mui-step-label></mui-step><mui-step><mui-step-label>Two</mui-step-label></mui-step><mui-step><mui-step-label>Three</mui-step-label></mui-step></ng-doc-selector>`,
    },
  },
};

export default page;
