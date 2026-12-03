import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import ClickAwayListener, { type ClickAwayListenerProps } from '@mui/material/ClickAwayListener';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ClickAwayListener`. Emits `(clickAway)` when the user clicks or touches outside its content (not in the content, nor in a portal child of it).
 *
 * @see https://mui.com/material-ui/react-click-away-listener/
 */
@Component({
  selector: 'mui-click-away-listener',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiClickAwayListener {
  /** MUI `disableReactTree` prop. */
  readonly disableReactTree = input<ClickAwayListenerProps['disableReactTree']>();
  /** MUI `mouseEvent` prop. */
  readonly mouseEvent = input<ClickAwayListenerProps['mouseEvent']>();
  /** MUI `touchEvent` prop. */
  readonly touchEvent = input<ClickAwayListenerProps['touchEvent']>();
  /** MUI `onClickAway`. */
  readonly clickAway = output<Parameters<NonNullable<ClickAwayListenerProps['onClickAway']>>[0]>();

  readonly react = injectReactComponent(ClickAwayListener);
}
