import { describeWrapperContract } from '../../../test/contract';
import { MuiAccordionSummary } from './accordion-summary';

describeWrapperContract({
  wrapper: MuiAccordionSummary,
  root: '.MuiAccordionSummary-root',
  inputs: {
    disabled: [true, false],
    className: ['one', 'two'],
  },
  content: 'Content',
});
