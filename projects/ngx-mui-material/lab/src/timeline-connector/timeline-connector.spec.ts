import { describeWrapperContract } from '../../../test/contract';
import { MuiTimelineConnector } from './timeline-connector';

describeWrapperContract({
  wrapper: MuiTimelineConnector,
  root: '.MuiTimelineConnector-root',
  inputs: {
    className: ['one', 'two'],
  },
  content: 'Content',
});
