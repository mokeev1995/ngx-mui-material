import { describeWrapperContract } from '../../../test/contract';
import { MuiTableHead } from './table-head';

describeWrapperContract({
  wrapper: MuiTableHead,
  root: '.MuiTableHead-root',
  inputs: {
    className: ['a', 'b'],
    sx: [{ maxHeight: 10 }, { maxHeight: 20 }],
  },
});
