import { describeWrapperContract } from '../../../test/contract';
import { MuiMasonryItem } from './masonry-item';

describeWrapperContract({
  wrapper: MuiMasonryItem,
  root: '.MuiBox-root',
  inputs: {
    className: ['first', 'second'],
  },
  content: 'Content',
});
