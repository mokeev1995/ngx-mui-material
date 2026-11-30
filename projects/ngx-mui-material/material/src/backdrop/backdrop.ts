import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Backdrop, { type BackdropProps } from '@mui/material/Backdrop';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Backdrop`. A dimmed layer over the page: set `[open]`; `(click)` on the host closes it in your handler.
 *
 * @see https://mui.com/material-ui/react-backdrop/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-backdrop',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBackdrop {
  /** MUI `addEndListener` prop. */
  readonly addEndListener = input<BackdropProps['addEndListener']>();
  /** MUI `appear` prop. */
  readonly appear = input<BackdropProps['appear']>();
  /** MUI `classes` prop. */
  readonly classes = input<BackdropProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BackdropProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<BackdropProps['component']>();
  /** MUI `disablePrefersReducedMotion` prop. */
  readonly disablePrefersReducedMotion = input<BackdropProps['disablePrefersReducedMotion']>();
  /** MUI `easing` prop. */
  readonly easing = input<BackdropProps['easing']>();
  /** MUI `enter` prop. */
  readonly enter = input<BackdropProps['enter']>();
  /** MUI `exit` prop. */
  readonly exit = input<BackdropProps['exit']>();
  /** MUI `in` prop. */
  readonly in = input<BackdropProps['in']>();
  /** MUI `invisible` prop. */
  readonly invisible = input<BackdropProps['invisible']>();
  /** MUI `mountOnEnter` prop. */
  readonly mountOnEnter = input<BackdropProps['mountOnEnter']>();
  /** MUI `open` prop. */
  readonly open = input<BackdropProps['open']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<BackdropProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<BackdropProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<BackdropProps['sx']>();
  /** MUI `timeout` prop. */
  readonly timeout = input<BackdropProps['timeout']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<BackdropProps['transitionDuration']>();
  /** MUI `unmountOnExit` prop. */
  readonly unmountOnExit = input<BackdropProps['unmountOnExit']>();
  /** MUI `onEnter`. */
  readonly enterStart = output<Parameters<NonNullable<BackdropProps['onEnter']>>[0]>();
  /** MUI `onEntered`. */
  readonly entered = output<Parameters<NonNullable<BackdropProps['onEntered']>>[0]>();
  /** MUI `onEntering`. */
  readonly entering = output<Parameters<NonNullable<BackdropProps['onEntering']>>[0]>();
  /** MUI `onExit`. */
  readonly exitStart = output<Parameters<NonNullable<BackdropProps['onExit']>>[0]>();
  /** MUI `onExited`. */
  readonly exited = output<Parameters<NonNullable<BackdropProps['onExited']>>[0]>();
  /** MUI `onExiting`. */
  readonly exiting = output<Parameters<NonNullable<BackdropProps['onExiting']>>[0]>();

  readonly react = injectReactComponent(Backdrop, {
    outputs: {
      enterStart: 'onEnter',
      exitStart: 'onExit',
    },
  });
}
