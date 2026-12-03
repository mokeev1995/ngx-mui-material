import { describeWrapperContract } from '../../../test/contract';
import { MuiTimelineDot } from './timeline-dot';

describeWrapperContract({
  wrapper: MuiTimelineDot,
  root: '.MuiTimelineDot-root',
  inputs: {
    color: ['primary', 'secondary'],
    variant: ['filled', 'outlined'],
  },
  content: 'Content',
});
