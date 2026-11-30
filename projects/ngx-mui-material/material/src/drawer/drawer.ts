import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Drawer, { type DrawerProps } from '@mui/material/Drawer';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Drawer`. The default `variant` (temporary) is modal and renders in a portal on the body: show it
 * with `[open]` and hide it on `(closed)`, which carries the reason (`backdropClick` or
 * `escapeKeyDown`). `variant="permanent"` and `"persistent"` stay in the page layout.
 *
 * @see https://mui.com/material-ui/react-drawer/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-drawer',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDrawer {
  /** MUI `anchor` prop. */
  readonly anchor = input<DrawerProps['anchor']>();
  /** MUI `classes` prop. */
  readonly classes = input<DrawerProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DrawerProps['className']>();
  /** MUI `closeAfterTransition` prop. */
  readonly closeAfterTransition = input<DrawerProps['closeAfterTransition']>();
  /** MUI `component` prop. */
  readonly component = input<DrawerProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<DrawerProps['container']>();
  /** MUI `disableAutoFocus` prop. */
  readonly disableAutoFocus = input<DrawerProps['disableAutoFocus']>();
  /** MUI `disableEnforceFocus` prop. */
  readonly disableEnforceFocus = input<DrawerProps['disableEnforceFocus']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<DrawerProps['disablePortal']>();
  /** MUI `disableRestoreFocus` prop. */
  readonly disableRestoreFocus = input<DrawerProps['disableRestoreFocus']>();
  /** MUI `disableScrollLock` prop. */
  readonly disableScrollLock = input<DrawerProps['disableScrollLock']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<DrawerProps['elevation']>();
  /** MUI `hideBackdrop` prop. */
  readonly hideBackdrop = input<DrawerProps['hideBackdrop']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<DrawerProps['keepMounted']>();
  /** MUI `ModalProps` prop. */
  readonly ModalProps = input<DrawerProps['ModalProps']>();
  /** MUI `open` prop. */
  readonly open = input<DrawerProps['open']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DrawerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DrawerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DrawerProps['sx']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<DrawerProps['transitionDuration']>();
  /** MUI `variant` prop. */
  readonly variant = input<DrawerProps['variant']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<DrawerProps['onClose']>>[1]>();
  /** MUI `onTransitionEnter`. */
  readonly transitionEnter = output();
  /** MUI `onTransitionExited`. */
  readonly transitionExited = output();

  readonly react = injectReactComponent(Drawer, {
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
    },
  });
}
