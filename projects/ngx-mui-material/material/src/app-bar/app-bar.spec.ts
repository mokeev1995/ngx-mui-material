import { describeWrapperContract } from '../../../test/contract';
import { MuiAppBar } from './app-bar';

describeWrapperContract({
  wrapper: MuiAppBar,
  root: '.MuiAppBar-root',
  inputs: {
    color: ['primary', 'secondary'],
    position: ['static', 'sticky'],
    enableColorOnDark: [true, false],
  },
  content: 'Content',
});
