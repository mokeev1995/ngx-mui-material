import { describeWrapperContract } from '../../../test/contract';
import { MuiSpeedDialIcon } from './speed-dial-icon';

describeWrapperContract({
  wrapper: MuiSpeedDialIcon,
  root: '.MuiSpeedDialIcon-root',
  inputs: {
    open: [true, false],
    className: ['one', 'two'],
  },
});
