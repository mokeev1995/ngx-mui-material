import { describeWrapperContract } from '../../../test/contract';
import { MuiTableContainer } from './table-container';

describeWrapperContract({
  wrapper: MuiTableContainer,
  root: '.MuiTableContainer-root',
  content: 'Content',
  inputs: {
    className: ['a', 'b'],
    sx: [{ maxHeight: 10 }, { maxHeight: 20 }],
  },
});
