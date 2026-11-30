import { describeWrapperContract } from '../../../test/contract';
import { MuiListItemIcon } from './list-item-icon';

describeWrapperContract({
  wrapper: MuiListItemIcon,
  root: '.MuiListItemIcon-root',
  content: 'Content',
  inputs: {
    className: ['a', 'b'],
    sx: [{ minWidth: 10 }, { minWidth: 20 }],
  },
});
