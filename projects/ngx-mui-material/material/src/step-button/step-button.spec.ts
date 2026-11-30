import { describeWrapperContract } from '../../../test/contract';
import { MuiStepButton } from './step-button';

describeWrapperContract({
  wrapper: MuiStepButton,
  root: '.MuiStepButton-root',
  inputs: {
    optional: ['Optional', 'Other'],
    disabled: [true, false],
    className: ['one', 'two'],
  },
  content: 'Button',
});
