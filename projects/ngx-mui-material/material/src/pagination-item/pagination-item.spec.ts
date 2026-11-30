import { describeWrapperContract } from '../../../test/contract';
import { MuiPaginationItem } from './pagination-item';

describeWrapperContract({
  wrapper: MuiPaginationItem,
  root: '.MuiPaginationItem-root',
  required: { page: 1 },
  inputs: {
    page: [1, 2],
    selected: [true, false],
    shape: ['circular', 'rounded'],
    variant: ['text', 'outlined'],
    disabled: [true, false],
  },
});
