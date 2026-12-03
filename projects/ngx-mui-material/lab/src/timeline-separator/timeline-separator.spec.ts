import { describeWrapperContract } from '../../../test/contract';
import { MuiTimelineSeparator } from './timeline-separator';

describeWrapperContract({
  wrapper: MuiTimelineSeparator,
  root: '.MuiTimelineSeparator-root',
  inputs: {
    className: ['one', 'two'],
  },
});
