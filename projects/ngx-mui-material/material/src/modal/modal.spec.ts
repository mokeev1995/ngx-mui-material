import { describeWrapperContract } from '../../../test/contract';
import { MuiModal } from './modal';

describeWrapperContract({
  wrapper: MuiModal,
  root: '.MuiModal-root',
  required: { open: true, disablePortal: true },
  inputs: {
    hideBackdrop: [false, true],
    keepMounted: [false, true],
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
