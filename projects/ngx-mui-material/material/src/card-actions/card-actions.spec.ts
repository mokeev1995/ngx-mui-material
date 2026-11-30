import { describeWrapperContract } from '../../../test/contract';
import { MuiCardActions } from './card-actions';

describeWrapperContract({
  wrapper: MuiCardActions,
  root: '.MuiCardActions-root',
  inputs: {
    disableSpacing: [true, false],
  },
  content: 'Content',
});
