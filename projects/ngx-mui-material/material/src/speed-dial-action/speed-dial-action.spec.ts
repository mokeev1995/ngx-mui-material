import { describeWrapperContract } from '../../../test/contract';
import { MuiSpeedDialAction } from './speed-dial-action';

describeWrapperContract({
  wrapper: MuiSpeedDialAction,
  skipDomAttributes: true,
  root: '.MuiSpeedDialAction-fab',
  inputs: {
    open: [true, false],
    className: ['one', 'two'],
  },
});
