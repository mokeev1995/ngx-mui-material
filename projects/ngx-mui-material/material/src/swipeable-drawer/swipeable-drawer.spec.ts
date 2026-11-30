import { describeWrapperContract } from '../../../test/contract';
import { MuiSwipeableDrawer } from './swipeable-drawer';

describeWrapperContract({
  wrapper: MuiSwipeableDrawer,
  root: '.MuiDrawer-root',
  required: { open: true, slotProps: { root: { disablePortal: true } } },
  inputs: {
    anchor: ['left', 'right'],
    swipeAreaWidth: [20, 30],
    disableSwipeToOpen: [true, false],
  },
  outputs: {
    closed: (root) =>
      root
        .querySelector('.MuiBackdrop-root')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true })),
  },
  content: 'Content',
  noClick: true,
});
