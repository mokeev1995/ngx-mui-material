import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import Popper, { type PopperProps } from '@mui/material/Popper';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Popper`: positions its content next to `anchorEl` with Popper.js, without a backdrop. The `transition` mode (render-function children) is not supported: wrap the content in `mui-fade` or `mui-grow` instead.
 *
 * @see https://mui.com/material-ui/react-popper/
 *
 * @muiExclude transition — needs children as a render function: put a `mui-fade` or `mui-grow` inside the popper
 * @muiExclude popperRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-popper',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPopper {
  /** MUI `anchorEl` prop. */
  readonly anchorEl = input<PopperProps['anchorEl']>();
  /** MUI `component` prop. */
  readonly component = input<PopperProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<PopperProps['container']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<PopperProps['disablePortal']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<PopperProps['keepMounted']>();
  /** MUI `modifiers` prop. */
  readonly modifiers = input<PopperProps['modifiers']>();
  /** MUI `open` prop. */
  readonly open = input<PopperProps['open']>();
  /** MUI `placement` prop. */
  readonly placement = input<PopperProps['placement']>();
  /** MUI `popperOptions` prop. */
  readonly popperOptions = input<PopperProps['popperOptions']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<PopperProps['slotProps']> = input<PopperProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots: InputSignal<PopperProps['slots']> = input<PopperProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<PopperProps['sx']>();

  readonly react = injectReactComponent(Popper);
}
