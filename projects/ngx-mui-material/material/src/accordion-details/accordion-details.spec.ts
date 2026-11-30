import { describeWrapperContract } from '../../../test/contract';
import { MuiAccordionDetails } from './accordion-details';

describeWrapperContract({
  wrapper: MuiAccordionDetails,
  root: '.MuiAccordionDetails-root',
  inputs: {
    className: ['one', 'two'],
  },
  content: 'Content',
});
