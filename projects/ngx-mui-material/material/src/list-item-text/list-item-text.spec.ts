import { describeWrapperContract } from '../../../test/contract';
import { MuiListItemText } from './list-item-text';

describeWrapperContract({
  wrapper: MuiListItemText,
  root: '.MuiListItemText-root',
  inputs: {
    primary: ['Primary', 'Other'],
    secondary: ['Secondary', 'Other'],
    inset: [true, false],
    disableTypography: [true, false],
  },
});
