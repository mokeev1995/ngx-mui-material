import { describeWrapperContract } from '../../../test/contract';
import { MuiMobileStepper } from './mobile-stepper';

describeWrapperContract({
  wrapper: MuiMobileStepper,
  root: '.MuiMobileStepper-root',
  required: { steps: 4, position: 'static', nextButton: 'Next', backButton: 'Back' },
  inputs: {
    variant: ['dots', 'progress'],
    activeStep: [0, 1],
    className: ['one', 'two'],
  },
  noClick: true,
});
