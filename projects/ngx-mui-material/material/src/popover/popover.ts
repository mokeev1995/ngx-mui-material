import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Popover, { type PopoverProps } from '@mui/material/Popover';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Popover`: a surface anchored to an element (`anchorEl`, e.g. `button.react.ref()` of a wrapper) or to a position (`anchorReference="anchorPosition"`). Handle `(closed)` to close it.
 *
 * @see https://mui.com/material-ui/react-popover/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-popover',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPopover {
  /** MUI `anchorEl` prop. */
  readonly anchorEl = input<PopoverProps['anchorEl']>();
  /** MUI `anchorOrigin` prop. */
  readonly anchorOrigin = input<PopoverProps['anchorOrigin']>();
  /** MUI `anchorPosition` prop. */
  readonly anchorPosition = input<PopoverProps['anchorPosition']>();
  /** MUI `anchorReference` prop. */
  readonly anchorReference = input<PopoverProps['anchorReference']>();
  /** MUI `classes` prop. */
  readonly classes = input<PopoverProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<PopoverProps['className']>();
  /** MUI `closeAfterTransition` prop. */
  readonly closeAfterTransition = input<PopoverProps['closeAfterTransition']>();
  /** MUI `component` prop. */
  readonly component = input<PopoverProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<PopoverProps['container']>();
  /** MUI `disableAutoFocus` prop. */
  readonly disableAutoFocus = input<PopoverProps['disableAutoFocus']>();
  /** MUI `disableEnforceFocus` prop. */
  readonly disableEnforceFocus = input<PopoverProps['disableEnforceFocus']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<PopoverProps['disablePortal']>();
  /** MUI `disableRestoreFocus` prop. */
  readonly disableRestoreFocus = input<PopoverProps['disableRestoreFocus']>();
  /** MUI `disableScrollLock` prop. */
  readonly disableScrollLock = input<PopoverProps['disableScrollLock']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<PopoverProps['elevation']>();
  /** MUI `hideBackdrop` prop. */
  readonly hideBackdrop = input<PopoverProps['hideBackdrop']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<PopoverProps['keepMounted']>();
  /** MUI `marginThreshold` prop. */
  readonly marginThreshold = input<PopoverProps['marginThreshold']>();
  /** MUI `open` prop. */
  readonly open = input<PopoverProps['open']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<PopoverProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<PopoverProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<PopoverProps['sx']>();
  /** MUI `transformOrigin` prop. */
  readonly transformOrigin = input<PopoverProps['transformOrigin']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<PopoverProps['transitionDuration']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<PopoverProps['onClose']>>[1]>();
  /** MUI `onTransitionEnter`. */
  readonly transitionEnter = output();
  /** MUI `onTransitionExited`. */
  readonly transitionExited = output();

  readonly react = injectReactComponent(Popover, {
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
    },
  });
}
