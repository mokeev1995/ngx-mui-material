import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Snackbar, { type SnackbarProps } from '@mui/material/Snackbar';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Snackbar`. Set `[open]`, `message` (or `action`), `autoHideDuration` and handle `(closed)` (reason `timeout`, `clickaway` or `escapeKeyDown`) to hide it.
 *
 * @see https://mui.com/material-ui/react-snackbar/
 *
 * @muiExclude key — React key
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-snackbar',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSnackbar {
  /** MUI `action` prop. */
  readonly action = input<SnackbarProps['action']>();
  /** MUI `anchorOrigin` prop. */
  readonly anchorOrigin = input<SnackbarProps['anchorOrigin']>();
  /** MUI `autoHideDuration` prop. */
  readonly autoHideDuration = input<SnackbarProps['autoHideDuration']>();
  /** MUI `classes` prop. */
  readonly classes = input<SnackbarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SnackbarProps['className']>();
  /** MUI `disableWindowBlurListener` prop. */
  readonly disableWindowBlurListener = input<SnackbarProps['disableWindowBlurListener']>();
  /** MUI `message` prop. */
  readonly message = input<SnackbarProps['message']>();
  /** MUI `open` prop. */
  readonly open = input<SnackbarProps['open']>();
  /** MUI `resumeHideDuration` prop. */
  readonly resumeHideDuration = input<SnackbarProps['resumeHideDuration']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<SnackbarProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SnackbarProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<SnackbarProps['sx']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<SnackbarProps['transitionDuration']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<SnackbarProps['onClose']>>[1]>();

  readonly react = injectReactComponent(Snackbar, {
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
    },
  });
}
