import { describeWrapperContract } from '../../../test/contract';
import { MuiPaper } from './paper';

describeWrapperContract({
  wrapper: MuiPaper,
  root: '.MuiPaper-root',
  inputs: {
    elevation: [1, 8],
    square: [true, false],
    variant: ['elevation', 'outlined'],
  },
  content: 'Content',
});
