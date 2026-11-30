import { describeWrapperContract } from '../../../test/contract';
import { MuiAccordionActions } from './accordion-actions';

describeWrapperContract({
  wrapper: MuiAccordionActions,
  root: '.MuiAccordionActions-root',
  inputs: {
    disableSpacing: [true, false],
  },
  content: 'Content',
});
