import { describeWrapperContract } from '../../../test/contract';
import { MuiCardContent } from './card-content';

describeWrapperContract({
  wrapper: MuiCardContent,
  root: '.MuiCardContent-root',
  inputs: {
    className: ['one', 'two'],
  },
  content: 'Content',
});
