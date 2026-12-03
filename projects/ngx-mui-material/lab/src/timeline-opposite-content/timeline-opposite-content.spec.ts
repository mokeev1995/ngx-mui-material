import { describeWrapperContract } from '../../../test/contract';
import { MuiTimelineOppositeContent } from './timeline-opposite-content';

describeWrapperContract({
  wrapper: MuiTimelineOppositeContent,
  root: '.MuiTimelineOppositeContent-root',
  inputs: {
    align: ['left', 'right'],
    variant: ['body1', 'body2'],
    noWrap: [true, false],
  },
});
