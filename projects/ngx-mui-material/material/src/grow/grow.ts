import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Grow, { type GrowProps } from '@mui/material/Grow';
import { injectReactComponent } from 'ngx-react-interop';
import { transitionProps } from '../internal/transition-props';

/**
 * MUI `Grow`. The projected content sits in a block-level `<span>` that the transition styles.
 *
 * @see https://mui.com/material-ui/react-grow/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: the transition owns the content wrapper's style
 */
@Component({
  selector: 'mui-grow',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGrow {
  /** MUI `addEndListener` prop. */
  readonly addEndListener = input<GrowProps['addEndListener']>();
  /** MUI `appear` prop. */
  readonly appear = input<GrowProps['appear']>();
  /** MUI `disablePrefersReducedMotion` prop. */
  readonly disablePrefersReducedMotion = input<GrowProps['disablePrefersReducedMotion']>();
  /** MUI `easing` prop. */
  readonly easing = input<GrowProps['easing']>();
  /** MUI `enter` prop. */
  readonly enter = input<GrowProps['enter']>();
  /** MUI `exit` prop. */
  readonly exit = input<GrowProps['exit']>();
  /** MUI `in` prop. */
  readonly in = input<GrowProps['in']>();
  /** MUI `mountOnEnter` prop. */
  readonly mountOnEnter = input<GrowProps['mountOnEnter']>();
  /** MUI `timeout` prop. */
  readonly timeout = input<GrowProps['timeout']>();
  /** MUI `unmountOnExit` prop. */
  readonly unmountOnExit = input<GrowProps['unmountOnExit']>();
  /** MUI `onEnter`. */
  readonly enterStart = output<Parameters<NonNullable<GrowProps['onEnter']>>[0]>();
  /** MUI `onEntered`. */
  readonly entered = output<Parameters<NonNullable<GrowProps['onEntered']>>[0]>();
  /** MUI `onEntering`. */
  readonly entering = output<Parameters<NonNullable<GrowProps['onEntering']>>[0]>();
  /** MUI `onExit`. */
  readonly exitStart = output<Parameters<NonNullable<GrowProps['onExit']>>[0]>();
  /** MUI `onExited`. */
  readonly exited = output<Parameters<NonNullable<GrowProps['onExited']>>[0]>();
  /** MUI `onExiting`. */
  readonly exiting = output<Parameters<NonNullable<GrowProps['onExiting']>>[0]>();

  readonly react = injectReactComponent(Grow, {
    props: transitionProps,
    outputs: {
      enterStart: 'onEnter',
      exitStart: 'onExit',
    },
  });
}
