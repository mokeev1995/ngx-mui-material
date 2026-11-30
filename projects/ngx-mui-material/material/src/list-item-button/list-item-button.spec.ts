import { describeWrapperContract } from '../../../test/contract';
import { MuiListItemButton } from './list-item-button';

describeWrapperContract({
  wrapper: MuiListItemButton,
  root: '.MuiListItemButton-root',
  content: 'Content',
  inputs: {
    alignItems: ['center', 'flex-start'],
    dense: [true, false],
    disabled: [true, false],
    divider: [true, false],
    selected: [true, false],
    autoFocus: [true, false],
  },
});
