import { describeWrapperContract } from '../../../test/contract';
import { MuiCardActionArea } from './card-action-area';

describeWrapperContract({
  wrapper: MuiCardActionArea,
  root: '.MuiCardActionArea-root',
  inputs: {
    disabled: [true, false],
    disableRipple: [true, false],
  },
  content: 'Content',
});
