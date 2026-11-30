import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import SwipeableDrawer, { type SwipeableDrawerProps } from '@mui/material/SwipeableDrawer';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `SwipeableDrawer`, a temporary drawer that opens and closes by swiping. Keep `[open]` in a signal
 * and set it from `(opened)` and `(closed)`; both are needed, or the swipe is undone. Swiping from
 * the screen edge uses an area of `swipeAreaWidth` pixels.
 *
 * @see https://mui.com/material-ui/react-swipeable-drawer/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-swipeable-drawer',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSwipeableDrawer {
  /** MUI `allowSwipeInChildren` prop. */
  readonly allowSwipeInChildren = input<SwipeableDrawerProps['allowSwipeInChildren']>();
  /** MUI `anchor` prop. */
  readonly anchor = input<SwipeableDrawerProps['anchor']>();
  /** MUI `classes` prop. */
  readonly classes = input<SwipeableDrawerProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SwipeableDrawerProps['className']>();
  /** MUI `closeAfterTransition` prop. */
  readonly closeAfterTransition = input<SwipeableDrawerProps['closeAfterTransition']>();
  /** MUI `component` prop. */
  readonly component = input<SwipeableDrawerProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<SwipeableDrawerProps['container']>();
  /** MUI `disableAutoFocus` prop. */
  readonly disableAutoFocus = input<SwipeableDrawerProps['disableAutoFocus']>();
  /** MUI `disableBackdropTransition` prop. */
  readonly disableBackdropTransition = input<SwipeableDrawerProps['disableBackdropTransition']>();
  /** MUI `disableDiscovery` prop. */
  readonly disableDiscovery = input<SwipeableDrawerProps['disableDiscovery']>();
  /** MUI `disableEnforceFocus` prop. */
  readonly disableEnforceFocus = input<SwipeableDrawerProps['disableEnforceFocus']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<SwipeableDrawerProps['disablePortal']>();
  /** MUI `disableRestoreFocus` prop. */
  readonly disableRestoreFocus = input<SwipeableDrawerProps['disableRestoreFocus']>();
  /** MUI `disableScrollLock` prop. */
  readonly disableScrollLock = input<SwipeableDrawerProps['disableScrollLock']>();
  /** MUI `disableSwipeToOpen` prop. */
  readonly disableSwipeToOpen = input<SwipeableDrawerProps['disableSwipeToOpen']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<SwipeableDrawerProps['elevation']>();
  /** MUI `hideBackdrop` prop. */
  readonly hideBackdrop = input<SwipeableDrawerProps['hideBackdrop']>();
  /** MUI `hysteresis` prop. */
  readonly hysteresis = input<SwipeableDrawerProps['hysteresis']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<SwipeableDrawerProps['keepMounted']>();
  /** MUI `minFlingVelocity` prop. */
  readonly minFlingVelocity = input<SwipeableDrawerProps['minFlingVelocity']>();
  /** MUI `ModalProps` prop. */
  readonly ModalProps = input<SwipeableDrawerProps['ModalProps']>();
  /** MUI `open` prop. */
  readonly open = input<SwipeableDrawerProps['open']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<SwipeableDrawerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SwipeableDrawerProps['slots']>();
  /** MUI `swipeAreaWidth` prop. */
  readonly swipeAreaWidth = input<SwipeableDrawerProps['swipeAreaWidth']>();
  /** MUI `sx` prop. */
  readonly sx = input<SwipeableDrawerProps['sx']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<SwipeableDrawerProps['transitionDuration']>();
  /** MUI `variant` prop. */
  readonly variant = input<SwipeableDrawerProps['variant']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<SwipeableDrawerProps['onClose']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output<Parameters<NonNullable<SwipeableDrawerProps['onOpen']>>[0]>();
  /** MUI `onTransitionEnter`. */
  readonly transitionEnter = output();
  /** MUI `onTransitionExited`. */
  readonly transitionExited = output();

  readonly react = injectReactComponent(SwipeableDrawer, {
    outputs: {
      closed: 'onClose',
      opened: 'onOpen',
    },
  });
}
