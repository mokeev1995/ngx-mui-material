import { describeWrapperContract } from '../../../test/contract';
import { MuiStep } from './step';

describeWrapperContract({
  wrapper: MuiStep,
  root: '.MuiStep-root',
  inputs: {
    active: [true, false],
    completed: [true, false],
    disabled: [true, false],
    className: ['one', 'two'],
  },
  noClick: true,
});
