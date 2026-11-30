import { describeWrapperContract } from '../../../test/contract';
import { MuiListSubheader } from './list-subheader';

describeWrapperContract({
  wrapper: MuiListSubheader,
  root: '.MuiListSubheader-root',
  content: 'Content',
  inputs: {
    color: ['primary', 'inherit'],
    disableGutters: [true, false],
    disableSticky: [true, false],
    inset: [true, false],
  },
});
