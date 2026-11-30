import { describeWrapperContract } from '../../../test/contract';
import { MuiToolbar } from './toolbar';

describeWrapperContract({
  wrapper: MuiToolbar,
  root: '.MuiToolbar-root',
  inputs: {
    variant: ['regular', 'dense'],
    disableGutters: [true, false],
  },
  content: 'Content',
});
