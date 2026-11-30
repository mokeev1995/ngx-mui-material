import { describeWrapperContract } from '../../../test/contract';
import { MuiStepContent } from './step-content';

describeWrapperContract({
  wrapper: MuiStepContent,
  root: '.MuiStepContent-root',
  inputs: {
    transitionDuration: [100, 200],
    className: ['one', 'two'],
  },
  noClick: true,
});
