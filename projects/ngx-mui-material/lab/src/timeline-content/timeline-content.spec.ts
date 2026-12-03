import { describeWrapperContract } from '../../../test/contract';
import { MuiTimelineContent } from './timeline-content';

describeWrapperContract({
  wrapper: MuiTimelineContent,
  root: '.MuiTimelineContent-root',
  inputs: {
    align: ['left', 'right'],
    variant: ['body1', 'body2'],
    noWrap: [true, false],
  },
});
