import { describeWrapperContract } from '../../../test/contract';
import { MuiStepLabel } from './step-label';

describeWrapperContract({
  wrapper: MuiStepLabel,
  root: '.MuiStepLabel-root',
  inputs: {
    error: [true, false],
    optional: ['Optional', 'Other'],
    className: ['one', 'two'],
  },
  content: 'Label',
});
