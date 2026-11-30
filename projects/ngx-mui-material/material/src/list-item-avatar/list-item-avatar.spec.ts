import { describeWrapperContract } from '../../../test/contract';
import { MuiListItemAvatar } from './list-item-avatar';

describeWrapperContract({
  wrapper: MuiListItemAvatar,
  root: '.MuiListItemAvatar-root',
  content: 'Content',
  inputs: {
    className: ['a', 'b'],
    sx: [{ minWidth: 10 }, { minWidth: 20 }],
  },
});
