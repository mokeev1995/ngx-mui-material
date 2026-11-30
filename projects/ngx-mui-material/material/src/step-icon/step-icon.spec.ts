import { describeWrapperContract } from '../../../test/contract';
import { MuiStepIcon } from './step-icon';

describeWrapperContract({
  wrapper: MuiStepIcon,
  root: '.MuiStepIcon-root',
  required: { icon: 1 },
  inputs: {
    active: [true, false],
    className: ['one', 'two'],
  },
  noClick: true,
});
