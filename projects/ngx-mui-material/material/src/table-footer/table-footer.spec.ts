import { describeWrapperContract } from '../../../test/contract';
import { MuiTableFooter } from './table-footer';

describeWrapperContract({
  wrapper: MuiTableFooter,
  root: '.MuiTableFooter-root',
  inputs: {
    className: ['a', 'b'],
    sx: [{ maxHeight: 10 }, { maxHeight: 20 }],
  },
});
