import { describeWrapperContract } from '../../../test/contract';
import { MuiTableBody } from './table-body';

describeWrapperContract({
  wrapper: MuiTableBody,
  root: '.MuiTableBody-root',
  inputs: {
    className: ['a', 'b'],
    sx: [{ maxHeight: 10 }, { maxHeight: 20 }],
  },
});
