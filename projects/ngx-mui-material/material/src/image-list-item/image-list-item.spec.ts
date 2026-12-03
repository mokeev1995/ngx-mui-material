import { describeWrapperContract } from '../../../test/contract';
import { MuiImageListItem } from './image-list-item';

describeWrapperContract({
  wrapper: MuiImageListItem,
  root: '.MuiImageListItem-root',
  inputs: {
    cols: [1, 2],
    rows: [1, 2],
  },
  content: 'Content',
});
