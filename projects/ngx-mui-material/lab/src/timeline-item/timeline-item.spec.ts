import { describeWrapperContract } from '../../../test/contract';
import { MuiTimelineItem } from './timeline-item';

describeWrapperContract({
  wrapper: MuiTimelineItem,
  root: '.MuiTimelineItem-root',
  inputs: {
    position: ['left', 'right'],
  },
});
