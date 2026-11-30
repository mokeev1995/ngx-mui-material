import { describeWrapperContract } from '../../../test/contract';
import { MuiTableRow } from './table-row';

describeWrapperContract({
  wrapper: MuiTableRow,
  root: '.MuiTableRow-root',
  inputs: {
    hover: [true, false],
    selected: [true, false],
  },
});
