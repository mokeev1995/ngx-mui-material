import { describeWrapperContract } from '../../../test/contract';
import { MuiPopper } from './popper';

const anchor = document.createElement('div');
anchor.textContent = 'Anchor';
document.body.appendChild(anchor);

describeWrapperContract({
  wrapper: MuiPopper,
  root: '[role="tooltip"]',
  required: { open: true, anchorEl: anchor, disablePortal: true },
  inputs: {
    placement: ['bottom', 'top'],
    keepMounted: [false, true],
  },
  content: 'Hello',
  noClick: true,
});
