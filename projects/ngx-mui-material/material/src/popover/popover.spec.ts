import { describeWrapperContract } from '../../../test/contract';
import { MuiPopover } from './popover';

describeWrapperContract({
  wrapper: MuiPopover,
  root: '.MuiPopover-root',
  required: {
    open: true,
    disablePortal: true,
    anchorReference: 'anchorPosition',
    anchorPosition: { top: 10, left: 10 },
  },
  inputs: {
    elevation: [8, 4],
    marginThreshold: [16, 0],
  },
  outputs: {
    closed: (root) =>
      root
        .querySelector('.MuiBackdrop-root')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true })),
  },
  content: 'Hello',
  noClick: true,
});
