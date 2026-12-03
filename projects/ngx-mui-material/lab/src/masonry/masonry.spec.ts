import { describeWrapperContract } from '../../../test/contract';
import { MuiMasonry } from './masonry';

describeWrapperContract({
  wrapper: MuiMasonry,
  root: '.MuiMasonry-root',
  inputs: {
    columns: [2, 3],
    spacing: [1, 2],
    sequential: [true, false],
  },
});
