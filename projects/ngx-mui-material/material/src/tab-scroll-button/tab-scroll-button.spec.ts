import { describeWrapperContract } from '../../../test/contract';
import { MuiTabScrollButton } from './tab-scroll-button';

describeWrapperContract({
  wrapper: MuiTabScrollButton,
  root: '.MuiTabScrollButton-root',
  required: { direction: 'left', orientation: 'horizontal' },
  inputs: {
    direction: ['left', 'right'],
    className: ['one', 'two'],
  },
});
