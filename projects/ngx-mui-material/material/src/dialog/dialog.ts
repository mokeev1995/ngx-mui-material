import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Dialog, { type DialogProps } from '@mui/material/Dialog';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Dialog`. Renders in a portal on the body. Set `[open]` and handle `(closed)` (it carries the reason: `backdropClick` or `escapeKeyDown`) to close it. Use `fullScreen` with `muiMediaQuery` for small screens.
 *
 * @see https://mui.com/material-ui/react-dialog/
 *
 * @muiExclude aria-describedby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-labelledby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-modal — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude role — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-dialog',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDialog {
  /** MUI `classes` prop. */
  readonly classes = input<DialogProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DialogProps['className']>();
  /** MUI `closeAfterTransition` prop. */
  readonly closeAfterTransition = input<DialogProps['closeAfterTransition']>();
  /** MUI `component` prop. */
  readonly component = input<DialogProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<DialogProps['container']>();
  /** MUI `disableAutoFocus` prop. */
  readonly disableAutoFocus = input<DialogProps['disableAutoFocus']>();
  /** MUI `disableEnforceFocus` prop. */
  readonly disableEnforceFocus = input<DialogProps['disableEnforceFocus']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<DialogProps['disablePortal']>();
  /** MUI `disableRestoreFocus` prop. */
  readonly disableRestoreFocus = input<DialogProps['disableRestoreFocus']>();
  /** MUI `disableScrollLock` prop. */
  readonly disableScrollLock = input<DialogProps['disableScrollLock']>();
  /** MUI `fullScreen` prop. */
  readonly fullScreen = input<DialogProps['fullScreen']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<DialogProps['fullWidth']>();
  /** MUI `hideBackdrop` prop. */
  readonly hideBackdrop = input<DialogProps['hideBackdrop']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<DialogProps['keepMounted']>();
  /** MUI `maxWidth` prop. */
  readonly maxWidth = input<DialogProps['maxWidth']>();
  /** MUI `open` prop. */
  readonly open = input<DialogProps['open']>();
  /** MUI `PaperComponent` prop. */
  readonly PaperComponent = input<DialogProps['PaperComponent']>();
  /** MUI `scroll` prop. */
  readonly scroll = input<DialogProps['scroll']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DialogProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DialogProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DialogProps['sx']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<DialogProps['transitionDuration']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<DialogProps['onClose']>>[1]>();
  /** MUI `onTransitionEnter`. */
  readonly transitionEnter = output();
  /** MUI `onTransitionExited`. */
  readonly transitionExited = output();

  readonly react = injectReactComponent(Dialog, {
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
    },
  });
}
